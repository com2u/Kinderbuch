"""Automatische SVG-Prüfung und Säuberung (specs/03 §5, specs/10 §4).

Jedes fremde oder erzeugte SVG läuft hier durch, bevor es gespeichert oder ausgeliefert wird:

1. gültiges XML ohne DTD/Entitäten (defusedxml, schützt vor XXE und „Billion Laughs“), Wurzel ``<svg>``
   mit ``viewBox``, Größe unter dem Grenzwert
2. Sicherheit: kein ``<script>``, ``<foreignObject>``, ``<image>``, keine ``on*``-Attribute, Verweise nur auf
   ``#…`` – sonst **abgelehnt**. Animationen sind erlaubt (docs/03 Nr. 160): SMIL (``animate``,
   ``animateTransform``, ``animateMotion``, ``set``) nur mit Zeitangaben und erlaubten Zielattributen, kein Start
   durch Ereignisse; ``<style>`` nur mit Klassen-/ID-Regeln, ``@keyframes`` und Animationseigenschaften,
   ohne ``url()`` und ``@import``
3. kein ``<text>`` (Bilder enthalten nie Text) – sonst **abgelehnt**
4. Säubern: Es bleiben nur erlaubte Elemente und Attribute (Whitelist); Entferntes steht im Bericht
5. Stil-Prüfung (specs/03 §5.3, WP-11): Flächenfarben je Objekt, Strichstärken, Fußpunkt. Für KI-Grafiken
   verbindlich, bei Uploads als Hinweis. Malvorlagen-Test und Palettenabgleich folgen.
"""

import re
import xml.etree.ElementTree as ET
from dataclasses import asdict, dataclass, field
from typing import Any

from defusedxml import DTDForbidden, EntitiesForbidden, ExternalReferenceForbidden
from defusedxml.ElementTree import fromstring

SVG_NS = "http://www.w3.org/2000/svg"
XLINK_NS = "http://www.w3.org/1999/xlink"
ET.register_namespace("", SVG_NS)

# Harte Obergrenze vor dem Parsen; die Grenzen je Kategorie liegen darunter (siehe katalog_grenze)
MAX_ROH_BYTES = 2_000_000

ERLAUBTE_ELEMENTE = {
    "svg", "g", "defs", "symbol", "use",
    "path", "rect", "circle", "ellipse", "line", "polyline", "polygon",
    "linearGradient", "radialGradient", "stop", "pattern", "clipPath", "mask",
    "animate", "animateTransform", "animateMotion", "set", "mpath", "style",
}  # fmt: skip

# Führt zur Ablehnung (Sicherheit oder Text)
VERBOTENE_ELEMENTE = {
    "script": "enthält ein Script",
    "foreignObject": "enthält foreignObject (eingebettetes HTML)",
    "image": "enthält ein eingebettetes Bild (<image>)",
    "feImage": "enthält ein eingebettetes Bild (<feImage>)",
    "iframe": "enthält ein iframe",
    "embed": "enthält embed",
    "object": "enthält object",
    "a": "enthält einen Link (<a>)",
    "discard": "enthält <discard>",
    "handler": "enthält einen Event-Handler (<handler>)",
    "listener": "enthält einen Event-Listener (<listener>)",
    "text": "enthält Text (<text>) – Bilder dürfen keinen Text enthalten",
    "tspan": "enthält Text (<tspan>) – Bilder dürfen keinen Text enthalten",
    "textPath": "enthält Text (<textPath>) – Bilder dürfen keinen Text enthalten",
    "font": "enthält eine Schrift (<font>)",
    "font-face": "enthält eine Schrift (<font-face>)",
}

ERLAUBTE_ATTRIBUTE = {
    "id", "class", "viewBox", "preserveAspectRatio", "width", "height", "x", "y",
    "d", "rx", "ry", "cx", "cy", "r", "fx", "fy", "x1", "y1", "x2", "y2", "points", "transform",
    "fill", "fill-opacity", "fill-rule", "clip-rule", "stroke", "stroke-width", "stroke-linecap",
    "stroke-linejoin", "stroke-dasharray", "stroke-dashoffset", "stroke-opacity", "stroke-miterlimit",
    "opacity", "display", "visibility", "vector-effect", "paint-order", "style",
    "offset", "stop-color", "stop-opacity", "gradientUnits", "gradientTransform", "spreadMethod",
    "patternUnits", "patternContentUnits", "patternTransform", "clip-path", "clipPathUnits",
    "mask", "maskUnits", "maskContentUnits", "href",
}  # fmt: skip

