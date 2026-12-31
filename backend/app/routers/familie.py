"""Zentrales Familienprofil (docs/03 Nr. 98): Kind, Familie, Freunde, Haustier, Wohnort … für alle Geschichten.

Jedes Konto hat genau ein Profil (``/familie/mein``, docs/03 Nr. 151). Die alten Zugangsschlüssel gelten nur noch für
Profile ohne Konto; ein Konto kann so ein Profil einmal übernehmen.
"""

from typing import Annotated, Any

from fastapi import APIRouter, Depends, Query, Request
from pydantic import BaseModel, ConfigDict
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_session
from ..models import Familie
from ..problems import problem
from ..rollen import Anfrager, Rolle
from ..schemas.personalisierung import Personalisierung

router = APIRouter(prefix="/familie", tags=["familie"])
DB = Annotated[Session, Depends(get_session)]
NICHT_DA = "Dieses Familienprofil gibt es nicht mehr."


class FamilieEingabe(BaseModel):
    model_config = ConfigDict(extra="forbid")

    personalisierung: Personalisierung = Personalisierung()


class FamilieAus(BaseModel):
    zugang: str
    personalisierung: dict[str, Any]


def _finden(db: Session, zugang: str) -> Familie | None:
    """Nur Profile ohne Konto sind über den Zugangsschlüssel erreichbar."""
    return db.scalars(select(Familie).where(Familie.zugang == zugang, Familie.besitzer.is_(None))).first()


def _zusammenfuehren(familie: Familie, eingabe: FamilieEingabe) -> None:
    """Nur die mitgeschickten Felder ändern; `figuren`, `fell`, `individuell` werden je Rolle bzw. Art gemischt."""
    alt = dict(familie.personalisierung or {})
    neu = eingabe.personalisierung.model_dump(exclude_none=True)
    for feld in ("figuren", "fell", "individuell"):
        if feld in neu:
            neu[feld] = {**alt.get(feld, {}), **neu[feld]}
    zusammen = {**alt, **neu}
    if "individuell" in zusammen:  # eine Figur ohne Haltungen = „Standard-Figur nehmen“
        zusammen["individuell"] = {k: v for k, v in zusammen["individuell"].items() if v.get("posen")}
    familie.personalisierung = zusammen


def _aus(familie: Familie) -> FamilieAus:
    return FamilieAus(zugang=familie.zugang, personalisierung=familie.personalisierung or {})


def _eigene(db: Session, ctx: Anfrager) -> Familie | None:
    return db.scalars(select(Familie).where(Familie.besitzer == ctx.nutzer.kennung)).first()


@router.get("/mein", response_model=FamilieAus)
def mein_lesen(ctx: Anfrager, db: DB, uebernehmen: Annotated[str | None, Query(max_length=64)] = None):
    """Das Profil dieses Kontos. Gibt es noch keins, wird das alte Profil `uebernehmen` (Zugangsschlüssel; nur wenn es
    noch keinem Konto gehört) übernommen, sonst ein leeres angelegt."""
    familie = _eigene(db, ctx)
    if familie is None:
        alt = _finden(db, uebernehmen) if uebernehmen else None
        if alt is not None:
            alt.besitzer = ctx.nutzer.kennung
            familie = alt
        else:
            familie = Familie(besitzer=ctx.nutzer.kennung, personalisierung={})
            db.add(familie)
        db.commit()
    return _aus(familie)


@router.patch("/mein", response_model=FamilieAus)
def mein_aendern(ctx: Anfrager, eingabe: FamilieEingabe, db: DB, request: Request):
    if ctx.rolle == Rolle.kind:
        return problem(403, "Im Kindermodus kann das nicht geändert werden.", request.url.path)
    familie = _eigene(db, ctx)
    if familie is None:
        familie = Familie(besitzer=ctx.nutzer.kennung, personalisierung={})
        db.add(familie)
    _zusammenfuehren(familie, eingabe)
    db.commit()
    return _aus(familie)


@router.post("", response_model=FamilieAus, status_code=201)
def anlegen(eingabe: FamilieEingabe, db: DB):
    """Profil ohne Konto (nur für Altbestand und Tests); neue Profile gibt es über ``/familie/mein``."""
    familie = Familie(personalisierung=eingabe.personalisierung.model_dump(exclude_none=True))
    db.add(familie)
    db.commit()
    return _aus(familie)


@router.get("/{zugang}", response_model=FamilieAus)
def lesen(zugang: str, db: DB, request: Request):
    familie = _finden(db, zugang)
    if familie is None:
        return problem(404, NICHT_DA, request.url.path)
    return _aus(familie)


@router.patch("/{zugang}", response_model=FamilieAus)
def aendern(zugang: str, eingabe: FamilieEingabe, db: DB, request: Request):
    familie = _finden(db, zugang)
    if familie is None:
        return problem(404, NICHT_DA, request.url.path)
    _zusammenfuehren(familie, eingabe)
    db.commit()
    return _aus(familie)
