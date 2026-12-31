"""Fehlerantworten als RFC-7807-Problem-JSON mit deutschen, nutzerfreundlichen Meldungen (01 §6)."""

import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

log = logging.getLogger(__name__)

PROBLEM_MEDIA_TYPE = "application/problem+json"

# Freundliche Sätze für die Oberfläche, je HTTP-Status
MELDUNGEN: dict[int, str] = {
    400: "Die Anfrage konnte nicht verstanden werden.",
    401: "Bitte melde dich zuerst an.",
    403: "Dafür fehlt die Berechtigung.",
    404: "Das haben wir leider nicht gefunden.",
    405: "Diese Aktion ist hier nicht möglich.",
    409: "Das wurde inzwischen geändert. Bitte lade die Seite neu.",
    413: "Die Datei ist zu groß.",
    422: "Einige Angaben passen noch nicht.",
    429: "Gerade kommen zu viele Anfragen. Bitte versuche es gleich noch einmal.",
    500: "Da ist etwas schiefgegangen. Bitte versuche es später noch einmal.",
    503: "Der Dienst ist gerade nicht erreichbar. Bitte versuche es später noch einmal.",
}


def problem(status: int, detail: str | None = None, instance: str | None = None, **extra) -> JSONResponse:
    body = {
        "type": "about:blank",
        "title": MELDUNGEN.get(status, MELDUNGEN[500] if status >= 500 else MELDUNGEN[400]),
        "status": status,
    }
    if detail:
        body["detail"] = detail
    if instance:
        body["instance"] = instance
    body.update(extra)
    return JSONResponse(body, status_code=status, media_type=PROBLEM_MEDIA_TYPE)


def install_problem_handlers(app: FastAPI) -> None:
    @app.exception_handler(StarletteHTTPException)
    async def _http(request: Request, exc: StarletteHTTPException) -> JSONResponse:
        detail = exc.detail if isinstance(exc.detail, str) and exc.detail not in ("Not Found",) else None
        return problem(exc.status_code, detail, request.url.path)

    @app.exception_handler(RequestValidationError)
    async def _validation(request: Request, exc: RequestValidationError) -> JSONResponse:
        fehler = [{"feld": ".".join(str(p) for p in e["loc"]), "art": e["type"]} for e in exc.errors()]
        return problem(422, None, request.url.path, fehler=fehler)

    @app.exception_handler(Exception)
    async def _unhandled(request: Request, exc: Exception) -> JSONResponse:
        log.exception("Unerwarteter Fehler", extra={"pfad": request.url.path})
        return problem(500, None, request.url.path)