# ---- Animationen (docs/03 Nr. 160)
ANIMATION_ELEMENTE = {"animate", "animateTransform", "animateMotion", "set"}
ANIMATION_ATTRIBUTE = {
    "attributeName", "attributeType", "from", "to", "by", "values", "dur", "begin", "end", "repeatCount",
    "repeatDur", "keyTimes", "keySplines", "keyPoints", "calcMode", "additive", "accumulate", "type", "path",
    "rotate", "fill", "restart", "min", "max",
}  # fmt: skip
# Nur diese Eigenschaften dürfen animiert werden (nie href, Schriften oder Ereignisse)
ANIMATIONSZIELE = {
    "transform", "opacity", "fill", "stroke", "fill-opacity", "stroke-opacity", "stroke-width", "stroke-dashoffset",
    "stroke-dasharray", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "d", "points", "offset",
    "stop-color", "stop-opacity", "display", "visibility", "x1", "y1", "x2", "y2", "gradientTransform",
    "patternTransform",
}  # fmt: skip
TRANSFORM_TYPEN = {"translate", "scale", "rotate", "skewX", "skewY"}
MAX_ANIMATIONEN = 300
MAX_CSS_ZEICHEN = 20_000
_ZEIT = r"\d+(?:\.\d+)?(?:ms|s|min|h)?"
_BEGIN_TEIL = re.compile(rf"^(?:indefinite|[+-]?{_ZEIT}|[A-Za-z_][\w-]*\.(?:begin|end)(?:\s*[+-]\s*{_ZEIT})?)$")
_DAUER = re.compile(rf"^(?:{_ZEIT}|indefinite)$")
_ZAHL_ODER_INDEF = re.compile(r"^(?:indefinite|\d+(?:\.\d+)?)$")
_CSS_VERBOTEN = re.compile(
    r"@import|@font-face|@namespace|@charset|expression\s*\(|behavior\s*:|-moz-binding|[\\<>]|javascript", re.I
)
_CSS_AUSWAHL = re.compile(r"^[.#][\w-]+(?:\s*,\s*[.#][\w-]+)*$")
_CSS_KEYFRAME_AUSWAHL = re.compile(r"^(?:from|to|\d+(?:\.\d+)?%)(?:\s*,\s*(?:from|to|\d+(?:\.\d+)?%))*$")
_CSS_EIGENSCHAFT = re.compile(
    r"^(?:animation(?:-[a-z-]+)?|transform(?:-origin|-box)?|opacity|fill(?:-opacity)?|"
    r"stroke(?:-width|-opacity|-dasharray|-dashoffset|-linecap|-linejoin)?|visibility|display)$"
)
_CSS_REGEL = re.compile(r"\s*([^{}@]+)\{([^{}]*)\}")
_CSS_KEYFRAMES = re.compile(r"\s*@keyframes\s+([\w-]+)\s*\{((?:\s*[^{}@]+\{[^{}]*\})*)\s*\}")

_URL = re.compile(r"url\(\s*['\"]?\s*([^)'\"\s]*)", re.IGNORECASE)
_SCHEMA = re.compile(r"^\s*(javascript|vbscript|data|https?|ftp|file):", re.IGNORECASE)
_STYLE_VERBOTEN = re.compile(r"@import|expression\s*\(|behavior\s*:|-moz-binding", re.IGNORECASE)
_ZAHL = re.compile(r"[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?")
_FARBE_HEX = re.compile(r"^#([0-9a-f]{3}|[0-9a-f]{6})$", re.IGNORECASE)
_STYLE_FARBE = re.compile(r"(?:^|;)\s*(fill|stroke|stop-color)\s*:\s*([^;]+)", re.IGNORECASE)


@dataclass
class Pruefbericht:
    ok: bool = True
    fehler: list[str] = field(default_factory=list)
    hinweise: list[str] = field(default_factory=list)
    entfernt: list[str] = field(default_factory=list)
    view_box: list[float] | None = None
    farben: list[str] = field(default_factory=list)
    stil: list[str] = field(default_factory=list)  # Verstöße gegen den Stil-Guide
    groesse_bytes: int = 0
    animiert: bool = False  # enthält Animationen (SMIL oder CSS)

    def als_dict(self) -> dict[str, Any]:
        return asdict(self)


@dataclass
class Pruefergebnis:
    bericht: Pruefbericht
    svg: str | None = None  # gesäubertes SVG, nur wenn bericht.ok


