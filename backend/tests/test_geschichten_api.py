"""Geschichten-API für Übersicht und Player (WP-05)."""

import pytest

from app.models import Story
from app.models.typen import StoryStatus
from app.services.seed import import_daten


@pytest.fixture
def mit_daten(db, client, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    return client


def test_uebersicht_in_genre_reihen(mit_daten):
    res = mit_daten.get("/api/geschichten")
    assert res.status_code == 200
    reihen = res.json()["reihen"]
    assert [r["titel"] for r in reihen] == ["Reisen", "Familie & Freunde", "Abenteuer", "Alltag & Meilensteine"]
    reisen = next(r for r in reihen if r["genre"] == "reisen")
    assert {"deutschlandreise", "urlaub"} <= {g["id"] for g in reisen["geschichten"]}
    familie = next(r for r in reihen if r["genre"] == "familie")
    kachel = next(g for g in familie["geschichten"] if g["id"] == "geburtstagsmorgen")
    assert kachel["id"] == "geburtstagsmorgen" and kachel["seitenzahl"] == 8
    assert kachel["stufen"] == ["4-5", "6-8"]
    assert kachel["titelseite"]["id"] == "g1" and kachel["titelseite"]["objekte"]


def test_geschichte_mit_allen_seiten(mit_daten):
    res = mit_daten.get("/api/geschichten/deutschlandreise")
    assert res.status_code == 200
    g = res.json()
    assert g["version"] == 1
    assert [s["nr"] for s in g["seiten"]] == list(range(1, 10))
    assert g["seiten"][0]["daten"]["schema_version"] == 1


def test_unbekannte_und_archivierte_geschichte(mit_daten, db):
    assert mit_daten.get("/api/geschichten/gibtsnicht").status_code == 404
    db.get(Story, "urlaub").status = StoryStatus.archiviert
    db.commit()
    res = mit_daten.get("/api/geschichten/urlaub")
    assert res.status_code == 404 and res.json()["detail"] == "Diese Geschichte gibt es leider nicht."
    ids = [g["id"] for r in mit_daten.get("/api/geschichten").json()["reihen"] for g in r["geschichten"]]
    assert "urlaub" not in ids


def test_leere_datenbank_ergibt_keine_reihen(db, client):
    assert client.get("/api/geschichten").json() == {"reihen": []}


def _seite(client, sid="urlaub", nr=1):
    return client.get(f"/api/geschichten/{sid}").json()["seiten"][nr - 1]["daten"]


def test_seite_speichern_landet_im_entwurf(mit_daten, db):
    daten = _seite(mit_daten)
    daten["objekte"][0]["at"] = {"x": 12.5, "y": 7}
    res = mit_daten.put("/api/geschichten/urlaub/seiten/1", json={"daten": daten})
    assert res.status_code == 200 and res.json() == {"version": 1, "seite": 1}
    assert _seite(mit_daten)["objekte"][0]["at"] == {"x": 12.5, "y": 7}
    db.expire_all()
    assert db.get(Story, "urlaub").status == StoryStatus.in_arbeit


def test_veroeffentlichte_version_bleibt_beim_speichern_unberuehrt(mit_daten, db):
    from app.models.typen import VersionStatus

    story = db.get(Story, "urlaub")
    v1 = story.versionen[0]
    v1.status = VersionStatus.veroeffentlicht
    story.aktuelle_version = v1
    db.commit()
    alt = v1.seiten[0].daten

    daten = _seite(mit_daten)
    daten["texte"] = []
    assert mit_daten.put("/api/geschichten/urlaub/seiten/1", json={"daten": daten}).json()["version"] == 2
    db.expire_all()
    story = db.get(Story, "urlaub")
    assert [v.nr for v in story.versionen] == [1, 2]
    assert story.versionen[0].seiten[0].daten == alt
    assert story.versionen[1].seiten[0].daten["texte"] == []
    assert len(story.versionen[1].seiten) == 8


def test_ungueltige_seite_wird_abgelehnt(mit_daten):
    daten = _seite(mit_daten)
    daten["objekte"].append(dict(daten["objekte"][0]))  # doppelte ID
    res = mit_daten.put("/api/geschichten/urlaub/seiten/1", json={"daten": daten})
    assert res.status_code == 422 and "eindeutig" in res.json()["detail"]
    assert mit_daten.put("/api/geschichten/urlaub/seiten/99", json={"daten": _seite(mit_daten)}).status_code == 404


def test_speichern_nur_als_admin(mit_daten):
    res = mit_daten.put(
        "/api/geschichten/urlaub/seiten/1", json={"daten": _seite(mit_daten)}, headers={"X-Rolle": "eltern"}
    )
    assert res.status_code == 403


def test_import_beim_start_ueberschreibt_keine_bearbeitung(mit_daten, db, daten_dir):
    daten = _seite(mit_daten)
    daten["texte"] = []
    mit_daten.put("/api/geschichten/urlaub/seiten/1", json={"daten": daten})
    bericht = import_daten(db, daten_dir, nur_neue=True)
    db.commit()
    assert "urlaub" in bericht.unveraendert
    assert _seite(mit_daten)["texte"] == []
