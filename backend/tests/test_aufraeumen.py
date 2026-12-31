"""Aufräumen von Resten (docs/03 Nr. 159)."""

from datetime import timedelta

from sqlalchemy import func, select

from app.models import Familie, KatalogObjekt, Projekt, SeitenVersion, Story, VorlagenVersion
from app.models.typen import Kategorie, StoryStatus, jetzt
from app.services import aufraeumen
from app.services.seed import import_daten


def test_plan_trocken_und_ausfuehren(db, daten_dir):
    import_daten(db, daten_dir)
    db.commit()
    aktive = db.scalar(select(func.count()).select_from(Story).where(Story.status != StoryStatus.archiviert))
    version = db.scalars(select(VorlagenVersion)).first()

    # eine gelöschte Geschichte mit Projekt
    weg = Story(id="weg", titel="Weg", genre=db.scalars(select(Story)).first().genre, status=StoryStatus.archiviert)
    db.add(weg)
    db.flush()
    v = VorlagenVersion(story_id="weg", nr=1)
    db.add(v)
    db.flush()
    db.add(SeitenVersion(vorlagen_version_id=v.id, nr=1, name="S", daten={"objekte": []}))
    db.add(Projekt(vorlagen_version_id=v.id, personalisierung={}))
    # alte und neue Projekte der aktiven Version
    alt = jetzt() - timedelta(days=60)
    db.add(Projekt(vorlagen_version_id=version.id, personalisierung={}, zuletzt_geoeffnet=alt))
    db.add(Projekt(vorlagen_version_id=version.id, personalisierung={}, zuletzt_geoeffnet=jetzt()))
    # Profile: leer+alt, leer+neu, mit Inhalt+alt, mit Besitzer+leer+alt
    db.add(Familie(personalisierung={}, erstellt_am=alt))
    db.add(Familie(personalisierung={}))
    db.add(
        Familie(
            personalisierung={"name": "Leni", "individuell": {"kind": {"posen": {"wave": "x" * 300}}}}, erstellt_am=alt
        )
    )
    db.add(Familie(personalisierung={}, besitzer="konto-1", erstellt_am=alt))
    # Test-Objekt
    db.add(KatalogObjekt(id="e2e_wolke_1", name="Wolke", kategorie=Kategorie.dinge))
    db.add(KatalogObjekt(id="meine_wolke", name="Meine Wolke", kategorie=Kategorie.dinge))
    db.commit()

    p = aufraeumen.plan(db, projekte_tage=30, familien_tage=30, objekt_praefixe=("e2e_",))
    assert p.archivierte_geschichten == ["weg"]
    assert len(p.projekte) == 2  # das alte der aktiven Version und das der gelöschten Geschichte
    assert len(p.familien) == 1 and p.objekte == ["e2e_wolke_1"]
    # trocken: nichts verändert
    assert db.get(Story, "weg") is not None

    aufraeumen.ausfuehren(db, p)
    db.commit()
    assert db.get(Story, "weg") is None
    assert db.scalar(select(func.count()).select_from(Story).where(Story.status != StoryStatus.archiviert)) == aktive
    assert db.scalar(select(func.count()).select_from(Projekt)) == 1  # nur das neue bleibt
    assert db.scalar(select(func.count()).select_from(Familie)) == 3
    assert db.get(KatalogObjekt, "e2e_wolke_1") is None and db.get(KatalogObjekt, "meine_wolke") is not None


def test_seit_loescht_nur_neue_reste(db, daten_dir):
    from datetime import timedelta

    import_daten(db, daten_dir)
    version = db.scalars(select(VorlagenVersion)).first()
    grenze = jetzt()
    alt = grenze - timedelta(days=3)
    db.add(Projekt(vorlagen_version_id=version.id, personalisierung={}, erstellt_am=alt, zuletzt_geoeffnet=alt))
    db.add(Projekt(vorlagen_version_id=version.id, personalisierung={}, erstellt_am=grenze + timedelta(seconds=5)))
    db.add(Familie(personalisierung={}, erstellt_am=alt))
    db.add(Familie(personalisierung={}, erstellt_am=grenze + timedelta(seconds=5)))
    db.add(Familie(personalisierung={"name": "Leni", "x": "y" * 300}, erstellt_am=grenze + timedelta(seconds=5)))
    db.commit()
    p = aufraeumen.plan(db, seit=grenze)
    assert len(p.projekte) == 1 and len(p.familien) == 1
    aufraeumen.ausfuehren(db, p)
    db.commit()
    assert db.scalar(select(func.count()).select_from(Projekt)) == 1  # das alte bleibt
    assert db.scalar(select(func.count()).select_from(Familie)) == 2  # das alte und das mit Inhalt