def _lokal(name: str) -> tuple[str | None, str]:
    if name.startswith("{"):
        ns, _, lokal = name[1:].partition("}")
        return ns, lokal
    return None, name


def _farbe(wert: str) -> str | None:
    w = wert.strip().lower()
    if not w or w in {"none", "transparent", "currentcolor", "inherit"} or w.startswith("url("):
        return None
    m = _FARBE_HEX.match(w)
    if m and len(m.group(1)) == 3:
        return "#" + "".join(c * 2 for c in m.group(1))
    return w


def _pruefe_wert(attr: str, wert: str, fehler: list[str]) -> None:
    for ziel in _URL.findall(wert):
        if not ziel.startswith("#"):
            fehler.append(f"externer Verweis in „{attr}“: url({ziel})")
    if attr == "style" and _STYLE_VERBOTEN.search(wert):
        fehler.append("unerlaubtes CSS im style-Attribut")
    if _SCHEMA.match(wert) and attr not in {"href"}:
        fehler.append(f"verdächtiger Wert in „{attr}“")


def _view_box(wert: str | None) -> list[float] | None:
    if not wert:
        return None
    teile = [float(z) for z in _ZAHL.findall(wert)]
    if len(teile) != 4 or teile[2] <= 0 or teile[3] <= 0:
        return None
    return teile


def _css_deklarationen(text: str, fehler: list[str]) -> None:
    for teil in text.split(";"):
        if not teil.strip():
            continue
        eigenschaft, _, wert = teil.partition(":")
        if not _CSS_EIGENSCHAFT.match(eigenschaft.strip().lower()):
            fehler.append(f"CSS-Eigenschaft „{eigenschaft.strip()[:30]}“ ist nicht erlaubt")
        elif _URL.search(wert) and any(not z.startswith("#") for z in _URL.findall(wert)):
            fehler.append("CSS: externe Verweise (url) sind nicht erlaubt")


def pruefe_css(text: str, fehler: list[str]) -> str | None:
    """CSS eines <style>-Elements: nur Klassen-/ID-Regeln und @keyframes mit Animationseigenschaften."""
    css = re.sub(r"/\*.*?\*/", "", text, flags=re.S).strip()
    if len(css) > MAX_CSS_ZEICHEN:
        fehler.append(f"CSS ist zu lang (höchstens {MAX_CSS_ZEICHEN} Zeichen)")
        return None
    if _CSS_VERBOTEN.search(css):
        fehler.append("unerlaubtes CSS (@import, @font-face, Skript oder Sonderzeichen)")
        return None
    vorher = len(fehler)
    pos = 0
    while pos < len(css):
        if css[pos:].lstrip().startswith("@keyframes"):
            m = _CSS_KEYFRAMES.match(css, pos)
            if not m:
                fehler.append("@keyframes ist fehlerhaft aufgebaut")
                return None
            for auswahl, deklaration in _CSS_REGEL.findall(m.group(2)):
                if not _CSS_KEYFRAME_AUSWAHL.match(auswahl.strip()):
                    fehler.append(f"@keyframes: Schritt „{auswahl.strip()[:20]}“ ist nicht erlaubt")
                _css_deklarationen(deklaration, fehler)
        else:
            m = _CSS_REGEL.match(css, pos)
            if not m:
                fehler.append("CSS enthält Unerlaubtes (nur Klassen- und ID-Regeln und @keyframes)")
                return None
            if not _CSS_AUSWAHL.match(m.group(1).strip()):
                fehler.append(f"CSS-Auswahl „{m.group(1).strip()[:30]}“ ist nicht erlaubt (nur .klasse oder #id)")
            _css_deklarationen(m.group(2), fehler)
        pos = m.end()
    return None if len(fehler) > vorher else css


