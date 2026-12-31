"""Bearbeiten von Vorlagen (specs/02 §2 „Entwurfsbearbeitung“, specs/06 §3 und §8).

Der Admin arbeitet immer auf der offenen Entwurfsversion. Gibt es keine, entsteht sie als Kopie der zuletzt
veröffentlichten Version; veröffentlichte Versionen bleiben unverändert.
"""

import copy
import re
import unicodedata
import uuid
from typing import Any

from pydantic import ValidationError
from sqlalchemy.orm import Session

from ..models import SeitenVersion, Story, VorlagenVersion
from ..models.typen import Genre, SeitenStatus, StoryStatus
from .seed import SCHEMA_VERSION, SeiteDatei, export_version, offener_entwurf


class VorlagenFehler(Exception):
    def __init__(self, status: int, meldung: str):
        super().__init__(meldung)
        self.status = status
        self.meldung = meldung


# ------------------------------------------------------------------ Hilfen


def leere_seite(seiten_id: str | None = None) -> dict[str, Any]:
    return {"schema_version": SCHEMA_VERSION, "id": seiten_id or f"s{uuid.uuid4().hex[:6]}", "objekte": [], "texte": []}


def seitenstatus(daten: dict[str, Any]) -> SeitenStatus:
    """text → skizze (Hintergrund) → layout (Objekte) → animiert (Start ≠ Ende); docs/03 Nr. 96."""
    objekte = daten.get("objekte", [])
    hintergrund = [o for o in objekte if str(o.get("objekt", "")).startswith("bg_")]
    dinge = [o for o in objekte if o not in hintergrund]
    if any(o.get("start") or o.get("end") for o in objekte):
        return SeitenStatus.animiert
    if dinge:
        return SeitenStatus.layout
    if hintergrund:
        return SeitenStatus.skizze
    return SeitenStatus.text


def slug(text: str) -> str:
    """„Die große Reise“ → „die-grosse-reise“ (Kleinbuchstaben, keine Umlaute; specs/03 §3)."""
    t = text.lower()
    for a, b in (("ä", "ae"), ("ö", "oe"), ("ü", "ue"), ("ß", "ss")):
        t = t.replace(a, b)
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode()
    t = re.sub(r"\{[^}]*\}", "", t)  # Platzhalter im Titel nicht in die Kennung
    t = re.sub(r"[^a-z0-9]+", "-", t).strip("-")
    return t[:60] or "geschichte"


def _pruefen(nr: int, name: str, daten: dict[str, Any]) -> None:
    try:
        SeiteDatei(nr=nr, name=name, status=SeitenStatus.text, daten=daten)
    except ValidationError as exc:
        gruende = "; ".join(str(e["msg"]).removeprefix("Value error, ") for e in exc.errors())
        raise VorlagenFehler(422, f"Die Seite ist so nicht gültig: {gruende}") from None


def _in_arbeit(story: Story) -> None:
    if story.status == StoryStatus.entwurf:
        story.status = StoryStatus.in_arbeit


def _seiten(entwurf: VorlagenVersion) -> list[SeitenVersion]:
    return sorted(entwurf.seiten, key=lambda s: s.nr)


def _neu_nummerieren(session: Session, reihenfolge: list[SeitenVersion]) -> None:
    # zweistufig, damit die Eindeutigkeit (Version, Nr) unterwegs nie verletzt wird
    for i, s in enumerate(reihenfolge):
        s.nr = -(i + 1)
    session.flush()
    for i, s in enumerate(reihenfolge):
        s.nr = i + 1
    session.flush()


# ------------------------------------------------------------------ Entwurf und Seiten


def entwurf_zum_bearbeiten(session: Session, story: Story) -> VorlagenVersion:
    entwurf = offener_entwurf(story)
    if entwurf is not None:
        return entwurf
    basis = export_version(story)
    nr = max((v.nr for v in story.versionen), default=0) + 1
    entwurf = VorlagenVersion(nr=nr, autor="admin", notiz=f"Entwurf auf Basis von Version {basis.nr if basis else '–'}")
    story.versionen.append(entwurf)
    if basis is not None:
        for s in basis.seiten:
            entwurf.seiten.append(SeitenVersion(nr=s.nr, name=s.name, status=s.status, daten=s.daten))
    session.flush()
    return entwurf


def seite_speichern(
    session: Session, story: Story, nr: int, daten: dict[str, Any], name: str | None = None
) -> VorlagenVersion:
    entwurf = entwurf_zum_bearbeiten(session, story)
    seite = next((s for s in entwurf.seiten if s.nr == nr), None)
    if seite is None:
        raise VorlagenFehler(404, "Diese Seite gibt es nicht.")
    _pruefen(nr, name or seite.name, daten)
    seite.daten = daten
    seite.status = seitenstatus(daten)
    if name is not None:
        seite.name = name
    _in_arbeit(story)
    session.flush()
    return entwurf


