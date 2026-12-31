"""SVG-Prüfung (specs/03 §5, Abnahme WP-04): Unsicheres wird abgelehnt, Gültiges gesäubert."""

import pytest
from defusedxml.ElementTree import fromstring

from app.services.svg_pruefung import pruefe_svg

GRENZE = 30_000
NS = 'xmlns="http://www.w3.org/2000/svg"'
GUELTIG = (
    f'<svg {NS} viewBox="-20 -40 40 40">'
    '<ellipse cx="0" cy="0" rx="14" ry="2.4" fill="#000000" opacity=".18"/>'
    '<path d="M-10 0 L0 -30 L10 0Z" fill="#c98b4f" stroke="#5a3e23" stroke-width="1.5"/>'
    "</svg>"
)


def _svg(inhalt: str, attrs: str = "") -> bytes:
    return f'<svg {NS} viewBox="0 0 100 100" {attrs}>{inhalt}</svg>'.encode()


def test_gueltiges_svg_wird_angenommen():
    ergebnis = pruefe_svg(GUELTIG.encode(), GRENZE)
    assert ergebnis.bericht.ok, ergebnis.bericht.fehler
    assert ergebnis.bericht.view_box == [-20, -40, 40, 40]
    assert "#c98b4f" in ergebnis.bericht.farben
    assert ergebnis.svg.startswith('<svg xmlns="http://www.w3.org/2000/svg"')
    assert 'd="M-10 0 L0 -30 L10 0Z"' in ergebnis.svg


UNSICHER = {
    "script": _svg("<script>alert(1)</script>"),
    "script im Namensraum mit Präfix": (
        b'<s:svg xmlns:s="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><s:script>alert(1)</s:script></s:svg>'
    ),
    "foreignObject": _svg(
        '<foreignObject width="10" height="10"><div xmlns="http://www.w3.org/1999/xhtml">x</div></foreignObject>'
    ),
    "image extern": _svg('<image href="https://boese.example/x.png" width="10" height="10"/>'),
    "image data": _svg('<image href="data:image/png;base64,AAAA" width="10" height="10"/>'),
    "onload": _svg('<rect width="1" height="1"/>', 'onload="alert(1)"'),
    "onclick am Element": _svg('<rect width="1" height="1" onclick="alert(1)"/>'),
    "OnMouseOver groß": _svg('<rect width="1" height="1" OnMouseOver="alert(1)"/>'),
    "use extern": _svg('<use href="https://boese.example/sprite.svg#a"/>'),
    "xlink:href javascript": (
        b'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1 1">'
        b'<a xlink:href="javascript:alert(1)"><rect width="1" height="1"/></a></svg>'
    ),
    "use xlink extern": (
        b'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1 1">'
        b'<use xlink:href="file:///etc/passwd#x"/></svg>'
    ),
    "fill url extern": _svg('<rect width="1" height="1" fill="url(https://boese.example/p.svg#g)"/>'),
    "style url extern": _svg('<rect width="1" height="1" style="fill:url(http://boese.example/a)"/>'),
    "style import": _svg('<rect width="1" height="1" style="@import \'http://boese.example/a.css\'"/>'),
    "style-Element": _svg("<style>rect{fill:url(http://boese.example/a)}</style>"),
    "animate setzt href": _svg('<a><animate attributeName="href" to="javascript:alert(1)"/></a>'),
    "animate href": _svg(
        '<rect width="1" height="1"><animate attributeName="href" to="https://boese.example/x"/></rect>'
    ),
    "animate Start per Klick": _svg(
        '<rect width="1" height="1"><animate attributeName="opacity" from="0" to="1" dur="1s" begin="click"/></rect>'
    ),
    "animate Start per Ereignis eines Elements": _svg(
        '<rect id="r" width="1" height="1"><animate attributeName="opacity" to="1" dur="1s" begin="r.click"/></rect>'
    ),
    "animate ohne Ziel": _svg('<rect width="1" height="1"><animate to="1" dur="1s"/></rect>'),
    "animate mit externem Wert": _svg(
        '<rect width="1" height="1"><animate attributeName="fill" to="url(http://boese.example/a)" dur="1s"/></rect>'
    ),
    "style @import": _svg("<style>@import 'http://boese.example/a.css';</style>"),
    "style Elementregel": _svg("<style>svg{fill:red}</style>"),
    "style fremde Eigenschaft": _svg("<style>.a{background-image:url(http://boese.example/a)}</style>"),
    "style url im Wert": _svg("<style>.a{fill:url(http://boese.example/a)}</style>"),
    "style Skript": _svg("<style>.a{fill:red}</style><style>.b{behavior:url(x.htc)}</style>"),
    "iframe": _svg("<iframe/>"),
    "text": _svg('<text x="1" y="1">Hallo</text>'),
    "XXE externe Entität": (
        b'<?xml version="1.0"?><!DOCTYPE svg [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>'
        b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><desc>&xxe;</desc></svg>'
    ),
    "Billion Laughs": (
        b'<?xml version="1.0"?><!DOCTYPE lolz [<!ENTITY lol "lol"><!ENTITY lol2 "&lol;&lol;&lol;&lol;">]>'
        b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><desc>&lol2;</desc></svg>'
    ),
    "externe DTD": (
        b'<?xml version="1.0"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" '
        b'"http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">'
        b'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>'
    ),
    "kein XML": b"<svg><rect></svg>",
    "kein SVG": b'<html xmlns="http://www.w3.org/1999/xhtml"/>',
    "SVG ohne Namensraum": b'<svg viewBox="0 0 1 1"><rect width="1" height="1"/></svg>',
    "ohne viewBox": f'<svg {NS}><rect width="1" height="1"/></svg>'.encode(),
    "viewBox Breite 0": f'<svg {NS} viewBox="0 0 0 10"/>'.encode(),
}


