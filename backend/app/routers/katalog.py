"""Katalog-API (WP-04): Katalog-Objekte, Versionen, Varianten, Upload mit SVG-Prüfung, Auslieferung mit CSP."""

import json
from typing import Annotated, Any

from fastapi import APIRouter, Depends, File, Form, Query, Request, UploadFile
from fastapi.responses import JSONResponse, Response
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_session
from ..models import KatalogObjekt, ObjektVersion, Variante
from ..models.typen import Kategorie, ObjektStatus
from ..problems import problem
from ..rollen import Admin, Anfrager, Rolle
from ..schemas.katalog import (
    ObjektAenderung,
    ObjektAus,
    ObjektKurz,
    ObjektNeu,
    VarianteAus,
    VersionAus,
    VersionNeu,
)
from ..services import besitz
from ..services import katalog as svc
from ..services.svg_pruefung import MAX_ROH_BYTES, pruefe_svg

router = APIRouter(prefix="/katalog", tags=["katalog"])
DB = Annotated[Session, Depends(get_session)]

# specs/10 §4: fremde SVGs nur mit strenger CSP ausliefern
SVG_HEADER = {
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
    "X-Content-Type-Options": "nosniff",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Cache-Control": "public, max-age=3600",
}


def _fehler(exc: svc.KatalogFehler, request: Request) -> JSONResponse:
    extra = {"pruefbericht": exc.bericht.als_dict()} if exc.bericht else {}
    return problem(exc.status, exc.meldung, request.url.path, **extra)


def _objekt(db: Session, objekt_id: str, ctx: Anfrager | None = None, schreiben: bool = False) -> KatalogObjekt:
    """Mit `ctx`: fremde Objekte sind nicht da (404); zum Schreiben nur eigene, Allgemeines nur der Admin (Nr. 151)."""
    objekt = db.get(KatalogObjekt, objekt_id)
    if objekt is None or (ctx is not None and not besitz.darf_sehen(objekt.besitzer, ctx)):
        raise svc.KatalogFehler(404, "Dieses Katalog-Objekt gibt es nicht.")
    if schreiben and ctx is not None and not besitz.darf_aendern(objekt.besitzer, ctx):
        raise svc.KatalogFehler(403, "Dieses Objekt darfst du nicht ändern.")
    return objekt


def _version(db: Session, version_id: int, ctx: Anfrager | None = None, schreiben: bool = False) -> ObjektVersion:
    version = db.get(ObjektVersion, version_id)
    if version is None:
        raise svc.KatalogFehler(404, "Diese Version gibt es nicht.")
    if ctx is not None:
        _objekt(db, version.objekt_id, ctx, schreiben)
    return version


def _variante_aus(v: Variante) -> VarianteAus:
    aus = VarianteAus.model_validate(v)
    aus.url = f"/api/katalog/varianten/{v.id}.svg"
    return aus


def _version_aus(v: ObjektVersion) -> VersionAus:
    aus = VersionAus.model_validate(v, from_attributes=True)
    aus.varianten = [_variante_aus(x) for x in v.varianten]
    return aus


def _objekt_aus(o: KatalogObjekt) -> ObjektAus:
    aus = ObjektAus.model_validate(o, from_attributes=True)
    aus.versionen = [_version_aus(v) for v in o.versionen]
    return aus


async def _datei_lesen(datei: UploadFile) -> bytes:
    daten = await datei.read(MAX_ROH_BYTES + 1)
    return daten


def _schluessel_aus_text(text: str) -> Any:
    try:
        return json.loads(text or "{}")
    except json.JSONDecodeError:
        raise svc.KatalogFehler(422, "Der Varianten-Schlüssel ist kein gültiges JSON.") from None


# ------------------------------------------------------------------ Objekte


@router.get("/objekte", response_model=list[ObjektKurz])
def objekte_liste(
    db: DB,
    ctx: Anfrager,
    kategorie: Kategorie | None = None,
    status: ObjektStatus | None = None,
    suche: Annotated[str | None, Query(max_length=100)] = None,
    wunsch: bool | None = None,
    geschichte: Annotated[str | None, Query(max_length=120)] = None,
    alle: bool = False,
):
    """Standard: nur der allgemeine Katalog. `geschichte`: dazu die Objekte dieser Geschichte; `alle`: Verwaltung."""
    abfrage = select(KatalogObjekt).where(besitz.sichtbar(KatalogObjekt.besitzer, ctx)).order_by(KatalogObjekt.id)
    if not alle:
        bereich = KatalogObjekt.geschichte_id.is_(None)
        if geschichte:
            bereich = bereich | (KatalogObjekt.geschichte_id == geschichte)
        abfrage = abfrage.where(bereich)
    if kategorie:
        abfrage = abfrage.where(KatalogObjekt.kategorie == kategorie)
    if status:
        abfrage = abfrage.where(KatalogObjekt.status == status)
    if suche:
        muster = f"%{suche.lower()}%"
        abfrage = abfrage.where(KatalogObjekt.id.like(muster) | KatalogObjekt.name.ilike(muster))
    objekte = list(db.scalars(abfrage))
    if wunsch is not None:
        objekte = [o for o in objekte if o.wunsch == wunsch]
    return objekte


