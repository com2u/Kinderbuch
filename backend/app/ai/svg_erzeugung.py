"""SVG-Erzeugung mit KI (specs/08 §5, WP-11; docs/03 Nr. 95, 111).

Aufträge: „neu“ (generate_object), „version“ (new_version), „variante“ (derive_variant), „kopie“ (Fork).
Ablauf: erzeugen → Sicherheits- und Stil-Prüfung → bei Fehlern einmal mit Prüfbericht nachbessern → als Entwurf in den
Katalog (Admin gibt frei) oder mit Bericht als „abgelehnt“.
"""

import re
from dataclasses import dataclass, field
from typing import Any, Literal

from sqlalchemy.orm import Session

from ..models import KatalogObjekt, ObjektVersion, Variante
from ..models.katalog import schluessel_normiert
from ..models.typen import Kategorie, KiArt, ObjektStatus, ObjektVersionStatus, Quelle
from ..rollen import Rolle
from ..services import katalog as svc
from ..services.svg_pruefung import pruefe_svg
from ..services.vorlagen import slug
from .anbieter import KiFehler
from .gateway import aufrufen

Art = Literal["neu", "version", "variante", "kopie"]

GROESSE = {
    Kategorie.figuren: "Höhe ca. 190 (Figuren werden auf der Seite meist auf etwa 0,45 verkleinert)",
    Kategorie.tiere: "Höhe 25–45",
    Kategorie.dinge: "Höhe 10–60",
    Kategorie.fahrzeuge: "Breite 60–100",
    Kategorie.gebaeude: "Höhe 80–170",
    Kategorie.natur: "Höhe 20–90",
    Kategorie.sticker: "etwa 20 × 20",
    Kategorie.hintergruende: 'ganze Seite: viewBox "0 0 297 210"',
}

SYSTEM = """Du zeichnest Grafiken für ein personalisiertes Kinderbuch im Stil „Klare Linien“ (v0.2).
Antworte ausschließlich mit genau einem <svg>-Element – ohne Erklärung, ohne Markdown, ohne Codeblock.

Stil:
- flache Flächen in kräftigen, freundlichen Farben; Kontur in der Flächenfarbe, etwa 55 % dunkler
- Strichstärke 1,5 für Umrisse und 0,6–1,0 für Details, immer mit vector-effect="non-scaling-stroke"
- Figuren: Kopf ⅓ der Körperhöhe, Augen als dunkler Punkt mit kleinem weißem Glanzpunkt, runde Hände ohne Finger
- Licht nur als Schlagschatten: eine Ellipse unter dem Objekt, fill="#000000" opacity="0.18"
- höchstens 4 Flächenfarben (Schatten, Augen und Glanz zählen nicht); keine Verläufe, keine Filter
- auf keinen Fall Text, Zahlen, Buchstaben, Logos oder Schriften im Bild

Technik:
- <svg xmlns="http://www.w3.org/2000/svg" viewBox="…">, nur path, rect, circle, ellipse, polygon, polyline, line, g
- Einheiten sind Millimeter auf einer A4-Seite quer (297 × 210)
- Objekte: Ursprung (0,0) ist der Fußpunkt (Mitte unten); das Objekt steht auf y = 0 und wächst nach oben (negative y);
  die viewBox ist um x = 0 zentriert und endet bei y = 0 bzw. knapp darunter (z. B. viewBox="-30 -45 60 48")
- Hintergründe: viewBox="0 0 297 210", füllen die ganze Fläche, keine Kontur am Rand
- geschlossene Flächen mit sprechenden id (z. B. id="fell", id="halsband"), damit Malvorlagen möglich sind
- kompakt: höchstens etwa 60 Elemente
"""


