"""Gemeinsame Spaltentypen und Aufzählungen (specs/02 §2)."""

from datetime import UTC, datetime
from enum import StrEnum

from sqlalchemy import JSON, DateTime
from sqlalchemy import Enum as SAEnum

# JSON (nicht JSONB): PostgreSQL behält so die Reihenfolge der Schlüssel, Export → Import bleibt zeichengleich.
Json = JSON()
Zeit = DateTime(timezone=True)


def jetzt() -> datetime:
    return datetime.now(UTC)


def aufzaehlung(enum: type[StrEnum], name: str) -> SAEnum:
    """Aufzählung als Text mit Prüfregel – gleich auf PostgreSQL und SQLite."""
    return SAEnum(
        enum,
        name=name,
        native_enum=False,
        create_constraint=True,
        length=32,
        values_callable=lambda e: [m.value for m in e],
        validate_strings=True,
    )


class Genre(StrEnum):
    geburtstag_feste = "geburtstag_feste"
    reisen = "reisen"
    familie = "familie"
    freunde = "freunde"
    gute_nacht = "gute_nacht"
    abenteuer = "abenteuer"
    alltag = "alltag"


GENRE_TITEL: dict[Genre, str] = {
    Genre.geburtstag_feste: "Geburtstag & Feste",
    Genre.reisen: "Reisen",
    Genre.familie: "Familie & Freunde",
    Genre.freunde: "Freunde",
    Genre.gute_nacht: "Gute Nacht",
    Genre.abenteuer: "Abenteuer",
    Genre.alltag: "Alltag & Meilensteine",
}


class StoryStatus(StrEnum):
    entwurf = "entwurf"
    in_arbeit = "in_arbeit"
    veroeffentlicht = "veroeffentlicht"
    archiviert = "archiviert"


class VersionStatus(StrEnum):
    entwurf = "entwurf"
    veroeffentlicht = "veroeffentlicht"


class SeitenStatus(StrEnum):
    text = "text"
    skizze = "skizze"
    layout = "layout"
    animiert = "animiert"
    fertig = "fertig"


class Kategorie(StrEnum):
    figuren = "figuren"
    tiere = "tiere"
    dinge = "dinge"
    fahrzeuge = "fahrzeuge"
    gebaeude = "gebaeude"
    natur = "natur"
    hintergruende = "hintergruende"
    sticker = "sticker"


class ObjektStatus(StrEnum):
    entwurf = "entwurf"
    geprueft = "geprueft"
    gesperrt = "gesperrt"


class ObjektVersionStatus(StrEnum):
    entwurf = "entwurf"
    geprueft = "geprueft"
    abgelehnt = "abgelehnt"


class Quelle(StrEnum):
    ki_cloud = "ki-cloud"
    ki_lokal = "ki-lokal"
    upload = "upload"
    illustrator = "illustrator"


class ProjektStatus(StrEnum):
    aktiv = "aktiv"
    archiviert = "archiviert"


class AssetTyp(StrEnum):
    foto = "foto"
    malblatt = "malblatt"
    stimme = "stimme"
    musik = "musik"


class ExportArt(StrEnum):
    pdf = "pdf"
    png = "png"
    svg = "svg"
    video = "video"
    link = "link"
    druck = "druck"


class JobStatus(StrEnum):
    wartend = "wartend"
    laeuft = "laeuft"
    fertig = "fertig"
    fehler = "fehler"


class GalerieTyp(StrEnum):
    wimmelbild = "wimmelbild"
    bigpicture = "bigpicture"


class KiArt(StrEnum):
    operationen = "operationen"
    svg = "svg"
    variante = "variante"
    version = "version"
    seiten_aufteilung = "seiten_aufteilung"
    szene = "szene"
    tts = "tts"
    vision = "vision"
    figur = "figur"