class ObjektEigenschaften(BaseModel):
    objekt: str
    name: str
    eigenschaften: list[dict[str, Any]]


@router.get("/eigenschaften", response_model=list[ObjektEigenschaften])
def eigenschaften_liste(db: DB):
    """Personalisierbare Eigenschaften aller Objekte (für die Karten beim Personalisieren, Paket D)."""
    return [
        ObjektEigenschaften(objekt=o.id, name=o.name, eigenschaften=list(o.eigenschaften or []))
        for o in db.scalars(select(KatalogObjekt).order_by(KatalogObjekt.id))
        if o.eigenschaften and o.status != ObjektStatus.gesperrt
    ]


@router.post("/objekte", response_model=ObjektAus, status_code=201)
def objekt_anlegen(eingabe: ObjektNeu, db: DB, ctx: Anfrager, request: Request):
    if ctx.rolle == Rolle.kind:
        return problem(403, "Das geht im Kindermodus nicht.", request.url.path)
    if db.get(KatalogObjekt, eingabe.id):
        return problem(409, "Ein Katalog-Objekt mit dieser Kennung gibt es schon.", request.url.path)
    objekt = KatalogObjekt(**eingabe.model_dump())
    objekt.besitzer = besitz.besitzer_fuer_neues(ctx)
    db.add(objekt)
    db.commit()
    return _objekt_aus(objekt)


@router.get("/objekte/{objekt_id}", response_model=ObjektAus)
def objekt_lesen(objekt_id: str, db: DB, request: Request, ctx: Anfrager):
    try:
        return _objekt_aus(_objekt(db, objekt_id, ctx))
    except svc.KatalogFehler as exc:
        return _fehler(exc, request)


@router.patch("/objekte/{objekt_id}", response_model=ObjektAus)
def objekt_aendern(objekt_id: str, eingabe: ObjektAenderung, db: DB, ctx: Anfrager, request: Request):
    try:
        objekt = _objekt(db, objekt_id, ctx, schreiben=True)
    except svc.KatalogFehler as exc:
        return _fehler(exc, request)
    werte = eingabe.model_dump(exclude_unset=True)
    if werte.pop("allgemein", None):  # „Für alle freigeben“ (Konto → allgemein): nur der Admin
        if ctx.rolle != Rolle.admin:
            return problem(403, "Für alle freigeben darf nur der Admin.", request.url.path)
        objekt.besitzer = None
    for feld, wert in werte.items():
        setattr(objekt, feld, wert)
    db.commit()
    return _objekt_aus(objekt)


@router.delete("/objekte/{objekt_id}", status_code=204)
def objekt_loeschen(objekt_id: str, db: DB, ctx: Anfrager, request: Request):
    try:
        svc.objekt_loeschen(db, _objekt(db, objekt_id, ctx, schreiben=True))
    except svc.KatalogFehler as exc:
        db.rollback()
        return _fehler(exc, request)
    db.commit()
    return Response(status_code=204)


# ------------------------------------------------------------------ Versionen und Varianten


@router.post("/objekte/{objekt_id}/versionen", response_model=VersionAus, status_code=201)
def version_anlegen(objekt_id: str, eingabe: VersionNeu, db: DB, ctx: Anfrager, request: Request):
    try:
        objekt = _objekt(db, objekt_id, ctx, schreiben=True)
    except svc.KatalogFehler as exc:
        return _fehler(exc, request)
    version = svc.neue_version(db, objekt, **eingabe.model_dump())
    db.commit()
    return _version_aus(version)


@router.post("/versionen/{version_id}/varianten", response_model=VarianteAus, status_code=201)
async def variante_hochladen(
    version_id: int,
    db: DB,
    ctx: Anfrager,
    request: Request,
    datei: Annotated[UploadFile, File(description="SVG-Datei")],
    schluessel: Annotated[str, Form(description='Varianten-Schlüssel als JSON, z. B. {"n": 5}')] = "{}",
):
    try:
        version = _version(db, version_id, ctx, schreiben=True)
        variante = svc.variante_hinzufuegen(db, version, _schluessel_aus_text(schluessel), await _datei_lesen(datei))
    except svc.KatalogFehler as exc:
        db.rollback()
        return _fehler(exc, request)
    db.commit()
    return _variante_aus(variante)