ANIMATION = """
Bewegung (nur wenn gewünscht):
- Animiere nur, wenn die Beschreibung eine Bewegung verlangt (z. B. „dreht sich“, „wippt“, „blinkt“, „schwebt“,
  „winkt“, „animiert“). Sonst zeichne eine ruhige Grafik ohne Animation. Hat die Referenz schon Animationen und die
  Änderung verlangt nichts anderes, bleiben sie erhalten.
- erlaubt sind SMIL-Elemente als Kinder des bewegten Elements: <animate>, <animateTransform>, <animateMotion>, <set>
  oder CSS in einem <style>-Element mit @keyframes und Klassenregeln (.name { animation: … })
- Zeitangaben nur in Sekunden (dur="2s"), Start nur durch Zeit (begin="0s" oder begin="anderes.end") – nie durch Klick;
  als Schleife (repeatCount="indefinite")
- animiert werden dürfen nur: transform, opacity, fill, stroke, Größen und Positionen (cx, cy, r, rx, ry, x, y,
  width, height), d, points, stroke-dasharray, stroke-dashoffset; nie href
- Dauer 1–6 Sekunden; der Anfang und das Ende der Schleife sehen gleich aus (ruckelfrei)
- Drehungen und Skalierungen um den richtigen Mittelpunkt: animateTransform mit Drehpunkt (rotate: „winkel x y“)
  oder transform-origin in CSS; der Fußpunkt (0,0) und die viewBox bleiben unverändert
- höchstens etwa 12 Animationen; die Grafik muss auch ohne Animation (erstes Bild) vollständig aussehen
"""


@dataclass
class Auftrag:
    art: Art
    beschreibung: str
    objekt_id: str | None = None
    name: str | None = None
    kategorie: Kategorie | None = None
    referenz_svg: str | None = None
    achse: str | None = None
    wert: str | None = None
    geschichte_id: str | None = None


@dataclass
class Ergebnis:
    ok: bool
    objekt_id: str
    version_id: int
    variante_url: str | None = None
    bericht: dict[str, Any] = field(default_factory=dict)
    versuche: int = 1
    aufrufe: list[int] = field(default_factory=list)


def svg_aus_antwort(text: str) -> str:
    m = re.search(r"<svg\b[\s\S]*</svg>", text)
    return m.group(0) if m else ""


def _nachricht(auftrag: Auftrag, objekt: KatalogObjekt) -> str:
    groesse = GROESSE.get(objekt.kategorie, "")
    teile = [f"Katalog-Objekt: {objekt.name} (Kategorie: {objekt.kategorie.value}; typische Größe: {groesse})."]
    info = (objekt.charakterbogen or {}).get("info")
    if info:
        teile.append(f"Charakterbogen (nie ändern, was hier steht): {info}")
    if auftrag.referenz_svg and auftrag.art != "neu":
        teile.append(
            "Aktuelle Grafik (Referenz) – Form, Proportionen, Farben, Größe, viewBox und Fußpunkt bleiben gleich, "
            f"außer der gewünschten Änderung:\n{auftrag.referenz_svg[:24000]}"
        )
    if auftrag.art == "neu":
        teile.append(f"Zeichne dieses neue Objekt: {auftrag.beschreibung}")
    elif auftrag.art == "variante":
        teile.append(
            f"Zeichne die Variante „{auftrag.achse} = {auftrag.wert}“ desselben Objekts: {auftrag.beschreibung}"
        )
    elif auftrag.art == "kopie":
        teile.append(
            f"Zeichne ein neues, eigenständiges Objekt auf Basis der Referenz mit dieser Änderung: {auftrag.beschreibung}"
        )
    else:
        teile.append(f"Zeichne eine neue Version mit dieser Änderung: {auftrag.beschreibung}")
    return "\n\n".join(teile)


