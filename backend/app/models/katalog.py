"""Objektkatalog: KatalogObjekt (Identität) → ObjektVersion → Variante (SVG) (specs/02 §2, specs/03)."""

import json
from datetime import datetime
from typing import Any

from sqlalchemy import ForeignKey, Integer, String, Text, UniqueConstraint, event
from sqlalchemy.orm import Mapped, mapped_column, relationship

from ..db import Base
from .typen import (
    Json,
    Kategorie,
    ObjektStatus,
    ObjektVersionStatus,
    Quelle,
    Zeit,
    aufzaehlung,
    jetzt,
)


class KatalogObjekt(Base):
    __tablename__ = "katalog_objekt"

    id: Mapped[str] = mapped_column(String(120), primary_key=True)  # z. B. „haustier.hund“, „kuchen“
    name: Mapped[str] = mapped_column(Text)
    kategorie: Mapped[Kategorie] = mapped_column(aufzaehlung(Kategorie, "kategorie"))
    charakterbogen: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    varianten_achsen: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    platzhalter: Mapped[str | None] = mapped_column(Text)
    freigabe: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    # personalisierbare Eigenschaften (docs/03 Nr. 115): [{schluessel, titel, typ, werte, ziel, feld|achse}]
    eigenschaften: Mapped[list[Any]] = mapped_column(Json, default=list)
    # Bereich (docs/03 Nr. 143): leer = allgemeiner Katalog; sonst nur in dieser Geschichte verfügbar
    geschichte_id: Mapped[str | None] = mapped_column(String(120), index=True)
    besitzer: Mapped[str | None] = mapped_column(String(120), index=True)  # Kennung des Kontos; leer = allgemein
    abgeleitet_von: Mapped[str | None] = mapped_column(ForeignKey("katalog_objekt.id", ondelete="SET NULL"))
    status: Mapped[ObjektStatus] = mapped_column(
        aufzaehlung(ObjektStatus, "objekt_status"), default=ObjektStatus.entwurf
    )
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)

    versionen: Mapped[list["ObjektVersion"]] = relationship(
        back_populates="objekt", order_by="ObjektVersion.nr", cascade="all, delete-orphan"
    )

    @property
    def wunsch(self) -> bool:
        """Beim Personalisieren als Wunsch/Geschenk wählbar (Kennzeichen im Charakterbogen, docs/03 Nr. 131)."""
        return bool((self.charakterbogen or {}).get("wunsch"))

    @property
    def wunsch_ein(self) -> str | None:
        """So heißt der Wunsch im Text, z. B. „ein Drachen“ (Charakterbogen „ein“)."""
        ein = (self.charakterbogen or {}).get("ein")
        return str(ein) if ein else None


class ObjektVersion(Base):
    __tablename__ = "objekt_version"
    __table_args__ = (UniqueConstraint("objekt_id", "nr"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    objekt_id: Mapped[str] = mapped_column(ForeignKey("katalog_objekt.id", ondelete="CASCADE"), index=True)
    nr: Mapped[int] = mapped_column(Integer)
    prompt: Mapped[str] = mapped_column(Text, default="")
    modell: Mapped[str] = mapped_column(String(200), default="")
    quelle: Mapped[Quelle] = mapped_column(aufzaehlung(Quelle, "quelle"))
    vorgaenger_id: Mapped[int | None] = mapped_column(ForeignKey("objekt_version.id", ondelete="SET NULL"))
    pruefbericht: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    status: Mapped[ObjektVersionStatus] = mapped_column(
        aufzaehlung(ObjektVersionStatus, "objekt_version_status"), default=ObjektVersionStatus.entwurf
    )
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)

    objekt: Mapped[KatalogObjekt] = relationship(back_populates="versionen")
    varianten: Mapped[list["Variante"]] = relationship(back_populates="version", cascade="all, delete-orphan")


def schluessel_normiert(schluessel: dict[str, Any]) -> str:
    """Kanonische Textform des Varianten-Schlüssels (sortiert), damit die Eindeutigkeit überall gleich prüfbar ist."""
    return json.dumps(schluessel, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


class Variante(Base):
    """Das konkrete SVG. Version + Schlüssel ist eindeutig."""

    __tablename__ = "variante"
    __table_args__ = (UniqueConstraint("version_id", "schluessel_norm"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    version_id: Mapped[int] = mapped_column(ForeignKey("objekt_version.id", ondelete="CASCADE"), index=True)
    schluessel: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)  # z. B. {"arms": "wave"} oder {"n": 5}
    schluessel_norm: Mapped[str] = mapped_column(String(500))
    svg_datei: Mapped[str] = mapped_column(Text)
    breite: Mapped[float | None]
    hoehe: Mapped[float | None]
    ursprung: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)  # Fußpunkt
    groesse_bytes: Mapped[int] = mapped_column(Integer, default=0)

    version: Mapped[ObjektVersion] = relationship(back_populates="varianten")


@event.listens_for(Variante, "before_insert")
@event.listens_for(Variante, "before_update")
def _schluessel_normieren(_mapper, _conn, variante: Variante) -> None:
    variante.schluessel_norm = schluessel_normiert(variante.schluessel or {})
