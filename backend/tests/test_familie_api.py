"""Zentrales Familienprofil (docs/03 Nr. 98)."""

import pytest


def test_familie_anlegen_lesen_aendern(db, client):
    res = client.post("/api/familie", json={"personalisierung": {"name": "Lotta", "fell": {"hund": "#3b3b3b"}}})
    assert res.status_code == 201
    z = res.json()["zugang"]
    assert len(z) >= 22
    res = client.patch(
        f"/api/familie/{z}",
        json={"personalisierung": {"alter": 7, "fell": {"katze": "#e08a3c"}, "figuren": {"mama": {"haar": "kurz"}}}},
    )
    p = res.json()["personalisierung"]
    assert p["name"] == "Lotta" and p["alter"] == 7
    assert p["fell"] == {"hund": "#3b3b3b", "katze": "#e08a3c"}  # je Tierart zusammengeführt
    client.patch(f"/api/familie/{z}", json={"personalisierung": {"figuren": {"papa": {"brille": True}}}})
    assert client.get(f"/api/familie/{z}").json()["personalisierung"]["figuren"] == {
        "mama": {"haar": "kurz"},
        "papa": {"brille": True},
    }


@pytest.mark.parametrize("falsch", [{"name": ""}, {"nachname": "X"}, {"alter": 30}])
def test_familie_pruefung(db, client, falsch):
    assert client.post("/api/familie", json={"personalisierung": falsch}).status_code == 422


def test_unbekannte_familie(db, client):
    assert client.get("/api/familie/gibtsnicht").status_code == 404
    assert client.patch("/api/familie/gibtsnicht", json={"personalisierung": {}}).status_code == 404


# ------------------------------------------------------------ Besitz je Konto (docs/03 Nr. 151)
def test_jedes_konto_hat_sein_eigenes_profil(client, db):
    eltern, benutzer = {"X-Rolle": "eltern"}, {"X-Rolle": "benutzer"}
    assert (
        client.patch("/api/familie/mein", json={"personalisierung": {"name": "Mia"}}, headers=eltern).status_code == 200
    )
    assert client.get("/api/familie/mein", headers=eltern).json()["personalisierung"] == {"name": "Mia"}
    assert (
        client.get("/api/familie/mein", headers=benutzer).json()["personalisierung"] == {}
    )  # fremdes bleibt unsichtbar
    # das Kind sieht das Profil des Kontos, ändert es aber nicht
    assert client.get("/api/familie/mein", headers={"X-Rolle": "kind"}).json()["personalisierung"] == {"name": "Mia"}
    assert (
        client.patch(
            "/api/familie/mein", json={"personalisierung": {"name": "X"}}, headers={"X-Rolle": "kind"}
        ).status_code
        == 403
    )


def test_altes_profil_wird_einmal_uebernommen_und_ist_dann_nur_noch_ueber_das_konto_da(client, db):
    alt = client.post("/api/familie", json={"personalisierung": {"name": "Alt"}}).json()
    mein = client.get(f"/api/familie/mein?uebernehmen={alt['zugang']}", headers={"X-Rolle": "eltern"}).json()
    assert mein["personalisierung"]["name"] == "Alt"
    assert client.get(f"/api/familie/{alt['zugang']}").status_code == 404  # der Link gilt nicht mehr
    # ein anderes Konto kann es nicht mehr übernehmen
    fremd = client.get(f"/api/familie/mein?uebernehmen={alt['zugang']}", headers={"X-Rolle": "benutzer"}).json()
    assert fremd["personalisierung"] == {}
