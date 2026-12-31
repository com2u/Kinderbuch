"""WP-24/25: Anmeldung per Authelia-Header, Benutzerverwaltung, Credit-Konto (docs/03 Nr. 146)."""

import pytest

from app.config import get_settings

GEHEIM = "geheim-fuer-tests"


@pytest.fixture
def sso(monkeypatch, client, db):
    monkeypatch.setenv("AUTH_MODUS", "header")
    monkeypatch.setenv("AUTH_PROXY_SECRET", GEHEIM)
    get_settings.cache_clear()
    return client


def kopf(user="anna", gruppen="", name="Anna A.", email="anna@example.org", geheim=GEHEIM):
    h = {"Remote-User": user, "Remote-Groups": gruppen, "Remote-Name": name, "Remote-Email": email}
    if geheim is not None:
        h["X-Proxy-Secret"] = geheim
    return h


def test_dev_modus_hat_je_rolle_einen_platzhalter_mit_startguthaben(client, db):
    me = client.get("/api/me", headers={"X-Rolle": "eltern"}).json()
    assert me["kennung"] == "dev-eltern" and me["rolle"] == "eltern" and me["credits"] == 25
    assert me["modus"] == "dev"
    assert client.get("/api/me").json()["rolle"] == "admin"


def test_ohne_geheimnis_oder_benutzer_ist_man_nicht_angemeldet(sso):
    assert sso.get("/api/me").status_code == 401
    assert sso.get("/api/me", headers=kopf(geheim=None)).status_code == 401
    assert sso.get("/api/me", headers=kopf(geheim="falsch")).status_code == 401
    assert sso.get("/api/me", headers={"X-Proxy-Secret": GEHEIM}).status_code == 401
    # gefälschte Rolle ohne Anmeldung hilft nicht
    assert sso.get("/api/admin/nutzer", headers={"X-Rolle": "admin"}).status_code == 401


def test_ohne_eingerichtetes_geheimnis_wird_nichts_vertraut(monkeypatch, client):
    monkeypatch.setenv("AUTH_MODUS", "header")
    get_settings.cache_clear()
    assert client.get("/api/me", headers=kopf()).status_code == 503


def test_erster_login_legt_benutzer_mit_startguthaben_an(sso):
    me = sso.get("/api/me", headers=kopf()).json()
    assert me["kennung"] == "anna" and me["name"] == "Anna A." and me["email"] == "anna@example.org"
    assert me["rolle"] == "eltern" and me["credits"] == 25 and me["modus"] == "header"
    # zweiter Aufruf: kein zweites Startguthaben
    assert sso.get("/api/me", headers=kopf()).json()["credits"] == 25
    buchungen = sso.get("/api/me/credits", headers=kopf()).json()["buchungen"]
    assert [b["art"] for b in buchungen] == ["start"]


def test_authelia_gruppe_bestimmt_die_rolle_und_admin_gilt_immer(sso):
    assert sso.get("/api/me", headers=kopf("ben", "rpf-benutzer")).json()["rolle"] == "benutzer"
    assert sso.get("/api/me", headers=kopf("chef", "rpf-eltern,rpf-admin")).json()["rolle"] == "admin"
    # Admin-Gruppe später dazu → wird Admin
    assert sso.get("/api/me", headers=kopf("ben", "rpf-admin")).json()["rolle"] == "admin"


def test_x_rolle_darf_nur_herabstufen(sso):
    h = kopf("anna", "rpf-eltern")
    assert sso.get("/api/me", headers={**h, "X-Rolle": "admin"}).json()["geltende_rolle"] == "eltern"
    assert sso.get("/api/me", headers={**h, "X-Rolle": "kind"}).json()["geltende_rolle"] == "kind"
    assert sso.get("/api/me", headers={**h, "X-Rolle": "benutzer"}).json()["geltende_rolle"] == "benutzer"


def test_admin_kann_die_ansicht_als_eltern_oder_benutzer_waehlen(sso):
    h = kopf("chef", gruppen="rpf-admin")
    assert sso.get("/api/me", headers=h).json()["geltende_rolle"] == "admin"
    assert sso.get("/api/me", headers={**h, "X-Rolle": "eltern"}).json()["geltende_rolle"] == "eltern"
    assert sso.get("/api/me", headers={**h, "X-Rolle": "benutzer"}).json()["geltende_rolle"] == "benutzer"
    # in der Ansicht „Eltern“ gibt es keine Admin-Rechte
    assert sso.get("/api/admin/nutzer", headers={**h, "X-Rolle": "eltern"}).status_code == 403
    assert sso.get("/api/admin/nutzer", headers=h).status_code == 200


def test_admin_verwaltet_benutzer_und_credits(sso):
    chef = kopf("chef", "rpf-admin", "Chef")
    sso.get("/api/me", headers=kopf("anna"))
    liste = sso.get("/api/admin/nutzer", headers=chef).json()
    anna = next(n for n in liste if n["kennung"] == "anna")
    # Eltern dürfen die Verwaltung nicht sehen
    assert sso.get("/api/admin/nutzer", headers=kopf("anna")).status_code == 403

    ok = sso.patch(f"/api/admin/nutzer/{anna['id']}", headers=chef, json={"rolle": "benutzer"})
    assert ok.status_code == 200 and ok.json()["rolle"] == "benutzer"
    assert sso.get("/api/me", headers=kopf("anna")).json()["rolle"] == "benutzer"

    gut = sso.post(f"/api/admin/nutzer/{anna['id']}/credits", headers=chef, json={"betrag": 10, "grund": "Dankeschön"})
    assert gut.status_code == 201 and gut.json()["saldo"] == 35
    zu_viel = sso.post(f"/api/admin/nutzer/{anna['id']}/credits", headers=chef, json={"betrag": -100, "grund": "x"})
    assert zu_viel.status_code == 402
    assert sso.get("/api/me", headers=kopf("anna")).json()["credits"] == 35

    sperre = sso.patch(f"/api/admin/nutzer/{anna['id']}", headers=chef, json={"aktiv": False})
    assert sperre.json()["aktiv"] is False
    assert sso.get("/api/me", headers=kopf("anna")).status_code == 403


def test_admin_kann_sich_nicht_selbst_aussperren_und_legt_benutzer_vorab_an(sso):
    chef = kopf("chef", "rpf-admin")
    ich = sso.get("/api/me", headers=chef).json()
    assert sso.patch(f"/api/admin/nutzer/{ich['id']}", headers=chef, json={"aktiv": False}).status_code == 409
    assert sso.patch(f"/api/admin/nutzer/{ich['id']}", headers=chef, json={"rolle": "eltern"}).status_code == 409

    neu = sso.post(
        "/api/admin/nutzer", headers=chef, json={"kennung": "oma.lise", "rolle": "eltern", "email": "l@e.de"}
    )
    assert neu.status_code == 201 and neu.json()["credits"] == 25
    assert sso.post("/api/admin/nutzer", headers=chef, json={"kennung": "oma.lise"}).status_code == 409
    assert sso.post("/api/admin/nutzer", headers=chef, json={"kennung": "böse<>"}).status_code == 422


def test_eigener_name_aenderbar_email_nicht(sso):
    h = kopf("anna")
    sso.get("/api/me", headers=h)
    res = sso.patch("/api/me", headers=h, json={"name": "  Anna Neu  "})
    assert res.status_code == 200 and res.json()["name"] == "Anna Neu"
    assert sso.patch("/api/me", headers=h, json={"email": "x@y.de"}).status_code == 422
