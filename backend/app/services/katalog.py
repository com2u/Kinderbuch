"""Objektkatalog: Identität → Version → Variante (specs/06 §4), Speicherung der geprüften SVGs."""

import hashlib
import shutil
from pathlib import Path
from typing import Any

from sqlalchemy import select
from sqlalchemy.orm import Session

from ..config import get_settings
from ..models import GalerieBild, KatalogObjekt, ObjektVersion, SeitenVersion, Story, Variante, VorlagenVersion
from ..models.katalog import schluessel_normiert
from ..models.typen import Kategorie, ObjektVersionStatus, StoryStatus
from .svg_pruefung import Pruefbericht, pruefe_svg

# specs/03 §5: Szene < 300 KB, Objekt < 30 KB
GRENZE_SZENE = 300_000
GRENZE_OBJEKT = 30_000


class KatalogFehler(Exception):
    """Fachlicher Fehler mit HTTP-Status und Satz für die Oberfläche."""

    def __init__(self, status: int, meldung: str, bericht: Pruefbericht | None = None):
        super().__init__(meldung)
        self.status = status
        self.meldung = meldung
        self.bericht = bericht


def grenze(kategorie: Kategorie) -> int:
    return GRENZE_SZENE if kategorie == Kategorie.hintergruende else GRENZE_OBJEKT


def katalog_dir() -> Path:
    return get_settings().storage_dir / "katalog"


def datei_pfad(variante: Variante) -> Path:
    return get_settings().storage_dir / variante.svg_datei


def verwendungen(session: Session, objekt_id: str) -> list[str]:
    """Stellen, an denen das Objekt vorkommt: Seiten der aktuellen Fassung nicht gelöschter (nicht archivierter)
    Geschichten und Galerie-Bilder. Alte Fassungen und gelöschte Geschichten blockieren das Löschen nicht."""
    treffer = []
    aktuell: dict[str, int] = {}
    for v in session.scalars(
        select(VorlagenVersion)
        .join(Story, VorlagenVersion.story_id == Story.id)
        .where(Story.status != StoryStatus.archiviert)
    ):
        aktuell[v.story_id] = max(aktuell.get(v.story_id, 0), v.nr)
    for seite in session.scalars(select(SeitenVersion)):
        v = seite.vorlagen_version
        if aktuell.get(v.story_id) != v.nr:
            continue
        if any(o.get("objekt") == objekt_id for o in seite.daten.get("objekte", [])):
            treffer.append(f"{v.story_id} S. {seite.nr}")
    for bild in session.scalars(select(GalerieBild)):
        if any(o.get("objekt") == objekt_id for o in bild.daten.get("objekte", [])):
            treffer.append(f"Bild {bild.id}")
    return treffer


def neue_version(session: Session, objekt: KatalogObjekt, **felder: Any) -> ObjektVersion:
    letzte = objekt.versionen[-1] if objekt.versionen else None
    version = ObjektVersion(nr=(letzte.nr + 1) if letzte else 1, vorgaenger_id=letzte.id if letzte else None, **felder)
    objekt.versionen.append(version)
    session.flush()
    return version


def _schluessel_pruefen(schluessel: Any) -> dict[str, Any]:
    if not isinstance(schluessel, dict) or not all(
        isinstance(k, str) and isinstance(v, str | int | float | bool) for k, v in schluessel.items()
    ):
        raise KatalogFehler(422, 'Der Varianten-Schlüssel muss ein Objekt mit einfachen Werten sein, z. B. {"n": 5}.')
    return schluessel


