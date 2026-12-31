"""Geschichten für Übersicht und Player (WP-05).

Gezeigt wird je Geschichte die aktuelle veröffentlichte Version, in der Entwicklung sonst der offene Entwurf.
"""

from typing import Annotated, Any, Literal

from fastapi import APIRouter, Depends, Request
from fastapi.responses import JSONResponse, Response
from pydantic import BaseModel, ConfigDict, Field, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..ai import story_aus_text
from ..db import get_session
from ..models import Story
from ..models.typen import GENRE_TITEL, Genre, StoryStatus
from ..problems import problem
from ..rollen import Anfrager, Rolle
from ..services import besitz, sprache, vorlagen
from ..services.seed import export_version

router = APIRouter(prefix="/geschichten", tags=["geschichten"])
DB = Annotated[Session, Depends(get_session)]


class Kachel(BaseModel):
    id: str
    titel: str
    genre: Genre
    alter: str
    stufen: list[str]
    modi: list[str]
    seitenzahl: int
    titelseite: dict[str, Any]  # Seitenformat der ersten Seite, für das Titelbild
    eigen: bool = False  # gehört dem Konto, das fragt
    bearbeitbar: bool = False  # darf das fragende Konto sie ändern?


class Reihe(BaseModel):
    genre: Genre
    titel: str
    geschichten: list[Kachel]


class Uebersicht(BaseModel):
    reihen: list[Reihe]


class Seite(BaseModel):
    nr: int
    name: str
    status: str
    daten: dict[str, Any]


class Geschichte(BaseModel):
    id: str
    titel: str
    genre: Genre
    version: int
    steckbrief: dict[str, Any]
    seiten: list[Seite]
    bearbeitbar: bool = False  # darf das fragende Konto sie ändern?


def _sichtbar(db: Session, ctx: Anfrager) -> list[Story]:
    stories = db.scalars(
        select(Story)
        .where(Story.status != StoryStatus.archiviert, besitz.sichtbar(Story.besitzer, ctx))
        .order_by(Story.id)
    )
    return [s for s in stories if export_version(s) and export_version(s).seiten]


@router.get("", response_model=Uebersicht)
def uebersicht(db: DB, ctx: Anfrager) -> Uebersicht:
    """Geschichten in Genre-Reihen (specs/05 §4); leere Reihen entfallen."""
    nach_genre: dict[Genre, list[Kachel]] = {}
    for story in _sichtbar(db, ctx):
        version = export_version(story)
        sb = story.steckbrief or {}
        nach_genre.setdefault(story.genre, []).append(
            Kachel(
                id=story.id,
                titel=story.titel,
                genre=story.genre,
                alter=str(sb.get("alter", "")),
                stufen=list(sb.get("stufen") or []),
                modi=list(sb.get("modi") or []),
                seitenzahl=len(version.seiten),
                titelseite=version.seiten[0].daten,
                eigen=story.besitzer is not None and story.besitzer == ctx.nutzer.kennung,
                bearbeitbar=besitz.darf_aendern(story.besitzer, ctx),
            )
        )
    reihen = [Reihe(genre=g, titel=GENRE_TITEL[g], geschichten=nach_genre[g]) for g in Genre if g in nach_genre]
    return Uebersicht(reihen=reihen)


@router.get("/{story_id}", response_model=Geschichte)
def geschichte(story_id: str, db: DB, request: Request, ctx: Anfrager):
    story = db.get(Story, story_id)
    if story is not None and not besitz.darf_sehen(story.besitzer, ctx):
        story = None
    version = export_version(story) if story and story.status != StoryStatus.archiviert else None
    if version is None:
        return problem(404, "Diese Geschichte gibt es leider nicht.", request.url.path)
    return Geschichte(
        id=story.id,
        titel=story.titel,
        genre=story.genre,
        version=version.nr,
        steckbrief=story.steckbrief or {},
        seiten=[Seite(nr=s.nr, name=s.name, status=s.status.value, daten=s.daten) for s in version.seiten],
        bearbeitbar=besitz.darf_aendern(story.besitzer, ctx),
    )


Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]


class SeiteSpeichern(BaseModel):
    daten: dict[str, Any]
    name: Name | None = None


class Gespeichert(BaseModel):
    version: int
    seite: int


def _story(db: Session, story_id: str) -> Story | None:
    story = db.get(Story, story_id)
    return None if story is None or story.status == StoryStatus.archiviert else story


def _schreibzugriff(story: Story, ctx: Anfrager, request: Request):
    """Fremde Geschichten sind nicht da (404); allgemeine ändert nur der Admin (docs/03 Nr. 151)."""
    if not besitz.darf_sehen(story.besitzer, ctx):
        return problem(404, NICHT_DA, request.url.path)
    if not besitz.darf_aendern(story.besitzer, ctx):
        return problem(403, "Diese Geschichte darfst du nicht ändern.", request.url.path)
    return None


