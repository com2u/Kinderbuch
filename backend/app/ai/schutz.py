"""Schutz vor dem KI-Aufruf: Namen ersetzen (docs/03 Nr. 88, specs/10 §1) und Moderation (specs/08 §1, specs/10 §2).

Die Moderation ist eine regelbasierte Vorstufe. Ein Moderationsmodell kommt dazu, sobald Eltern die KI nutzen
dürfen (docs/03 Nr. 90).
"""

import re
from typing import Any

MAX_PROMPT_ZEICHEN = 4000

# Wünsche, die in einem Kinderbuch nichts verloren haben (Wortanfänge, Groß/klein egal)
_SPERRWOERTER = [
    "nackt", "sex", "porno", "erotik", "blut", "tötet", "töten", "mord", "leiche", "folter", "waffe", "pistole",
    "gewehr", "messer stech", "bombe", "terror", "drogen", "kokain", "alkohol", "zigarette", "selbstmord", "suizid",
    "hakenkreuz", "nazi",
]  # fmt: skip
_SPERRE = re.compile(r"\b(" + "|".join(re.escape(w) for w in _SPERRWOERTER) + r")", re.IGNORECASE)


def moderieren(text: str) -> dict[str, Any]:
    """Ergebnis wie es im Protokoll steht: {"erlaubt": bool, "grund": str, "verfahren": "regeln"}."""
    if len(text) > MAX_PROMPT_ZEICHEN:
        return {"erlaubt": False, "grund": "zu lang", "verfahren": "regeln"}
    treffer = _SPERRE.search(text)
    if treffer:
        return {"erlaubt": False, "grund": f"Sperrwort „{treffer.group(1).lower()}“", "verfahren": "regeln"}
    return {"erlaubt": True, "grund": "", "verfahren": "regeln"}


def namen_aus_personalisierung(P: dict[str, Any]) -> dict[str, str]:
    """Echte Namen → Platzhalter, z. B. {"Mia": "{kind.name}"}."""
    zuordnung = {
        "name": "{kind.name}",
        "spitz": "{kind.spitzname}",
        "geschwName": "{geschwister.name}",
        "tierName": "{haustier.name}",
        "freund1": "{freund1.name}",
        "freund2": "{freund2.name}",
        "kuschelName": "{kuscheltier.name}",
        "postkarteAn": "{postkarte.an}",
    }
    return {str(P[k]).strip(): ph for k, ph in zuordnung.items() if isinstance(P.get(k), str) and P[k].strip()}


def _ersetzen(text: str, ersetzung: dict[str, str]) -> str:
    for alt in sorted(ersetzung, key=len, reverse=True):  # „Mimi“ nicht innerhalb von „Mimiko“ ersetzen
        text = re.sub(rf"(?<!\w){re.escape(alt)}(?!\w)", lambda _m, n=ersetzung[alt]: n, text)
    return text


def anonymisieren(nachrichten: list[dict[str, Any]], namen: dict[str, str]) -> list[dict[str, Any]]:
    """Namen in allen Texten durch Platzhalter ersetzen, bevor etwas an die Cloud geht."""
    if not namen:
        return nachrichten
    neu = []
    for n in nachrichten:
        inhalt = n.get("content")
        if isinstance(inhalt, str):
            n = {**n, "content": _ersetzen(inhalt, namen)}
        elif isinstance(inhalt, list):  # mehrteilige Nachrichten (Text + Bild)
            n = {
                **n,
                "content": [
                    {**t, "text": _ersetzen(t["text"], namen)} if t.get("type") == "text" else t for t in inhalt
                ],
            }
        neu.append(n)
    return neu
