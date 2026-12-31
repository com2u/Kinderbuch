"""PDF-Export im Worker (WP-13): Chromium druckt die Druckseite des Frontends (`/druck/<id>?auftrag=<schlüssel>`)
als PDF. Seitengröße, Beschnitt und Schrift legt die Druckseite per CSS fest (`@page`)."""

import asyncio
import json
import logging
import shutil
import time
from pathlib import Path

from ..config import get_settings
from ..routers.export import AUFTRAG, STATUS, pdf_pfad

log = logging.getLogger(__name__)
MAX_ALTER = 3600  # Sekunden, danach werden alte PDFs gelöscht
TIMEOUT = 150


async def _setze(redis, token: str, **felder) -> None:
    roh = await redis.get(STATUS + token)
    s = json.loads(roh) if roh else {}
    s.update(felder)
    await redis.set(STATUS + token, json.dumps(s), ex=3600)


def _aufraeumen(ordner: Path) -> None:
    jetzt = time.time()
    for f in ordner.glob("*.pdf"):
        if jetzt - f.stat().st_mtime > MAX_ALTER:
            f.unlink(missing_ok=True)


async def pdf_erzeugen(ctx: dict, token: str) -> str:
    redis = ctx["redis"]
    roh = await redis.get(AUFTRAG + token)
    if roh is None:
        await _setze(redis, token, zustand="fehler", meldung="Der Auftrag ist abgelaufen. Bitte starte den Export neu.")
        return "abgelaufen"
    auftrag = json.loads(roh)
    await _setze(redis, token, zustand="laeuft", seiten=len(auftrag["geschichte"]["seiten"]))
    ziel = pdf_pfad(token)
    ziel.parent.mkdir(parents=True, exist_ok=True)
    _aufraeumen(ziel.parent)
    profil = Path("/tmp") / f"chromium-{token[:12]}"
    url = f"{get_settings().export_frontend_url}/druck/{auftrag['geschichte']['id']}?auftrag={token}"
    cmd = [
        shutil.which("chromium") or "chromium",
        "--headless=new",
        "--no-sandbox",
        "--disable-gpu",
        "--hide-scrollbars",
        "--no-pdf-header-footer",
        "--run-all-compositor-stages-before-draw",
        "--virtual-time-budget=40000",
        f"--user-data-dir={profil}",
        f"--print-to-pdf={ziel}",
        url,
    ]
    try:
        proc = await asyncio.create_subprocess_exec(
            *cmd, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.PIPE
        )
        try:
            _, fehler = await asyncio.wait_for(proc.communicate(), TIMEOUT)
        except TimeoutError:
            proc.kill()
            raise RuntimeError("Zeitüberschreitung") from None
        if proc.returncode != 0 or not ziel.is_file() or ziel.stat().st_size < 1000:
            raise RuntimeError(fehler.decode(errors="replace")[-300:] or "keine Datei erzeugt")
    except Exception as exc:
        log.warning("PDF-Export fehlgeschlagen", extra={"grund": repr(exc)})
        ziel.unlink(missing_ok=True)
        await _setze(
            redis,
            token,
            zustand="fehler",
            meldung="Die PDF-Datei konnte nicht erstellt werden. Bitte versuche es noch einmal.",
        )
        return "fehler"
    finally:
        shutil.rmtree(profil, ignore_errors=True)
    await redis.delete(AUFTRAG + token)  # persönliche Angaben nicht länger als nötig aufbewahren
    await _setze(redis, token, zustand="fertig")
    return "fertig"
