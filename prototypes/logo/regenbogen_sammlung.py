#!/usr/bin/env python3
"""Sammlung: Regenbogen-Logos für RainbowPopcornFactory (Stil „Klare Linien“).

Jede Idee wird zweimal gezeichnet: groß (5 Bänder, Kontur 13) und klein
(3 dickere Bänder, Kontur 26) für Tab-Symbol und App-Icon. Varianten:
farbig, dunkel (Papier-Rand), mono. Ausgabe: sammlung/*.svg + sammlung.html
"""
from pathlib import Path

from erzeuge_logos import (BLAU, GELB, GRUEN, INK, MONO, PAPIER, POPCORN, REGENBOGEN,
                           ROT, VIOLETT, WANGE, WEISS, Maler, bogen)

HIER = Path(__file__).parent
OUT = HIER / "sammlung"
DREI = [ROT, GELB, BLAU]


def regenbogen(m, cx, cy, r_aussen, gesamt, farben):
    w = gesamt / len(farben)
    r0 = r_aussen - w / 2
    for k, farbe in enumerate(farben):
        m.band(bogen(cx, cy, r0 - k * w), w, farbe)


def flocke(cx, cy, k=1.0):
    pts = [(-46, 10, 42), (-8, -22, 50), (40, -2, 44), (30, 36, 38), (-18, 36, 40)]
    return [(cx + x * k, cy + y * k, r * k) for x, y, r in pts]


def puff(cx, cy, r):
    return [(cx - r * .6, cy + r * .2, r * .62), (cx, cy - r * .3, r * .7), (cx + r * .6, cy + r * .2, r * .62)]


def neu(klein):
    return Maler(26 if klein else 13), (DREI if klein else REGENBOGEN)


# ---------------------------------------------------------------------------
def r01_zwei_wolken(klein):
    m, fb = neu(klein)
    if not klein:
        m.schatten(256, 452, 190, 12)
    regenbogen(m, 256, 320, 213, 140, fb)
    k = 1.15 if klein else 1
    m.wolke(flocke(118, 330, k), POPCORN)
    m.wolke(flocke(394, 330, k), POPCORN)
    return m


def r02_aufpoppen(klein):
    m, fb = neu(klein)
    regenbogen(m, 256, 350, 213, 140, fb)
    k = 1.15 if klein else 1
    m.wolke(flocke(118, 360, k), POPCORN)
    m.wolke(flocke(394, 360, k), POPCORN)
    if klein:
        m.wolke(puff(256, 80, 46), POPCORN)
    else:
        m.wolke(puff(150, 100, 26), POPCORN)
        m.wolke(puff(256, 66, 32), POPCORN)
        m.wolke(puff(362, 100, 26), POPCORN)
    return m


def r03_eine_wolke(klein):
    m, fb = neu(klein)
    if not klein:
        m.schatten(256, 452, 190, 12)
    regenbogen(m, 256, 330, 213, 140, fb)
    m.wolke(flocke(130, 340, 1.35 if klein else 1.2), POPCORN)
    m.wolke(puff(418, 322, 80 if klein else 72), POPCORN)
    if not klein:
        m.wolke(puff(470, 262, 22), POPCORN)
        m.wolke(puff(440, 206, 16), POPCORN)
    return m


def r04_krone(klein):
    m, fb = neu(klein)
    if not klein:
        m.schatten(256, 444, 210, 12)
    regenbogen(m, 256, 420, 213, 140, fb)
    if klein:
        m.wolke([(196, 210, 48), (256, 180, 58), (316, 210, 48)], POPCORN)
    else:
        m.wolke([(196, 214, 36), (232, 188, 40), (280, 186, 42), (318, 212, 36)], POPCORN)
    return m


def r05_plakette(klein):
    m, fb = neu(klein)
    m.wolke([(256, 256, 236)], PAPIER)
    regenbogen(m, 256, 300, 170, 110, fb)
    k = .95 if klein else .8
    m.wolke(flocke(150, 306, k), POPCORN)
    m.wolke(flocke(362, 306, k), POPCORN)
    return m


