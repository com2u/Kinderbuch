"""Projekt (Eltern-Ausgabe), ExportJob, TeilenLink (specs/02 §2). Nutzer folgen in Phase 6."""

import secrets
from datetime import datetime
from typing import Any

from sqlalchemy import Boolean, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..db import Base
from .typen import ExportArt, JobStatus, Json, ProjektStatus, Zeit, aufzaehlung, jetzt
from .vorlage import VorlagenVersion


class Projekt(Base):
    __tablename__ = "projekt"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    # nicht erratbarer Schlüssel (≥ 128 Bit), über den der Browser sein Projekt findet – bis zum Login (Phase 6)
    zugang: Mapped[str] = mapped_column(String(64), unique=True, default=lambda: secrets.token_urlsafe(24))
    nutzer_id: Mapped[str | None] = mapped_column(String(120), index=True)  # Kennung des Kontos (docs/03 Nr. 151)
    vorlagen_version_id: Mapped[int] = mapped_column(ForeignKey("vorlagen_version.id", ondelete="RESTRICT"), index=True)
    personalisierung: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)  # P, specs/02 §3
    aenderungen: Mapped[list[Any]] = mapped_column(Json, default=list)  # JSON-Patch gegenüber der Vorlage
    titelbild: Mapped[str | None] = mapped_column(Text)
    zuletzt_geoeffnet: Mapped[datetime | None] = mapped_column(Zeit)
    status: Mapped[ProjektStatus] = mapped_column(
        aufzaehlung(ProjektStatus, "projekt_status"), default=ProjektStatus.aktiv
    )
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)

    vorlagen_version: Mapped[VorlagenVersion] = relationship()
    exporte: Mapped[list["ExportJob"]] = relationship(back_populates="projekt", cascade="all, delete-orphan")


class ExportJob(Base):
    __tablename__ = "export_job"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    projekt_id: Mapped[int] = mapped_column(ForeignKey("projekt.id", ondelete="CASCADE"), index=True)
    art: Mapped[ExportArt] = mapped_column(aufzaehlung(ExportArt, "export_art"))
    optionen: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    status: Mapped[JobStatus] = mapped_column(aufzaehlung(JobStatus, "job_status"), default=JobStatus.wartend)
    fortschritt: Mapped[float] = mapped_column(Float, default=0.0)
    datei: Mapped[str | None] = mapped_column(Text)
    credits: Mapped[int] = mapped_column(Integer, default=0)
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)

    projekt: Mapped[Projekt] = relationship(back_populates="exporte")


class TeilenLink(Base):
    __tablename__ = "teilen_link"

    token: Mapped[str] = mapped_column(String(64), primary_key=True)  # nicht erratbar
    projekt_id: Mapped[int] = mapped_column(ForeignKey("projekt.id", ondelete="CASCADE"), index=True)
    export_id: Mapped[int | None] = mapped_column(ForeignKey("export_job.id", ondelete="SET NULL"))
    ablauf: Mapped[datetime | None] = mapped_column(Zeit)
    aufrufe: Mapped[int] = mapped_column(Integer, default=0)
    aktiv: Mapped[bool] = mapped_column(Boolean, default=True)
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)


class Familie(Base):
    """Zentrales Familienprofil für alle Geschichten (docs/03 Nr. 98). Bis zum Login über den Zugangsschlüssel."""

    __tablename__ = "familie"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    zugang: Mapped[str] = mapped_column(String(64), unique=True, default=lambda: secrets.token_urlsafe(24))
    besitzer: Mapped[str | None] = mapped_column(String(120), unique=True, index=True)  # Kennung des Kontos, Nr. 151
    personalisierung: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)
