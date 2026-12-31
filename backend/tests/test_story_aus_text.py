"""WP-12: Story aus Text (docs/03 Nr. 152). Der echte KI-Dienst wird nie aufgerufen."""

import json

import httpx
import pytest

from app.ai import anbieter
from app.config import get_settings

TEXT = (
    "Mia wacht morgens auf und sieht die Sonne. Sie läuft mit ihrem Hund Bello in den Garten und spielt mit dem Ball. "
    "Am Abend schlafen beide müde im Bett ein."
)
ANTWORT = {
    "titel": "Mias Tag",
    "seiten": [
        {
            "name": "Aufwachen",
            "szene": "Mia sitzt im Bett, die Sonne scheint.",
            "hintergrund": "bg_gibt_es_nicht",
            "texte": {
                "2-3": "{kind.name} wacht auf.",
                "4-5": "{kind.name} wacht auf. Die Sonne scheint {kind.ihm_ihr}.",
            },
        },
        {
            "name": "Im Garten",
            "szene": "Kind und Hund spielen mit dem Ball.",
            "hintergrund": None,
            "texte": {
                "2-3": "Wuff! {haustier.name} rennt.",
                "4-5": "{haustier.name} rennt {kind.ihm_ihr} nach. {boese.placeholder}",
            },
        },
    ],
}


@pytest.fixture
def ki(monkeypatch, client, db):
    gesendet = []

    def antworten(req: httpx.Request) -> httpx.Response:
        gesendet.append(json.loads(req.content))
        return httpx.Response(200, json={"model": "m", "choices": [{"message": {"content": json.dumps(ANTWORT)}}]})

    monkeypatch.setattr(anbieter, "TRANSPORT", httpx.MockTransport(antworten))
    monkeypatch.setenv("AI_CLOUD_API_KEY", "nur-ein-testwert")
    get_settings.cache_clear()
    client.gesendet = gesendet
    return client


def vorschlag(client, text=TEXT, headers=None, personalisierung=None):
    return client.post(
        "/api/ki/story-vorschlag",
        json={"text": text, "stufen": ["2-3", "4-5"], "personalisierung": personalisierung or {}},
        headers=headers or {},
    )


def test_vorschlag_ersetzt_namen_vor_dem_senden_und_prueft_die_antwort(ki):
    res = vorschlag(ki, personalisierung={"name": "Mia", "tierName": "Bello"})
    assert res.status_code == 200, res.text
    gesendet = json.dumps(ki.gesendet)
    assert "Mia" not in gesendet.replace("Mias Tag", "") and "Bello" not in gesendet
    assert "{kind.name}" in gesendet and "{haustier.name}" in gesendet
    b = res.json()
    assert b["titel"] == "Mias Tag" and len(b["seiten"]) == 2
    assert b["seiten"][0]["hintergrund"] is None  # unbekannter Hintergrund fällt weg
    assert b["seiten"][1]["texte"]["4-5"] == "{haustier.name} rennt {kind.ihm_ihr} nach."  # erfundener Platzhalter weg
    assert set(b["seiten"][0]["texte"]) == {"2-3", "4-5"}


def test_eltern_zahlen_fuenf_credits_admin_nichts(ki):
    assert vorschlag(ki, headers={"X-Rolle": "eltern"}).status_code == 200
    assert ki.get("/api/me", headers={"X-Rolle": "eltern"}).json()["credits"] == 20
    assert vorschlag(ki).status_code == 200
    assert ki.get("/api/me", headers={"X-Rolle": "admin"}).json()["credits"] == 25


def test_kindermodus_und_zu_kurze_texte_gehen_nicht(ki):
    assert vorschlag(ki, headers={"X-Rolle": "kind"}).status_code == 403
    assert vorschlag(ki, text="Zu kurz.").status_code == 422
    assert ki.gesendet == []


def test_unbrauchbare_antwort_kostet_nichts(monkeypatch, ki):
    monkeypatch.setattr(
        anbieter,
        "TRANSPORT",
        httpx.MockTransport(
            lambda r: httpx.Response(200, json={"model": "m", "choices": [{"message": {"content": '{"titel": "x"}'}}]})
        ),
    )
    res = vorschlag(ki, headers={"X-Rolle": "eltern"})
    assert res.status_code == 502
    assert ki.get("/api/me", headers={"X-Rolle": "eltern"}).json()["credits"] == 25


def test_geschichte_aus_vorschlag_gehoert_dem_konto(ki, db):
    seiten = [
        {"name": "Aufwachen", "szene": "Sonne", "hintergrund": "bg_himmel", "texte": {"2-3": "{kind.name} wacht auf."}},
        {"name": "Garten", "hintergrund": None, "texte": {"4-5": "Es wird Abend."}},
    ]
    eltern = {"X-Rolle": "eltern"}
    res = ki.post(
        "/api/geschichten/aus-vorschlag",
        json={"titel": "Mias Tag", "genre": "alltag", "stufen": ["2-3", "4-5"], "seiten": seiten},
        headers=eltern,
    )
    assert res.status_code == 201, res.text
    g = res.json()
    assert [s["nr"] for s in g["seiten"]] == [1, 2, 3] and g["bearbeitbar"] is True
    assert g["seiten"][1]["status"] == "skizze" and g["seiten"][2]["status"] == "text"
    assert g["seiten"][2]["daten"]["texte"][0]["text"] == {"2-3": "Es wird Abend.", "4-5": "Es wird Abend."}
    assert g["seiten"][1]["daten"]["szene"] == "Sonne"
    assert ki.get(f"/api/geschichten/{g['id']}", headers={"X-Rolle": "benutzer"}).status_code == 404
    assert (
        ki.post(
            "/api/geschichten/aus-vorschlag",
            json={"titel": "x", "genre": "alltag", "seiten": seiten},
            headers={"X-Rolle": "kind"},
        ).status_code
        == 403
    )
