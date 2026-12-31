"""Katalog-API (WP-04): Objekte, Versionen, Varianten, Upload mit Prüfung, Auslieferung mit CSP."""

import json

import pytest

from app.config import get_settings
from app.services.seed import import_daten
from tests.test_svg_pruefung import GUELTIG, UNSICHER


@pytest.fixture
def api(db, client, tmp_path, monkeypatch):
    monkeypatch.setenv("STORAGE_DIR", str(tmp_path / "storage"))
    get_settings.cache_clear()
    return client


def _objekt(api, oid="haustier.hund", kategorie="tiere"):
    res = api.post("/api/katalog/objekte", json={"id": oid, "name": "Bello", "kategorie": kategorie})
    assert res.status_code == 201, res.text
    return res.json()


def _version(api, oid="haustier.hund"):
    res = api.post(f"/api/katalog/objekte/{oid}/versionen", json={"prompt": "Hund", "quelle": "upload"})
    assert res.status_code == 201, res.text
    return res.json()


def _hochladen(api, version_id, daten: bytes, schluessel=None):
    return api.post(
        f"/api/katalog/versionen/{version_id}/varianten",
        files={"datei": ("bild.svg", daten, "image/svg+xml")},
        data={"schluessel": json.dumps(schluessel or {})},
    )


def test_gueltiges_svg_wird_gespeichert_und_mit_csp_ausgeliefert(api):
    _objekt(api)
    version = _version(api)
    res = _hochladen(api, version["id"], GUELTIG.encode(), {"pose": "steht"})
    assert res.status_code == 201, res.text
    variante = res.json()
    assert variante["breite"] == 40 and variante["hoehe"] == 40
    assert variante["ursprung"] == {"x": 0, "y": 0}  # Fußpunkt: Mitte unten der viewBox

    pfad = get_settings().storage_dir / "katalog" / "haustier.hund" / "v1"
    assert len(list(pfad.glob("*.svg"))) == 1

    bild = api.get(variante["url"])
    assert bild.status_code == 200
    assert bild.headers["content-type"].startswith("image/svg+xml")
    assert bild.headers["content-security-policy"] == "default-src 'none'; style-src 'unsafe-inline'"
    assert bild.headers["x-content-type-options"] == "nosniff"
    assert bild.text.startswith("<svg")
    assert api.get(variante["url"], headers={"If-None-Match": bild.headers["etag"]}).status_code == 304


@pytest.mark.parametrize("fall", ["script", "foreignObject", "image extern", "XXE externe Entität", "onload", "text"])
def test_unsicheres_svg_wird_abgelehnt_und_nicht_gespeichert(api, fall):
    _objekt(api)
    version = _version(api)
    res = _hochladen(api, version["id"], UNSICHER[fall])
    assert res.status_code == 422
    body = res.json()
    assert body["title"] == "Einige Angaben passen noch nicht."
    assert body["detail"].startswith("Das SVG wurde abgelehnt")
    assert body["pruefbericht"]["ok"] is False
    assert not (get_settings().storage_dir / "katalog").exists() or not list(
        (get_settings().storage_dir / "katalog").rglob("*.svg")
    )
    assert api.get("/api/katalog/objekte/haustier.hund").json()["versionen"][0]["varianten"] == []


def test_freigabe_und_neueste_freigegebene_version(api):
    _objekt(api, "kuchen", "dinge")
    v1 = _version(api, "kuchen")
    assert _hochladen(api, v1["id"], GUELTIG.encode(), {"n": 5}).status_code == 201
    assert api.get("/api/katalog/objekte/kuchen/svg", params={"schluessel": '{"n": 5}'}).status_code == 404

    freigabe = api.post(f"/api/katalog/versionen/{v1['id']}/freigabe")
    assert freigabe.status_code == 200 and freigabe.json()["status"] == "geprueft"
    # abgeschlossene Version ist unveränderlich
    assert _hochladen(api, v1["id"], GUELTIG.encode(), {"n": 6}).status_code == 409

    v2 = _version(api, "kuchen")
    assert v2["nr"] == 2 and v2["vorgaenger_id"] == v1["id"]
    anders = GUELTIG.replace("#c98b4f", "#ff8fab").encode()
    assert _hochladen(api, v2["id"], anders, {"n": 5}).status_code == 201

    neueste = api.get("/api/katalog/objekte/kuchen/svg", params={"schluessel": '{"n": 5}'})
    assert neueste.status_code == 200 and "#c98b4f" in neueste.text  # v2 ist noch nicht freigegeben
    assert (
        "#ff8fab" in api.get("/api/katalog/objekte/kuchen/svg", params={"version": "2", "schluessel": '{"n":5}'}).text
    )
    api.post(f"/api/katalog/versionen/{v2['id']}/freigabe")
    assert "#ff8fab" in api.get("/api/katalog/objekte/kuchen/svg", params={"schluessel": '{"n": 5}'}).text


