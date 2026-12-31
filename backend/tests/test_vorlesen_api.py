"""Vorlesen auf dem Server (docs/03 Nr. 137) – mit simulierter Stimme (die echten Modelle sind groß)."""

from types import SimpleNamespace

import pytest

from app.config import get_settings
from app.services import sprache


@pytest.fixture
def api(db, client, tmp_path, monkeypatch):
    monkeypatch.setenv("STORAGE_DIR", str(tmp_path / "storage"))
    get_settings.cache_clear()
    aufrufe: list[str] = []
    monkeypatch.setattr(sprache, "piper_da", lambda: True)
    monkeypatch.setattr(sprache, "installiert", lambda s: s.id != "eva")
    monkeypatch.setattr(sprache, "_voice", lambda modell: SimpleNamespace(config=SimpleNamespace(sample_rate=1000)))

    def pcm(voice, text, s):
        aufrufe.append(text)
        return b"\x01\x00" * (100 * len(text)), 1000  # 0,1 s je Zeichen

    monkeypatch.setattr(sprache, "_pcm", pcm)
    monkeypatch.setattr(sprache, "_mp3", lambda daten, rate: b"ID3" + daten[:10])
    client.aufrufe = aufrufe
    return client


def test_stimmen_liste(api):
    st = api.get("/api/vorlesen/stimmen").json()
    assert st["bereit"] is True and st["standard"] == "thorsten"
    assert {s["id"]: s["installiert"] for s in st["stimmen"]}["eva"] is False


def test_text_wird_einmal_erzeugt_und_wiederverwendet(api):
    text = "Leise schleicht Mia zur Küche. Bello tapst hinterher!"
    a = api.post("/api/vorlesen", json={"text": text, "stimme": "thorsten"}).json()
    assert a["stimme"] == "thorsten"
    assert [(s["von"], s["bis"]) for s in a["saetze"]] == [(0, 30), (31, 53)]
    assert a["saetze"][0]["start"] == 0 and a["saetze"][0]["ende"] == pytest.approx(3.0)
    assert a["saetze"][1]["start"] == pytest.approx(3.0 + sprache.PAUSE_S)
    assert len(api.aufrufe) == 2
    b = api.post("/api/vorlesen", json={"text": text, "stimme": "thorsten"}).json()
    assert b == a and len(api.aufrufe) == 2  # aus der Ablage
    res = api.get(a["url"])
    assert res.status_code == 200 and res.headers["content-type"] == "audio/mpeg"
    assert "immutable" in res.headers["cache-control"]
    # andere Stimme = andere Datei
    assert api.post("/api/vorlesen", json={"text": text, "stimme": "kerstin"}).json()["url"] != a["url"]


def test_fehlende_stimme_nimmt_eine_vorhandene(api):
    assert api.post("/api/vorlesen", json={"text": "Hallo.", "stimme": "eva"}).json()["stimme"] == "thorsten"


@pytest.mark.parametrize(
    ("body", "status"),
    [({"text": ""}, 422), ({"text": "x" * 1300}, 422), ({"text": "Hallo", "stimme": "robot"}, 422)],
)
def test_ungueltig(api, body, status):
    assert api.post("/api/vorlesen", json=body).status_code == status


def test_datei_nur_mit_gueltigem_namen(api):
    assert api.get("/api/vorlesen/datei/..%2F..%2Fetc%2Fpasswd").status_code == 404
    assert api.get("/api/vorlesen/datei/" + "a" * 32 + ".mp3").status_code == 404


def test_ohne_stimmen_klare_meldung(api, monkeypatch):
    monkeypatch.setattr(sprache, "installiert", lambda s: False)
    assert api.get("/api/vorlesen/stimmen").json()["bereit"] is False
    res = api.post("/api/vorlesen", json={"text": "Hallo."})
    assert res.status_code == 503
    assert "nicht installiert" in res.json()["detail"]


def test_stimmen_der_geschichte(api, db, daten_dir):
    from app.services.seed import import_daten

    import_daten(db, daten_dir)
    db.commit()
    g = api.patch("/api/geschichten/gutenacht", json={"stimme": "thorsten-leise", "stimme_blase": "kerstin"}).json()
    assert g["steckbrief"]["stimme"] == "thorsten-leise" and g["steckbrief"]["stimmeBlase"] == "kerstin"
    assert api.patch("/api/geschichten/gutenacht", json={"stimme": "robot"}).status_code == 422
