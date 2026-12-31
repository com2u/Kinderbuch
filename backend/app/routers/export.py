"""PDF-Export (WP-13, docs/03 Nr. 155): Auftrag anlegen → der Worker druckt die Druckseite des Frontends mit Chromium
zu PDF → Status abfragen → Datei laden. Nur für Admin, Eltern und Benutzer, nicht für den Kindermodus.

Der Auftrag (Geschichte, Personalisierung, Format) liegt kurz in Redis unter einem nicht erratbaren Schlüssel; die
Druckseite holt ihn dort ab, damit Chromium keine Anmeldung braucht und genau die Fassung des Auftraggebers druckt.
"""

import json
import re
import secrets
from pathlib import Path
from typing import Annotated, Any, Literal

from arq import create_pool
from arq.connections import RedisSettings
from fastapi import APIRouter, Depends, Request
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field
from redis.asyncio import Redis
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_session
from ..models import GalerieBild, Story
from ..models.typen import StoryStatus
from ..problems import problem
from ..rollen import Anfrager, Rolle
from ..services import besitz
from ..services.seed import export_version

router = APIRouter(prefix="/export", tags=["export"])
DB = Annotated[Session, Depends(get_session)]

QUEUE_NAME = "rpf:jobs"  # wie in jobs/worker.py
TTL = 900  # Sekunden: so lange gilt ein Auftrag
AUFTRAG = "rpf:export:auftrag:"
STATUS = "rpf:export:status:"


class PdfAuftrag(BaseModel):
    """Entweder eine Geschichte oder ein Bild aus der Galerie (dann immer eine Querformat-Seite ohne Textband)."""

    geschichte_id: str | None = None
    bild_id: str | None = None
    format: Literal["quer", "hoch"] = "quer"
    stufe: Literal["2-3", "4-5", "6-8"] = "4-5"
    beschnitt: bool = False  # 3 mm Beschnitt rundum (Druckerei)
    personalisierung: dict[str, Any] = Field(default_factory=dict)


class Status(BaseModel):
    id: str
    zustand: Literal["wartet", "laeuft", "fertig", "fehler"]
    meldung: str = ""
    seiten: int = 0


def _redis() -> Redis:
    return Redis.from_url(get_settings().redis_url)


def dateiname(titel: str) -> str:
    sauber = re.sub(r"[^\w\- ]+", "", titel, flags=re.UNICODE).strip().replace(" ", "_")
    return (sauber or "Geschichte")[:60] + ".pdf"


def pdf_pfad(token: str) -> Path:
    return get_settings().storage_dir / "export" / f"{token}.pdf"


def _token_ok(token: str) -> bool:
    return re.fullmatch(r"[A-Za-z0-9_\-]{20,64}", token) is not None


@router.post("/pdf", response_model=Status, status_code=202)
async def pdf_anlegen(eingabe: PdfAuftrag, db: DB, ctx: Anfrager, request: Request):
    if ctx.rolle == Rolle.kind:
        return problem(
            403, "Im Kindermodus gibt es keinen Export. Bitte wechsle in die Eltern-Ansicht.", request.url.path
        )
    if bool(eingabe.geschichte_id) == bool(eingabe.bild_id):
        return problem(422, "Bitte wähle eine Geschichte oder ein Bild für das PDF.", request.url.path)
    if eingabe.bild_id:
        bild = db.get(GalerieBild, eingabe.bild_id)
        if bild is None or not besitz.darf_sehen(bild.besitzer, ctx):
            return problem(404, "Dieses Bild gibt es leider nicht.", request.url.path)
        titel = bild.titel
        geschichte = {
            "id": bild.id,
            "titel": bild.titel,
            "seiten": [{"nr": 1, "name": bild.titel, "daten": bild.daten}],
        }
        eingabe.format = "quer"
    else:
        story = db.get(Story, eingabe.geschichte_id)
        if story is not None and not besitz.darf_sehen(story.besitzer, ctx):
            story = None
        version = export_version(story) if story and story.status != StoryStatus.archiviert else None
        if story is None or version is None:
            return problem(404, "Diese Geschichte gibt es leider nicht.", request.url.path)
        titel = story.titel
        geschichte = {
            "id": story.id,
            "titel": story.titel,
            "seiten": [{"nr": s.nr, "name": s.name, "daten": s.daten} for s in version.seiten],
        }
    token = secrets.token_urlsafe(24)
    payload = {
        "geschichte": geschichte,
        "format": eingabe.format,
        "stufe": eingabe.stufe,
        "beschnitt": eingabe.beschnitt,
        "personalisierung": eingabe.personalisierung,
    }
    status_anfang = {"zustand": "wartet", "besitzer": ctx.nutzer.kennung, "titel": titel}
    r = _redis()
    try:
        await r.set(AUFTRAG + token, json.dumps(payload), ex=TTL)
        await r.set(STATUS + token, json.dumps(status_anfang), ex=TTL * 4)
    finally:
        await r.aclose()
    pool = await create_pool(RedisSettings.from_dsn(get_settings().redis_url), default_queue_name=QUEUE_NAME)
    try:
        await pool.enqueue_job("pdf_erzeugen", token)
    finally:
        await pool.aclose()
    return Status(id=token, zustand="wartet", seiten=len(geschichte["seiten"]))


@router.get("/auftrag/{token}")
async def auftrag(token: str, request: Request):
    """Für die Druckseite im Worker. Der Schlüssel ist nicht erratbar und läuft nach 15 Minuten ab."""
    if not _token_ok(token):
        return problem(404, "Diesen Auftrag gibt es nicht (mehr).", request.url.path)
    r = _redis()
    try:
        roh = await r.get(AUFTRAG + token)
    finally:
        await r.aclose()
    if roh is None:
        return problem(404, "Diesen Auftrag gibt es nicht (mehr).", request.url.path)
    return json.loads(roh)


async def _status(token: str, ctx) -> dict | None:
    if not _token_ok(token):
        return None
    r = _redis()
    try:
        roh = await r.get(STATUS + token)
    finally:
        await r.aclose()
    if roh is None:
        return None
    s = json.loads(roh)
    if ctx.rolle != Rolle.admin and s.get("besitzer") != ctx.nutzer.kennung:
        return None
    return s


@router.get("/{token}", response_model=Status)
async def status(token: str, ctx: Anfrager, request: Request):
    s = await _status(token, ctx)
    if s is None:
        return problem(404, "Diesen Export gibt es nicht (mehr). Bitte starte ihn neu.", request.url.path)
    return Status(id=token, zustand=s["zustand"], meldung=s.get("meldung", ""), seiten=s.get("seiten", 0))


@router.get("/{token}/datei")
async def datei(token: str, ctx: Anfrager, request: Request):
    s = await _status(token, ctx)
    pfad = pdf_pfad(token)
    if s is None or s["zustand"] != "fertig" or not pfad.is_file():
        return problem(404, "Diese PDF-Datei gibt es nicht (mehr). Bitte erstelle sie neu.", request.url.path)
    return FileResponse(pfad, media_type="application/pdf", filename=dateiname(s.get("titel", "")))
