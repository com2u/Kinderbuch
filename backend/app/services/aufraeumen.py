"""Aufräumen von Resten (docs/03 Nr. 159): gelöschte Geschichten, alte leere Profile, alte Projekte, Test-Objekte.

Zuerst immer als Plan (nur zählen); gelöscht wird nur mit ``ausfuehren``. Vorher die Datenbank sichern.
Nie angefasst werden: Konten, Credits, KI-Protokoll, Galerie-Bilder, aktive Geschichten, Profile mit
Besitzer und Profile mit nennenswertem Inhalt.
"""

from dataclasses import dataclass, field
from datetime import datetime, timedelta

from sqlalchemy import delete, func, or_, select, update
from sqlalchemy.orm import Session

from ..models import (
    ExportJob,
    Familie,
    KatalogObjekt,
    Projekt,
    SeitenVersion,
    Story,
    TeilenLink,
    VorlagenVersion,
)
from ..models.typen import StoryStatus, jetzt
from . import katalog as katalog_dienst

LEER_BIS = 150  # Zeichen: kleiner = Profil praktisch leer (Testprofil), größer = hat echten Inhalt


@dataclass
class Plan:
    archivierte_geschichten: list[str] = field(default_factory=list)
    projekte: list[int] = field(default_factory=list)
    familien: list[int] = field(default_factory=list)
    objekte: list[str] = field(default_factory=list)
    objekte_in_benutzung: list[str] = field(default_factory=list)

    def text(self) -> str:
        zeilen = [
            f"Gelöschte (archivierte) Geschichten: {len(self.archivierte_geschichten)}",
            f"Alte Projekte:                       {len(self.projekte)}",
            f"Leere Familienprofile ohne Besitzer: {len(self.familien)}",
            f"Test-Objekte im Katalog:             {len(self.objekte)}",
        ]
        if self.objekte_in_benutzung:
            zeilen.append(f"  (nicht löschbar, in Benutzung: {', '.join(self.objekte_in_benutzung)})")
        return "\n".join(zeilen)


def plan(
    session: Session,
    *,
    archivierte: bool = True,
    projekte_tage: int | None = 30,
    familien_tage: int | None = 30,
    objekt_praefixe: tuple[str, ...] = (),
    seit: datetime | None = None,
) -> Plan:
    """``seit``: nur Reste seit diesem Zeitpunkt (nach einem Testlauf); ersetzt die Tage-Angaben."""
    p = Plan()
    if seit is not None:
        projekte_tage = familien_tage = None
    if archivierte:
        p.archivierte_geschichten = list(
            session.scalars(select(Story.id).where(Story.status == StoryStatus.archiviert))
        )
    gesamt: set[int] = set()
    if p.archivierte_geschichten:  # ihre Projekte gehen mit
        versionen = select(VorlagenVersion.id).where(VorlagenVersion.story_id.in_(p.archivierte_geschichten))
        gesamt |= set(session.scalars(select(Projekt.id).where(Projekt.vorlagen_version_id.in_(versionen))))
    if seit is not None:
        gesamt |= set(session.scalars(select(Projekt.id).where(Projekt.erstellt_am >= seit)))
        for f in session.scalars(select(Familie).where(Familie.besitzer.is_(None), Familie.erstellt_am >= seit)):
            if len(str(f.personalisierung)) < LEER_BIS:
                p.familien.append(f.id)
    if projekte_tage is not None:
        grenze = jetzt() - timedelta(days=projekte_tage)
        gefragt = select(Projekt.id).where(func.coalesce(Projekt.zuletzt_geoeffnet, Projekt.erstellt_am) < grenze)
        gesamt |= set(session.scalars(gefragt))
    p.projekte = sorted(gesamt)
    if familien_tage is not None:
        grenze = jetzt() - timedelta(days=familien_tage)
        for f in session.scalars(select(Familie).where(Familie.besitzer.is_(None), Familie.erstellt_am < grenze)):
            if len(str(f.personalisierung)) < LEER_BIS:
                p.familien.append(f.id)
    if objekt_praefixe:
        gefragt = select(KatalogObjekt).where(or_(*[KatalogObjekt.id.like(f"{x}%") for x in objekt_praefixe]))
        for o in session.scalars(gefragt):
            (p.objekte_in_benutzung if katalog_dienst.verwendungen(session, o.id) else p.objekte).append(o.id)
    return p


def ausfuehren(session: Session, p: Plan) -> None:
    """Löscht, was im Plan steht (in einer Transaktion; der Aufrufer macht commit)."""
    projekt_ids = set(p.projekte)
    if p.archivierte_geschichten:
        versionen = list(
            session.scalars(select(VorlagenVersion.id).where(VorlagenVersion.story_id.in_(p.archivierte_geschichten)))
        )
        if versionen:
            projekt_ids |= set(session.scalars(select(Projekt.id).where(Projekt.vorlagen_version_id.in_(versionen))))
    if projekt_ids:
        ids = list(projekt_ids)
        for teil in range(0, len(ids), 500):
            stuck = ids[teil : teil + 500]
            session.execute(delete(TeilenLink).where(TeilenLink.projekt_id.in_(stuck)))
            session.execute(delete(ExportJob).where(ExportJob.projekt_id.in_(stuck)))
            session.execute(delete(Projekt).where(Projekt.id.in_(stuck)))
    if p.archivierte_geschichten:
        if versionen:
            session.execute(delete(SeitenVersion).where(SeitenVersion.vorlagen_version_id.in_(versionen)))
        session.execute(update(Story).where(Story.id.in_(p.archivierte_geschichten)).values(aktuelle_version_id=None))
        if versionen:
            session.execute(delete(VorlagenVersion).where(VorlagenVersion.id.in_(versionen)))
        session.execute(delete(Story).where(Story.id.in_(p.archivierte_geschichten)))
    if p.familien:
        session.execute(delete(Familie).where(Familie.id.in_(p.familien)))
    for objekt_id in p.objekte:
        objekt = session.get(KatalogObjekt, objekt_id)
        if objekt is not None:
            katalog_dienst.objekt_loeschen(session, objekt)
