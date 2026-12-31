"""Bewertung „Prompt → Operationen“ mit der Testliste data/ki/testliste_operationen.yaml (Abnahme WP-10)."""

from collections.abc import Callable
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml
from sqlalchemy.orm import Session

from ..config import get_settings
from ..models import Story
from ..rollen import Rolle
from ..services.seed import export_version
from . import operationen as ops

STORY = "geburtstagsmorgen"
Aufrufer = Callable[
    [list[dict[str, Any]], dict[str, Any]], Any
]  # (nachrichten, fall) → JSON-Antwort; fall['prompt'] = Wunsch


@dataclass
class FallErgebnis:
    prompt: str
    ok: bool
    erklaerung: str = ""
    operationen: list[dict[str, Any]] = field(default_factory=list)
    abgelehnt: list[dict[str, Any]] = field(default_factory=list)
    fehlend: list[dict[str, Any]] = field(default_factory=list)
    fehler: str = ""


def faelle(pfad: Path | None = None) -> list[dict[str, Any]]:
    pfad = pfad or Path(get_settings().data_dir) / "ki" / "testliste_operationen.yaml"
    return yaml.safe_load(pfad.read_text(encoding="utf-8"))["faelle"]


def _alt_wert(op: dict[str, Any], k: str, seite: dict[str, Any]) -> float | None:
    o = next((x for x in seite.get("objekte", []) if x["id"] == op.get("id")), None)
    if o is None:
        return None
    if k == "ebene":
        return float(o.get("layer", 2))
    w = ops._werte(o, "ende" if op.get("bild") == "ende" else "start")
    return w.get(k)


def _neu_wert(op: dict[str, Any], k: str) -> float | None:
    if k in op and isinstance(op[k], int | float):
        return float(op[k])
    pos = op.get("position") or {}
    return float(pos[k]) if k in pos and pos[k] is not None else None


def passt(bedingung: dict[str, Any], op: dict[str, Any], seite: dict[str, Any]) -> bool:
    for k in ("op", "id", "katalog", "achse", "typ", "bild"):
        if k in bedingung and op.get(k) != bedingung[k]:
            return False
    if "wert" in bedingung and str(op.get("wert")).lower() != str(bedingung["wert"]).lower():
        return False
    if "enthaelt" in bedingung and bedingung["enthaelt"].lower() not in str(op.get("text", "")).lower():
        return False
    for k in ("x", "y", "s", "r", "o", "ebene"):
        if k not in bedingung:
            continue
        soll = str(bedingung[k])
        neu = _neu_wert(op, k)
        if neu is None:
            return False
        if soll in ("+", "-"):
            alt = _alt_wert(op, k, seite)
            if alt is None or (neu <= alt if soll == "+" else neu >= alt):
                return False
        elif soll[0] in "<>":
            grenze = float(soll[1:])
            if (neu >= grenze) if soll[0] == "<" else (neu <= grenze):
                return False
        elif abs(neu - float(soll)) > abs(float(soll)) * 0.1 + 1e-9:
            return False
    return True


def fehlende(fall: dict[str, Any], gueltig: list[dict[str, Any]], seite: dict[str, Any]) -> list[dict[str, Any]]:
    offen = []
    for b in fall["erwartet"]:
        if b.get("keine"):
            if gueltig:
                offen.append(b)
            continue
        if sum(passt(b, op, seite) for op in gueltig) < b.get("anzahl", 1):
            offen.append(b)
    return offen


def seiten_der_story(session: Session) -> dict[int, tuple[str, dict[str, Any]]]:
    story = session.get(Story, STORY)
    version = export_version(story) if story else None
    if version is None:
        raise RuntimeError(f"Die Geschichte „{STORY}“ fehlt – bitte zuerst importieren.")
    return {s.nr: (s.name, s.daten) for s in version.seiten}


P_STANDARD = {"name": "Mia", "spitz": "Mimi", "alter": 5, "tier": "hund", "tierName": "Bello", "eltern": "beide"}


def bewerten(session: Session, aufrufer: Aufrufer, liste: list[dict[str, Any]] | None = None) -> list[FallErgebnis]:
    story = session.get(Story, STORY)
    seiten = seiten_der_story(session)
    ergebnisse = []
    for fall in liste or faelle():
        name, seite = seiten[fall["seite"]]
        kontext = ops.kontext_paket(
            rolle=Rolle.admin,
            story={"id": story.id, "titel": story.titel, **(story.steckbrief or {})},
            seite=seite,
            seiten_nr=fall["seite"],
            seiten_name=name,
            auswahl=fall.get("auswahl", []),
            bild=fall.get("bild", "start"),
            stufe="4-5",
            personalisierung=P_STANDARD,
        )
        try:
            antwort = aufrufer(ops.nachrichten(kontext, fall["prompt"]), fall)
        except Exception as exc:  # Fehler eines Falls stoppt nicht die ganze Bewertung
            ergebnisse.append(FallErgebnis(fall["prompt"], False, fehler=str(exc)))
            continue
        erklaerung, gueltig, abgelehnt = ops.pruefen(antwort, seite, Rolle.admin)
        offen = fehlende(fall, gueltig, seite)
        ergebnisse.append(FallErgebnis(fall["prompt"], not offen, erklaerung, gueltig, abgelehnt, offen))
    return ergebnisse
