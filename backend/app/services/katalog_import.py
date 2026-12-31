"""Platzhaltergrafiken als echte Katalog-Einträge (Mischform, docs/03 Nr. 109).

Liest data/katalog/platzhalter.json und legt fehlende Objekte an (Name, Kategorie, Varianten, Eigenschaften).
Vorhandene Einträge bleiben unberührt – Änderungen im Katalog gehen also nicht verloren.
"""

import json
from pathlib import Path
from typing import Any

from sqlalchemy.orm import Session

from ..models import KatalogObjekt
from ..models.typen import Kategorie, ObjektStatus

KATEGORIE = {
    "Figuren": Kategorie.figuren,
    "Tiere": Kategorie.tiere,
    "Dinge": Kategorie.dinge,
    "Fahrzeuge": Kategorie.fahrzeuge,
    "Gebäude": Kategorie.gebaeude,
    "Natur": Kategorie.natur,
    "Hintergründe": Kategorie.hintergruende,
    "Sticker": Kategorie.sticker,
}

HAARE = ["locken", "kurz", "lang"]


def _aussehen(praefix: str) -> list[dict[str, Any]]:
    """Frisur, Haarfarbe, Hautton, Brille, Kleidung – im Familienprofil unter `praefix` (z. B. figuren.{rolle})."""
    p = f"{praefix}." if praefix else ""
    kleidung = "farbe" if not praefix else f"{p}kleidung"
    return [
        {
            "schluessel": "haar",
            "titel": "Frisur",
            "typ": "auswahl",
            "werte": HAARE,
            "ziel": "familie",
            "feld": f"{p}haar",
        },
        {"schluessel": "haarfarbe", "titel": "Haarfarbe", "typ": "farbe", "ziel": "familie", "feld": f"{p}haarfarbe"},
        {"schluessel": "haut", "titel": "Hautton", "typ": "farbe", "ziel": "familie", "feld": f"{p}haut"},
        {"schluessel": "brille", "titel": "Brille", "typ": "janein", "ziel": "familie", "feld": f"{p}brille"},
        {"schluessel": "kleidung", "titel": "Kleidung", "typ": "farbe", "ziel": "familie", "feld": kleidung},
    ]


# Vorbelegung für die Figuren und Tiere der Familie und einige Objekte (docs/03 Nr. 110)
STANDARD_EIGENSCHAFTEN: dict[str, list[dict[str, Any]]] = {
    "kind": _aussehen(""),
    "elternteil": _aussehen("figuren.{rolle}"),
    "geschwister": _aussehen("figuren.geschwister"),
    "freund": _aussehen("figuren.freund{v}"),
    "haustier": [
        {"schluessel": "tier", "titel": "Tierart", "typ": "auswahl", "ziel": "familie", "feld": "tier",
         "werte": ["hund", "katze", "hase", "meerschweinchen", "vogel", "ki"]},
        {"schluessel": "fell", "titel": "Fellfarbe", "typ": "farbe", "ziel": "familie", "feld": "fell.{tier}"},
        {"schluessel": "name", "titel": "Name", "typ": "text", "ziel": "familie", "feld": "tierName"},
    ],
    "kuscheltier": [
        {"schluessel": "art", "titel": "Kuscheltier", "typ": "auswahl", "werte": ["teddy", "hase"], "ziel": "familie",
         "feld": "kuscheltier"},
        {"schluessel": "name", "titel": "Name", "typ": "text", "ziel": "familie", "feld": "kuschelName"},
    ],
    "kuchen": [
        {"schluessel": "kerzen", "titel": "Kerzen (Alter)", "typ": "auswahl", "werte": list(range(2, 13)),
         "ziel": "familie", "feld": "alter"},
        {"schluessel": "flammen", "titel": "Kerzen brennen", "typ": "janein", "ziel": "geschichte", "achse": "flammen"},
    ],
    "auto": [
        {"schluessel": "farbe", "titel": "Welche Farbe hat das Auto?", "typ": "farbe", "ziel": "geschichte",
         "achse": "farbe"},
    ],
    "geschenkinhalt": [
        {"schluessel": "geschenk", "titel": "Wunschgeschenk", "typ": "auswahl", "ziel": "geschichte", "feld": "geschenk",
         "werte": ["fahrrad", "teddy", "dino", "buch"]},
    ],
}  # fmt: skip


def katalog_importieren(session: Session, daten_dir: Path) -> int:
    """Legt fehlende Katalog-Objekte an; liefert die Anzahl neuer Einträge."""
    pfad = daten_dir / "katalog" / "platzhalter.json"
    if not pfad.exists():
        return 0
    neu = 0
    for o in json.loads(pfad.read_text(encoding="utf-8"))["objekte"]:
        vorhanden = session.get(KatalogObjekt, o["id"])
        if vorhanden is not None:
            # Später ergänzte Vorbelegungen nachtragen, solange der Admin noch keine Eigenschaften eingetragen hat
            if not vorhanden.eigenschaften and STANDARD_EIGENSCHAFTEN.get(o["id"]):
                vorhanden.eigenschaften = STANDARD_EIGENSCHAFTEN[o["id"]]
            continue
        session.add(
            KatalogObjekt(
                id=o["id"],
                name=o["name"],
                kategorie=KATEGORIE.get(o["kategorie"], Kategorie.dinge),
                charakterbogen={"info": o.get("info", ""), "quelle": "platzhalter"},
                varianten_achsen=o.get("varianten") or {},
                eigenschaften=STANDARD_EIGENSCHAFTEN.get(o["id"], []),
                status=ObjektStatus.geprueft,
            )
        )
        neu += 1
    session.flush()
    return neu
