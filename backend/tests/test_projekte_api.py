"""Projekte mit Personalisierung (WP-08)."""

import pytest

from app.services.seed import import_daten


@pytest.fixture
def api(db, client, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    return client


def test_projekt_anlegen_lesen_aendern(api):
    res = api.post("/api/projekte", json={"story_id": "urlaub", "personalisierung": {"name": "Ben", "pron": "er"}})
    assert res.status_code == 201
    p = res.json()
    assert p["story_id"] == "urlaub" and p["version"] == 1
    assert p["personalisierung"] == {"name": "Ben", "pron": "er"}
    assert len(p["zugang"]) >= 22  # ≥ 128 Bit

    res = api.patch(f"/api/projekte/{p['zugang']}", json={"personalisierung": {"alter": 7, "tier": "katze"}})
    assert res.json()["personalisierung"] == {"name": "Ben", "pron": "er", "alter": 7, "tier": "katze"}
    assert api.get(f"/api/projekte/{p['zugang']}").json()["personalisierung"]["tier"] == "katze"


@pytest.mark.parametrize(
    "falsch",
    [
        {"name": ""},
        {"name": "x" * 41},
        {"alter": 0},
        {"alter": 13},
        {"pron": "es"},
        {"tier": "drache"},
        {"farbe": "rot"},
        {"nachname": "Muster"},  # unbekannte Felder (Datensparsamkeit)
    ],
)
def test_ungueltige_personalisierung_wird_abgelehnt(api, falsch):
    res = api.post("/api/projekte", json={"story_id": "urlaub", "personalisierung": falsch})
    assert res.status_code == 422
    assert res.json()["title"] == "Einige Angaben passen noch nicht."


def test_unbekannte_projekte_und_geschichten(api):
    assert api.get("/api/projekte/gibtsnicht").status_code == 404
    assert api.patch("/api/projekte/gibtsnicht", json={"personalisierung": {}}).status_code == 404
    assert api.post("/api/projekte", json={"story_id": "gibtsnicht"}).status_code == 404


def test_namen_werden_bereinigt(api):
    p = api.post("/api/projekte", json={"story_id": "gutenacht", "personalisierung": {"name": "  Ella  "}}).json()
    assert p["personalisierung"]["name"] == "Ella"


def test_aussehen_der_figuren_und_fellfarbe(api):
    werte = {
        "figuren": {"mama": {"haar": "kurz", "kleidung": "#2e86de"}, "freund1": {"brille": True}},
        "fell": {"hund": "#3b3b3b"},
    }
    p = api.post("/api/projekte", json={"story_id": "urlaub", "personalisierung": werte}).json()
    assert p["personalisierung"]["figuren"]["mama"] == {"haar": "kurz", "kleidung": "#2e86de"}
    assert p["personalisierung"]["fell"] == {"hund": "#3b3b3b"}


@pytest.mark.parametrize(
    "falsch",
    [
        {"figuren": {"oma": {"haar": "kurz"}}},
        {"figuren": {"mama": {"haar": "irokese"}}},
        {"fell": {"drache": "#ffffff"}},
    ],
)
def test_ungueltiges_aussehen(api, falsch):
    assert api.post("/api/projekte", json={"story_id": "urlaub", "personalisierung": falsch}).status_code == 422


def test_objekt_eigenschaften_je_geschichte(api):
    """Paket D: {objekt: {achse: wert}} wird gespeichert; Unsinn wird abgelehnt."""
    p = api.post("/api/projekte", json={"story_id": "urlaub"}).json()
    ok = {"objekte": {"drache": {"farbe": "rot", "fluegel": True, "zahl": 3}}}
    res = api.patch(f"/api/projekte/{p['zugang']}", json={"personalisierung": ok})
    assert res.status_code == 200
    assert res.json()["personalisierung"]["objekte"]["drache"]["farbe"] == "rot"
    for falsch in ({"Drache": {"farbe": "rot"}}, {"drache": {"1x": "rot"}}, {"drache": {"farbe": ["rot"]}}):
        assert (
            api.patch(f"/api/projekte/{p['zugang']}", json={"personalisierung": {"objekte": falsch}}).status_code == 422
        )
