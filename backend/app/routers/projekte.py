"""Projekte = persönliche Ausgaben einer Geschichte (specs/02 §2, WP-08).

Bis zum Login (Phase 6) gibt es keine Konten: Der Browser merkt sich den nicht erratbaren Zugangsschlüssel.
"""

from datetime import datetime
from typing import Annotated, Any

from fastapi import APIRouter, Depends, Request
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_session
from ..models import Projekt, Story
from ..models.typen import ProjektStatus, StoryStatus, jetzt
from ..problems import problem
from ..rollen import Anfrager
from ..schemas.personalisierung import Personalisierung
from ..services import besitz
from ..services.seed import export_version

router = APIRouter(prefix="/projekte", tags=["projekte"])
DB = Annotated[Session, Depends(get_session)]


class ProjektNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    story_id: str
    personalisierung: Personalisierung = Personalisierung()


class ProjektAenderung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    personalisierung: Personalisierung


class ProjektAus(BaseModel):
    zugang: str
    story_id: str
    version: int
    personalisierung: dict[str, Any]
    zuletzt_geoeffnet: datetime | None


def _aus(p: Projekt) -> ProjektAus:
    v = p.vorlagen_version
    return ProjektAus(
        zugang=p.zugang,
        story_id=v.story_id,
        version=v.nr,
        personalisierung=p.personalisierung or {},
        zuletzt_geoeffnet=p.zuletzt_geoeffnet,
    )


def _finden(db: Session, zugang: str) -> Projekt | None:
    return db.scalars(
        select(Projekt).where(Projekt.zugang == zugang, Projekt.status != ProjektStatus.archiviert)
    ).first()


def _nur_gesetzte(p: Personalisierung) -> dict[str, Any]:
    return p.model_dump(exclude_none=True)


@router.post("", response_model=ProjektAus, status_code=201)
def projekt_anlegen(eingabe: ProjektNeu, db: DB, request: Request, ctx: Anfrager):
    story = db.get(Story, eingabe.story_id)
    if story is not None and not besitz.darf_sehen(story.besitzer, ctx):
        story = None
    version = export_version(story) if story and story.status != StoryStatus.archiviert else None
    if version is None:
        return problem(404, "Diese Geschichte gibt es leider nicht.", request.url.path)
    projekt = Projekt(
        nutzer_id=ctx.nutzer.kennung,
        vorlagen_version_id=version.id,
        personalisierung=_nur_gesetzte(eingabe.personalisierung),
        zuletzt_geoeffnet=jetzt(),
    )
    db.add(projekt)
    db.commit()
    return _aus(projekt)


@router.get("/{zugang}", response_model=ProjektAus)
def projekt_lesen(zugang: str, db: DB, request: Request):
    projekt = _finden(db, zugang)
    if projekt is None:
        return problem(404, "Dieses Buch gibt es nicht mehr.", request.url.path)
    projekt.zuletzt_geoeffnet = jetzt()
    db.commit()
    return _aus(projekt)


@router.patch("/{zugang}", response_model=ProjektAus)
def projekt_aendern(zugang: str, eingabe: ProjektAenderung, db: DB, request: Request):
    """Personalisierung ergänzen bzw. ändern (nur die mitgeschickten Felder)."""
    projekt = _finden(db, zugang)
    if projekt is None:
        return problem(404, "Dieses Buch gibt es nicht mehr.", request.url.path)
    projekt.personalisierung = {**(projekt.personalisierung or {}), **_nur_gesetzte(eingabe.personalisierung)}
    db.commit()
    return _aus(projekt)