def _animation_attribut(lokal: str, attr: str, wert: str, fehler: list[str]) -> bool:
    """Prüft ein Attribut eines Animationselements. True = behalten."""
    w = wert.strip()
    if attr == "attributeName":
        if w not in ANIMATIONSZIELE:
            fehler.append(f"Animation von „{w[:30]}“ ist nicht erlaubt")
        return True
    if attr in {"begin", "end"}:
        for teil in w.split(";"):
            if not _BEGIN_TEIL.match(teil.strip()):
                fehler.append(f"Animation: {attr}=„{teil.strip()[:30]}“ ist nicht erlaubt (nur Zeitangaben)")
        return True
    if attr in {"dur", "repeatDur", "min", "max"}:
        if not _DAUER.match(w) and w != "media":
            fehler.append(f"Animation: {attr}=„{w[:30]}“ ist keine Zeitangabe")
        return True
    if attr == "repeatCount":
        if not _ZAHL_ODER_INDEF.match(w):
            fehler.append(f"Animation: repeatCount=„{w[:30]}“ ist ungültig")
        return True
    if attr == "type" and lokal == "animateTransform":
        if w not in TRANSFORM_TYPEN:
            fehler.append(f"Animation: type=„{w[:30]}“ ist nicht erlaubt")
        return True
    if attr in {"from", "to", "by", "values", "path", "keyTimes", "keySplines", "keyPoints", "rotate"}:
        _pruefe_wert(attr, w, fehler)
        return True
    return attr in {"attributeType", "calcMode", "additive", "accumulate", "fill", "restart", "type"}


def pruefe_svg(daten: bytes, max_bytes: int, hintergrund: bool = False) -> Pruefergebnis:
    """Prüft und säubert ein SVG. ``max_bytes`` ist die Grenze für das gesäuberte Ergebnis."""
    bericht = Pruefbericht(groesse_bytes=len(daten))
    fehler = bericht.fehler

    if len(daten) > MAX_ROH_BYTES:
        fehler.append(f"Datei ist zu groß ({len(daten) // 1000} KB, höchstens {MAX_ROH_BYTES // 1000} KB)")
        bericht.ok = False
        return Pruefergebnis(bericht)

    try:
        wurzel = fromstring(daten, forbid_dtd=True, forbid_entities=True, forbid_external=True)
    except DTDForbidden:
        fehler.append("DTD (<!DOCTYPE …>) ist nicht erlaubt")
    except EntitiesForbidden:
        fehler.append("XML-Entitäten sind nicht erlaubt")
    except ExternalReferenceForbidden:
        fehler.append("externe XML-Verweise sind nicht erlaubt")
    except ET.ParseError as exc:
        fehler.append(f"kein gültiges XML ({exc})")
    if fehler:
        bericht.ok = False
        return Pruefergebnis(bericht)

    ns, lokal = _lokal(wurzel.tag)
    if lokal != "svg" or ns != SVG_NS:
        fehler.append('die Datei ist kein SVG (Wurzel <svg> mit xmlns="http://www.w3.org/2000/svg" fehlt)')
        bericht.ok = False
        return Pruefergebnis(bericht)

    bericht.view_box = _view_box(wurzel.get("viewBox"))
    if bericht.view_box is None:
        fehler.append("viewBox fehlt oder ist ungültig")

    farben: set[str] = set()
    zaehler = {"animationen": 0}

    def saeubern(quelle: ET.Element) -> ET.Element | None:
        ns, lokal = _lokal(quelle.tag)
        if ns != SVG_NS:
            bericht.entfernt.append(f"Element <{lokal}> (fremder Namensraum)")
            return None
        if lokal in VERBOTENE_ELEMENTE:
            fehler.append(VERBOTENE_ELEMENTE[lokal])
            return None
        if lokal not in ERLAUBTE_ELEMENTE:
            bericht.entfernt.append(f"Element <{lokal}>")
            return None
        ziel = ET.Element(f"{{{SVG_NS}}}{lokal}")
        if lokal in ANIMATION_ELEMENTE:
            zaehler["animationen"] += 1
            bericht.animiert = True
            if zaehler["animationen"] == MAX_ANIMATIONEN + 1:
                fehler.append(f"zu viele Animationen (höchstens {MAX_ANIMATIONEN})")
            if lokal != "animateMotion" and "attributeName" not in quelle.attrib:
                fehler.append(f"<{lokal}> ohne attributeName")
        if lokal == "style":
            css = pruefe_css("".join(quelle.itertext()), fehler)
            bericht.animiert = True
            ziel.text = css
            return ziel
        for name, wert in quelle.attrib.items():
            ans, attr = _lokal(name)
            if attr.lower().startswith("on"):
                fehler.append(f"Event-Attribut „{attr}“ an <{lokal}>")
                continue
            if lokal in ANIMATION_ELEMENTE and ans is None and attr in ANIMATION_ATTRIBUTE:
                if _animation_attribut(lokal, attr, wert, fehler):
                    ziel.set(attr, wert.strip())
                else:
                    bericht.entfernt.append(f"Attribut „{attr}“ an <{lokal}>")
                continue
            if attr == "href" and ans in (None, XLINK_NS):
                if not wert.strip().startswith("#"):
                    fehler.append(f"externer Verweis an <{lokal}>: href=„{wert[:60]}“")
                    continue
                ziel.set("href", wert.strip())
                continue
            if ans is not None:
                bericht.entfernt.append(f"Attribut „{attr}“ (fremder Namensraum)")
                continue
            if attr not in ERLAUBTE_ATTRIBUTE and not attr.startswith("data-"):
                bericht.entfernt.append(f"Attribut „{attr}“ an <{lokal}>")
                continue
            _pruefe_wert(attr, wert, fehler)
            if attr in {"fill", "stroke", "stop-color"} and (f := _farbe(wert)):
                farben.add(f)
            if attr == "style":
                for _, w in _STYLE_FARBE.findall(wert):
                    if f := _farbe(w):
                        farben.add(f)
            ziel.set(attr, wert)
        for kind in quelle:
            if (k := saeubern(kind)) is not None:
                ziel.append(k)
        return ziel

    neu = saeubern(wurzel)
    bericht.farben = sorted(farben)
    bericht.entfernt = sorted(set(bericht.entfernt))
    if neu is not None and bericht.view_box:
        bericht.stil = stil_pruefung(neu, bericht.view_box, hintergrund)
        bericht.hinweise.extend(f"Stil: {v}" for v in bericht.stil)

    if fehler or neu is None:
        bericht.fehler = sorted(set(fehler))
        bericht.ok = False
        return Pruefergebnis(bericht)

    svg = ET.tostring(neu, encoding="unicode")
    groesse = len(svg.encode("utf-8"))
    if groesse > max_bytes:
        bericht.fehler.append(f"SVG ist zu groß ({groesse // 1000} KB, höchstens {max_bytes // 1000} KB)")
        bericht.ok = False
        return Pruefergebnis(bericht)
    bericht.groesse_bytes = groesse
    return Pruefergebnis(bericht, svg)


