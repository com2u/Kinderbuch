"""KI-Anbieter mit OpenAI-kompatibler Schnittstelle (specs/08 §2): OpenRouter (Cloud) und Ollama/vLLM (lokal)."""

import logging
import time
from dataclasses import dataclass, field
from typing import Any

import httpx

from ..config import get_settings
from ..models.typen import KiArt

log = logging.getLogger(__name__)

VERSUCHE = 4
PAUSE = 3.0  # Sekunden, wächst mit jedem Versuch
WIEDERHOLEN = {429, 500, 502, 503, 504}

# Für Tests austauschbar (httpx.MockTransport); im Betrieb None = echtes Netz
TRANSPORT: httpx.BaseTransport | None = None

# Welche Einstellung gilt für welche Aufgabe
AUFGABE_EINSTELLUNG: dict[KiArt, str] = {
    KiArt.operationen: "ai_aufgabe_operationen",
    KiArt.svg: "ai_aufgabe_svg",
    KiArt.variante: "ai_aufgabe_svg",
    KiArt.version: "ai_aufgabe_svg",
    KiArt.seiten_aufteilung: "ai_aufgabe_text",
    KiArt.szene: "ai_aufgabe_text",
    KiArt.vision: "ai_aufgabe_vision",
    KiArt.figur: "ai_aufgabe_figur",
}


class KiFehler(Exception):
    """Fehler mit HTTP-Status und einem Satz für die Oberfläche."""

    def __init__(self, status: int, meldung: str, technisch: str = ""):
        super().__init__(meldung)
        self.status = status
        self.meldung = meldung
        self.technisch = technisch


@dataclass
class Ziel:
    anbieter: str  # "cloud" | "lokal"
    modell: str

    @property
    def kennung(self) -> str:
        return f"{self.anbieter}:{self.modell}"


@dataclass
class Antwort:
    text: str
    modell: str
    eingabe_tokens: int | None = None
    ausgabe_tokens: int | None = None
    kosten: float | None = None
    dauer: float = 0.0
    roh: dict[str, Any] = field(default_factory=dict)


def ziel_fuer(art: KiArt) -> Ziel:
    """„cloud:anthropic/…“ bzw. „lokal:qwen4“ aus der Konfiguration (Wechsel Cloud ↔ Qwen, Abnahme WP-09)."""
    settings = get_settings()
    name = AUFGABE_EINSTELLUNG.get(art)
    if name is None:
        raise KiFehler(422, "Für diese Aufgabe gibt es noch kein Sprachmodell.")
    wert = getattr(settings, name).strip()
    anbieter, _, modell = wert.partition(":")
    if anbieter not in ("cloud", "lokal"):
        raise KiFehler(500, "Die KI ist falsch eingestellt.", f"{name}={wert!r}: erwartet „cloud:…“ oder „lokal:…“")
    if anbieter == "lokal":
        modell = modell or settings.ai_local_model
    if not modell:
        raise KiFehler(500, "Die KI ist falsch eingestellt.", f"{name}: Modell fehlt")
    return Ziel(anbieter, modell)


def chat(
    ziel: Ziel,
    nachrichten: list[dict[str, Any]],
    *,
    json_antwort: bool = False,
    temperatur: float | None = None,
    max_tokens: int | None = None,
) -> Antwort:
    settings = get_settings()
    if ziel.anbieter == "cloud":
        basis = settings.ai_cloud_base_url.rstrip("/")
        schluessel = settings.ai_cloud_api_key.get_secret_value() if settings.ai_cloud_api_key else ""
        if not schluessel:
            raise KiFehler(503, "Die KI ist noch nicht eingerichtet: Es fehlt der Schlüssel für den KI-Dienst.")
        kopf = {"Authorization": f"Bearer {schluessel}"}
    else:
        if not settings.ai_local_enabled:
            raise KiFehler(503, "Das lokale Sprachmodell ist ausgeschaltet.")
        basis = settings.ai_local_base_url.rstrip("/")
        kopf = {}

    body: dict[str, Any] = {"model": ziel.modell, "messages": nachrichten}
    if json_antwort:
        body["response_format"] = {"type": "json_object"}
    if temperatur is not None:
        body["temperature"] = temperatur
    if max_tokens is not None:
        body["max_tokens"] = max_tokens
    if ziel.anbieter == "cloud":
        body["usage"] = {"include": True}  # OpenRouter liefert dann die Kosten mit

    start = time.perf_counter()
    res: httpx.Response | None = None
    # Verbindungsabbrüche und kurze Ausfälle (Connection reset, Server disconnected, 502/503/504, 429) kommen bei
    # Cloud-Diensten vor; sie werden bis zu 4-mal mit kurzer Pause wiederholt. Ohne Antwort entstehen keine Kosten.
    for versuch in range(1, VERSUCHE + 1):
        letzter = versuch == VERSUCHE
        try:
            with httpx.Client(transport=TRANSPORT, timeout=settings.ai_timeout) as client:
                res = client.post(f"{basis}/chat/completions", json=body, headers=kopf)
        except httpx.TimeoutException as exc:
            raise KiFehler(504, "Die KI hat zu lange gebraucht. Bitte versuche es noch einmal.", repr(exc)) from None
        except httpx.HTTPError as exc:
            if letzter:
                raise KiFehler(503, "Die KI ist gerade nicht erreichbar.", f"{versuch} Versuche: {exc!r}") from None
            log.warning("KI-Verbindung unterbrochen, neuer Versuch", extra={"versuch": versuch, "grund": repr(exc)})
            time.sleep(PAUSE * versuch)
            continue
        if res.status_code in WIEDERHOLEN and not letzter:
            log.warning(
                "KI meldet kurzen Ausfall, neuer Versuch", extra={"versuch": versuch, "status": res.status_code}
            )
            time.sleep(PAUSE * versuch)
            continue
        break
    assert res is not None
    dauer = time.perf_counter() - start

    if res.status_code in (401, 403):
        raise KiFehler(503, "Der KI-Dienst hat den Schlüssel abgelehnt.", res.text[:500])
    if res.status_code == 402:
        raise KiFehler(503, "Beim KI-Dienst ist kein Guthaben mehr vorhanden.", res.text[:500])
    if res.status_code == 429:
        raise KiFehler(
            503, "Der KI-Dienst ist gerade ausgelastet. Bitte versuche es gleich noch einmal.", res.text[:500]
        )
    if res.status_code >= 400:
        raise KiFehler(503, "Die KI hat einen Fehler gemeldet.", f"HTTP {res.status_code}: {res.text[:500]}")

    daten = res.json()
    try:
        text = daten["choices"][0]["message"]["content"] or ""
    except (KeyError, IndexError, TypeError):
        raise KiFehler(503, "Die KI hat keine verwertbare Antwort geschickt.", str(daten)[:500]) from None
    usage = daten.get("usage") or {}
    return Antwort(
        text=text,
        modell=daten.get("model") or ziel.modell,
        eingabe_tokens=usage.get("prompt_tokens"),
        ausgabe_tokens=usage.get("completion_tokens"),
        kosten=usage.get("cost"),
        dauer=dauer,
        roh={k: v for k, v in daten.items() if k != "choices"},
    )
