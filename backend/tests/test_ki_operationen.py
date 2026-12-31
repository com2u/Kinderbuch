"""Prompt → Operationen (WP-10): Kontext, Prüfung, Rollenfilter, Testliste – ohne echten KI-Dienst."""

import copy
import json

import httpx
import pytest

from app.ai import anbieter
from app.ai import operationen as ops
from app.ai.bewertung import bewerten, faelle, seiten_der_story
from app.config import get_settings
from app.rollen import Rolle
from app.services.seed import import_daten

# Ideale Antworten auf die 20 Fälle der Testliste (so sollte ein gutes Modell antworten)
IDEAL = {
    "Mach das größer": [{"op": "transform", "id": "haustier", "s": 1.4}],
    "Schieb den Hund nach rechts": [{"op": "transform", "id": "haustier", "x": 190}],
    "Der Hund soll schlafen": [{"op": "set_variant", "id": "haustier", "achse": "schlaf", "wert": True}],
    "Mia soll beide Arme hochreißen": [{"op": "set_variant", "id": "kind", "achse": "arms", "wert": "up"}],
    "Noch zwei Ballons links": [
        {"op": "add_instance", "katalog": "ballon", "position": {"x": 20, "y": 140}},
        {"op": "add_instance", "katalog": "ballon", "position": {"x": 80, "y": 150}},
    ],
    "Entferne den gelben Ballon": [{"op": "delete", "id": "ballon3"}],
    "Lösch den lila Ballon": [{"op": "delete", "id": "ballon4"}],
    "Dreh das ein bisschen nach links": [{"op": "transform", "id": "kuchen", "r": -10}],
    "Ändere den Untertitel in: Ein Tag nur für Mia": [
        {"op": "set_text", "id": "t1", "text": "Ein Tag nur für {kind.name}"}
    ],
    "Lass den Hund „Wuff!“ rufen": [{"op": "add_text", "typ": "blase", "text": "Wuff!", "sprecher": "haustier"}],
    "Mach es halb durchsichtig": [{"op": "transform", "id": "kuchen", "o": 0.5}],
    "Kopier das": [{"op": "copy", "id": "kind"}],
    "Bring den Kuchen ganz nach vorne": [{"op": "reorder", "id": "kuchen", "ebene": 3.5}],
    "Die Kerzen sollen aus sein": [{"op": "set_variant", "id": "kuchen", "achse": "flammen", "wert": False}],
    "Papa soll staunen": [{"op": "set_variant", "id": "papa", "achse": "expr", "wert": "wow"}],
    "Am Ende soll der Hund bis zum Tisch laufen": [{"op": "transform", "id": "haustier", "bild": "ende", "x": 140}],
    "Mach daraus einen Park": [{"op": "set_background", "katalog": "bg_park"}],
    "Füge oben rechts eine Sonne ein": [{"op": "add_instance", "katalog": "sonne", "position": {"x": 260, "y": 40}}],
    "Erzeuge einen ganz neuen Drachen mit grünen Flügeln": [{"op": "generate_object", "prompt": "Drache"}],
    "Füge unten links eine Erzählbox ein: Heute ist ein besonderer Tag.": [
        {"op": "add_text", "typ": "erzaehl", "text": "Heute ist ein besonderer Tag.", "position": {"x": 12, "y": 160}}
    ],
}


