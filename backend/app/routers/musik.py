"""Hintergrundmusik (WP-16, docs/03 Nr. 125, 135): Der Admin lädt lizenzfreie Stücke hoch (MP3/OGG).

Gespeichert als Asset (typ = musik): `zweck` = Titel, `einwilligung` = Rechte {lizenz, quelle, urheber}
(specs/10: „vorproduzierte Songs mit dokumentierten Rechten“). Die Datei liegt unter storage/musik/.
"""

from pathlib import Path
from typing import Annotated

from fastapi import APIRouter, Depends, File, Form, Request, UploadFile
from fastapi.responses import FileResponse, Response
from pydantic import BaseModel, ConfigDict, StringConstraints
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..db import get_session
from ..models import Asset
from ..models.typen import AssetTyp
from ..problems import problem
from ..rollen import Admin

router = APIRouter(prefix="/musik", tags=["musik"])
DB = Annotated[Session, Depends(get_session)]
Text120 = Annotated[str, StringConstraints(strip_whitespace=True, max_length=120)]
Titel = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]

MAX_BYTES = 15 * 1024 * 1024
NICHT_DA = "Dieses Musikstück gibt es nicht."
ARTEN = {".mp3": "audio/mpeg", ".ogg": "audio/ogg"}


class MusikAus(BaseModel):
    id: int
    titel: str
    lizenz: str
    quelle: str
    urheber: str
    url: str


class MusikAenderung(BaseModel):
    model_config = ConfigDict(extra="forbid")

    titel: Titel | None = None
    lizenz: Text120 | None = None
    quelle: Text120 | None = None
    urheber: Text120 | None = None


def _ordner() -> Path:
    return get_settings().storage_dir / "musik"


def _aus(a: Asset) -> MusikAus:
    r = a.einwilligung or {}
    return MusikAus(
        id=a.id,
        titel=a.zweck,
        lizenz=str(r.get("lizenz", "")),
        quelle=str(r.get("quelle", "")),
        urheber=str(r.get("urheber", "")),
        url=f"/api/musik/{a.id}/datei",
    )


def _art(daten: bytes) -> str | None:
    """Dateiart an den ersten Bytes erkennen (nicht am Namen): OGG, MP3 mit ID3-Kopf oder Frame-Sync."""
    if daten[:4] == b"OggS":
        return ".ogg"
    if daten[:3] == b"ID3" or (len(daten) > 1 and daten[0] == 0xFF and (daten[1] & 0xE0) == 0xE0):
        return ".mp3"
    return None


def _musik(db: Session, musik_id: int) -> Asset | None:
    a = db.get(Asset, musik_id)
    return a if a is not None and a.typ == AssetTyp.musik and a.datei else None


@router.get("", response_model=list[MusikAus])
def liste(db: DB):
    stuecke = db.scalars(select(Asset).where(Asset.typ == AssetTyp.musik).order_by(Asset.zweck))
    return [_aus(a) for a in stuecke if a.datei]


@router.post("", response_model=MusikAus, status_code=201)
async def hochladen(
    db: DB,
    _: Admin,
    request: Request,
    datei: Annotated[UploadFile, File(description="MP3 oder OGG")],
    titel: Annotated[str, Form()],
    lizenz: Annotated[str, Form()] = "",
    quelle: Annotated[str, Form()] = "",
    urheber: Annotated[str, Form()] = "",
):
    daten = await datei.read(MAX_BYTES + 1)
    if len(daten) > MAX_BYTES:
        return problem(413, "Die Datei ist zu groß (höchstens 15 MB).", request.url.path)
    endung = _art(daten)
    if endung is None:
        return problem(422, "Bitte eine MP3- oder OGG-Datei hochladen.", request.url.path)
    titel = titel.strip()[:120]
    if not titel:
        return problem(422, "Bitte einen Titel angeben.", request.url.path)
    if not lizenz.strip():
        return problem(422, "Bitte die Lizenz angeben (z. B. CC0).", request.url.path)
    a = Asset(
        typ=AssetTyp.musik,
        besitzer="admin",
        zweck=titel,
        einwilligung={"lizenz": lizenz.strip()[:120], "quelle": quelle.strip()[:120], "urheber": urheber.strip()[:120]},
    )
    db.add(a)
    db.flush()
    ordner = _ordner()
    ordner.mkdir(parents=True, exist_ok=True)
    (ordner / f"{a.id}{endung}").write_bytes(daten)
    a.datei = f"musik/{a.id}{endung}"
    db.commit()
    return _aus(a)


@router.patch("/{musik_id}", response_model=MusikAus)
def aendern(musik_id: int, eingabe: MusikAenderung, db: DB, _: Admin, request: Request):
    a = _musik(db, musik_id)
    if a is None:
        return problem(404, NICHT_DA, request.url.path)
    if eingabe.titel is not None:
        a.zweck = eingabe.titel
    rechte = dict(a.einwilligung or {})
    for feld in ("lizenz", "quelle", "urheber"):
        wert = getattr(eingabe, feld)
        if wert is not None:
            rechte[feld] = wert
    a.einwilligung = rechte
    db.commit()
    return _aus(a)


@router.delete("/{musik_id}", status_code=204)
def entfernen(musik_id: int, db: DB, _: Admin, request: Request):
    """Stück löschen; Geschichten, die es noch nennen, spielen dann ohne Musik."""
    a = _musik(db, musik_id)
    if a is None:
        return problem(404, NICHT_DA, request.url.path)
    pfad = get_settings().storage_dir / a.datei
    pfad.unlink(missing_ok=True)
    db.delete(a)
    db.commit()
    return Response(status_code=204)


@router.get("/{musik_id}/datei")
def datei(musik_id: int, db: DB, request: Request):
    a = _musik(db, musik_id)
    pfad = get_settings().storage_dir / a.datei if a else None
    if a is None or pfad is None or not pfad.is_file():
        return problem(404, NICHT_DA, request.url.path)
    return FileResponse(
        pfad,
        media_type=ARTEN.get(pfad.suffix, "application/octet-stream"),
        headers={"Cache-Control": "public, max-age=86400", "X-Content-Type-Options": "nosniff"},
    )
