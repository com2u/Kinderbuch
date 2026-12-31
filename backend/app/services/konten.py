"""Benutzer und Credits (WP-24/25, docs/03 Nr. 146): Anlegen beim ersten Login, Rollen aus Gruppen, Buchungen."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..models.nutzer import BuchungsArt, CreditBuchung, CreditKonto, Nutzer, NutzerRolle
from ..models.typen import jetzt


class KontoFehler(Exception):
    def __init__(self, status: int, meldung: str):
        super().__init__(meldung)
        self.status = status
        self.meldung = meldung


def rolle_aus_gruppen(gruppen: list[str]) -> NutzerRolle:
    s = get_settings()
    vorhanden = {g.strip().lower() for g in gruppen if g.strip()}
    if s.auth_gruppe_admin.lower() in vorhanden:
        return NutzerRolle.admin
    if s.auth_gruppe_eltern.lower() in vorhanden:
        return NutzerRolle.eltern
    if s.auth_gruppe_benutzer.lower() in vorhanden:
        return NutzerRolle.benutzer
    try:
        return NutzerRolle(s.auth_standard_rolle)
    except ValueError:
        return NutzerRolle.eltern


def buchen(
    db: Session,
    nutzer: Nutzer,
    betrag: int,
    art: BuchungsArt,
    grund: str = "",
    bezug: str | None = None,
    von: Nutzer | None = None,
) -> CreditBuchung:
    """Bucht auf das Konto. Das Guthaben darf nie unter 0 fallen."""
    if betrag == 0:
        raise KontoFehler(422, "Der Betrag darf nicht 0 sein.")
    konto = nutzer.konto
    if konto is None:
        konto = CreditKonto(nutzer=nutzer, saldo=0)
        db.add(konto)
    if konto.saldo + betrag < 0:
        raise KontoFehler(402, "Das Guthaben reicht dafür nicht aus.")
    konto.saldo += betrag
    buchung = CreditBuchung(
        nutzer_id=nutzer.id,
        betrag=betrag,
        art=art,
        grund=grund[:200],
        bezug=bezug,
        saldo_danach=konto.saldo,
        von_nutzer_id=von.id if von else None,
    )
    db.add(buchung)
    return buchung


def nutzer_anlegen(
    db: Session, kennung: str, name: str = "", email: str | None = None, rolle: NutzerRolle = NutzerRolle.eltern
) -> Nutzer:
    nutzer = Nutzer(kennung=kennung, name=name or kennung, email=email, rolle=rolle)
    nutzer.konto = CreditKonto(saldo=0)
    db.add(nutzer)
    db.flush()
    start = get_settings().credits_start
    if start > 0:
        buchen(db, nutzer, start, BuchungsArt.start, "Startguthaben")
    return nutzer


def anmelden(
    db: Session,
    kennung: str,
    name: str,
    email: str | None,
    gruppen: list[str],
    rolle_vorgabe: NutzerRolle | None = None,
) -> Nutzer:
    """Holt den Benutzer oder legt ihn beim ersten Login an. Die Authelia-Admin-Gruppe gilt immer.

    Geschrieben wird nur bei Änderungen (und höchstens alle 10 Minuten für „letzter Login“), nicht bei jeder Anfrage.
    """
    nutzer = db.scalar(select(Nutzer).where(Nutzer.kennung == kennung))
    aus_gruppen = rolle_vorgabe or rolle_aus_gruppen(gruppen)
    geaendert = False
    if nutzer is None:
        nutzer = nutzer_anlegen(db, kennung, name, email, aus_gruppen)
        geaendert = True
    else:
        if aus_gruppen == NutzerRolle.admin and nutzer.rolle != NutzerRolle.admin:
            nutzer.rolle, geaendert = NutzerRolle.admin, True
        if email and not nutzer.email:
            nutzer.email, geaendert = email, True
        if name and not nutzer.name:
            nutzer.name, geaendert = name, True
    zuletzt = nutzer.letzter_login
    if zuletzt is not None and zuletzt.tzinfo is None:
        zuletzt = zuletzt.replace(tzinfo=jetzt().tzinfo)
    if zuletzt is None or (jetzt() - zuletzt).total_seconds() > 600:
        nutzer.letzter_login, geaendert = jetzt(), True
    if geaendert:
        db.commit()
    return nutzer
