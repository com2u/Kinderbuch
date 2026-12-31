"""Seiten anlegen, kopieren, löschen, sortieren; neue Geschichten; Galerie-Bilder (WP-07 erweitert)."""

import pytest

from app.models.typen import VersionStatus
from app.services.seed import import_daten
from app.services.vorlagen import seitenstatus, slug


@pytest.fixture
def api(db, client, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    return client


def _seiten(api, sid="urlaub"):
    return api.get(f"/api/geschichten/{sid}").json()["seiten"]


def test_neue_leere_seite_und_kopie(api):
    alt = _seiten(api)
    res = api.post("/api/geschichten/urlaub/seiten", json={"nach": 2})
    assert res.status_code == 201 and res.json()["seite"] == 3
    neu = _seiten(api)
    assert len(neu) == len(alt) + 1
    assert neu[2]["name"] == "Neue Seite" and neu[2]["daten"]["objekte"] == []
    assert [s["nr"] for s in neu] == list(range(1, len(neu) + 1))
    assert neu[3]["daten"] == alt[2]["daten"]  # alte Seite 3 ist jetzt Seite 4

    res = api.post("/api/geschichten/urlaub/seiten", json={"nach": 1, "kopie_von": 1})
    kopie = _seiten(api)[1]
    assert res.json()["seite"] == 2
    assert kopie["name"].endswith("(Kopie)")
    assert kopie["daten"]["objekte"] == alt[0]["daten"]["objekte"]
    assert kopie["daten"]["id"] != alt[0]["daten"]["id"]


def test_seite_loeschen_und_mindestens_eine(api):
    vorher = _seiten(api, "gutenacht")
    assert api.delete("/api/geschichten/gutenacht/seiten/2").status_code == 204
    nachher = _seiten(api, "gutenacht")
    assert len(nachher) == len(vorher) - 1
    assert nachher[1]["daten"] == vorher[2]["daten"]
    for _ in range(len(nachher) - 1):
        api.delete("/api/geschichten/gutenacht/seiten/1")
    res = api.delete("/api/geschichten/gutenacht/seiten/1")
    assert res.status_code == 409 and "mindestens eine Seite" in res.json()["detail"]


def test_seiten_umsortieren(api):
    vorher = _seiten(api, "elternundich")
    n = len(vorher)
    neu = [n, *range(1, n)]
    assert api.put("/api/geschichten/elternundich/reihenfolge", json={"seiten": neu}).status_code == 204
    nachher = _seiten(api, "elternundich")
    assert nachher[0]["daten"] == vorher[-1]["daten"]
    assert api.put("/api/geschichten/elternundich/reihenfolge", json={"seiten": [1, 1]}).status_code == 422


def test_veroeffentlichte_version_behaelt_ihre_seiten(api, db):
    from app.models import Story

    story = db.get(Story, "urlaub")
    v1 = story.versionen[0]
    v1.status = VersionStatus.veroeffentlicht
    story.aktuelle_version = v1
    db.commit()
    api.delete("/api/geschichten/urlaub/seiten/1")
    db.expire_all()
    story = db.get(Story, "urlaub")
    assert len(story.versionen[0].seiten) == 8 and len(story.versionen[1].seiten) == 7


def test_neue_geschichte(api):
    res = api.post("/api/geschichten", json={"titel": "Die große Reise zum Mond", "genre": "abenteuer", "alter": "4–8"})
    assert res.status_code == 201
    g = res.json()
    assert g["id"] == "die-grosse-reise-zum-mond"
    assert g["steckbrief"]["stufen"] == ["4-5", "6-8"]
    assert len(g["seiten"]) == 1 and g["seiten"][0]["daten"]["texte"][0]["text"] == "Die große Reise zum Mond"
    reihen = api.get("/api/geschichten").json()["reihen"]
    assert any(r["genre"] == "abenteuer" for r in reihen)  # sofort sichtbar
    zweite = api.post("/api/geschichten", json={"titel": "Die große Reise zum Mond", "genre": "abenteuer"}).json()
    assert zweite["id"] == "die-grosse-reise-zum-mond-2"
    geaendert = api.patch(f"/api/geschichten/{g['id']}", json={"titel": "Ab zum Mond!", "stufen": ["2-3"]}).json()
    assert geaendert["titel"] == "Ab zum Mond!" and geaendert["steckbrief"]["stufen"] == ["2-3"]


def test_seitenname_aendern_und_status_berechnet(api):
    daten = _seiten(api)[0]["daten"]
    api.put("/api/geschichten/urlaub/seiten/1", json={"daten": daten, "name": "Los geht’s"})
    seite = _seiten(api)[0]
    assert seite["name"] == "Los geht’s" and seite["status"] == "animiert"


def test_seitenstatus():
    assert seitenstatus({"objekte": [], "texte": [{"typ": "erzaehl"}]}) == "text"
    assert seitenstatus({"objekte": [{"objekt": "bg_park"}]}) == "skizze"
    assert seitenstatus({"objekte": [{"objekt": "bg_park"}, {"objekt": "ente", "at": {"x": 1}}]}) == "layout"
    assert seitenstatus({"objekte": [{"objekt": "ente", "start": {"x": 1}, "end": {"x": 2}}]}) == "animiert"
    assert slug("Gute Nacht, {wohnort}!") == "gute-nacht"


def test_eltern_aendern_nur_eigenes_allgemeines_nur_der_admin(api):
    eltern, benutzer, kind = {"X-Rolle": "eltern"}, {"X-Rolle": "benutzer"}, {"X-Rolle": "kind"}
    # Allgemeine Geschichten (vom Admin) dürfen Eltern ansehen, aber nicht ändern
    assert api.post("/api/geschichten/urlaub/seiten", json={"nach": 1}, headers=eltern).status_code == 403
    assert api.delete("/api/geschichten/urlaub/seiten/1", headers=eltern).status_code == 403
    # Eigene Geschichten und Bilder (docs/03 Nr. 151)
    neu = api.post("/api/geschichten", json={"titel": "Mias Reise", "genre": "reisen"}, headers=eltern)
    assert neu.status_code == 201, neu.text
    sid = neu.json()["id"]
    assert api.post(f"/api/geschichten/{sid}/seiten", json={"nach": 1}, headers=eltern).status_code == 201
    # fremde Konten sehen sie nicht (404, nicht 403); der Admin sieht und ändert alles
    assert api.get(f"/api/geschichten/{sid}", headers=benutzer).status_code == 404
    assert api.post(f"/api/geschichten/{sid}/seiten", json={"nach": 1}, headers=benutzer).status_code == 404
    kacheln = [
        g["id"] for r in api.get("/api/geschichten", headers=benutzer).json()["reihen"] for g in r["geschichten"]
    ]
    assert sid not in kacheln and "urlaub" in kacheln
    kacheln = [g["id"] for r in api.get("/api/geschichten", headers=eltern).json()["reihen"] for g in r["geschichten"]]
    assert sid in kacheln
    assert api.get(f"/api/geschichten/{sid}").status_code == 200  # Admin
    assert (
        api.post("/api/projekte", json={"story_id": sid, "personalisierung": {}}, headers=benutzer).status_code == 404
    )
    # Bilder
    bild = api.post("/api/bilder", json={"titel": "Mein Bild"}, headers=eltern)
    assert bild.status_code == 201
    bid = bild.json()["id"]
    assert api.get(f"/api/bilder/{bid}", headers=benutzer).status_code == 404
    assert bid not in [b["id"] for b in api.get("/api/bilder", headers=benutzer).json()]
    assert api.patch(f"/api/bilder/{bid}", json={"titel": "X"}, headers=benutzer).status_code == 404
    assert api.delete(f"/api/bilder/{bid}", headers=eltern).status_code == 204
    # Kindermodus legt nichts an
    assert api.post("/api/geschichten", json={"titel": "X", "genre": "reisen"}, headers=kind).status_code == 403
    assert api.post("/api/bilder", json={"titel": "X"}, headers=kind).status_code == 403


def test_galerie_bilder(api):
    vorhanden = api.get("/api/bilder").json()  # das mitgelieferte Wimmelbild (docs/03 Nr. 164)
    assert {b["id"] for b in vorhanden} == {
        "wimmelpark", "wimmelberge", "wimmeldeutschland", "wimmelwelt", "wimmeleuropa", "wimmelriff",
        "wimmelweltall", "wimmeldinos", "wimmeljahrmarkt", "wimmelbaustelle",
    }
    park = next(b for b in vorhanden if b["id"] == "wimmelpark")
    assert all(not b["interaktionen"] for b in vorhanden if b["id"] != "wimmelpark")  # neue Wimmelbilder ohne Suchspiel
    assert [a["objekt"] for a in park["interaktionen"]] == [
        "kind",
        "schmetterling",
        "frosch",
        "schnecke",
        "kueken",
    ]
    res = api.post("/api/bilder", json={"titel": "Wimmelbild Deutschland", "thema": "weltreise.deutschland"})
    assert res.status_code == 201
    b = res.json()
    assert b["id"] == "wimmelbild-deutschland" and b["typ"] == "wimmelbild" and b["thema_titel"] == "Deutschland"
    daten = b["daten"]
    daten["objekte"] = [{"id": "hintergrund", "objekt": "bg_karte", "layer": 0}]
    res = api.patch(f"/api/bilder/{b['id']}", json={"daten": daten, "typ": "bigpicture"})
    assert res.status_code == 200 and res.json()["typ"] == "bigpicture"
    assert api.get(f"/api/bilder/{b['id']}").json()["daten"]["objekte"][0]["objekt"] == "bg_karte"
    kaputt = {**daten, "objekte": [{"id": "a"}]}
    assert api.patch(f"/api/bilder/{b['id']}", json={"daten": kaputt}).status_code == 422
    assert api.post("/api/bilder", json={"titel": "X", "thema": "gibtsnicht"}).status_code == 422
    assert any(t["id"] == "weltreise" for t in api.get("/api/bilder/themen").json())
    assert api.delete(f"/api/bilder/{b['id']}").status_code == 204
    assert api.get(f"/api/bilder/{b['id']}").status_code == 404


def test_geschichte_entfernen_archiviert(api, db):
    from app.models import Story

    g = api.post("/api/geschichten", json={"titel": "Weg damit", "genre": "alltag"}).json()
    assert api.delete(f"/api/geschichten/{g['id']}").status_code == 204
    assert api.get(f"/api/geschichten/{g['id']}").status_code == 404
    db.expire_all()
    assert db.get(Story, g["id"]) is not None  # bleibt erhalten
    assert api.delete(f"/api/geschichten/{g['id']}", headers={"X-Rolle": "eltern"}).status_code == 404
