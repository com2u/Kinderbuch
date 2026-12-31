"""Import aus /data und Rundreise Export → Import (Abnahme WP-02)."""

import json
import shutil

import pytest
from pydantic import ValidationError
from sqlalchemy import delete, select

from app.models import SeitenVersion, Story, Thema
from app.models.typen import SeitenStatus, VersionStatus
from app.services.seed import export_daten, import_daten, lies_story

SEITEN = {
    "geburtstagsmorgen": 8,
    "deutschlandreise": 9,
    "elternundich": 8,
    "gutenacht": 8,
    "urlaub": 8,
    "verschwunden": 8,
    "regen": 7,
    "picknick": 8,
    "mondreise": 10,
    "bauernhof": 8,
    "meer": 12,
    "afrika": 8,
    "eis": 10,
    "berufe": 9,
    "zeit": 10,
    "stadt": 11,
    # Lerngeschichten (docs/03 Nr. 170)
    "dinos": 9,
    "sonnensystem": 10,
    "regenwald": 9,
    "brot": 9,
    "wassertropfen": 9,
    "koerper": 9,
    "bienen": 9,
    "erdinneres": 9,
    "burg": 9,
    "pharaonen": 9,
    "winterschlaf": 9,
    "wueste": 8,
    "boden": 9,
    "orchester": 9,
    "banane": 11,
}


def test_import_legt_alle_vorlagen_mit_allen_seiten_an(db, daten_dir):
    bericht = import_daten(db, daten_dir)
    db.commit()

    stories = {s.id: s for s in db.scalars(select(Story))}
    assert set(stories) == set(SEITEN)
    for sid, anzahl in SEITEN.items():
        (version,) = stories[sid].versionen
        assert version.nr == 1 and version.status == VersionStatus.entwurf
        assert [s.nr for s in version.seiten] == list(range(1, anzahl + 1))
        assert all(s.status == SeitenStatus.layout for s in version.seiten)
    assert db.query(SeitenVersion).count() == sum(SEITEN.values()) == 279
    assert bericht.seiten == 279
    assert len(bericht.katalog_verweise) == 1093


def test_seitendaten_vollstaendig(db, daten_dir):
    import_daten(db, daten_dir)
    version = db.get(Story, "geburtstagsmorgen").versionen[0]
    seite = version.seiten[0]
    assert seite.daten["id"] == "g1"
    assert seite.daten["schema_version"] == 1
    kuchen = next(o for o in seite.daten["objekte"] if o["id"] == "kuchen")
    assert kuchen["objekt"] == "kuchen" and "sym" not in kuchen
    assert kuchen["p"] == {"n": "$alter"}


def test_themen_mit_unterthemen(db, daten_dir):
    import_daten(db, daten_dir)
    deutschland = db.get(Thema, "weltreise.deutschland")
    assert deutschland.eltern_id == "weltreise"
    assert db.get(Thema, "weltreise").eltern_id is None


def test_import_ist_wiederholbar(db, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    bericht = import_daten(db, daten_dir)
    assert bericht.neu == [] and bericht.geaendert == []
    assert len(bericht.unveraendert) == 31
    assert db.query(SeitenVersion).count() == 279


def test_rundreise_export_import_ist_verlustfrei(db, daten_dir, tmp_path):
    import_daten(db, daten_dir)
    db.commit()

    erster = tmp_path / "erster"
    export_daten(db, erster)
    for quelle in sorted((daten_dir / "stories").glob("*.json")):
        assert (erster / "stories" / quelle.name).read_text(encoding="utf-8") == quelle.read_text(encoding="utf-8"), (
            f"{quelle.name} weicht nach Import → Export ab"
        )

    # in eine frische Datenbank importieren und erneut exportieren
    db.execute(delete(Story))
    db.execute(delete(Thema))
    db.commit()
    db.expunge_all()
    import_daten(db, erster)
    db.commit()
    zweiter = tmp_path / "zweiter"
    export_daten(db, zweiter)
    for datei in (erster / "stories").glob("*.json"):
        assert (zweiter / "stories" / datei.name).read_bytes() == datei.read_bytes()


def _kopie(daten_dir, tmp_path):
    ziel = tmp_path / "daten"
    shutil.copytree(daten_dir, ziel)
    return ziel


def test_geaenderte_datei_aktualisiert_den_entwurf(db, daten_dir, tmp_path):
    kopie = _kopie(daten_dir, tmp_path)
    import_daten(db, kopie)
    db.commit()

    pfad = kopie / "stories" / "urlaub.json"
    roh = json.loads(pfad.read_text(encoding="utf-8"))
    roh["seiten"][0]["name"] = "Neuer Titel"
    pfad.write_text(json.dumps(roh, ensure_ascii=False), encoding="utf-8")

    bericht = import_daten(db, kopie)
    db.commit()
    assert bericht.geaendert == ["urlaub"]
    (version,) = db.get(Story, "urlaub").versionen
    assert version.seiten[0].name == "Neuer Titel"


def test_veroeffentlichte_version_bleibt_unberuehrt(db, daten_dir, tmp_path):
    kopie = _kopie(daten_dir, tmp_path)
    import_daten(db, kopie)
    story = db.get(Story, "urlaub")
    v1 = story.versionen[0]
    v1.status = VersionStatus.veroeffentlicht
    story.aktuelle_version = v1
    db.commit()

    pfad = kopie / "stories" / "urlaub.json"
    roh = json.loads(pfad.read_text(encoding="utf-8"))
    roh["seiten"][0]["name"] = "Geändert"
    pfad.write_text(json.dumps(roh, ensure_ascii=False), encoding="utf-8")
    import_daten(db, kopie)
    db.commit()

    db.refresh(story)
    assert [v.nr for v in story.versionen] == [1, 2]
    assert story.versionen[0].seiten[0].name != "Geändert"
    assert story.versionen[1].seiten[0].name == "Geändert"
    assert story.versionen[1].status == VersionStatus.entwurf


@pytest.mark.parametrize(
    ("aendern", "meldung"),
    [
        (
            lambda r: r["seiten"][0]["daten"]["objekte"].append(r["seiten"][0]["daten"]["objekte"][0]),
            "eindeutig",
        ),
        (lambda r: r["seiten"][0]["daten"]["objekte"][0].pop("objekt"), "objekt"),
        (lambda r: r["seiten"].pop(0), "lückenlos"),
        (lambda r: r.update(genre="krimi"), "genre"),
        (lambda r: r["seiten"][0]["daten"].update(schema_version=99), "schema_version"),
    ],
)
def test_fehlerhafte_dateien_werden_abgelehnt(daten_dir, tmp_path, aendern, meldung):
    roh = json.loads((daten_dir / "stories" / "geburtstagsmorgen.json").read_text(encoding="utf-8"))
    aendern(roh)
    pfad = tmp_path / "kaputt.json"
    pfad.write_text(json.dumps(roh, ensure_ascii=False), encoding="utf-8")
    with pytest.raises(ValidationError, match=meldung):
        lies_story(pfad)
