"""Hintergrundmusik (WP-16): Upload durch den Admin, Prüfung der Dateiart, Rechte, Zuordnung zur Geschichte."""

import pytest

from app.config import get_settings
from app.services.seed import import_daten

MP3 = b"ID3\x04\x00\x00\x00\x00\x00\x00" + b"\x00" * 64
OGG = b"OggS\x00\x02" + b"\x00" * 64


@pytest.fixture
def api(db, client, tmp_path, monkeypatch):
    monkeypatch.setenv("STORAGE_DIR", str(tmp_path / "storage"))
    get_settings.cache_clear()
    return client


def _hochladen(api, daten=MP3, name="lied.mp3", rolle="admin", **felder):
    form = {"titel": "Schlaflied", "lizenz": "CC0", "quelle": "freesound.org", **felder}
    return api.post("/api/musik", files={"datei": (name, daten, "audio/mpeg")}, data=form, headers={"X-Rolle": rolle})


def test_hochladen_liste_datei_loeschen(api, tmp_path):
    res = _hochladen(api)
    assert res.status_code == 201, res.text
    m = res.json()
    assert m["titel"] == "Schlaflied" and m["lizenz"] == "CC0"
    assert (tmp_path / "storage" / "musik" / f"{m['id']}.mp3").is_file()
    assert [x["id"] for x in api.get("/api/musik").json()] == [m["id"]]
    datei = api.get(m["url"])
    assert datei.status_code == 200
    assert datei.headers["content-type"] == "audio/mpeg"
    assert datei.content == MP3

    assert api.patch(f"/api/musik/{m['id']}", json={"titel": "Gute Nacht"}).json()["titel"] == "Gute Nacht"
    assert api.delete(f"/api/musik/{m['id']}").status_code == 204
    assert api.get("/api/musik").json() == []
    assert api.get(m["url"]).status_code == 404
    assert not (tmp_path / "storage" / "musik" / f"{m['id']}.mp3").exists()


def test_ogg_wird_erkannt(api):
    m = _hochladen(api, OGG, "lied.ogg").json()
    assert api.get(m["url"]).headers["content-type"] == "audio/ogg"


@pytest.mark.parametrize(
    ("daten", "felder", "status"),
    [
        (b"<svg></svg>", {}, 422),  # keine Musik, egal wie die Datei heißt
        (MP3, {"lizenz": ""}, 422),  # ohne Lizenz kein Upload
        (MP3, {"titel": " "}, 422),
    ],
)
def test_ungueltige_uploads(api, daten, felder, status):
    assert _hochladen(api, daten, **felder).status_code == status


def test_nur_admin(api):
    assert _hochladen(api, rolle="eltern").status_code == 403
    m = _hochladen(api).json()
    assert api.delete(f"/api/musik/{m['id']}", headers={"X-Rolle": "eltern"}).status_code == 403
    assert api.get("/api/musik", headers={"X-Rolle": "kind"}).status_code == 200


def test_musik_und_vorlesen_der_geschichte(api, db, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    m = _hochladen(api).json()
    g = api.patch("/api/geschichten/gutenacht", json={"musik": m["id"], "vorlesen": "auto"}).json()
    assert g["steckbrief"]["musik"] == m["id"]
    assert g["steckbrief"]["vorlesen"] == "auto"
    g = api.patch("/api/geschichten/gutenacht", json={"musik": None}).json()
    assert "musik" not in g["steckbrief"]
    assert g["steckbrief"]["vorlesen"] == "auto"
    assert api.patch("/api/geschichten/gutenacht", json={"vorlesen": "laut"}).status_code == 422


def test_einstellungen_in_der_personalisierung(api):
    res = api.post("/api/familie", json={"personalisierung": {"vorlesen": "knopf", "musik": False, "lautstaerke": 30}})
    assert res.status_code == 201, res.text
    assert api.post("/api/familie", json={"personalisierung": {"lautstaerke": 130}}).status_code == 422