@pytest.mark.parametrize("fall", UNSICHER.keys())
def test_unsicheres_svg_wird_abgelehnt(fall):
    ergebnis = pruefe_svg(UNSICHER[fall], GRENZE)
    assert not ergebnis.bericht.ok, f"{fall} wurde nicht abgelehnt"
    assert ergebnis.bericht.fehler
    assert ergebnis.svg is None


def test_zu_gross_fuer_die_kategorie():
    pfad = '<path d="' + "M0 0 L1 1 " * 4000 + '" fill="#ffffff"/>'
    daten = _svg(pfad)
    assert len(daten) > GRENZE
    ergebnis = pruefe_svg(daten, GRENZE)
    assert not ergebnis.bericht.ok
    assert "zu groß" in ergebnis.bericht.fehler[0]
    assert pruefe_svg(daten, 300_000).bericht.ok  # als Szene erlaubt


def test_saeubern_entfernt_unbekanntes_und_fremde_namensraeume():
    daten = (
        b'<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" '
        b'xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" viewBox="0 0 10 10" version="1.1">'
        b"<!-- Kommentar --><?pi daten?><metadata>Autor</metadata><title>Hund</title>"
        b'<sodipodi:namedview id="nv"/>'
        b'<g inkscape:label="Ebene 1" id="layer-2-mid" data-depth="0.5" foo="bar">'
        b'<rect width="10" height="10" fill="#fff" rx="2"/></g></svg>'
    )
    ergebnis = pruefe_svg(daten, GRENZE)
    assert ergebnis.bericht.ok, ergebnis.bericht.fehler
    svg = ergebnis.svg
    for weg in ("Kommentar", "metadata", "Autor", "title", "namedview", "inkscape", "sodipodi", "foo=", "version="):
        assert weg not in svg, weg
    assert 'id="layer-2-mid"' in svg and 'data-depth="0.5"' in svg
    assert ergebnis.bericht.entfernt


def test_interne_verweise_bleiben_erlaubt():
    daten = (
        b'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 10 10">'
        b'<defs><linearGradient id="v"><stop offset="0" stop-color="#fff"/></linearGradient>'
        b'<path id="p" d="M0 0h1"/></defs>'
        b'<use xlink:href="#p"/><rect width="1" height="1" fill="url(#v)"/></svg>'
    )
    ergebnis = pruefe_svg(daten, GRENZE)
    assert ergebnis.bericht.ok, ergebnis.bericht.fehler
    assert 'href="#p"' in ergebnis.svg and "xlink" not in ergebnis.svg


def test_gesaeubertes_svg_besteht_die_pruefung_erneut():
    ergebnis = pruefe_svg(GUELTIG.encode(), GRENZE)
    zweite = pruefe_svg(ergebnis.svg.encode(), GRENZE)
    assert zweite.bericht.ok and zweite.svg == ergebnis.svg
    fromstring(zweite.svg)  # wohlgeformt


def test_hinweis_bei_vielen_farben():
    farben = "".join(f'<rect width="1" height="1" fill="#{i:02x}0000"/>' for i in range(8))
    ergebnis = pruefe_svg(_svg(farben), GRENZE)
    assert ergebnis.bericht.ok
    assert any("Flächenfarben" in h for h in ergebnis.bericht.hinweise)