def r06_kraeftig(klein):
    m = Maler(26 if klein else 13)
    if not klein:
        m.schatten(256, 452, 190, 12)
    regenbogen(m, 256, 320, 213, 150, DREI)
    k = 1.15 if klein else 1.05
    m.wolke(flocke(118, 330, k), POPCORN)
    m.wolke(flocke(394, 330, k), POPCORN)
    return m


def r07_buch(klein):
    m, fb = neu(klein)
    regenbogen(m, 256, 350, 190, 110, fb)
    m.vieleck([(50, 360), (256, 390), (256, 466), (50, 436)], WEISS)
    m.vieleck([(462, 360), (256, 390), (256, 466), (462, 436)], WEISS)
    k = 1.0 if klein else .85
    m.wolke(flocke(128, 344, k), POPCORN)
    m.wolke(flocke(384, 344, k), POPCORN)
    return m


def r08_wolke_unter_bogen(klein):
    m, fb = neu(klein)
    if not klein:
        m.schatten(256, 446, 200, 12)
    regenbogen(m, 256, 420, 213, 120, fb)
    m.wolke(flocke(256, 370, 1.5 if klein else 1.35), POPCORN)
    return m


def r09_froehlich(klein):
    m = r01_zwei_wolken(klein)
    if not klein:
        for cx in (118, 394):
            m.punkt(cx - 16, 336, 6, INK)
            m.punkt(cx + 16, 336, 6, INK)
            m.punkt(cx - 14, 334, 2, WEISS, "glanz")
            m.punkt(cx + 18, 334, 2, WEISS, "glanz")
            m.linie(f"M{cx - 12} 354Q{cx} 364 {cx + 12} 354", 5)
            m.punkt(cx - 30, 352, 7, WANGE, "wange")
            m.punkt(cx + 30, 352, 7, WANGE, "wange")
    return m


def r10_regenbogen_popcorn(klein):
    m, fb = neu(klein)
    if not klein:
        m.schatten(256, 470, 150, 13)
    kreise = [(256, 196, 120), (150, 270, 100), (362, 270, 100), (196, 356, 100), (316, 356, 100)]
    w = 70 if klein else 46
    m.regenbogenflocke(kreise, 256, 470, 130 + w / 2 + (len(fb) - 1) * w, w, fb)
    return m


IDEEN = [
    (r01_zwei_wolken, "Zwei Popcorn-Wolken", "Der bisherige Entwurf B: Regenbogen steht auf zwei Flocken."),
    (r02_aufpoppen, "Aufpoppen", "Wie B, dazu fliegen Popcorn-Flocken über dem Bogen – das „Pop“."),
    (r03_eine_wolke, "Eine Wolke, Körner fliegen", "Links eine große Flocke, rechts poppen kleine Körner heraus."),
    (r04_krone, "Popcorn-Krone", "Regenbogen mit freien Enden, oben drauf ein Häufchen Popcorn."),
    (r05_plakette, "Runde Plakette", "Wie B im Papier-Kreis – fertiges App-Icon und Stempel."),
    (r06_kraeftig, "Kräftig, drei Bänder", "Nur Rot, Gelb, Blau, dafür breiter – hält die 4-Farben-Regel ein."),
    (r07_buch, "Aus dem Buch", "Regenbogen steigt aus einem offenen Buch – Geschichten-Bezug."),
    (r08_wolke_unter_bogen, "Wolke unter dem Bogen", "Eine große Flocke sitzt im Bogen, die Enden stehen frei."),
    (r09_froehlich, "Fröhliche Wolken", "Wie B, die Flocken lächeln – für Kinder-Bereich und Hilfe."),
    (r10_regenbogen_popcorn, "Regenbogen-Popcorn", "Eine einzige Flocke, innen in Regenbogen-Ringen gefüllt."),
]


