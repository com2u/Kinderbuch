"""Benutzer und Credit-Konto (WP-24/25, docs/03 Nr. 146): Identität von Authelia, Rolle und Credits hier."""

from datetime import datetime
from enum import StrEnum

from sqlalchemy import Boolean, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..db import Base
from .typen import Zeit, aufzaehlung, jetzt


class NutzerRolle(StrEnum):
    admin = "admin"
    eltern = "eltern"
    benutzer = "benutzer"


class BuchungsArt(StrEnum):
    start = "start"
    gutschrift = "gutschrift"
    abzug = "abzug"
    kauf = "kauf"
    verbrauch = "verbrauch"


class Nutzer(Base):
    __tablename__ = "nutzer"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    # Anmeldename aus Authelia (Remote-User); im Entwicklungsmodus „dev-<rolle>“
    kennung: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    name: Mapped[str] = mapped_column(Text, default="")
    email: Mapped[str | None] = mapped_column(String(254))
    rolle: Mapped[NutzerRolle] = mapped_column(aufzaehlung(NutzerRolle, "nutzer_rolle"), default=NutzerRolle.eltern)
    aktiv: Mapped[bool] = mapped_column(Boolean, default=True)
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)
    letzter_login: Mapped[datetime | None] = mapped_column(Zeit)

    konto: Mapped["CreditKonto"] = relationship(back_populates="nutzer", uselist=False, cascade="all, delete-orphan")


class CreditKonto(Base):
    __tablename__ = "credit_konto"

    nutzer_id: Mapped[int] = mapped_column(ForeignKey("nutzer.id", ondelete="CASCADE"), primary_key=True)
    saldo: Mapped[int] = mapped_column(Integer, default=0)

    nutzer: Mapped[Nutzer] = relationship(back_populates="konto")


class CreditBuchung(Base):
    __tablename__ = "credit_buchung"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    nutzer_id: Mapped[int] = mapped_column(ForeignKey("nutzer.id", ondelete="CASCADE"), index=True)
    betrag: Mapped[int] = mapped_column(Integer)
    art: Mapped[BuchungsArt] = mapped_column(aufzaehlung(BuchungsArt, "buchungs_art"))
    grund: Mapped[str] = mapped_column(String(200), default="")
    bezug: Mapped[str | None] = mapped_column(Text)
    saldo_danach: Mapped[int] = mapped_column(Integer)
    # wer gebucht hat (Admin); leer bei automatischen Buchungen
    von_nutzer_id: Mapped[int | None] = mapped_column(ForeignKey("nutzer.id", ondelete="SET NULL"))
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)