def gespeicherte_referenz(objekt: KatalogObjekt) -> str | None:
    """Ohne mitgeschickte Referenz: Standard-Variante der freigegebenen (sonst neuesten) SVG-Version des Objekts."""
    versionen = sorted(objekt.versionen, key=lambda v: (v.status == ObjektVersionStatus.geprueft, v.nr), reverse=True)
    for v in versionen:
        if v.status == ObjektVersionStatus.abgelehnt or not v.varianten:
            continue
        variante = next((va for va in v.varianten if not va.schluessel), v.varianten[0])
        pfad = svc.datei_pfad(variante)
        if pfad.is_file():
            return pfad.read_text(encoding="utf-8")
    return None


def _ziel_objekt(session: Session, auftrag: Auftrag) -> KatalogObjekt:
    if auftrag.art in ("version", "variante"):
        objekt = session.get(KatalogObjekt, auftrag.objekt_id or "")
        if objekt is None:
            raise KiFehler(404, "Dieses Katalog-Objekt gibt es nicht.")
        return objekt
    if auftrag.art == "kopie":
        quelle = session.get(KatalogObjekt, auftrag.objekt_id or "")
        if quelle is None:
            raise KiFehler(404, "Dieses Katalog-Objekt gibt es nicht.")
        name = auftrag.name or f"{quelle.name} (Kopie)"
        kategorie, charakterbogen = quelle.kategorie, {**(quelle.charakterbogen or {}), "quelle": "ki"}
        extra = {"abgeleitet_von": quelle.id, "varianten_achsen": {}, "eigenschaften": list(quelle.eigenschaften or [])}
    else:
        if not auftrag.name or not auftrag.kategorie:
            raise KiFehler(422, "Für ein neues Objekt braucht es einen Namen und eine Kategorie.")
        name, kategorie = auftrag.name, Kategorie(auftrag.kategorie)
        charakterbogen, extra = {"info": auftrag.beschreibung, "quelle": "ki"}, {}
    if auftrag.geschichte_id and auftrag.art in ("neu", "kopie"):
        extra = {**extra, "geschichte_id": auftrag.geschichte_id}
    basis = slug(name).replace("-", "_")
    oid, i = basis, 2
    while session.get(KatalogObjekt, oid) is not None:
        oid, i = f"{basis}_{i}", i + 1
    objekt = KatalogObjekt(
        id=oid, name=name, kategorie=kategorie, charakterbogen=charakterbogen, status=ObjektStatus.entwurf, **extra
    )
    session.add(objekt)
    session.flush()
    return objekt


def _versuchen(
    session: Session, auftrag: Auftrag, objekt: KatalogObjekt, rolle: Rolle
) -> tuple[str, Any, list[int], str]:
    """Bis zu zwei Versuche (der zweite mit Prüfbericht). → (svg, bericht, aufruf_ids, modell)"""
    art = {"neu": KiArt.svg, "kopie": KiArt.svg, "version": KiArt.version, "variante": KiArt.variante}[auftrag.art]
    system = SYSTEM + ANIMATION
    nachrichten = [{"role": "system", "content": system}, {"role": "user", "content": _nachricht(auftrag, objekt)}]
    hintergrund = objekt.kategorie == Kategorie.hintergruende
    aufrufe: list[int] = []
    svg, bericht, modell = "", None, ""
    for versuch in (1, 2):
        e = aufrufen(
            session,
            art,
            nachrichten,
            rolle=rolle,
            wunsch=auftrag.beschreibung,
            kontext={"objekt": objekt.id},
            temperatur=0.4,
            max_tokens=12000,
        )
        aufrufe.append(e.aufruf_id)
        modell = e.modell
        svg = svg_aus_antwort(e.text)
        ergebnis = pruefe_svg(svg.encode(), svc.grenze(objekt.kategorie), hintergrund=hintergrund)
        bericht = ergebnis.bericht
        if svg and bericht.ok and not bericht.stil:
            return ergebnis.svg or svg, bericht, aufrufe, modell
        if versuch == 1:
            maengel = [*bericht.fehler, *bericht.stil] or ["Die Antwort enthielt kein <svg>-Element."]
            nachrichten += [
                {"role": "assistant", "content": svg or e.text[:4000]},
                {
                    "role": "user",
                    "content": "Die Prüfung hat diese Mängel gefunden. Bitte schicke ein korrigiertes SVG:\n- "
                    + "\n- ".join(maengel),
                },
            ]
    return "", bericht, aufrufe, modell


