"""FastAPI-Anwendung. Start: ``uvicorn app.main:app``."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from . import __version__
from .config import get_settings
from .logging_setup import setup_logging
from .problems import install_problem_handlers
from .routers import bilder, export, familie, geschichten, health, katalog, ki, konto, musik, projekte, vorlesen


def create_app() -> FastAPI:
    settings = get_settings()
    setup_logging(settings.log_level)
    app = FastAPI(
        title="RainbowPopcornFactory API",
        version=__version__,
        docs_url="/api/docs",
        openapi_url="/api/openapi.json",
    )
    install_problem_handlers(app)
    herkunft = [o.strip().rstrip("/") for o in settings.cors_origins.split(",") if o.strip()]
    if herkunft:  # Webseite und API liegen auf verschiedenen Adressen (docs/05_Betrieb_Anmeldung.md)
        app.add_middleware(
            CORSMiddleware,
            allow_origins=herkunft,
            allow_credentials=True,  # Login-Cookie von Authelia
            allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
            allow_headers=["Content-Type", "X-Rolle", "Accept"],
            expose_headers=["Content-Disposition"],
            max_age=600,
        )
    app.include_router(health.router, prefix="/api")
    app.include_router(katalog.router, prefix="/api")
    app.include_router(geschichten.router, prefix="/api")
    app.include_router(projekte.router, prefix="/api")
    app.include_router(bilder.router, prefix="/api")
    app.include_router(familie.router, prefix="/api")
    app.include_router(ki.router, prefix="/api")
    app.include_router(musik.router, prefix="/api")
    app.include_router(vorlesen.router, prefix="/api")
    app.include_router(export.router, prefix="/api")
    app.include_router(konto.router, prefix="/api")
    return app


app = create_app()
