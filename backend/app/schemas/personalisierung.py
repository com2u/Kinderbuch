"""Personalisierung `P` (specs/02 §3). Alle Felder sind optional; fehlende nimmt die App aus den Standardwerten.

Datensparsamkeit (specs/10 §1): nur Vorname/Spitzname, Alter, Merkmale; der Wohnort ist nur eine Stadt.
"""

from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, field_validator

from ..services.svg_pruefung import pruefe_svg

Name = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=40)]
Kurz = Annotated[str, StringConstraints(strip_whitespace=True, max_length=40)]
Farbe = Annotated[str, StringConstraints(pattern=r"^#[0-9a-fA-F]{6}$")]


FigurRolle = Literal["mama", "papa", "geschwister", "freund1", "freund2"]
TierMitFell = Literal["hund", "katze", "hase", "meerschweinchen", "vogel"]


IndividuellRolle = Literal["kind", "mama", "papa", "geschwister", "freund1", "freund2", "oma", "opa", "haustier"]
Pose = Literal["wave", "down", "up"]


class IndividuelleFigur(BaseModel):
    """Eine aus einem Foto gezeichnete Figur (docs/03 Nr. 150): je Haltung ein SVG, das hier erneut geprüft wird."""

    model_config = ConfigDict(extra="forbid")

    posen: Annotated[dict[Pose, Annotated[str, StringConstraints(max_length=400_000)]], Field(max_length=3)]
    beschreibung: Annotated[str, StringConstraints(max_length=800)] | None = None

    @field_validator("posen")
    @classmethod
    def _svg_pruefen(cls, posen: dict[str, str]) -> dict[str, str]:
        """Jedes SVG läuft durch die Prüfung (specs/03 §5); gespeichert wird nur die gesäuberte Fassung."""
        sauber = {}
        for pose, svg in posen.items():
            erg = pruefe_svg(svg.encode(), 400_000)
            if not erg.bericht.ok or not erg.svg:
                raise ValueError("Die Zeichnung ist ungültig oder unsicher.")
            sauber[pose] = erg.svg
        return sauber


class Aussehen(BaseModel):
    """Aussehen einer weiteren Figur (docs/03 Nr. 84); fehlende Werte = Standard der Figur."""

    model_config = ConfigDict(extra="forbid")

    haut: Farbe | None = None
    haar: Literal["locken", "kurz", "lang", "zopf", "zoepfe", "dutt", "igel", "glatze"] | None = None
    haarfarbe: Farbe | None = None
    brille: bool | None = None
    kleidung: Farbe | None = None


class Personalisierung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    name: Name | None = None
    spitz: Kurz | None = None
    pron: Literal["er", "sie", "name"] | None = None
    alter: Annotated[int, Field(ge=1, le=12)] | None = None
    stufe: Literal["2-3", "4-5", "6-8"] | None = None
    haut: Farbe | None = None
    haar: Literal["locken", "kurz", "lang", "zopf", "zoepfe", "dutt", "igel", "glatze"] | None = None
    haarfarbe: Farbe | None = None
    brille: bool | None = None
    farbe: Farbe | None = None
    eltern: Literal["beide", "mama", "papa"] | None = None
    geschwister: Annotated[int, Field(ge=0, le=1)] | None = None
    geschwName: Name | None = None
    tier: Literal["hund", "katze", "hase", "meerschweinchen", "vogel", "ki"] | None = None
    tierName: Name | None = None
    # fahrrad/teddy/dino/buch oder ein Katalog-Objekt mit Kennzeichen „wunsch“ (docs/03 Nr. 131)
    geschenk: Annotated[str, StringConstraints(pattern=r"^[a-z][a-z0-9_.-]*$", max_length=120)] | None = None
    geschenkEin: Kurz | None = None  # so heißt es im Text, z. B. „ein Drachen“
    wohnort: Name | None = None
    freund1: Name | None = None
    freund2: Name | None = None
    kuscheltier: Literal["teddy", "hase"] | None = None
    kuschelName: Name | None = None
    reiseziel: Literal["meer", "berge", "stadt"] | None = None
    verkehrsmittel: Literal["auto", "zug", "flugzeug"] | None = None
    urlaubsort: Name | None = None
    postkarteAn: Name | None = None
    figuren: dict[FigurRolle, Aussehen] | None = None
    fell: dict[TierMitFell, Farbe] | None = None
    # aus Fotos gezeichnete Figuren je Rolle (docs/03 Nr. 150); ersetzen die Baukasten-Figur
    individuell: dict[IndividuellRolle, IndividuelleFigur] | None = None
    # Eigenschaften einzelner Katalog-Objekte je Geschichte (Paket D, docs/03 Nr. 138): {objekt: {achse: wert}}
    objekte: (
        Annotated[
            dict[
                Annotated[str, StringConstraints(pattern=r"^[a-z][a-z0-9_.-]*$", max_length=120)],
                dict[
                    Annotated[str, StringConstraints(pattern=r"^[a-zA-Z][a-zA-Z0-9_]*$", max_length=40)],
                    Kurz | int | bool,
                ],
            ],
            Field(max_length=40),
        ]
        | None
    ) = None
    # Vorlesen und Musik (WP-16, docs/03 Nr. 136): Einstellung der Familie, gilt in allen Geschichten
    vorlesen: Literal["auto", "knopf", "aus"] | None = None
    musik: bool | None = None
    lautstaerke: Annotated[int, Field(ge=0, le=100)] | None = None