def erzeugen(session: Session, auftrag: Auftrag, rolle: Rolle) -> Ergebnis:
    if rolle != Rolle.admin:
        raise KiFehler(403, "Neue Grafiken erzeugt vorerst nur der Admin.")  # docs/03 Nr. 108
    if auftrag.art == "variante" and not (auftrag.achse and auftrag.wert):
        raise KiFehler(422, "Für eine Variante braucht es eine Achse und einen Wert (z. B. halsband = rot).")
    if auftrag.art != "neu" and not auftrag.referenz_svg and auftrag.objekt_id:
        quelle_objekt = session.get(KatalogObjekt, auftrag.objekt_id)
        if quelle_objekt is not None:
            auftrag.referenz_svg = gespeicherte_referenz(quelle_objekt)
    objekt = _ziel_objekt(session, auftrag)
    svg, bericht, aufrufe, modell = _versuchen(session, auftrag, objekt, rolle)
    quelle = Quelle.ki_lokal if modell.startswith("lokal:") else Quelle.ki_cloud

    if not svg:  # zweimal durchgefallen → mit Bericht als „abgelehnt“ (Abnahme WP-11)
        version = svc.neue_version(session, objekt, prompt=auftrag.beschreibung, modell=modell, quelle=quelle)
        version.status = ObjektVersionStatus.abgelehnt
        version.pruefbericht = {"abgelehnt": bericht.als_dict() if bericht else {}, "versuche": 2}
        session.commit()
        return Ergebnis(False, objekt.id, version.id, bericht=version.pruefbericht, versuche=2, aufrufe=aufrufe)

    schluessel: dict[str, Any] = {}
    if auftrag.art == "variante":
        schluessel = {auftrag.achse: auftrag.wert}
        achsen = dict(objekt.varianten_achsen or {})
        werte = list(achsen.get(auftrag.achse, []))
        if auftrag.wert not in werte:
            achsen[auftrag.achse] = [*werte, auftrag.wert]
            objekt.varianten_achsen = achsen
        version = _entwurf_mit_bisherigen_varianten(session, objekt, auftrag, modell, quelle)
    else:
        version = svc.neue_version(session, objekt, prompt=auftrag.beschreibung, modell=modell, quelle=quelle)
    variante = svc.variante_hinzufuegen(session, version, schluessel, svg.encode())
    session.commit()
    return Ergebnis(
        True,
        objekt.id,
        version.id,
        f"/api/katalog/varianten/{variante.id}.svg",
        bericht.als_dict(),
        versuche=len(aufrufe),
        aufrufe=aufrufe,
    )


def _entwurf_mit_bisherigen_varianten(
    session: Session, objekt: KatalogObjekt, auftrag: Auftrag, modell: str, quelle: Quelle
) -> ObjektVersion:
    """Für eine neue Variante: offener Entwurf oder neuer Entwurf, der die Varianten der freigegebenen Version übernimmt."""
    entwurf = next((v for v in reversed(objekt.versionen) if v.status == ObjektVersionStatus.entwurf), None)
    if entwurf is not None:
        return entwurf
    basis = svc.neueste_freigegebene(objekt)
    version = svc.neue_version(session, objekt, prompt=auftrag.beschreibung, modell=modell, quelle=quelle)
    for v in basis.varianten if basis else []:
        version.varianten.append(
            Variante(
                schluessel=v.schluessel,
                schluessel_norm=schluessel_normiert(v.schluessel),
                svg_datei=v.svg_datei,
                breite=v.breite,
                hoehe=v.hoehe,
                ursprung=v.ursprung,
                groesse_bytes=v.groesse_bytes,
            )
        )
    session.flush()
    return version
