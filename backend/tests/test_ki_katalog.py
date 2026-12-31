"""KI im Katalog (WP-11): Neue Objekte bestehen die Stil-Prüfung oder landen mit Bericht als „abgelehnt“."""

import json

import httpx
import pytest

from app.ai import anbieter
from app.config import get_settings
from app.services.seed import import_daten

GUT = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -36 40 38">'
    '<ellipse cx="0" cy="0" rx="14" ry="2" fill="#000000" opacity="0.18"/>'
    '<path id="flieger" d="M-16 -10 L16 -20 L-4 -4 Z" fill="#2e86de" stroke="#14385f" stroke-width="1.5" '
    'vector-effect="non-scaling-stroke"/></svg>'
)
MIT_TEXT = GUT.replace("</svg>", '<text x="0" y="0">Hallo</text></svg>')
SCHIEF = GUT.replace('viewBox="-20 -36 40 38"', 'viewBox="0 0 40 38"')


@pytest.fixture
def ki(db, client, daten_dir, tmp_path, monkeypatch):
    """Simuliertes Modell: liefert der Reihe nach die Antworten aus `antworten`."""
    import_daten(db, daten_dir)
    db.commit()
    antworten: list[str] = []
    gesendet: list[dict] = []

    def antworten_mit(req: httpx.Request) -> httpx.Response:
        gesendet.append(json.loads(req.content))
        text = antworten.pop(0) if antworten else GUT
        return httpx.Response(
            200, json={"model": "m", "choices": [{"message": {"content": text}}], "usage": {"cost": 0.01}}
        )

    monkeypatch.setattr(anbieter, "TRANSPORT", httpx.MockTransport(antworten_mit))
    monkeypatch.setenv("AI_CLOUD_API_KEY", "nur-ein-testwert")
    monkeypatch.setenv("STORAGE_DIR", str(tmp_path / "storage"))
    get_settings.cache_clear()
    return client, antworten, gesendet


def _auftrag(client, **daten):
    return client.post("/api/ki/katalog", json=daten)


def test_neues_objekt_besteht_pruefung_und_kommt_als_entwurf(ki):
    client, _, gesendet = ki
    res = _auftrag(client, art="neu", name="Papierflieger", kategorie="dinge", beschreibung="Ein Papierflieger in Blau")
    assert res.status_code == 200, res.text
    e = res.json()
    assert e["ok"] and e["objekt_id"] == "papierflieger" and e["versuche"] == 1 and e["bericht"]["stil"] == []
    obj = client.get("/api/katalog/objekte/papierflieger").json()
    assert obj["status"] == "entwurf" and obj["charakterbogen"]["quelle"] == "ki"
    (v,) = obj["versionen"]
    assert v["status"] == "entwurf" and v["quelle"] == "ki-cloud" and len(v["varianten"]) == 1
    assert client.get(e["variante_url"]).status_code == 200
    body = gesendet[0]
    assert body["model"] == "anthropic/claude-opus-5.6"  # Grafik-Modell
    assert "Klare Linien" in body["messages"][0]["content"] and "Papierflieger" in body["messages"][1]["content"]


def test_zweiter_versuch_mit_pruefbericht(ki):
    client, antworten, gesendet = ki
    antworten.extend([MIT_TEXT, GUT])
    e = _auftrag(client, art="neu", name="Laterne", kategorie="dinge", beschreibung="Eine Laterne").json()
    assert e["ok"] and e["versuche"] == 2
    korrektur = gesendet[1]["messages"][-1]["content"]
    assert "Mängel" in korrektur and "Text" in korrektur


def test_zweimal_durchgefallen_landet_mit_bericht_als_abgelehnt(ki):
    client, antworten, _ = ki
    antworten.extend([SCHIEF, MIT_TEXT])
    e = _auftrag(client, art="neu", name="Drache", kategorie="tiere", beschreibung="Ein grüner Drache").json()
    assert e["ok"] is False and e["versuche"] == 2
    obj = client.get(f"/api/katalog/objekte/{e['objekt_id']}").json()
    (v,) = obj["versionen"]
    assert v["status"] == "abgelehnt" and v["varianten"] == []
    assert v["pruefbericht"]["abgelehnt"]["fehler"]  # Bericht: Text ist verboten
    assert client.get("/api/katalog/zeichnen").json() == []  # wird nicht gezeichnet


