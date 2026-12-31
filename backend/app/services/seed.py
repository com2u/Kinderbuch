"""Import und Export der kuratierten Inhalte aus /data (specs/02 §4).

- ``data/themes.yaml``      → Tabelle ``thema``
- ``data/stories/<id>.json`` → ``story`` + ``vorlagen_version`` (offener Entwurf) + ``seiten_version``

Die Story-Dateien entstehen aus dem Vorlayout (``node scripts/vorlayout_seed.mjs``) oder durch den Export.
Export → Import → Export ist verlustfrei und zeichengleich.
"""

import json
from collections import Counter
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Literal

import yaml
from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..models import SeitenVersion, Story, Thema, VorlagenVersion
from ..models.typen import Genre, SeitenStatus, VersionStatus

SCHEMA_VERSION = 1


# ---------------------------------------------------------------- Dateiformat


class SeiteDatei(BaseModel):
    model_config = ConfigDict(extra="forbid")

    nr: int = Field(ge=1)
    name: str
    status: SeitenStatus
    daten: dict[str, Any]

    @field_validator("daten")
    @classmethod
    def _seitenformat(cls, daten: dict[str, Any]) -> dict[str, Any]:
        if daten.get("schema_version") != SCHEMA_VERSION:
            raise ValueError(f"schema_version muss {SCHEMA_VERSION} sein")
        for feld in ("id", "objekte", "texte"):
            if feld not in daten:
                raise ValueError(f"Feld „{feld}“ fehlt")
        ids = [o.get("id") for o in daten["objekte"]]
        if any(not isinstance(o.get("objekt"), str) for o in daten["objekte"]):
            raise ValueError("Jedes Objekt braucht „objekt“ (Katalog-Verweis)")
        doppelt = {i for i in ids if ids.count(i) > 1}
        if doppelt or None in ids:
            raise ValueError(f"Objekt-IDs müssen in der Seite eindeutig sein: {sorted(map(str, doppelt))}")
        return daten


class StoryDatei(BaseModel):
    model_config = ConfigDict(extra="forbid")

    schema_version: Literal[1]
    id: str = Field(pattern=r"^[a-z0-9][a-z0-9_.-]*$")
    titel: str
    genre: Genre
    steckbrief: dict[str, Any]
    seiten: list[SeiteDatei]

    @model_validator(mode="after")
    def _seiten_lueckenlos(self) -> "StoryDatei":
        if [s.nr for s in self.seiten] != list(range(1, len(self.seiten) + 1)):
            raise ValueError("Seiten müssen lückenlos ab 1 nummeriert sein")
        return self


def lies_story(pfad: Path) -> StoryDatei:
    return StoryDatei.model_validate_json(pfad.read_text(encoding="utf-8"))


def als_json(daten: Any) -> str:
    """Gleiche Formatierung wie JSON.stringify(x, null, 2) im Seed-Skript."""
    return json.dumps(daten, indent=2, ensure_ascii=False) + "\n"


# ---------------------------------------------------------------- Bericht


@dataclass
class Bericht:
    themen: int = 0
    neu: list[str] = field(default_factory=list)
    geaendert: list[str] = field(default_factory=list)
    unveraendert: list[str] = field(default_factory=list)
    seiten: int = 0
    katalog_verweise: Counter = field(default_factory=Counter)
    katalog_neu: int = 0
    bilder_neu: list[str] = field(default_factory=list)

    def text(self) -> str:
        zeilen = [
            f"Themen: {self.themen}",
            f"Geschichten neu: {len(self.neu)} {self.neu}",
            f"Geschichten geändert: {len(self.geaendert)} {self.geaendert}",
            f"Geschichten unverändert: {len(self.unveraendert)} {self.unveraendert}",
            f"Seiten in Dateien: {self.seiten}",
            f"Neue Katalog-Einträge: {self.katalog_neu}",
            f"Neue Galerie-Bilder: {len(self.bilder_neu)} {self.bilder_neu}",
            f"Benutzte Katalog-Elemente ({len(self.katalog_verweise)}): " + ", ".join(sorted(self.katalog_verweise)),
        ]
        return "\n".join(zeilen)


# ---------------------------------------------------------------- Themen


def import_themen(session: Session, pfad: Path) -> int:
    eintraege = yaml.safe_load(pfad.read_text(encoding="utf-8")) or []
    anzahl = 0

    def speichern(eintrag: dict[str, Any], eltern: str | None, reihenfolge: int) -> None:
        nonlocal anzahl
        thema = session.get(Thema, eintrag["id"]) or Thema(id=eintrag["id"])
        thema.titel = eintrag["titel"]
        thema.icon = eintrag.get("icon")
        thema.eltern_id = eltern
        thema.reihenfolge = reihenfolge
        session.add(thema)
        anzahl += 1
        for i, kind in enumerate(eintrag.get("unterthemen") or []):
            speichern(kind, eintrag["id"], i)

    for i, eintrag in enumerate(eintraege):
        speichern(eintrag, None, i)
    session.flush()
    return anzahl


# ---------------------------------------------------------------- Geschichten


def offener_entwurf(story: Story) -> VorlagenVersion | None:
    entwuerfe = [v for v in story.versionen if v.status == VersionStatus.entwurf]
    return max(entwuerfe, key=lambda v: v.nr) if entwuerfe else None


