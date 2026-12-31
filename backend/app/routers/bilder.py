"""Galerie: eigene Bilder (Wimmelbilder, große Bilder) im selben Seitenformat wie die Geschichten (docs/03 Nr. 94)."""

from typing import Annotated, Any

from fastapi import APIRouter, Depends, Request
from fastapi.responses import Response
from pydantic import BaseModel, ConfigDict, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_session
from ..models import GalerieBild, Thema
from ..models.typen import GalerieTyp
from ..problems import problem
from ..rollen import Anfrager, Rolle
from ..services import besitz, vorlagen

router = APIRouter(prefix="/bilder", tags=["bilder"])
DB = Annotated[Session, Depends(get_session)]
Titel = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]
NICHT_DA = "Dieses Bild gibt es leider nicht."


class BildAus(BaseModel):
    id: str
    titel: str
    typ: GalerieTyp
    thema: str | None
    thema_titel: str | None = None
    daten: dict[str, Any]
    interaktionen: list[Any] = []
    bearbeitbar: bool = False
    eigen: bool = False


class BildNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    titel: Titel
    typ: GalerieTyp = GalerieTyp.wimmelbild
    thema: str | None = None


class BildAenderung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    titel: Titel | None = None
    typ: GalerieTyp | None = None
    thema: str | None = None
    daten: dict[str, Any] | None = None


class ThemaAus(BaseModel):
    id: str
    titel: str
    icon: str | None
    eltern_id: str | None


def _aus(db: Session, b: GalerieBild, ctx: Anfrager) -> BildAus:
    thema = db.get(Thema, b.thema) if b.thema else None
    return BildAus(
        id=b.id,
        titel=b.titel,
        typ=b.typ,
        thema=b.thema,
        thema_titel=thema.titel if thema else None,
        daten=b.daten,
        interaktionen=b.interaktionen or [],
        bearbeitbar=besitz.darf_aendern(b.besitzer, ctx),
        eigen=b.besitzer is not None and b.besitzer == ctx.nutzer.kennung,
    )


@router.get("/themen", response_model=list[ThemaAus])
def themen(db: DB):
    """Themen zur Auswahl (aus data/themes.yaml)."""
    return [
        ThemaAus(id=t.id, titel=t.titel, icon=t.icon, eltern_id=t.eltern_id)
        for t in db.scalars(select(Thema).order_by(Thema.eltern_id.is_not(None), Thema.reihenfolge))
    ]


@router.get("", response_model=list[BildAus])
def liste(db: DB, ctx: Anfrager):
    gefragt = select(GalerieBild).where(besitz.sichtbar(GalerieBild.besitzer, ctx)).order_by(GalerieBild.titel)
    return [_aus(db, b, ctx) for b in db.scalars(gefragt)]


@router.get("/{bild_id}", response_model=BildAus)
def lesen(bild_id: str, db: DB, request: Request, ctx: Anfrager):
    b = db.get(GalerieBild, bild_id)
    if b is None or not besitz.darf_sehen(b.besitzer, ctx):
        return problem(404, NICHT_DA, request.url.path)
    return _aus(db, b, ctx)


def _thema_pruefen(db: Session, thema: str | None, request: Request):
    if thema and db.get(Thema, thema) is None:
        return problem(422, "Dieses Thema gibt es nicht.", request.url.path)
    return None


@router.post("", response_model=BildAus, status_code=201)
def anlegen(eingabe: BildNeu, db: DB, ctx: Anfrager, request: Request):
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht im Kindermodus nicht.", request.url.path)
    if fehler := _thema_pruefen(db, eingabe.thema, request):
        return fehler
    basis = vorlagen.slug(eingabe.titel)
    bild_id, i = basis, 2
    while db.get(GalerieBild, bild_id) is not None:
        bild_id, i = f"{basis}-{i}", i + 1
    bild = GalerieBild(
        id=bild_id, titel=eingabe.titel, typ=eingabe.typ, thema=eingabe.thema, daten=vorlagen.leere_seite(bild_id)
    )
    bild.besitzer = besitz.besitzer_fuer_neues(ctx)
    db.add(bild)
    db.commit()
    return _aus(db, bild, ctx)


@router.patch("/{bild_id}", response_model=BildAus)
def aendern(bild_id: str, eingabe: BildAenderung, db: DB, ctx: Anfrager, request: Request):
    bild = db.get(GalerieBild, bild_id)
    if bild is None or not besitz.darf_sehen(bild.besitzer, ctx):
        return problem(404, NICHT_DA, request.url.path)
    if not besitz.darf_aendern(bild.besitzer, ctx):
        return problem(403, "Dieses Bild darfst du nicht ändern.", request.url.path)
    werte = eingabe.model_dump(exclude_unset=True)
    if "thema" in werte and (fehler := _thema_pruefen(db, werte["thema"], request)):
        return fehler
    if "daten" in werte:
        try:
            vorlagen._pruefen(1, bild.titel, werte["daten"])
        except vorlagen.VorlagenFehler as exc:
            return problem(exc.status, exc.meldung, request.url.path)
    for k, v in werte.items():
        setattr(bild, k, v)
    db.commit()
    return _aus(db, bild, ctx)


@router.delete("/{bild_id}", status_code=204)
def loeschen(bild_id: str, db: DB, ctx: Anfrager, request: Request):
    bild = db.get(GalerieBild, bild_id)
    if bild is None or not besitz.darf_sehen(bild.besitzer, ctx):
        return problem(404, NICHT_DA, request.url.path)
    if not besitz.darf_aendern(bild.besitzer, ctx):
        return problem(403, "Dieses Bild darfst du nicht löschen.", request.url.path)
    db.delete(bild)
    db.commit()
    return Response(status_code=204)