def _ausfuehren(db: Session, request: Request, f):
    """Führt eine Bearbeitung aus; fachliche Fehler werden zu Problem-JSON mit deutschem Satz."""
    try:
        ergebnis = f()
    except vorlagen.VorlagenFehler as exc:
        db.rollback()
        return problem(exc.status, exc.meldung, request.url.path)
    db.commit()
    return ergebnis


NICHT_DA = "Diese Geschichte gibt es leider nicht."


@router.put("/{story_id}/seiten/{nr}", response_model=Gespeichert)
def seite_speichern(story_id: str, nr: int, eingabe: SeiteSpeichern, db: DB, ctx: Anfrager, request: Request):
    """Speichert eine bearbeitete Seite in den offenen Entwurf (Admin-Editor, WP-06)."""
    story = _story(db, story_id)
    if story is None:
        return problem(404, NICHT_DA, request.url.path)
    if (verbot := _schreibzugriff(story, ctx, request)) is not None:
        return verbot
    return _ausfuehren(
        db,
        request,
        lambda: Gespeichert(version=vorlagen.seite_speichern(db, story, nr, eingabe.daten, eingabe.name).nr, seite=nr),
    )


class SeiteNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    nach: int = Field(ge=0, description="hinter dieser Seite einfügen (0 = ganz vorne)")
    kopie_von: int | None = None
    name: Name | None = None


@router.post("/{story_id}/seiten", response_model=Gespeichert, status_code=201)
def seite_einfuegen(story_id: str, eingabe: SeiteNeu, db: DB, ctx: Anfrager, request: Request):
    """Neue leere Seite oder Kopie einer Seite einfügen (WP-07)."""
    story = _story(db, story_id)
    if story is None:
        return problem(404, NICHT_DA, request.url.path)
    if (verbot := _schreibzugriff(story, ctx, request)) is not None:
        return verbot

    def los():
        version, nr = vorlagen.seite_einfuegen(db, story, eingabe.nach, eingabe.kopie_von, eingabe.name)
        return Gespeichert(version=version.nr, seite=nr)

    return _ausfuehren(db, request, los)


@router.delete("/{story_id}/seiten/{nr}", status_code=204)
def seite_loeschen(story_id: str, nr: int, db: DB, ctx: Anfrager, request: Request):
    story = _story(db, story_id)
    if story is None:
        return problem(404, NICHT_DA, request.url.path)
    if (verbot := _schreibzugriff(story, ctx, request)) is not None:
        return verbot
    ergebnis = _ausfuehren(db, request, lambda: vorlagen.seite_loeschen(db, story, nr))
    return ergebnis if isinstance(ergebnis, JSONResponse) else Response(status_code=204)


class Reihenfolge(BaseModel):
    seiten: list[int]


@router.put("/{story_id}/reihenfolge", status_code=204)
def seiten_ordnen(story_id: str, eingabe: Reihenfolge, db: DB, ctx: Anfrager, request: Request):
    story = _story(db, story_id)
    if story is None:
        return problem(404, NICHT_DA, request.url.path)
    if (verbot := _schreibzugriff(story, ctx, request)) is not None:
        return verbot
    ergebnis = _ausfuehren(db, request, lambda: vorlagen.seiten_ordnen(db, story, eingabe.seiten))
    return ergebnis if isinstance(ergebnis, JSONResponse) else Response(status_code=204)


Stufe = Literal["2-3", "4-5", "6-8"]


class GeschichteNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    titel: Name
    genre: Genre
    alter: Annotated[str, StringConstraints(strip_whitespace=True, max_length=80)] = ""
    stufen: list[Stufe] = Field(default_factory=lambda: ["4-5", "6-8"], min_length=1)


class GeschichteAenderung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    titel: Name | None = None
    genre: Genre | None = None
    alter: Annotated[str, StringConstraints(strip_whitespace=True, max_length=80)] | None = None
    stufen: list[Stufe] | None = Field(default=None, min_length=1)
    # WP-16: Musik der Geschichte (Asset-ID; null = keine) und Vorgabe fürs Vorlesen (docs/03 Nr. 135, 136)
    musik: int | None = None
    vorlesen: Literal["auto", "knopf", "aus"] | None = None
    # Stimmen der Geschichte: Erzähler (Erzähltext, Titel, Wissensbox) und Sprechblasen (docs/03 Nr. 137)
    stimme: str | None = None
    stimme_blase: str | None = None