def test_gleiche_variante_nur_einmal_je_version(api):
    _objekt(api)
    version = _version(api)
    assert _hochladen(api, version["id"], GUELTIG.encode(), {"a": 1, "b": 2}).status_code == 201
    assert _hochladen(api, version["id"], GUELTIG.encode(), {"b": 2, "a": 1}).status_code == 409


def test_freigabe_ohne_grafik_geht_nicht(api):
    _objekt(api)
    version = _version(api)
    res = api.post(f"/api/katalog/versionen/{version['id']}/freigabe")
    assert res.status_code == 409 and "noch keine Grafik" in res.json()["detail"]


def test_allgemeines_aendert_nur_der_admin(api):
    eltern = {"X-Rolle": "eltern"}
    _objekt(api)  # vom Admin: allgemein
    assert api.get("/api/katalog/objekte", headers=eltern).status_code == 200  # lesen dürfen alle
    assert api.patch("/api/katalog/objekte/haustier.hund", json={"name": "X"}, headers=eltern).status_code == 403
    assert api.delete("/api/katalog/objekte/haustier.hund", headers=eltern).status_code == 403


def test_objektliste_filtert(api):
    _objekt(api, "haustier.hund", "tiere")
    _objekt(api, "kuchen", "dinge")
    assert [o["id"] for o in api.get("/api/katalog/objekte", params={"kategorie": "tiere"}).json()] == ["haustier.hund"]
    assert [o["id"] for o in api.get("/api/katalog/objekte", params={"suche": "kuch"}).json()] == ["kuchen"]


def test_ungueltige_kennung_wird_abgelehnt(api):
    res = api.post("/api/katalog/objekte", json={"id": "Bäckerei", "name": "B", "kategorie": "gebaeude"})
    assert res.status_code == 422


