"""Ein- und Ausgabeformate der Katalog-API."""

from datetime import datetime
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field

from ..models.typen import Kategorie, ObjektStatus, ObjektVersionStatus, Quelle

# Benennung specs/03 §3: kategorie.name[.variante], Kleinbuchstaben, keine Umlaute
OBJEKT_ID = r"^[a-z0-9][a-z0-9_-]*(\.[a-z0-9][a-z0-9_-]*)*$"


class _Aus(BaseModel):
    model_config = ConfigDict(from_attributes=True)


class Eigenschaft(BaseModel):
    """Personalisierbare Eigenschaft eines Katalog-Objekts (docs/03 Nr. 115).

    `feld`: Wert der Personalisierung, z. B. „haar“, „figuren.{rolle}.haar“, „fell.{tier}“ ({…} aus der Instanz bzw. P).
    `achse`: stattdessen eine Varianten-Achse der Instanz (z. B. „flammen“). `ziel`: Familienprofil oder je Geschichte.
    """

    model_config = ConfigDict(extra="forbid")

    schluessel: str = Field(pattern=r"^[a-z][a-zA-Z0-9_]*$", max_length=40)
    titel: str = Field(min_length=1, max_length=80)
    typ: Literal["auswahl", "farbe", "text", "janein"]
    werte: list[str | int | float | bool] = []
    ziel: Literal["familie", "geschichte"] = "geschichte"
    feld: str | None = Field(default=None, max_length=80)
    achse: str | None = Field(default=None, max_length=40)


class ObjektNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    id: str = Field(pattern=OBJEKT_ID, max_length=120)
    name: str = Field(min_length=1, max_length=200)
    kategorie: Kategorie
    charakterbogen: dict[str, Any] = {}
    varianten_achsen: dict[str, Any] = {}
    platzhalter: str | None = None
    freigabe: dict[str, Any] = {}
    eigenschaften: list[Eigenschaft] = []
    geschichte_id: str | None = Field(default=None, max_length=120)


class ObjektAenderung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: str | None = Field(default=None, min_length=1, max_length=200)
    kategorie: Kategorie | None = None
    charakterbogen: dict[str, Any] | None = None
    varianten_achsen: dict[str, Any] | None = None
    platzhalter: str | None = None
    freigabe: dict[str, Any] | None = None
    status: ObjektStatus | None = None
    eigenschaften: list[Eigenschaft] | None = None
    # nur zum „Für alle freigeben“: None setzt das Objekt in den allgemeinen Katalog
    geschichte_id: str | None = None
    # nur Admin: Objekt eines Kontos in den allgemeinen Katalog übernehmen (docs/03 Nr. 151)
    allgemein: bool | None = None


class VersionNeu(BaseModel):
    model_config = ConfigDict(extra="forbid")

    prompt: str = ""
    modell: str = ""
    quelle: Quelle = Quelle.upload


class VarianteAus(_Aus):
    id: int
    schluessel: dict[str, Any]
    breite: float | None
    hoehe: float | None
    ursprung: dict[str, Any]
    groesse_bytes: int
    url: str = ""


class VersionAus(_Aus):
    id: int
    nr: int
    prompt: str
    modell: str
    quelle: Quelle
    vorgaenger_id: int | None
    pruefbericht: dict[str, Any]
    status: ObjektVersionStatus
    erstellt_am: datetime
    varianten: list[VarianteAus] = []


class ObjektKurz(_Aus):
    id: str
    name: str
    kategorie: Kategorie
    platzhalter: str | None
    status: ObjektStatus
    # Kennzeichen im Charakterbogen (docs/03 Nr. 131): als Wunsch/Geschenk beim Personalisieren wählbar
    wunsch: bool = False
    wunsch_ein: str | None = None
    geschichte_id: str | None = None


class ObjektAus(ObjektKurz):
    charakterbogen: dict[str, Any]
    varianten_achsen: dict[str, Any]
    freigabe: dict[str, Any]
    abgeleitet_von: str | None
    eigenschaften: list[dict[str, Any]] = []
    erstellt_am: datetime
    versionen: list[VersionAus] = []
