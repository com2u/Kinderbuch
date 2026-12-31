"""CORS (Betrieb: Webseite bei einem anderen Anbieter als das Backend)."""

from fastapi.testclient import TestClient

from app.config import get_settings
from app.main import create_app


def test_cors_nur_fuer_die_erlaubte_herkunft(monkeypatch):
    monkeypatch.setenv("CORS_ORIGINS", "https://app.rainbowpopcornfactory.com")
    get_settings.cache_clear()
    try:
        with TestClient(create_app(), raise_server_exceptions=False) as c:
            ok = c.options(
                "/api/health",
                headers={
                    "Origin": "https://app.rainbowpopcornfactory.com",
                    "Access-Control-Request-Method": "GET",
                    "Access-Control-Request-Headers": "x-rolle",
                },
            )
            assert ok.headers["access-control-allow-origin"] == "https://app.rainbowpopcornfactory.com"
            assert ok.headers["access-control-allow-credentials"] == "true"
            fremd = c.options(
                "/api/health", headers={"Origin": "https://boese.example", "Access-Control-Request-Method": "GET"}
            )
            assert "access-control-allow-origin" not in fremd.headers
    finally:
        get_settings.cache_clear()


def test_ohne_einstellung_kein_cors():
    get_settings.cache_clear()
    with TestClient(create_app(), raise_server_exceptions=False) as c:
        res = c.options("/api/health", headers={"Origin": "https://x.example", "Access-Control-Request-Method": "GET"})
        assert "access-control-allow-origin" not in res.headers