def test_loeschen_nur_ohne_verwendung_auf_seiten(api, db, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    # „kuchen“ legt der Import als Katalog-Eintrag an (docs/03 Nr. 109); er kommt auf Seiten vor
    res = api.delete("/api/katalog/objekte/kuchen")
    assert res.status_code == 409 and "nur gesperrt" in res.json()["detail"]
    assert api.patch("/api/katalog/objekte/kuchen", json={"status": "gesperrt"}).json()["status"] == "gesperrt"

    _objekt(api, "papierflieger", "dinge")
    version = _version(api, "papierflieger")
    _hochladen(api, version["id"], GUELTIG.encode())
    assert api.delete("/api/katalog/objekte/papierflieger").status_code == 204
    assert api.get("/api/katalog/objekte/papierflieger").status_code == 404
    assert not (get_settings().storage_dir / "katalog" / "papierflieger").exists()


def test_pruefung_ohne_speichern(api):
    res = api.post(
        "/api/katalog/pruefung",
        files={"datei": ("x.svg", UNSICHER["script"], "image/svg+xml")},
        data={"kategorie": "dinge"},
    )
    assert res.status_code == 200
    assert res.json()["ok"] is False and "Script" in res.json()["fehler"][0]


def test_import_legt_platzhalter_als_katalog_an(api, db, daten_dir):
    from app.services.katalog_import import katalog_importieren

    bericht = import_daten(db, daten_dir)
    db.commit()
    assert bericht.katalog_neu == 1131
    kind = api.get("/api/katalog/objekte/kind").json()
    assert kind["name"] == "Kind (Avatar)" and kind["kategorie"] == "figuren" and kind["status"] == "geprueft"
    assert kind["varianten_achsen"]["arms"] == ["down", "wave", "up"]
    assert {e["schluessel"] for e in kind["eigenschaften"]} == {"haar", "haarfarbe", "haut", "brille", "kleidung"}
    assert api.get("/api/katalog/objekte/bg_park").json()["kategorie"] == "hintergruende"
    # Änderungen bleiben beim nächsten Import erhalten
    neu = [{"schluessel": "muetze", "titel": "Mütze", "typ": "janein", "ziel": "familie", "feld": "muetze"}]
    assert api.patch("/api/katalog/objekte/kind", json={"eigenschaften": neu}).status_code == 200
    assert katalog_importieren(db, daten_dir) == 0
    assert api.get("/api/katalog/objekte/kind").json()["eigenschaften"] == neu
    falsch = [{"schluessel": "x", "titel": "X", "typ": "zauber"}]
    assert api.patch("/api/katalog/objekte/kind", json={"eigenschaften": falsch}).status_code == 422


def test_zeichnen_liefert_nur_freigegebene_svg_versionen(api, db, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    assert api.get("/api/katalog/zeichnen").json() == []  # alles Platzhalter
    v = _version(api, "ballon")
    _hochladen(api, v["id"], GUELTIG.encode(), {})
    assert api.get("/api/katalog/zeichnen").json() == []  # noch nicht freigegeben
    api.post(f"/api/katalog/versionen/{v['id']}/freigabe")
    (z,) = api.get("/api/katalog/zeichnen").json()
    assert z["objekt"] == "ballon" and z["version"] == 1
    assert z["varianten"][0]["url"].endswith(".svg") and z["varianten"][0]["ursprung"] == {"x": 0, "y": 0}


def test_wunsch_kennzeichen_in_der_liste(api):
    _objekt(api, "drache", "dinge")
    _objekt(api, "kreisel", "dinge")
    res = api.patch("/api/katalog/objekte/drache", json={"charakterbogen": {"wunsch": True}})
    assert res.status_code == 200, res.text
    alle = {o["id"]: o["wunsch"] for o in api.get("/api/katalog/objekte").json()}
    assert alle == {"drache": True, "kreisel": False}
    assert [o["id"] for o in api.get("/api/katalog/objekte?wunsch=true").json()] == ["drache"]


def test_eigenschaften_aller_objekte_sind_ohne_anmeldung_lesbar(api):
    """Paket D: Die Karten beim Personalisieren kommen aus den Eigenschaften der Katalog-Objekte."""
    ohne = api.post("/api/katalog/objekte", json={"id": "drache", "name": "Drache", "kategorie": "tiere"})
    assert ohne.status_code == 201
    eig = [{"schluessel": "farbe", "titel": "Farbe", "typ": "auswahl", "werte": ["rot", "gruen"], "achse": "farbe"}]
    assert api.patch("/api/katalog/objekte/drache", json={"eigenschaften": eig}).status_code == 200
    res = api.get("/api/katalog/eigenschaften", headers={"X-Rolle": "eltern"})
    assert res.status_code == 200
    liste = {o["objekt"]: o for o in res.json()}
    assert liste["drache"]["name"] == "Drache"
    assert liste["drache"]["eigenschaften"][0]["achse"] == "farbe"
    assert all(o["eigenschaften"] for o in liste.values())


def test_auto_hat_farbwahl_und_ergaenzung_bei_bestehender_datenbank(api, db, daten_dir):
    """Vorbelegungen, die später dazukommen, werden nachgetragen, solange der Admin nichts eingetragen hat."""
    from app.models import KatalogObjekt
    from app.services.katalog_import import katalog_importieren

    import_daten(db, daten_dir)
    db.commit()
    auto = db.get(KatalogObjekt, "auto")
    assert auto.eigenschaften[0]["achse"] == "farbe"
    auto.eigenschaften = []
    db.commit()
    katalog_importieren(db, daten_dir)
    db.commit()
    assert db.get(KatalogObjekt, "auto").eigenschaften[0]["typ"] == "farbe"


def test_objekt_nur_in_geschichte_und_freigabe_fuer_alle(api):
    """docs/03 Nr. 143: Neue Objekte aus dem Editor gelten zuerst nur in ihrer Geschichte."""
    res = api.post(
        "/api/katalog/objekte",
        json={"id": "drache_x", "name": "Drache", "kategorie": "tiere", "geschichte_id": "gute-nacht"},
    )
    assert res.status_code == 201
    assert res.json()["geschichte_id"] == "gute-nacht"

    def ids(**p):
        return {o["id"] for o in api.get("/api/katalog/objekte", params=p).json()}

    assert "drache_x" not in ids()
    assert "drache_x" not in ids(geschichte="andere")
    assert "drache_x" in ids(geschichte="gute-nacht")
    assert "drache_x" in ids(alle=True)

    frei = api.patch("/api/katalog/objekte/drache_x", json={"geschichte_id": None})
    assert frei.status_code == 200 and frei.json()["geschichte_id"] is None
    assert "drache_x" in ids()


def test_eigene_objekte_sind_fremden_konten_unsichtbar_und_nur_der_admin_gibt_allgemein_frei(api):
    """docs/03 Nr. 151: Eltern und Benutzer haben eigene Objekte; allgemein macht sie nur der Admin."""
    eltern, benutzer = {"X-Rolle": "eltern"}, {"X-Rolle": "benutzer"}
    res = api.post("/api/katalog/objekte", json={"id": "mias_hut", "name": "Hut", "kategorie": "dinge"}, headers=eltern)
    assert res.status_code == 201

    def ids(h):
        return {o["id"] for o in api.get("/api/katalog/objekte", params={"alle": True}, headers=h).json()}

    assert "mias_hut" in ids(eltern) and "mias_hut" in ids({}) and "mias_hut" not in ids(benutzer)
    assert api.get("/api/katalog/objekte/mias_hut", headers=benutzer).status_code == 404
    assert api.patch("/api/katalog/objekte/mias_hut", json={"name": "X"}, headers=benutzer).status_code == 404
    assert api.patch("/api/katalog/objekte/mias_hut", json={"name": "Mias Hut"}, headers=eltern).status_code == 200
    assert api.post("/api/katalog/objekte/mias_hut/versionen", json={}, headers=benutzer).status_code == 404
    assert api.patch("/api/katalog/objekte/mias_hut", json={"allgemein": True}, headers=eltern).status_code == 403
    assert api.patch("/api/katalog/objekte/mias_hut", json={"allgemein": True}).status_code == 200  # Admin
    assert "mias_hut" in ids(benutzer)  # jetzt allgemein sichtbar
    assert (
        api.patch("/api/katalog/objekte/mias_hut", json={"name": "X"}, headers=eltern).status_code == 403
    )  # aber nicht änderbar
    assert (
        api.post(
            "/api/katalog/objekte", json={"id": "x", "name": "x", "kategorie": "dinge"}, headers={"X-Rolle": "kind"}
        ).status_code
        == 403
    )


def _seite_mit(objekt: str) -> dict:
    return {
        "schema_version": 1,
        "id": "s1",
        "objekte": [{"id": "x", "objekt": objekt, "layer": 2, "at": {"x": 50, "y": 100}}],
        "texte": [],
    }


def test_objekt_in_geloeschter_geschichte_und_altem_bild_blockiert_nicht_aber_in_galerie_schon(api, db):
    _objekt(api, "wolkenschiff", "dinge")
    story = api.post("/api/geschichten", json={"titel": "Reise im Wolkenschiff", "genre": "abenteuer"}).json()["id"]
    assert api.put(f"/api/geschichten/{story}/seiten/1", json={"daten": _seite_mit("wolkenschiff")}).status_code == 200
    res = api.delete("/api/katalog/objekte/wolkenschiff")
    assert res.status_code == 409 and story in res.json()["detail"]

    # Geschichte löschen (archivieren): das Objekt ist frei
    assert api.delete(f"/api/geschichten/{story}").status_code == 204

    # Galerie-Bild mit dem Objekt blockiert, bis das Bild gelöscht ist
    bild = api.post("/api/bilder", json={"titel": "Wolkenbild", "typ": "wimmelbild"}).json()["id"]
    assert api.patch(f"/api/bilder/{bild}", json={"daten": _seite_mit("wolkenschiff")}).status_code == 200
    res = api.delete("/api/katalog/objekte/wolkenschiff")
    assert res.status_code == 409 and "Bild" in res.json()["detail"]
    assert api.delete(f"/api/bilder/{bild}").status_code == 204
    assert api.delete("/api/katalog/objekte/wolkenschiff").status_code == 204
