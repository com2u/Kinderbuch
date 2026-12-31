"""Vorlesen mit eigener Stimme auf dem Server (WP-16, docs/03 Nr. 137).

Piper (neuronale Sprachausgabe, läuft auf der CPU, ohne Cloud) erzeugt jeden Text einmal als MP3; die Datei liegt
danach in storage/vorlesen/ und wird wiederverwendet. Namen und Texte verlassen den Server nicht (specs/10).
Zu jeder Datei gehören die Satzzeiten (für die Wort-Hervorhebung im Player).
"""

import hashlib
import json
import logging
import re
import threading
import wave
from dataclasses import dataclass
from io import BytesIO
from pathlib import Path
from typing import Any

from ..config import get_settings

log = logging.getLogger(__name__)

VERSION = 1  # erhöhen, wenn sich die Erzeugung ändert (neue Dateien)
PAUSE_S = 0.35  # Pause zwischen Sätzen
MAX_ZEICHEN = 1200


@dataclass(frozen=True)
class Stimme:
    id: str
    name: str
    beschreibung: str
    modell: str  # Dateiname ohne .onnx in storage/stimmen/
    sprecher: str | None = None  # bei Modellen mit mehreren Sprechern
    tempo: float = 1.08  # > 1 = langsamer (Piper „length_scale“); etwas ruhiger für Kinder


STIMMEN: list[Stimme] = [
    Stimme("thorsten", "Thorsten", "Erzähler, warm und klar", "de_DE-thorsten-high"),
    Stimme(
        "thorsten-froh", "Thorsten fröhlich", "lebhaft, für Sprechblasen", "de_DE-thorsten_emotional-medium", "amused"
    ),
    Stimme(
        "thorsten-leise",
        "Thorsten flüsternd",
        "leise, für Gute-Nacht-Geschichten",
        "de_DE-thorsten_emotional-medium",
        "whisper",
        1.15,
    ),
    Stimme("thorsten-muede", "Thorsten müde", "schläfrig und sanft", "de_DE-thorsten_emotional-medium", "sleepy", 1.12),
    Stimme("kerstin", "Kerstin", "Erzählerin, freundlich", "de_DE-kerstin-low"),
    Stimme("ramona", "Ramona", "Erzählerin, hell", "de_DE-ramona-low"),
    Stimme("eva", "Eva", "Erzählerin, einfach", "de_DE-eva_k-x_low"),
]
STANDARD = "thorsten"
_NACH_ID = {s.id: s for s in STIMMEN}
# Stimmen, die beim Start geladen werden (start.sh / cli stimmen-laden)
MODELLE = sorted({s.modell for s in STIMMEN})


class SpracheFehler(Exception):
    def __init__(self, status: int, text: str):
        super().__init__(text)
        self.status = status
        self.text = text


def stimmen_ordner() -> Path:
    return get_settings().storage_dir / "stimmen"


def ablage() -> Path:
    return get_settings().storage_dir / "vorlesen"


def installiert(s: Stimme) -> bool:
    o = stimmen_ordner()
    return (o / f"{s.modell}.onnx").is_file() and (o / f"{s.modell}.onnx.json").is_file()


def piper_da() -> bool:
    try:
        import piper_tts  # noqa: F401
    except ImportError:
        return False
    return True


def verfuegbare() -> list[Stimme]:
    return [s for s in STIMMEN if installiert(s)] if piper_da() else []


def stimme(sid: str | None) -> Stimme:
    s = _NACH_ID.get(sid or STANDARD)
    if s is None:
        raise SpracheFehler(422, "Diese Stimme gibt es nicht.")
    if not installiert(s) or not piper_da():
        # lieber eine andere installierte Stimme als gar keine
        ersatz = verfuegbare()
        if not ersatz:
            raise SpracheFehler(503, "Die Vorlese-Stimmen sind noch nicht installiert.")
        return ersatz[0]
    return s


def saetze(text: str) -> list[str]:
    """Text in Sätze teilen (nach . ! ? … und Zeilenumbrüchen)."""
    teile = re.split(r"(?<=[.!?…])\s+|\n+", text.strip())
    return [t.strip() for t in teile if t.strip()]


def schluessel(text: str, s: Stimme) -> str:
    roh = f"{VERSION}|{s.id}|{s.tempo}|{text}"
    return hashlib.sha256(roh.encode()).hexdigest()[:32]


