"""Asset, GalerieBild, KiAufruf (specs/02 §2) und Thema (docs/03 Nr. 51)."""

from datetime import datetime
from typing import Any

from sqlalchemy import Float, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from ..db import Base
from .typen import AssetTyp, GalerieTyp, Json, KiArt, Zeit, aufzaehlung, jetzt


class Asset(Base):
    """Uploads (Foto, ausgemaltes Blatt, Stimme, Musik). Fotos werden nach der Verarbeitung gelöscht (specs/10)."""

    __tablename__ = "asset"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    typ: Mapped[AssetTyp] = mapped_column(aufzaehlung(AssetTyp, "asset_typ"))
    datei: Mapped[str | None] = mapped_column(Text)  # leer, sobald die Datei gelöscht ist
    besitzer: Mapped[str | None] = mapped_column(String(80))
    zweck: Mapped[str] = mapped_column(Text, default="")
    aufbewahren_bis: Mapped[datetime | None] = mapped_column(Zeit)
    einwilligung: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)


class GalerieBild(Base):
    __tablename__ = "galerie_bild"

    id: Mapped[str] = mapped_column(String(120), primary_key=True)
    titel: Mapped[str] = mapped_column(Text)
    typ: Mapped[GalerieTyp] = mapped_column(aufzaehlung(GalerieTyp, "galerie_typ"))
    besitzer: Mapped[str | None] = mapped_column(String(120), index=True)  # Kennung des Kontos; leer = allgemein
    thema: Mapped[str | None] = mapped_column(ForeignKey("thema.id", ondelete="SET NULL"))
    daten: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)  # Seitenformat (specs/04)
    interaktionen: Mapped[list[Any]] = mapped_column(Json, default=list)
    formate: Mapped[list[Any]] = mapped_column(Json, default=list)


class KiAufruf(Base):
    """Protokoll jedes KI-Aufrufs (specs/08 §2)."""

    __tablename__ = "ki_aufruf"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    rolle: Mapped[str] = mapped_column(String(20))
    nutzer: Mapped[str | None] = mapped_column(String(80))
    art: Mapped[KiArt] = mapped_column(aufzaehlung(KiArt, "ki_art"))
    modell: Mapped[str] = mapped_column(String(200))
    prompt: Mapped[str] = mapped_column(Text)
    kontext_hash: Mapped[str | None] = mapped_column(String(64))
    antwort: Mapped[Any] = mapped_column(Json, default=dict)
    kosten: Mapped[float | None] = mapped_column(Numeric(12, 6))
    dauer: Mapped[float | None] = mapped_column(Float)  # Sekunden
    status: Mapped[str] = mapped_column(String(20))
    moderation: Mapped[dict[str, Any]] = mapped_column(Json, default=dict)
    erstellt_am: Mapped[datetime] = mapped_column(Zeit, default=jetzt)


class Thema(Base):
    """Themenkatalog aus data/themes.yaml (z. B. „weltreise“ → „weltreise.deutschland“)."""

    __tablename__ = "thema"

    id: Mapped[str] = mapped_column(String(120), primary_key=True)
    titel: Mapped[str] = mapped_column(Text)
    icon: Mapped[str | None] = mapped_column(String(16))
    eltern_id: Mapped[str | None] = mapped_column(ForeignKey("thema.id", ondelete="CASCADE"), index=True)
    reihenfolge: Mapped[int] = mapped_column(Integer, default=0)
