"""Vorlesen (WP-16, docs/03 Nr. 137): Text → MP3 mit Satzzeiten, erzeugt auf dem Server (Piper) und gespeichert."""

from typing import Annotated

from fastapi import APIRouter, Request
from fastapi.concurrency import run_in_threadpool
from fastapi.responses import FileResponse
from pydantic import BaseModel, ConfigDict, StringConstraints

from ..problems import problem
from ..services import sprache

router = APIRouter(prefix="/vorlesen", tags=["vorlesen"])
Text = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=sprache.MAX_ZEICHEN)]


class StimmeAus(BaseModel):
    id: str
    name: str
    beschreibung: str
    installiert: bool


class Stimmen(BaseModel):
    bereit: bool
    standard: str
    stimmen: list[StimmeAus]


class Auftrag(BaseModel):
    model_config = ConfigDict(extra="forbid")

    text: Text
    stimme: str | None = None


class Satz(BaseModel):
    von: int
    bis: int
    start: float
    ende: float


class Vorlesen(BaseModel):
    url: str
    stimme: str
    dauer: float
    saetze: list[Satz]


@router.get("/stimmen", response_model=Stimmen)
def stimmen():
    da = sprache.piper_da()
    liste = [
        StimmeAus(id=s.id, name=s.name, beschreibung=s.beschreibung, installiert=da and sprache.installiert(s))
        for s in sprache.STIMMEN
    ]
    return Stimmen(bereit=any(s.installiert for s in liste), standard=sprache.STANDARD, stimmen=liste)


@router.post("", response_model=Vorlesen)
async def vorlesen(auftrag: Auftrag, request: Request):
    """Liefert die Audiodatei zum Text; beim ersten Mal wird sie erzeugt (meist unter 2 Sekunden)."""
    try:
        s = sprache.stimme(auftrag.stimme)
        meta = await run_in_threadpool(sprache.erzeugen, auftrag.text, s)
    except sprache.SpracheFehler as e:
        return problem(e.status, e.text, request.url.path)
    return Vorlesen(
        url=f"/api/vorlesen/datei/{meta['datei']}", stimme=meta["stimme"], dauer=meta["dauer"], saetze=meta["saetze"]
    )


@router.get("/datei/{name}")
def datei(name: str, request: Request):
    pfad = sprache.datei(name)
    if pfad is None:
        return problem(404, "Diese Vorlese-Datei gibt es nicht.", request.url.path)
    return FileResponse(
        pfad,
        media_type="audio/mpeg",
        headers={"Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff"},
    )
