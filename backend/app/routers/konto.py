"""Mein Konto und Benutzerverwaltung (WP-24/25, docs/03 Nr. 146)."""

from datetime import datetime
from typing import Annotated

from fastapi import APIRouter, Depends, Query, Request
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field, field_validator
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_session
from ..models.nutzer import BuchungsArt, CreditBuchung, Nutzer, NutzerRolle
from ..problems import problem
from ..rollen import Admin, Anfrager, Kontext, Rolle
from ..services import konten

router = APIRouter(tags=["konto"])
DB = Annotated[Session, Depends(get_session)]


class _Aus(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class NutzerAus(_Aus):
    id: int
    kennung: str
    name: str
    email: str | None
    rolle: NutzerRolle
    aktiv: bool
    erstellt_am: datetime
    letzter_login: datetime | None
    credits: int = 0


class MeAus(NutzerAus):
    """Eigenes Konto; ``geltende_rolle`` ist die Rolle dieser Anfrage (z. B. Kind im Kindermodus)."""

    geltende_rolle: Rolle
    modus: str
    konto_url: str


class BuchungAus(_Aus):
    id: int
    betrag: int
    art: BuchungsArt
    grund: str
    saldo_danach: int
    erstellt_am: datetime


class CreditsAus(BaseModel):
    saldo: int
    buchungen: list[BuchungAus]


class MeAenderung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str = Field(min_length=1, max_length=80)

    @field_validator("name")
    @classmethod
    def _ohne_rand(cls, v: str) -> str:
        return v.strip() or "?"


class NutzerNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    kennung: str = Field(min_length=1, max_length=120, pattern=r"^[A-Za-z0-9][A-Za-z0-9._@+-]*$")
    name: str = Field(default="", max_length=80)
    email: str | None = Field(default=None, max_length=254, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    rolle: NutzerRolle = NutzerRolle.eltern


class NutzerAenderung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str | None = Field(default=None, min_length=1, max_length=80)
    rolle: NutzerRolle | None = None
    aktiv: bool | None = None


class CreditBuchungNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    betrag: int = Field(ge=-100_000, le=100_000)
    grund: str = Field(min_length=1, max_length=200)


def _nutzer_aus(n: Nutzer) -> NutzerAus:
    aus = NutzerAus.model_validate(n)
    aus.credits = n.konto.saldo if n.konto else 0
    return aus


def _credits(db: Session, n: Nutzer, limit: int) -> CreditsAus:
    zeilen = db.scalars(
        select(CreditBuchung).where(CreditBuchung.nutzer_id == n.id).order_by(CreditBuchung.id.desc()).limit(limit)
    )
    return CreditsAus(saldo=n.konto.saldo if n.konto else 0, buchungen=[BuchungAus.model_validate(b) for b in zeilen])


# ------------------------------------------------------------------ Mein Konto


@router.get("/me", response_model=MeAus)
def me(ctx: Anfrager):
    s = get_settings()
    aus = MeAus(
        **_nutzer_aus(ctx.nutzer).model_dump(),
        geltende_rolle=ctx.rolle,
        modus=s.auth_modus,
        konto_url=s.auth_konto_url,
    )
    return aus


@router.patch("/me", response_model=MeAus)
def me_aendern(eingabe: MeAenderung, ctx: Anfrager, db: DB):
    """Anzeigename selbst ändern. Passwort und E-Mail verwaltet Authelia."""
    ctx.nutzer.name = eingabe.name
    db.commit()
    return me(ctx)


@router.get("/me/credits", response_model=CreditsAus)
def me_credits(ctx: Anfrager, db: DB, limit: Annotated[int, Query(ge=1, le=200)] = 50):
    return _credits(db, ctx.nutzer, limit)


# ------------------------------------------------------------------ Benutzerverwaltung (Admin)


def _nutzer(db: Session, nutzer_id: int) -> Nutzer | None:
    return db.get(Nutzer, nutzer_id)


def _gibt_es_nicht(request: Request) -> JSONResponse:
    return problem(404, "Diesen Benutzer gibt es nicht.", request.url.path)


@router.get("/admin/nutzer", response_model=list[NutzerAus])
def nutzer_liste(db: DB, _: Admin, suche: Annotated[str | None, Query(max_length=100)] = None):
    abfrage = select(Nutzer).order_by(Nutzer.kennung)
    if suche:
        muster = f"%{suche.lower()}%"
        abfrage = abfrage.where(Nutzer.kennung.ilike(muster) | Nutzer.name.ilike(muster) | Nutzer.email.ilike(muster))
    return [_nutzer_aus(n) for n in db.scalars(abfrage)]


@router.post("/admin/nutzer", response_model=NutzerAus, status_code=201)
def nutzer_neu(eingabe: NutzerNeu, db: DB, _: Admin, request: Request):
    """Benutzer vorab anlegen (mit Rolle); sonst entsteht er beim ersten Login."""
    if db.scalar(select(Nutzer).where(Nutzer.kennung == eingabe.kennung)):
        return problem(409, "Diesen Anmeldenamen gibt es schon.", request.url.path)
    n = konten.nutzer_anlegen(db, eingabe.kennung, eingabe.name, eingabe.email, eingabe.rolle)
    db.commit()
    return _nutzer_aus(n)


@router.patch("/admin/nutzer/{nutzer_id}", response_model=NutzerAus)
def nutzer_aendern(nutzer_id: int, eingabe: NutzerAenderung, db: DB, ctx: Anfrager, _: Admin, request: Request):
    n = _nutzer(db, nutzer_id)
    if n is None:
        return _gibt_es_nicht(request)
    aenderung = eingabe.model_dump(exclude_unset=True)
    if n.id == ctx.nutzer.id and (
        aenderung.get("aktiv") is False or aenderung.get("rolle", n.rolle) != NutzerRolle.admin
    ):
        return problem(409, "Du kannst dir selbst nicht die Admin-Rechte nehmen oder dich sperren.", request.url.path)
    for feld, wert in aenderung.items():
        setattr(n, feld, wert)
    db.commit()
    return _nutzer_aus(n)


@router.get("/admin/nutzer/{nutzer_id}/credits", response_model=CreditsAus)
def nutzer_credits(nutzer_id: int, db: DB, _: Admin, request: Request, limit: Annotated[int, Query(ge=1, le=200)] = 50):
    n = _nutzer(db, nutzer_id)
    return _credits(db, n, limit) if n else _gibt_es_nicht(request)


@router.post("/admin/nutzer/{nutzer_id}/credits", response_model=CreditsAus, status_code=201)
def nutzer_credits_buchen(nutzer_id: int, eingabe: CreditBuchungNeu, db: DB, ctx: Anfrager, _: Admin, request: Request):
    n = _nutzer(db, nutzer_id)
    if n is None:
        return _gibt_es_nicht(request)
    if eingabe.betrag == 0:
        return problem(422, "Der Betrag darf nicht 0 sein.", request.url.path)
    try:
        konten.buchen(
            db,
            n,
            eingabe.betrag,
            BuchungsArt.gutschrift if eingabe.betrag > 0 else BuchungsArt.abzug,
            eingabe.grund,
            von=ctx.nutzer,
        )
    except konten.KontoFehler as exc:
        db.rollback()
        return problem(exc.status, exc.meldung, request.url.path)
    db.commit()
    return _credits(db, n, 50)


__all__ = ["Kontext", "router"]