def variante_hinzufuegen(session: Session, version: ObjektVersion, schluessel: Any, daten: bytes) -> Variante:
    """Prüft das SVG (specs/03 §5), speichert die gesäuberte Fassung und legt die Variante an."""
    schluessel = _schluessel_pruefen(schluessel)
    if version.status != ObjektVersionStatus.entwurf:
        raise KatalogFehler(409, "Diese Version ist abgeschlossen. Für Änderungen bitte eine neue Version anlegen.")
    norm = schluessel_normiert(schluessel)
    if any(v.schluessel_norm == norm for v in version.varianten):
        raise KatalogFehler(409, "Diese Variante gibt es in der Version schon.")

    objekt = version.objekt
    ergebnis = pruefe_svg(daten, grenze(objekt.kategorie), hintergrund=objekt.kategorie == Kategorie.hintergruende)
    if not ergebnis.bericht.ok or ergebnis.svg is None:
        raise KatalogFehler(422, "Das SVG wurde abgelehnt: " + "; ".join(ergebnis.bericht.fehler), ergebnis.bericht)

    text = ergebnis.svg.encode("utf-8")
    name = hashlib.sha256(text).hexdigest()[:16] + ".svg"
    relativ = Path("katalog") / objekt.id / f"v{version.nr}" / name
    ziel = get_settings().storage_dir / relativ
    ziel.parent.mkdir(parents=True, exist_ok=True)
    tmp = ziel.with_suffix(".tmp")
    tmp.write_bytes(text)
    tmp.replace(ziel)

    vx, vy, vw, vh = ergebnis.bericht.view_box or [0, 0, 0, 0]
    variante = Variante(
        schluessel=schluessel,
        svg_datei=relativ.as_posix(),
        breite=vw,
        hoehe=vh,
        ursprung=fusspunkt(vx, vy, vw, vh, objekt.kategorie),
        groesse_bytes=len(text),
    )
    version.varianten.append(variante)
    berichte = dict(version.pruefbericht or {})
    berichte[norm] = ergebnis.bericht.als_dict()
    version.pruefbericht = berichte
    session.flush()
    return variante


def fusspunkt(vx: float, vy: float, vw: float, vh: float, kategorie: Kategorie) -> dict[str, float]:
    """Ursprung im SVG: Hintergründe oben links; sonst (0, 0), wenn er in der viewBox liegt (wie bei den
    Platzhaltergrafiken), andernfalls die Mitte der Unterkante (specs/03 §2)."""
    if kategorie == Kategorie.hintergruende:
        return {"x": vx, "y": vy}
    if vx <= 0 <= vx + vw and vy <= 0 <= vy + vh:
        return {"x": 0, "y": 0}
    return {"x": vx + vw / 2, "y": vy + vh}


def freigeben(version: ObjektVersion) -> None:
    if version.status != ObjektVersionStatus.entwurf:
        raise KatalogFehler(409, "Nur Entwürfe können freigegeben werden.")
    if not version.varianten:
        raise KatalogFehler(409, "Die Version hat noch keine Grafik.")
    version.status = ObjektVersionStatus.geprueft


def ablehnen(version: ObjektVersion) -> None:
    if version.status != ObjektVersionStatus.entwurf:
        raise KatalogFehler(409, "Nur Entwürfe können abgelehnt werden.")
    version.status = ObjektVersionStatus.abgelehnt


def neueste_freigegebene(objekt: KatalogObjekt) -> ObjektVersion | None:
    freigegeben = [v for v in objekt.versionen if v.status == ObjektVersionStatus.geprueft]
    return max(freigegeben, key=lambda v: v.nr) if freigegeben else None


def variante_finden(objekt: KatalogObjekt, version_wahl: str, schluessel: dict[str, Any]) -> Variante:
    if version_wahl == "neueste":
        version = neueste_freigegebene(objekt)
        if version is None:
            raise KatalogFehler(404, "Von diesem Objekt gibt es noch keine freigegebene Grafik.")
    else:
        try:
            nr = int(version_wahl)
        except ValueError:
            raise KatalogFehler(422, "Version bitte als Nummer oder „neueste“ angeben.") from None
        version = next((v for v in objekt.versionen if v.nr == nr), None)
        if version is None:
            raise KatalogFehler(404, "Diese Version gibt es nicht.")
    norm = schluessel_normiert(schluessel)
    variante = next((v for v in version.varianten if v.schluessel_norm == norm), None)
    if variante is None:
        raise KatalogFehler(404, "Diese Variante gibt es nicht.")
    return variante


def objekt_loeschen(session: Session, objekt: KatalogObjekt) -> None:
    """Löschen nur ohne Instanzen auf Seiten (specs/02 §4), sonst nur sperren."""
    benutzt = verwendungen(session, objekt.id)
    if benutzt:
        raise KatalogFehler(
            409,
            f"Das Objekt wird auf {len(benutzt)} Seite(n) verwendet und kann nur gesperrt werden "
            f"(z. B. {', '.join(benutzt[:3])}).",
        )
    session.delete(objekt)
    session.flush()
    shutil.rmtree(katalog_dir() / objekt.id, ignore_errors=True)