def export_version(story: Story) -> VorlagenVersion | None:
    """Der offene Entwurf, sonst die zuletzt veröffentlichte Version."""
    return offener_entwurf(story) or story.aktuelle_version or (story.versionen[-1] if story.versionen else None)


def story_als_datei(story: Story, version: VorlagenVersion) -> dict[str, Any]:
    return {
        "schema_version": SCHEMA_VERSION,
        "id": story.id,
        "titel": story.titel,
        "genre": story.genre.value,
        "steckbrief": story.steckbrief,
        "seiten": [{"nr": s.nr, "name": s.name, "status": s.status.value, "daten": s.daten} for s in version.seiten],
    }


def _seiten_setzen(session: Session, version: VorlagenVersion, datei: StoryDatei) -> None:
    version.seiten.clear()
    session.flush()  # alte Seiten zuerst löschen, sonst kollidiert (Version, Nr)
    for s in datei.seiten:
        version.seiten.append(SeitenVersion(nr=s.nr, name=s.name, status=s.status, daten=s.daten))


def import_story(session: Session, datei: StoryDatei, bericht: Bericht, nur_neue: bool = False) -> None:
    roh = datei.model_dump(mode="json")
    bericht.seiten += len(datei.seiten)
    for s in datei.seiten:
        bericht.katalog_verweise.update(o["objekt"] for o in s.daten["objekte"])

    story = session.get(Story, datei.id)
    if story is None:
        story = Story(id=datei.id, titel=datei.titel, genre=datei.genre, steckbrief=datei.steckbrief)
        version = VorlagenVersion(nr=1, autor="import", notiz="Import aus /data")
        story.versionen.append(version)
        session.add(story)
        _seiten_setzen(session, version, datei)
        bericht.neu.append(datei.id)
        return

    if nur_neue:  # vorhandene Geschichten (z. B. im Editor bearbeitet) nicht anfassen
        bericht.unveraendert.append(datei.id)
        return
    version = offener_entwurf(story)
    if version is not None and story_als_datei(story, version) == roh:
        bericht.unveraendert.append(datei.id)
        return
    if version is None:  # alles veröffentlicht → neuer Entwurf, veröffentlichte Versionen bleiben unberührt
        nr = max((v.nr for v in story.versionen), default=0) + 1
        version = VorlagenVersion(nr=nr, autor="import", notiz="Import aus /data")
        story.versionen.append(version)
    story.titel, story.genre, story.steckbrief = datei.titel, datei.genre, datei.steckbrief
    _seiten_setzen(session, version, datei)
    bericht.geaendert.append(datei.id)


def import_bilder(session: Session, ordner: Path, bericht: Bericht) -> None:
    """Legt allgemeine Galerie-Bilder aus ``data/bilder/*.json`` an (docs/03 Nr. 164). Vorhandene bleiben unberührt."""
    from ..models import GalerieBild
    from ..models.typen import GalerieTyp

    for pfad in sorted(ordner.glob("*.json")):
        d = json.loads(pfad.read_text(encoding="utf-8"))
        if session.get(GalerieBild, d["id"]) is not None:
            continue
        for o in d["daten"].get("objekte", []):
            bericht.katalog_verweise[o["objekt"]] += 1
        session.add(
            GalerieBild(
                id=d["id"],
                titel=d["titel"],
                typ=GalerieTyp(d["typ"]),
                thema=d.get("thema"),
                daten=d["daten"],
                interaktionen=d.get("interaktionen", []),
            )
        )
        bericht.bilder_neu.append(d["id"])


def import_daten(session: Session, daten_dir: Path, nur_neue: bool = False) -> Bericht:
    """Lädt Themen und alle Geschichten aus ``daten_dir``. Beliebig oft wiederholbar.

    ``nur_neue``: vorhandene Geschichten bleiben, wie sie sind (so überschreibt ``start.sh`` keine Bearbeitungen).
    """
    bericht = Bericht()
    themen = daten_dir / "themes.yaml"
    if themen.exists():
        bericht.themen = import_themen(session, themen)
    for pfad in sorted((daten_dir / "stories").glob("*.json")):
        import_story(session, lies_story(pfad), bericht, nur_neue)
    import_bilder(session, daten_dir / "bilder", bericht)
    from .katalog_import import katalog_importieren  # Platzhaltergrafiken als Katalog-Einträge (docs/03 Nr. 109)

    bericht.katalog_neu = katalog_importieren(session, daten_dir)
    session.flush()
    return bericht


def export_daten(session: Session, ziel_dir: Path) -> list[Path]:
    """Schreibt jede Geschichte nach ``ziel_dir/stories/<id>.json``. Unveränderte Dateien bleiben unangetastet."""
    ordner = ziel_dir / "stories"
    ordner.mkdir(parents=True, exist_ok=True)
    geschrieben = []
    for story in session.scalars(select(Story).where(Story.besitzer.is_(None)).order_by(Story.id)):  # nur Allgemeines
        version = export_version(story)
        if version is None:
            continue
        pfad = ordner / f"{story.id}.json"
        text = als_json(story_als_datei(story, version))
        if not pfad.exists() or pfad.read_text(encoding="utf-8") != text:
            pfad.write_text(text, encoding="utf-8")
        geschrieben.append(pfad)
    return geschrieben
