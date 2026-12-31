"""PDF-Export (WP-13, docs/03 Nr. 155): Rechte und Eingabeprüfung. Der echte Druck läuft im Worker (Chromium)."""

import pytest


def test_kindermodus_darf_nicht_exportieren(db, client):
    res = client.post("/api/export/pdf", json={"geschichte_id": "x"}, headers={"X-Rolle": "kind"})
    assert res.status_code == 403
    assert "Kindermodus" in res.json()["detail"]


def test_unbekannte_geschichte_gibt_404(db, client):
    res = client.post("/api/export/pdf", json={"geschichte_id": "gibt-es-nicht"}, headers={"X-Rolle": "eltern"})
    assert res.status_code == 404


@pytest.mark.parametrize("pfad", ["auftrag/kurz", "kurz", "kurz/datei", "auftrag/../../etc"])
def test_ungueltiger_schluessel_gibt_404(db, client, pfad):
    assert client.get(f"/api/export/{pfad}").status_code == 404


@pytest.mark.parametrize("falsch", [{"format": "quadrat"}, {"stufe": "9-9"}])
def test_falsche_angaben_werden_abgelehnt(db, client, falsch):
    res = client.post("/api/export/pdf", json={"geschichte_id": "x", **falsch}, headers={"X-Rolle": "admin"})
    assert res.status_code == 422


def test_unbekanntes_bild_gibt_404(db, client):
    res = client.post("/api/export/pdf", json={"bild_id": "gibt-es-nicht"}, headers={"X-Rolle": "eltern"})
    assert res.status_code == 404
    assert "Bild" in res.json()["detail"]


def test_bild_im_kindermodus_nicht_exportierbar(db, client):
    res = client.post("/api/export/pdf", json={"bild_id": "x"}, headers={"X-Rolle": "kind"})
    assert res.status_code == 403


@pytest.mark.parametrize("eingabe", [{}, {"geschichte_id": "a", "bild_id": "b"}])
def test_geschichte_oder_bild_genau_eines(db, client, eingabe):
    res = client.post("/api/export/pdf", json=eingabe, headers={"X-Rolle": "admin"})
    assert res.status_code == 422