# ------------------------------------------------------------------ Stil-Prüfung (specs/03 §1 und §5.3)

MAX_FLAECHENFARBEN = 4  # je Objekt, plus Kontur
MAX_FLAECHENFARBEN_SZENE = 14
STRICH_MIN, STRICH_MAX = 0.2, 6.0  # mm auf der Seite
_STYLE_FILL = re.compile(r"(?:^|;)\s*fill\s*:\s*([^;]+)", re.IGNORECASE)
_STYLE_STRICH = re.compile(r"(?:^|;)\s*stroke-width\s*:\s*([^;]+)", re.IGNORECASE)
_SCHWARZ = {
    "#000000",
    "#1d1d1d",
    "#2b2d42",
    "#222222",
    "#ffffff",
}  # Schatten, Tinte, Glanz zählen nicht als Flächenfarbe


def stil_pruefung(wurzel: ET.Element, view_box: list[float], hintergrund: bool) -> list[str]:
    flaechen: set[str] = set()
    staerken: list[float] = []
    for el in wurzel.iter():
        werte = [el.get("fill") or "", *_STYLE_FILL.findall(el.get("style") or "")]
        for w in werte:
            if (f := _farbe(w)) and f not in _SCHWARZ:
                flaechen.add(f)
        for w in [el.get("stroke-width") or "", *_STYLE_STRICH.findall(el.get("style") or "")]:
            if m := _ZAHL.match(w.strip()):
                staerken.append(float(m.group(0)))
    verstoesse = []
    grenze = MAX_FLAECHENFARBEN_SZENE if hintergrund else MAX_FLAECHENFARBEN
    if len(flaechen) > grenze:
        verstoesse.append(f"{len(flaechen)} Flächenfarben, höchstens {grenze} erlaubt")
    falsch = sorted({x for x in staerken if not STRICH_MIN <= x <= STRICH_MAX})
    if falsch:
        verstoesse.append(f"Strichstärke außerhalb {STRICH_MIN}–{STRICH_MAX} mm: {', '.join(map(str, falsch[:5]))}")
    vx, vy, vw, vh = view_box
    if not hintergrund:
        if abs(vx + vw / 2) > 0.15 * vw:
            verstoesse.append("Fußpunkt nicht mittig: die viewBox muss um x = 0 zentriert sein")
        if abs(vy + vh) > 0.15 * vh:
            verstoesse.append("Fußpunkt nicht unten: die viewBox muss bei y = 0 enden (Objekt steht auf y = 0)")
    return verstoesse