def test_variante_fuer_platzhalter_objekt_erweitert_die_achse(ki):
    client, _, gesendet = ki
    referenz = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -40 60 44"><circle r="5"/></svg>'
    e = _auftrag(
        client,
        art="variante",
        objekt_id="haustier",
        achse="halsband",
        wert="rot",
        beschreibung="Mit rotem Halsband",
        referenz_svg=referenz,
    ).json()
    assert e["ok"]
    obj = client.get("/api/katalog/objekte/haustier").json()
    assert obj["varianten_achsen"]["halsband"] == ["rot"]
    assert obj["versionen"][0]["varianten"][0]["schluessel"] == {"halsband": "rot"}
    assert "Referenz" in gesendet[0]["messages"][1]["content"] and referenz in gesendet[0]["messages"][1]["content"]
    # zweite Variante landet im selben Entwurf
    _auftrag(
        client, art="variante", objekt_id="haustier", achse="halsband", wert="blau", beschreibung="Blaues Halsband"
    )
    obj = client.get("/api/katalog/objekte/haustier").json()
    assert len(obj["versionen"]) == 1 and len(obj["versionen"][0]["varianten"]) == 2
    assert obj["varianten_achsen"]["halsband"] == ["rot", "blau"]


def test_neue_variante_uebernimmt_die_freigegebenen_varianten(ki):
    client, _, _ = ki
    e = _auftrag(client, art="version", objekt_id="ballon", beschreibung="Ballon mit Herz").json()
    client.post(f"/api/katalog/versionen/{e['version_id']}/freigabe")
    _auftrag(client, art="variante", objekt_id="ballon", achse="muster", wert="sterne", beschreibung="mit Sternen")
    v2 = client.get("/api/katalog/objekte/ballon").json()["versionen"][1]
    assert sorted(json.dumps(x["schluessel"]) for x in v2["varianten"]) == ['{"muster": "sterne"}', "{}"]


def test_kopie_wird_eigenes_objekt(ki):
    client, _, _ = ki
    e = _auftrag(client, art="kopie", objekt_id="haustier", name="Bello mit Mütze", beschreibung="Mit Wollmütze").json()
    obj = client.get(f"/api/katalog/objekte/{e['objekt_id']}").json()
    assert obj["abgeleitet_von"] == "haustier" and obj["name"] == "Bello mit Mütze"
    assert {x["schluessel"] for x in obj["eigenschaften"]} == {"tier", "fell", "name"}  # Metadaten übernommen


def test_svg_in_codeblock_wird_erkannt(ki):
    client, antworten, _ = ki
    antworten.append(f"Hier ist es:\n```svg\n{GUT}\n```")
    assert _auftrag(client, art="neu", name="Flieger", kategorie="dinge", beschreibung="Flieger").json()["ok"]


def test_nur_admin_und_pflichtangaben(ki):
    client, _, _ = ki
    res = client.post(
        "/api/ki/katalog",
        json={"art": "neu", "name": "X", "kategorie": "dinge", "beschreibung": "Etwas"},
        headers={"X-Rolle": "eltern"},
    )
    assert res.status_code == 403
    assert _auftrag(client, art="neu", beschreibung="ohne Namen").status_code == 422
    assert _auftrag(client, art="variante", objekt_id="haustier", beschreibung="ohne Achse").status_code == 422
    assert _auftrag(client, art="version", objekt_id="gibtsnicht", beschreibung="xyz").status_code == 404


def test_ohne_referenz_wird_die_gespeicherte_grafik_genommen(ki):
    client, _, gesendet = ki
    _auftrag(client, art="neu", name="Papierflieger", kategorie="dinge", beschreibung="Ein Papierflieger")
    e = _auftrag(client, art="variante", objekt_id="papierflieger", achse="farbe", wert="rot", beschreibung="in Rot")
    assert e.json()["ok"]
    nachricht = gesendet[-1]["messages"][1]["content"]
    assert "Referenz" in nachricht and 'id="flieger"' in nachricht


ANIMIERT = GUT.replace(
    "</svg>",
    '<animateTransform attributeName="transform" type="rotate" from="0 0 -10" to="360 0 -10" dur="4s" '
    'repeatCount="indefinite"/></svg>',
)


def test_animation_entsteht_aus_der_beschreibung_und_besteht_die_pruefung(ki):
    client, antworten, gesendet = ki
    antworten.append(ANIMIERT)
    res = _auftrag(client, art="neu", name="Kreisel", kategorie="dinge", beschreibung="Ein sich drehender Kreisel")
    assert res.status_code == 200, res.text
    e = res.json()
    assert e["ok"] and e["bericht"]["animiert"] is True
    system = gesendet[0]["messages"][0]["content"]
    # Die Regeln stehen immer in der Anweisung; ob animiert wird, entscheidet die Beschreibung
    assert "Bewegung (nur wenn gewünscht)" in system and "nie durch Klick" in system
    assert "<animateTransform" in client.get(e["variante_url"]).text


def test_ohne_bewegungswunsch_bleibt_die_grafik_ruhig(ki):
    client, _, gesendet = ki
    res = _auftrag(client, art="neu", name="Ball", kategorie="dinge", beschreibung="Ein Ball")
    assert res.json()["bericht"]["animiert"] is False
    assert "Sonst zeichne eine ruhige Grafik ohne Animation" in gesendet[0]["messages"][0]["content"]