def test_stil_pruefung_farben_strich_fusspunkt():
    gut = pruefe_svg(GUELTIG.encode(), GRENZE)
    assert gut.bericht.stil == []  # viewBox -20 -40 40 40: mittig, endet bei y = 0
    viele = "".join(f'<rect width="1" height="1" fill="#{i:02x}3366"/>' for i in range(6))
    b = pruefe_svg(f'<svg {NS} viewBox="-20 -40 40 40">{viele}</svg>'.encode(), GRENZE).bericht
    assert any("Flächenfarben" in v for v in b.stil)
    assert not pruefe_svg(
        f'<svg {NS} viewBox="0 0 297 210">{viele}</svg>'.encode(), GRENZE, hintergrund=True
    ).bericht.stil
    dick = pruefe_svg(f'<svg {NS} viewBox="-20 -40 40 40"><path d="M0 0" stroke-width="12"/></svg>'.encode(), GRENZE)
    assert any("Strichstärke" in v for v in dick.bericht.stil)
    schief = pruefe_svg(f'<svg {NS} viewBox="0 0 40 40"><rect width="1" height="1"/></svg>'.encode(), GRENZE).bericht
    assert any("nicht mittig" in v for v in schief.stil) and any("nicht unten" in v for v in schief.stil)
    # Schatten, Tinte und Glanz zählen nicht
    neutral = '<ellipse fill="#000000"/><circle fill="#2b2d42"/><circle fill="#ffffff"/><rect fill="#c98b4f"/>'
    assert pruefe_svg(f'<svg {NS} viewBox="-20 -40 40 40">{neutral}</svg>'.encode(), GRENZE).bericht.stil == []


ANIMIERT = {
    "animate": _svg(
        '<circle cx="0" cy="-10" r="5" fill="#e63946"><animate attributeName="r" values="5;8;5" dur="1.5s" '
        'repeatCount="indefinite"/></circle>'
    ),
    "animateTransform": _svg(
        '<g><rect x="-5" y="-10" width="10" height="10" fill="#2e86de"/>'
        '<animateTransform attributeName="transform" type="rotate" from="0 0 -5" to="360 0 -5" dur="3s" '
        'repeatCount="indefinite"/></g>'
    ),
    "animateMotion": _svg(
        '<circle r="3" fill="#ffc300"><animateMotion path="M-10 -10 L10 -10 L0 -20 Z" dur="4s" '
        'repeatCount="indefinite"/></circle>'
    ),
    "set mit Start nach Zeit": _svg(
        '<rect width="4" height="4" fill="#5cb85c" opacity="0"><set attributeName="opacity" to="1" begin="2s"/></rect>'
    ),
    "Synchronisation mit anderer Animation": _svg(
        '<circle id="a" r="3"><animate id="x" attributeName="r" to="6" dur="1s" begin="0s"/>'
        '<animate attributeName="opacity" to="0.5" dur="1s" begin="x.end+0.5s"/></circle>'
    ),
    "CSS keyframes": _svg(
        "<style>.wippe{animation:wippen 2s ease-in-out infinite;transform-origin:0 0}"
        "@keyframes wippen{from{transform:rotate(-8deg)}50%{transform:rotate(8deg)}to{transform:rotate(-8deg)}}</style>"
        '<g class="wippe"><rect x="-5" y="-10" width="10" height="10" fill="#9b5de5"/></g>'
    ),
}


@pytest.mark.parametrize("fall", list(ANIMIERT))
def test_sichere_animationen_sind_erlaubt(fall):
    ergebnis = pruefe_svg(ANIMIERT[fall], 30_000)
    assert ergebnis.bericht.ok, ergebnis.bericht.fehler
    assert ergebnis.bericht.animiert is True
    assert ergebnis.svg is not None and (
        "<animate" in ergebnis.svg or "<set" in ergebnis.svg or "<style" in ergebnis.svg
    )


def test_gewoehnliches_svg_ist_nicht_animiert():
    assert pruefe_svg(GUELTIG, 30_000).bericht.animiert is False


def test_zu_viele_animationen_werden_abgelehnt():
    viele = "".join('<animate attributeName="opacity" to="0.5" dur="1s"/>' for _ in range(301))
    ergebnis = pruefe_svg(_svg(f'<circle r="3">{viele}</circle>'), 100_000)
    assert not ergebnis.bericht.ok and any("zu viele Animationen" in f for f in ergebnis.bericht.fehler)