def main():
    OUT.mkdir(exist_ok=True)
    wm = (HIER / "svg" / "wortmarke.svg").read_text()
    (OUT / "wortmarke_papier.svg").write_text(wm.replace("currentColor", "#222222"))
    (OUT / "wortmarke_nacht.svg").write_text(wm.replace("currentColor", PAPIER))
    karten = []
    for nr, (fn, titel, text) in enumerate(IDEEN, 1):
        n = fn.__name__
        for v in ("farbig", "dunkel", "mono"):
            (OUT / f"{n}_{v}.svg").write_text(fn(False).render(v))
            (OUT / f"{n}_klein_{v}.svg").write_text(fn(True).render(v))
        img = lambda datei, px: f'<img src="sammlung/{datei}.svg" width="{px}" height="{px}" alt="">'
        tab = "".join(f'<span>{img(n + "_klein_farbig", p)}<small>{p}</small></span>' for p in (16, 32, 64))
        tabn = "".join(f'<span>{img(n + "_klein_dunkel", p)}<small>{p}</small></span>' for p in (16, 32, 64))
        karten.append(f"""
<article id="{n}">
  <h2><b>{nr}</b> {titel}</h2><p>{text}</p>
  <div class="gross">
    <div class="papier">{img(n + "_farbig", 150)}</div>
    <div class="nacht">{img(n + "_dunkel", 150)}</div>
    <div class="weiss">{img(n + "_mono", 150)}</div>
  </div>
  <div class="tabs"><div class="papier">{tab}</div><div class="nacht">{tabn}</div></div>
  <div class="lockup papier">{img(n + "_farbig", 52)}<img class="wm" src="sammlung/wortmarke_papier.svg" alt=""></div>
</article>""")
    html = f"""<!doctype html><html lang="de"><meta charset="utf-8">
<title>Regenbogen-Logos · Sammlung</title>
<style>
body{{margin:0;padding:32px;background:#f4f1ea;color:#222;font:15px/1.45 Nunito,system-ui,sans-serif}}
h1{{margin:0 0 6px}} .lead{{color:#5a5a5a;margin:0 0 24px;max-width:75ch}}
main{{display:grid;grid-template-columns:repeat(auto-fill,minmax(520px,1fr));gap:20px}}
article{{background:#fff;border-radius:16px;padding:18px 20px;box-shadow:0 1px 3px #0001}}
h2{{margin:0;font-size:18px;display:flex;gap:10px;align-items:center}}
h2 b{{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#222;color:#fff;font-size:14px}}
article p{{margin:4px 0 12px;color:#5a5a5a}}
.gross{{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}}
.gross div{{display:grid;place-items:center;padding:10px;border-radius:10px}}
.papier{{background:#f4f1ea}} .nacht{{background:#1b1e27}} .weiss{{background:#fff;border:1px solid #e5e1d8}}
.tabs{{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}}
.tabs>div{{display:flex;gap:16px;align-items:flex-end;padding:10px 14px;border-radius:10px}}
.tabs span{{display:flex;flex-direction:column;align-items:center;gap:2px}}
small{{font-size:11px;color:#8a8a8a}}
.lockup{{display:flex;align-items:center;gap:10px;margin-top:8px;padding:10px 14px;border-radius:10px}}
.wm{{height:30px}}
</style>
<h1>Regenbogen-Logos · Sammlung</h1>
<p class="lead">Zehn Ideen rund um den Regenbogen, alle im Stil „Klare Linien“. Je Idee: farbig auf Papier, Nachtmodus mit Papier-Rand,
einfarbig für Druck/Stempel; darunter die Klein-Fassung (3 Bänder, dickere Linien) in 16/32/64 px und die Kombination mit der Wortmarke.
Sag einfach die Nummer(n), die dir gefallen – gern auch Mischungen.</p>
<main>{''.join(karten)}</main>
</html>"""
    (HIER / "sammlung.html").write_text(html)
    print(len(list(OUT.glob("*.svg"))), "SVG-Dateien")


if __name__ == "__main__":
    main()