@router.post("", response_model=Geschichte, status_code=201)
def geschichte_anlegen(eingabe: GeschichteNeu, db: DB, ctx: Anfrager, request: Request):
    """Neue, leere Geschichte mit Titelseite (docs/03 Nr. 92)."""
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht im Kindermodus nicht.", request.url.path)
    story = vorlagen.geschichte_anlegen(db, eingabe.titel, eingabe.genre, eingabe.alter, sorted(set(eingabe.stufen)))
    story.besitzer = besitz.besitzer_fuer_neues(ctx)
    db.commit()
    return geschichte(story.id, db, request, ctx)


class SeiteVorschlag(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: Name
    szene: Annotated[str, StringConstraints(strip_whitespace=True, max_length=300)] = ""
    hintergrund: Annotated[str, StringConstraints(pattern=r"^bg_[a-z0-9_.-]+$", max_length=120)] | None = None
    texte: dict[Stufe, Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=800)]] = Field(
        min_length=1
    )


class GeschichteAusVorschlag(BaseModel):
    model_config = ConfigDict(extra="forbid")

    titel: Name
    genre: Genre
    alter: Annotated[str, StringConstraints(strip_whitespace=True, max_length=80)] = ""
    stufen: list[Stufe] = Field(default_factory=lambda: ["4-5", "6-8"], min_length=1)
    seiten: list[SeiteVorschlag] = Field(min_length=1, max_length=20)


@router.post("/aus-vorschlag", response_model=Geschichte, status_code=201)
def geschichte_aus_vorschlag(eingabe: GeschichteAusVorschlag, db: DB, ctx: Anfrager, request: Request):
    """Bestätigter Vorschlag aus „Neue Geschichte aus Text“ (WP-12) → Geschichte im eigenen Konto."""
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht im Kindermodus nicht.", request.url.path)
    stufen = sorted(set(eingabe.stufen))
    bg = story_aus_text.hintergruende(db)
    ergebnis = _ausfuehren(
        db,
        request,
        lambda: vorlagen.geschichte_aus_seiten(
            db,
            eingabe.titel,
            eingabe.genre,
            eingabe.alter,
            stufen,
            [
                {
                    **s.model_dump(),
                    "hintergrund": s.hintergrund if s.hintergrund in bg else None,
                    "texte": {k: s.texte.get(k) or next(iter(s.texte.values())) for k in stufen},
                }
                for s in eingabe.seiten
            ],
        ),
    )
    if isinstance(ergebnis, JSONResponse):
        return ergebnis
    ergebnis.besitzer = besitz.besitzer_fuer_neues(ctx)
    db.commit()
    return geschichte(ergebnis.id, db, request, ctx)


@router.patch("/{story_id}", response_model=Geschichte)
def geschichte_aendern(story_id: str, eingabe: GeschichteAenderung, db: DB, ctx: Anfrager, request: Request):
    story = _story(db, story_id)
    if story is None:
        return problem(404, NICHT_DA, request.url.path)
    if (verbot := _schreibzugriff(story, ctx, request)) is not None:
        return verbot
    if eingabe.titel is not None:
        story.titel = eingabe.titel
    if eingabe.genre is not None:
        story.genre = eingabe.genre
    sb = dict(story.steckbrief or {})
    if eingabe.alter is not None:
        sb["alter"] = eingabe.alter
    if eingabe.stufen is not None:
        sb["stufen"] = sorted(set(eingabe.stufen))
    if "musik" in eingabe.model_fields_set:
        if eingabe.musik is None:
            sb.pop("musik", None)
        else:
            sb["musik"] = eingabe.musik
    if eingabe.vorlesen is not None:
        sb["vorlesen"] = eingabe.vorlesen
    for feld, wert in (("stimme", eingabe.stimme), ("stimmeBlase", eingabe.stimme_blase)):
        if wert is None:
            continue
        if wert not in {s.id for s in sprache.STIMMEN}:
            return problem(422, "Diese Stimme gibt es nicht.", request.url.path)
        sb[feld] = wert
    story.steckbrief = sb
    db.commit()
    return geschichte(story.id, db, request, ctx)


@router.delete("/{story_id}", status_code=204)
def geschichte_entfernen(story_id: str, db: DB, ctx: Anfrager, request: Request):
    """Geschichte archivieren: verschwindet aus Übersicht und Player, bleibt aber in der Datenbank erhalten."""
    story = _story(db, story_id)
    if story is None:
        return problem(404, NICHT_DA, request.url.path)
    if (verbot := _schreibzugriff(story, ctx, request)) is not None:
        return verbot
    story.status = StoryStatus.archiviert
    db.commit()
    return Response(status_code=204)