def seite_einfuegen(
    session: Session, story: Story, nach: int, kopie_von: int | None = None, name: str | None = None
) -> tuple[VorlagenVersion, int]:
    """Neue (leere) Seite oder Kopie einer Seite hinter Seite `nach` (0 = ganz vorne). Liefert die neue Nummer."""
    entwurf = entwurf_zum_bearbeiten(session, story)
    seiten = _seiten(entwurf)
    if not 0 <= nach <= len(seiten):
        raise VorlagenFehler(422, "Hinter dieser Seite kann keine Seite eingefügt werden.")
    vorhandene = {s.daten.get("id") for s in seiten}
    if kopie_von is not None:
        quelle = next((s for s in seiten if s.nr == kopie_von), None)
        if quelle is None:
            raise VorlagenFehler(404, "Die Seite zum Kopieren gibt es nicht.")
        daten = copy.deepcopy(quelle.daten)
        basis = f"{daten.get('id', 's')}_kopie"
        neue_id, i = basis, 2
        while neue_id in vorhandene:
            neue_id, i = f"{basis}{i}", i + 1
        daten["id"] = neue_id
        titel = name or f"{quelle.name} (Kopie)"
    else:
        daten = leere_seite()
        titel = name or "Neue Seite"
    neu = SeitenVersion(nr=len(seiten) + 1, name=titel, status=seitenstatus(daten), daten=daten)
    entwurf.seiten.append(neu)
    session.flush()
    _neu_nummerieren(session, [*seiten[:nach], neu, *seiten[nach:]])
    _in_arbeit(story)
    return entwurf, nach + 1


def seite_loeschen(session: Session, story: Story, nr: int) -> VorlagenVersion:
    entwurf = entwurf_zum_bearbeiten(session, story)
    seiten = _seiten(entwurf)
    seite = next((s for s in seiten if s.nr == nr), None)
    if seite is None:
        raise VorlagenFehler(404, "Diese Seite gibt es nicht.")
    if len(seiten) == 1:
        raise VorlagenFehler(409, "Eine Geschichte braucht mindestens eine Seite.")
    entwurf.seiten.remove(seite)
    session.flush()
    _neu_nummerieren(session, [s for s in seiten if s is not seite])
    _in_arbeit(story)
    return entwurf


def seiten_ordnen(session: Session, story: Story, reihenfolge: list[int]) -> VorlagenVersion:
    """`reihenfolge` = bisherige Seitennummern in der neuen Reihenfolge."""
    entwurf = entwurf_zum_bearbeiten(session, story)
    seiten = {s.nr: s for s in entwurf.seiten}
    if sorted(reihenfolge) != sorted(seiten):
        raise VorlagenFehler(422, "Die neue Reihenfolge muss jede Seite genau einmal enthalten.")
    _neu_nummerieren(session, [seiten[n] for n in reihenfolge])
    _in_arbeit(story)
    return entwurf


# ------------------------------------------------------------------ Neue Geschichte


def geschichte_anlegen(
    session: Session, titel: str, genre: Genre, alter: str = "", stufen: list[str] | None = None
) -> Story:
    """Leere Geschichte mit einer Titelseite (docs/03 Nr. 92)."""
    basis = slug(titel)
    story_id, i = basis, 2
    while session.get(Story, story_id) is not None:
        story_id, i = f"{basis}-{i}", i + 1
    stufen = stufen or ["4-5", "6-8"]
    titelseite = leere_seite("titel")
    titelseite["objekte"] = [{"id": "hintergrund", "objekt": "bg_titel", "layer": 0}]
    titelseite["texte"] = [{"typ": "titel", "x": 28, "y": 24, "w": 241, "text": titel}]
    story = Story(
        id=story_id,
        titel=titel,
        genre=genre,
        steckbrief={
            "anlass": "",
            "alter": alter,
            "format": "A4 quer (297 × 210 mm)",
            "stufen": stufen,
            "modi": ["live"],
        },
    )
    version = VorlagenVersion(nr=1, autor="admin", notiz="Neue Geschichte")
    version.seiten.append(SeitenVersion(nr=1, name="Titel", status=seitenstatus(titelseite), daten=titelseite))
    story.versionen.append(version)
    session.add(story)
    session.flush()
    return story


def geschichte_aus_seiten(
    session: Session, titel: str, genre: Genre, alter: str, stufen: list[str], seiten: list[dict[str, Any]]
) -> Story:
    """Geschichte aus einem bestätigten Vorschlag (WP-12): Titelseite plus je Seite Erzähltext, Szene und Hintergrund.

    Seiten mit Hintergrund haben den Status „skizze“, die übrigen „text“ (docs/03 Nr. 96).
    """
    story = geschichte_anlegen(session, titel, genre, alter, stufen)
    version = story.versionen[0]
    for i, s in enumerate(seiten, start=2):
        daten = leere_seite()
        if s.get("hintergrund"):
            daten["objekte"] = [{"id": "hintergrund", "objekt": s["hintergrund"], "layer": 0}]
        daten["texte"] = [{"typ": "erzaehl", "x": 14, "y": 142, "w": 269, "text": s["texte"]}]
        if s.get("szene"):
            daten["szene"] = s["szene"]
        _pruefen(i, s["name"], daten)
        version.seiten.append(SeitenVersion(nr=i, name=s["name"], status=seitenstatus(daten), daten=daten))
    session.flush()
    return story