@pytest.fixture
def mit_daten(db, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    return db


def _seite(db, nr=1):
    return seiten_der_story(db)[nr][1]


def test_testliste_hat_20_faelle_und_ideale_antworten_bestehen_alle(mit_daten):
    liste = faelle()
    assert len(liste) == 20
    assert set(IDEAL) == {f["prompt"] for f in liste}
    ergebnisse = bewerten(mit_daten, lambda _n, fall: {"erklaerung": "ok", "operationen": IDEAL[fall["prompt"]]})
    assert [e.prompt for e in ergebnisse if not e.ok] == []
    drache = next(e for e in ergebnisse if "Drachen" in e.prompt)
    assert drache.operationen == [] and "im Katalog" in drache.abgelehnt[0]["grund"]


def test_falsche_antworten_werden_erkannt(mit_daten):
    falsch = {
        "Schieb den Hund nach rechts": [{"op": "transform", "id": "haustier", "x": 100}],  # nach links
        "Entferne den gelben Ballon": [{"op": "delete", "id": "ballon1"}],  # falscher Ballon
        "Noch zwei Ballons links": [{"op": "add_instance", "katalog": "ballon", "position": {"x": 20, "y": 140}}],
    }
    liste = [f for f in faelle() if f["prompt"] in falsch]
    ergebnisse = bewerten(mit_daten, lambda _n, fall: {"operationen": falsch[fall["prompt"]]}, liste)
    assert not any(e.ok for e in ergebnisse)


VERBOTEN_FUER_ELTERN = [
    ({"op": "reorder", "id": "kuchen", "ebene": 1}, "nicht erlaubt"),
    ({"op": "set_background", "katalog": "bg_park"}, "nicht erlaubt"),
    ({"op": "delete", "id": "kind"}, "nicht gelöscht"),
    ({"op": "transform", "id": "hintergrund", "x": 10}, "gesperrt"),
    ({"op": "add_instance", "katalog": "bg_park"}, "Hintergründe"),
]


@pytest.mark.parametrize(("op", "grund"), VERBOTEN_FUER_ELTERN)
def test_verbotene_operationen_werden_fuer_eltern_abgelehnt(mit_daten, op, grund):
    _, gueltig, abgelehnt = ops.pruefen({"operationen": [op]}, _seite(mit_daten), Rolle.eltern)
    assert gueltig == [] and grund in abgelehnt[0]["grund"]
    # der Admin darf dieselbe Operation (außer Hintergrund als Instanz ist auch für ihn ok)
    _, gueltig_admin, _ = ops.pruefen({"operationen": [op]}, _seite(mit_daten), Rolle.admin)
    assert len(gueltig_admin) == 1


def test_kind_darf_nichts_und_eltern_duerfen_eigene_objekte_loeschen(mit_daten):
    seite = copy.deepcopy(_seite(mit_daten))
    _, gueltig, _ = ops.pruefen({"operationen": [{"op": "transform", "id": "kind", "x": 1}]}, seite, Rolle.kind)
    assert gueltig == []
    seite["objekte"].append({"id": "ballon_2", "objekt": "ballon", "neu": True})
    _, gueltig, _ = ops.pruefen({"operationen": [{"op": "delete", "id": "ballon_2"}]}, seite, Rolle.eltern)
    assert gueltig == [{"op": "delete", "id": "ballon_2"}]


@pytest.mark.parametrize(
    ("op", "grund"),
    [
        ({"op": "transform", "id": "gibtsnicht", "x": 1}, "gibt es auf dieser Seite nicht"),
        ({"op": "set_variant", "id": "kind", "achse": "fluegel", "wert": "ja"}, "nicht einstellbar"),
        ({"op": "set_variant", "id": "kind", "achse": "arms", "wert": "fliegen"}, "gibt es bei"),
        ({"op": "add_instance", "katalog": "einhornkutsche"}, "gibt es im Katalog nicht"),
        ({"op": "set_text", "id": "t9", "text": "x"}, "Einen Text"),
        ({"op": "transform", "id": "kind", "s": 50}, "Größe"),
        ({"op": "transform", "id": "kind", "x": 999}, "außerhalb"),
        ({"op": "transform", "id": "kind"}, "nichts verändert"),
        ({"op": "set_background", "katalog": "ballon"}, "kein Hintergrund"),
        ({"op": "zaubern"}, "kennt der Editor nicht"),
        ("kein Objekt", "kennt der Editor nicht"),
    ],
)
def test_ungueltige_operationen(mit_daten, op, grund):
    _, gueltig, abgelehnt = ops.pruefen({"operationen": [op]}, _seite(mit_daten), Rolle.admin)
    assert gueltig == [] and grund in abgelehnt[0]["grund"]


def test_gesperrte_und_geo_objekte_bleiben_stehen(mit_daten):
    seite = copy.deepcopy(_seite(mit_daten))
    seite["objekte"][6]["lock"] = "alle"  # kind
    seite["objekte"].append({"id": "pin", "objekt": "ortsicon", "at": {"geo": "$wohnort"}})
    for oid in ("kind", "pin"):
        _, gueltig, abgelehnt = ops.pruefen(
            {"operationen": [{"op": "transform", "id": oid, "x": 10}]}, seite, Rolle.admin
        )
        assert gueltig == [] and "fest an seinem Platz" in abgelehnt[0]["grund"]


def test_kontext_paket_ohne_namen_und_mit_ids(mit_daten):
    k = ops.kontext_paket(
        rolle=Rolle.admin, story={"id": "geburtstagsmorgen", "titel": "Der große Geburtstagsmorgen"},
        seite=_seite(mit_daten, 4), seiten_nr=4, seiten_name="Überraschung!", auswahl=["kuchen"], bild="ende",
        stufe="4-5", personalisierung={"name": "Mia", "alter": 5, "tier": "hund"},
    )  # fmt: skip
    text = json.dumps(k, ensure_ascii=False)
    assert "Mia" not in text and k["personalisierung"] == {"alter": 5, "tier": "hund"}
    kind = next(o for o in k["objekte"] if o["id"] == "kind")
    assert kind["start"]["x"] == -25 and kind["ende"]["x"] == 62 and kind["name"] == "Kind (Avatar)"
    assert [t["id"] for t in k["texte"]] == ["t0", "t1", "t2"]
    assert k["seite"]["bild"] == "ende" and k["auswahl"] == ["kuchen"]


def test_api_liefert_geprueften_vorschlag(mit_daten, client, monkeypatch):
    gesendet = []

    def antworten(req: httpx.Request) -> httpx.Response:
        gesendet.append(json.loads(req.content))
        inhalt = {
            "erklaerung": "Bello wird größer.",
            "operationen": [{"op": "transform", "id": "haustier", "s": 1.4}, {"op": "delete", "id": "gibtsnicht"}],
        }
        return httpx.Response(200, json={"model": "m", "choices": [{"message": {"content": json.dumps(inhalt)}}]})

    monkeypatch.setattr(anbieter, "TRANSPORT", httpx.MockTransport(antworten))
    monkeypatch.setenv("AI_CLOUD_API_KEY", "nur-ein-testwert")
    get_settings.cache_clear()
    res = client.post(
        "/api/ki/operationen",
        json={"story_id": "geburtstagsmorgen", "seite_nr": 1, "daten": _seite(mit_daten), "auswahl": ["haustier"],
              "prompt": "Mach Bello größer", "personalisierung": {"name": "Mia", "tierName": "Bello"}},
    )  # fmt: skip
    assert res.status_code == 200, res.text
    body = res.json()
    assert body["operationen"] == [{"op": "transform", "id": "haustier", "bild": "beide", "s": 1.4}]
    assert body["abgelehnt"][0]["grund"].startswith("Ein Objekt „gibtsnicht“")
    nutzer = gesendet[0]["messages"][1]["content"]
    assert "Bello" not in nutzer and "{haustier.name}" in nutzer  # Name ersetzt
    assert gesendet[0]["response_format"] == {"type": "json_object"}
    # Eltern: vorerst gesperrt (docs/03 Nr. 90)
    res = client.post(
        "/api/ki/operationen", json={"daten": _seite(mit_daten), "prompt": "größer"}, headers={"X-Rolle": "eltern"}
    )
    assert res.status_code == 403
