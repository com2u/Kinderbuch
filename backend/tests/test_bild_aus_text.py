"""Bild aus Text (docs/03 Nr. 157). Der echte KI-Dienst wird nie aufgerufen."""

import json

import httpx
import pytest

from app.ai import anbieter
from app.config import get_settings

ANTWORT = {
    "erklaerung": "Ein Wohnzimmer mit Ball.",
    "operationen": [
        {"op": "add_instance", "katalog": "bg_wohnzimmer", "position": {"x": 0, "y": 0}},
        {"op": "add_instance", "katalog": "ballon", "position": {"x": 120, "y": 150}},
    ],
}


@pytest.fixture
def ki(monkeypatch, client, db):
    def antworten(req: httpx.Request) -> httpx.Response:
        return httpx.Response(200, json={"model": "m", "choices": [{"message": {"content": json.dumps(ANTWORT)}}]})

    monkeypatch.setattr(anbieter, "TRANSPORT", httpx.MockTransport(antworten))
    monkeypatch.setenv("AI_CLOUD_API_KEY", "nur-ein-testwert")
    get_settings.cache_clear()
    return client


def neues_bild(client, rolle):
    res = client.post("/api/bilder", json={"titel": "Mein Zimmer", "typ": "wimmelbild"}, headers={"X-Rolle": rolle})
    assert res.status_code == 201
    return res.json()["id"]


def vorschlag(client, bild_id, rolle, text="Ein Wohnzimmer mit einem Ballon"):
    return client.post("/api/ki/bild-vorschlag", json={"bild_id": bild_id, "text": text}, headers={"X-Rolle": rolle})


def credits(client, rolle):
    return client.get("/api/me/credits", headers={"X-Rolle": rolle}).json()["saldo"]


def test_eltern_bekommen_einen_vorschlag_mit_hintergrund_und_zahlen_drei_credits(ki):
    bild = neues_bild(ki, "eltern")
    vorher = credits(ki, "eltern")
    res = vorschlag(ki, bild, "eltern")
    assert res.status_code == 200, res.text
    ops = res.json()["operationen"]
    assert [o["katalog"] for o in ops] == ["bg_wohnzimmer", "ballon"]
    assert credits(ki, "eltern") == vorher - 3


def test_admin_zahlt_nichts(ki):
    bild = neues_bild(ki, "admin")
    vorher = credits(ki, "admin")
    assert vorschlag(ki, bild, "admin").status_code == 200
    assert credits(ki, "admin") == vorher


def test_kindermodus_und_fremde_bilder_gehen_nicht(ki):
    bild = neues_bild(ki, "eltern")
    assert vorschlag(ki, bild, "kind").status_code == 403
    assert vorschlag(ki, bild, "benutzer").status_code == 404  # gehört einem anderen Konto
    assert vorschlag(ki, "gibt-es-nicht", "eltern").status_code == 404


def test_unbrauchbare_antwort_kostet_nichts(monkeypatch, ki):
    monkeypatch.setattr(
        anbieter,
        "TRANSPORT",
        httpx.MockTransport(
            lambda r: httpx.Response(
                200, json={"model": "m", "choices": [{"message": {"content": json.dumps({"operationen": []})}}]}
            )
        ),
    )
    bild = neues_bild(ki, "eltern")
    vorher = credits(ki, "eltern")
    assert vorschlag(ki, bild, "eltern").status_code == 502
    assert credits(ki, "eltern") == vorher
