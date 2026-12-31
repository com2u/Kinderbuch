from fastapi import FastAPI
from fastapi.testclient import TestClient

from app.problems import PROBLEM_MEDIA_TYPE, install_problem_handlers


def test_unbekannte_route_liefert_problem_json(client):
    res = client.get("/api/gibt-es-nicht")
    assert res.status_code == 404
    assert res.headers["content-type"].startswith(PROBLEM_MEDIA_TYPE)
    body = res.json()
    assert body["status"] == 404
    assert body["title"] == "Das haben wir leider nicht gefunden."
    assert body["instance"] == "/api/gibt-es-nicht"


def _app_mit_fehlern() -> FastAPI:
    app = FastAPI()
    install_problem_handlers(app)

    @app.get("/kaputt")
    def kaputt():
        raise RuntimeError("geheim")

    @app.get("/zahl/{n}")
    def zahl(n: int):
        return {"n": n}

    return app


def test_unerwarteter_fehler_verraet_keine_details():
    res = TestClient(_app_mit_fehlern(), raise_server_exceptions=False).get("/kaputt")
    assert res.status_code == 500
    assert "geheim" not in res.text
    assert res.json()["title"].startswith("Da ist etwas schiefgegangen")


def test_validierungsfehler_als_satz_mit_feldern():
    res = TestClient(_app_mit_fehlern()).get("/zahl/abc")
    assert res.status_code == 422
    body = res.json()
    assert body["title"] == "Einige Angaben passen noch nicht."
    assert body["fehler"][0]["feld"] == "path.n"