# ---------------------------------------------------------------- Erzeugung

_stimmen_cache: dict[str, Any] = {}
_sperren: dict[str, threading.Lock] = {}
_sperre = threading.Lock()


def _voice(modell: str):
    from piper_tts.voice import PiperVoice

    with _sperre:
        if modell not in _stimmen_cache:
            _stimmen_cache[modell] = PiperVoice.load(str(stimmen_ordner() / f"{modell}.onnx"))
        return _stimmen_cache[modell]


def _sprecher_id(voice, name: str | None) -> int | None:
    if name is None:
        return None
    return voice.config.speaker_id_map.get(name)


def _pcm(voice, text: str, s: Stimme) -> tuple[bytes, int]:
    """Ein Satz als 16-Bit-PCM (mono) und Abtastrate."""
    from piper_tts.config import SynthesisConfig

    cfg = SynthesisConfig(speaker_id=_sprecher_id(voice, s.sprecher), length_scale=s.tempo)
    puffer = BytesIO()
    with wave.open(puffer, "wb") as wf:
        voice.synthesize_wav(text, wf, syn_config=cfg)
    puffer.seek(0)
    with wave.open(puffer, "rb") as wr:
        return wr.readframes(wr.getnframes()), wr.getframerate()


def _mp3(pcm: bytes, rate: int) -> bytes:
    import lameenc

    enc = lameenc.Encoder()
    enc.set_bit_rate(64)
    enc.set_in_sample_rate(rate)
    enc.set_channels(1)
    enc.set_quality(2)
    return bytes(enc.encode(pcm) + enc.flush())


def erzeugen(text: str, s: Stimme) -> dict[str, Any]:
    """MP3 und Satzzeiten erzeugen (oder aus der Ablage nehmen). Liefert die Metadaten."""
    text = re.sub(r"[ \t]+", " ", text).strip()
    if not text:
        raise SpracheFehler(422, "Es gibt keinen Text zum Vorlesen.")
    if len(text) > MAX_ZEICHEN:
        raise SpracheFehler(422, "Der Text ist zu lang zum Vorlesen.")
    key = schluessel(text, s)
    ordner = ablage()
    meta_datei = ordner / f"{key}.json"
    if meta_datei.is_file():
        return json.loads(meta_datei.read_text())
    with _sperre:
        sperre = _sperren.setdefault(key, threading.Lock())
    with sperre:
        if meta_datei.is_file():
            return json.loads(meta_datei.read_text())
        voice = _voice(s.modell)
        pcm_teile: list[bytes] = []
        zeiten: list[dict[str, float | int]] = []
        rate = voice.config.sample_rate
        t = 0.0
        pos = 0
        for satz in saetze(text):
            von = text.find(satz, pos)
            von = von if von >= 0 else pos
            pos = von + len(satz)
            daten, rate = _pcm(voice, satz, s)
            dauer = len(daten) / 2 / rate
            zeiten.append({"von": von, "bis": pos, "start": round(t, 3), "ende": round(t + dauer, 3)})
            pause = b"\x00\x00" * int(PAUSE_S * rate)
            pcm_teile += [daten, pause]
            t += dauer + PAUSE_S
        ordner.mkdir(parents=True, exist_ok=True)
        (ordner / f"{key}.mp3").write_bytes(_mp3(b"".join(pcm_teile), rate))
        meta = {"datei": f"{key}.mp3", "stimme": s.id, "dauer": round(t, 3), "saetze": zeiten}
        meta_datei.write_text(json.dumps(meta))
        log.info("Vorlesen erzeugt: %s (%s, %.1f s)", key, s.id, t)
        return meta


def datei(name: str) -> Path | None:
    if not re.fullmatch(r"[0-9a-f]{32}\.mp3", name):
        return None
    p = ablage() / name
    return p if p.is_file() else None


def stimmen_laden(modelle: list[str] | None = None) -> list[str]:
    """Stimm-Modelle (einmalig, ca. 400 MB) von den offiziellen Piper-Stimmen herunterladen."""
    from piper_tts.download_voices import download_voice

    ziel = stimmen_ordner()
    ziel.mkdir(parents=True, exist_ok=True)
    geladen = []
    for m in modelle or MODELLE:
        if (ziel / f"{m}.onnx").is_file() and (ziel / f"{m}.onnx.json").is_file():
            continue
        download_voice(m, ziel)
        geladen.append(m)
    return geladen