@router.post("/versionen/{version_id}/freigabe", response_model=VersionAus)
def version_freigeben(version_id: int, db: DB, ctx: Anfrager, request: Request):
    try:
        version = _version(db, version_id, ctx, schreiben=True)
        svc.freigeben(version)
    except svc.KatalogFehler as exc:
        return _fehler(exc, request)
    db.commit()
    return _version_aus(version)


@router.post("/versionen/{version_id}/ablehnung", response_model=VersionAus)
def version_ablehnen(version_id: int, db: DB, ctx: Anfrager, request: Request):
    try:
        version = _version(db, version_id, ctx, schreiben=True)
        svc.ablehnen(version)
    except svc.KatalogFehler as exc:
        return _fehler(exc, request)
    db.commit()
    return _version_aus(version)


@router.post("/pruefung")
async def svg_pruefen(
    _: Admin,
    datei: Annotated[UploadFile, File(description="SVG-Datei")],
    kategorie: Annotated[Kategorie, Form()] = Kategorie.dinge,
):
    """Prüft ein SVG, ohne es zu speichern (Vorschau für Editor und KI)."""
    ergebnis = pruefe_svg(await _datei_lesen(datei), svc.grenze(kategorie))
    return ergebnis.bericht.als_dict()


# ------------------------------------------------------------------ Auslieferung


def _svg_antwort(variante: Variante, request: Request) -> Response:
    pfad = svc.datei_pfad(variante)
    if not pfad.is_file():
        return problem(404, "Die Grafik-Datei fehlt.", request.url.path)
    etag = '"' + pfad.stem + '"'
    if request.headers.get("if-none-match") == etag:
        return Response(status_code=304, headers={**SVG_HEADER, "ETag": etag})
    return Response(pfad.read_bytes(), media_type="image/svg+xml; charset=utf-8", headers={**SVG_HEADER, "ETag": etag})


@router.get("/varianten/{variante_id}.svg", response_class=Response)
def variante_svg(variante_id: int, db: DB, request: Request, ctx: Anfrager):
    variante = db.get(Variante, variante_id)
    if variante is not None and not besitz.darf_sehen(variante.version.objekt.besitzer, ctx):
        variante = None
    if variante is None:
        return problem(404, "Diese Grafik gibt es nicht.", request.url.path)
    return _svg_antwort(variante, request)


@router.get("/objekte/{objekt_id}/svg", response_class=Response)
def objekt_svg(
    objekt_id: str,
    db: DB,
    request: Request,
    ctx: Anfrager,
    version: str = "neueste",
    schluessel: Annotated[str, Query(description='Varianten-Schlüssel als JSON, z. B. {"n": 5}')] = "{}",
):
    """Grafik eines Objekts: standardmäßig die neueste freigegebene Version (specs/06 §7)."""
    try:
        objekt = _objekt(db, objekt_id, ctx)
        werte = _schluessel_aus_text(schluessel)
        if not isinstance(werte, dict):
            raise svc.KatalogFehler(422, "Der Varianten-Schlüssel muss ein Objekt sein.")
        variante = svc.variante_finden(objekt, version, werte)
    except svc.KatalogFehler as exc:
        return _fehler(exc, request)
    return _svg_antwort(variante, request)


# ------------------------------------------------------------------ für den Render-Kern (Mischform, docs/03 Nr. 109)


class ZeichenVariante(BaseModel):
    schluessel: dict[str, Any]
    url: str
    breite: float | None
    hoehe: float | None
    ursprung: dict[str, Any]


class ZeichenObjekt(BaseModel):
    objekt: str
    version: int
    varianten: list[ZeichenVariante]


@router.get("/zeichnen", response_model=list[ZeichenObjekt])
def zeichnen(db: DB, ctx: Anfrager):
    """Alle Objekte mit freigegebener SVG-Version: Diese zeichnet die App statt der Platzhaltergrafik."""
    aus = []
    gefragt = select(KatalogObjekt).where(besitz.sichtbar(KatalogObjekt.besitzer, ctx)).order_by(KatalogObjekt.id)
    for objekt in db.scalars(gefragt):
        if objekt.status == ObjektStatus.gesperrt:
            continue
        version = svc.neueste_freigegebene(objekt)
        if version is None or not version.varianten:
            continue
        aus.append(
            ZeichenObjekt(
                objekt=objekt.id,
                version=version.nr,
                varianten=[
                    ZeichenVariante(
                        schluessel=v.schluessel,
                        url=f"/api/katalog/varianten/{v.id}.svg",
                        breite=v.breite,
                        hoehe=v.hoehe,
                        ursprung=v.ursprung,
                    )
                    for v in version.varianten
                ],
            )
        )
    return aus
