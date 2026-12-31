"""Migration und Tabellen (WP-02)."""

import pytest
from alembic import command
from sqlalchemy import inspect, text
from sqlalchemy.exc import IntegrityError

from app.db import get_engine
from app.models import KatalogObjekt, ObjektVersion, SeitenVersion, Story, Variante, VorlagenVersion
from app.models.typen import Genre, Kategorie, Quelle
from tests.conftest import alembic_config

TABELLEN = {
    "story",
    "vorlagen_version",
    "seiten_version",
    "katalog_objekt",
    "objekt_version",
    "variante",
    "projekt",
    "asset",
    "export_job",
    "teilen_link",
    "galerie_bild",
    "ki_aufruf",
    "thema",
}


def test_migration_legt_alle_tabellen_an_und_passt_zu_den_modellen(db):
    vorhanden = set(inspect(get_engine()).get_table_names())
    assert vorhanden >= TABELLEN
    command.check(alembic_config())  # wirft, wenn Modelle und Migration auseinanderlaufen


def test_migration_laesst_sich_zuruecknehmen(db):
    db.close()
    command.downgrade(alembic_config(), "base")
    assert set(inspect(get_engine()).get_table_names()) <= {"alembic_version"}
    command.upgrade(alembic_config(), "head")


def _story(db, sid="test") -> VorlagenVersion:
    version = VorlagenVersion(nr=1)
    db.add(Story(id=sid, titel="Test", genre=Genre.reisen, versionen=[version]))
    db.flush()
    return version


def test_seitennummer_je_version_eindeutig(db):
    version = _story(db)
    db.add_all(
        [
            SeitenVersion(vorlagen_version_id=version.id, nr=1, name="a"),
            SeitenVersion(vorlagen_version_id=version.id, nr=1, name="b"),
        ]
    )
    with pytest.raises(IntegrityError):
        db.flush()


def test_variante_version_und_schluessel_eindeutig_unabhaengig_von_reihenfolge(db):
    objekt = KatalogObjekt(id="kind", name="Kind", kategorie=Kategorie.figuren)
    version = ObjektVersion(nr=1, quelle=Quelle.upload)
    objekt.versionen.append(version)
    db.add(objekt)
    db.flush()
    db.add(Variante(version_id=version.id, schluessel={"arms": "wave", "expr": "happy"}, svg_datei="a.svg"))
    db.flush()
    db.add(Variante(version_id=version.id, schluessel={"expr": "happy", "arms": "wave"}, svg_datei="b.svg"))
    with pytest.raises(IntegrityError):
        db.flush()


def test_ungueltiger_status_wird_von_der_datenbank_abgelehnt(db):
    with pytest.raises(IntegrityError):
        db.execute(
            text(
                "INSERT INTO story (id, titel, genre, steckbrief, status, erstellt_am) "
                "VALUES ('x', 'X', 'reisen', '{}', 'kaputt', CURRENT_TIMESTAMP)"
            )
        )


def test_loeschen_einer_story_entfernt_versionen_und_seiten(db):
    version = _story(db)
    db.add(SeitenVersion(vorlagen_version_id=version.id, nr=1, name="a"))
    db.flush()
    db.delete(db.get(Story, "test"))
    db.flush()
    assert db.query(VorlagenVersion).count() == 0
    assert db.query(SeitenVersion).count() == 0
