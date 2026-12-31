"""Vorlagen: Story → VorlagenVersion → SeitenVersion (specs/02 §2)."""

from datetime import datetime
from typing import Any

from sqlalchemy import ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..db import Base
from .typen import (
    Genre,
    Json,
    SeitenStatus,
    StoryStatus,
    VersionStatus,
    Zeit,
    aufzaehlung,
    jetzt,
)


class Story(Base):
    __tablename__ = "story"

    id: Mapped[str] = mapped_column(String(80), primary_key=True)  # Slug, z. B. „geburtstagsmorgen“
    titel: Mapped[str] = mapped_column(Text)  # darf Platzhalter enthalten
    genre: Mapped[Genre] = mapped_column(aufzaehlung(Genre, "genre"))
    steckbrief: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    status: Mapped[StoryStatus] = mapped_column(aufzaehlung(StoryStatus, "story_status"), default=StoryStatus.entwurf)
    besitzer: Mapped[str | None] = mapped_column(String(120), index=True)  # Kennung des Kontos; leer = allgemein
    aktuelle_version_id: Mapped[int | None] = mapped_column(
        ForeignKey("vorlagen_version.id", use_alter=True, ondelete="SET NULL")
    )
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)

    versionen: Mapped[list["VorlagenVersion"]] = relationship(
        back_populates="story",
        foreign_keys="VorlagenVersion.story_id",
        order_by="VorlagenVersion.nr",
        cascade="all, delete-orphan",
    )
    aktuelle_version: Mapped["VorlagenVersion | None"] = relationship(
        foreign_keys=[aktuelle_version_id], post_update=True
    )


class VorlagenVersion(Base):
    """Unveränderlich, sobald veröffentlicht. Der Admin arbeitet auf der offenen Entwurfsversion."""

    __tablename__ = "vorlagen_version"
    __table_args__ = (UniqueConstraint("story_id", "nr"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    story_id: Mapped[str] = mapped_column(ForeignKey("story.id", ondelete="CASCADE"), index=True)
    nr: Mapped[int] = mapped_column(Integer)
    status: Mapped[VersionStatus] = mapped_column(
        aufzaehlung(VersionStatus, "version_status"), default=VersionStatus.entwurf
    )
    autor: Mapped[str] = mapped_column(String(120), default="admin")
    notiz: Mapped[str] = mapped_column(Text, default="")
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)
    veroeffentlicht_am: Mapped[datetime | None] = mapped_column(Zeit)

    story: Mapped[Story] = relationship(back_populates="versionen", foreign_keys=[story_id])
    seiten: Mapped[list["SeitenVersion"]] = relationship(
        back_populates="vorlagen_version", order_by="SeitenVersion.nr", cascade="all, delete-orphan"
    )


class SeitenVersion(Base):
    __tablename__ = "seiten_version"
    __table_args__ = (UniqueConstraint("vorlagen_version_id", "nr"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    vorlagen_version_id: Mapped[int] = mapped_column(ForeignKey("vorlagen_version.id", ondelete="CASCADE"), index=True)
    nr: Mapped[int] = mapped_column(Integer)
    name: Mapped[str] = mapped_column(Text)
    status: Mapped[SeitenStatus] = mapped_column(aufzaehlung(SeitenStatus, "seiten_status"), default=SeitenStatus.text)
    # Seitenformat (specs/04): schema_version, id, hintergrund, animation, ton, interaktion, objekte[], texte[]
    daten: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)

    vorlagen_version: Mapped[VorlagenVersion] = relationship(back_populates="seiten")
