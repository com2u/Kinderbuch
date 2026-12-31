#!/usr/bin/env python3
"""Sammlung 3: Bildzeichen, die die Idee zeigen (Buch, Video, Figur, Familie).

Stil „Klare Linien“. Je Idee groß (Kontur 13) und klein (Kontur 24, ohne
Feinheiten) für Tab-Symbol; Varianten farbig, dunkel, mono.
Ausgabe: konzepte/*.svg + konzepte.html
"""
import math
from pathlib import Path

from erzeuge_logos import INK, PAPIER, WEISS, Maler

HIER = Path(__file__).parent
OUT = HIER / "konzepte"

ELTERN, KIND, GELB, GRUEN, ROT, VIOLETT = "#2e6fd8", "#e76f51", "#ffc300", "#5cb85c", "#e63946", "#9b5de5"
HAUT, HAAR, HAAR2, HOLZ = "#f3c7a1", "#7a4b2a", "#f0b429", "#c68642"
NACHT, HIMMEL, LINIE = "#3d405b", "#8fd3f4", "#cfc8b8"


# --- Bausteine -------------------------------------------------------------
def rrect(x, y, w, h, r):
    return (f"M{x + r} {y}H{x + w - r}Q{x + w} {y} {x + w} {y + r}V{y + h - r}"
            f"Q{x + w} {y + h} {x + w - r} {y + h}H{x + r}Q{x} {y + h} {x} {y + h - r}V{y + r}Q{x} {y} {x + r} {y}Z")


def stern(cx, cy, r):
    p = []
    for k in range(10):
        a = -math.pi / 2 + k * math.pi / 5
        rr = r if k % 2 == 0 else r * .48
        p.append(f"{cx + rr * math.cos(a):.1f} {cy + rr * math.sin(a):.1f}")
    return "M" + "L".join(p) + "Z"


def buch(m, yt, yb, deckel=ELTERN, x0=64, x1=448, linien=True):
    """Offenes Buch, Rücken in der Mitte. yt = Oberkante außen, yb = Unterkante außen."""
    mx = (x0 + x1) / 2
    m.form(f"M{x0 - 18} {yt + 14}L{x0 - 18} {yb + 18}Q{mx - 110} {yb + 4} {mx} {yb + 30}"
           f"Q{mx + 110} {yb + 4} {x1 + 18} {yb + 18}L{x1 + 18} {yt + 14}Z", deckel)
    m.form(f"M{mx} {yt + 22}Q{mx - 90} {yt - 22} {x0} {yt}L{x0} {yb}Q{mx - 90} {yb - 22} {mx} {yb + 14}Z", WEISS)
    m.form(f"M{mx} {yt + 22}Q{mx + 90} {yt - 22} {x1} {yt}L{x1} {yb}Q{mx + 90} {yb - 22} {mx} {yb + 14}Z", WEISS)
    if linien and not m.klein:
        for k in range(1, 4):
            y = yt + k * (yb - yt) / 4.2
            m.linie(f"M{x0 + 26} {y:.0f}Q{mx - 80} {y - 18:.0f} {mx - 24} {y + 8:.0f}", 6, LINIE)
            m.linie(f"M{x1 - 26} {y:.0f}Q{mx + 80} {y - 18:.0f} {mx + 24} {y + 8:.0f}", 6, LINIE)


def gesicht(m, cx, cy, r, wangen=True):
    for sx in (-1, 1):
        m.punkt(cx + sx * r * .36, cy + r * .1, r * .13, INK)
        if not m.klein:
            m.punkt(cx + sx * r * .36 + r * .05, cy + r * .05, r * .045, WEISS, "glanz")
    if m.klein:
        return
    if wangen:
        for sx in (-1, 1):
            m.punkt(cx + sx * r * .62, cy + r * .42, r * .14, "#f4978e", "wange")
    m.linie(f"M{cx - r * .26:.1f} {cy + r * .42:.1f}Q{cx:.1f} {cy + r * .66:.1f} {cx + r * .26:.1f} {cy + r * .42:.1f}", max(4, r * .09))


def kopf(m, cx, cy, r, haar=HAAR, wangen=True):
    m.wolke([(cx, cy, r)], HAUT)
    m.form(f"M{cx - r:.1f} {cy:.1f}A{r} {r} 0 0 1 {cx + r:.1f} {cy:.1f}"
           f"Q{cx + r * .55:.1f} {cy - r * .5:.1f} {cx:.1f} {cy - r * .32:.1f}"
           f"Q{cx - r * .55:.1f} {cy - r * .5:.1f} {cx - r:.1f} {cy:.1f}Z", haar)
    gesicht(m, cx, cy, r, wangen)


def kind(m, cx, cy, r, shirt=KIND, arme="hoch", haar=HAAR):
    """Kind: Kopfmitte (cx, cy), Kopfradius r; Körper darunter."""
    top, unten = cy + r * .8, cy + r * 2.9
    if arme:
        dy = -r * .7 if arme == "hoch" else r * .5
        for sx in (-1, 1):
            hx, hy = cx + sx * r * 1.55, top + dy
            m.band(f"M{cx + sx * r * .5:.1f} {top + r * .45:.1f}L{hx:.1f} {hy:.1f}", r * .42, shirt)
    m.form(rrect(cx - r * .8, top, r * 1.6, unten - top, r * .62), shirt)
    if arme:
        for sx in (-1, 1):
            m.wolke([(cx + sx * r * 1.55, top + dy, r * .3)], HAUT)
    kopf(m, cx, cy, r, haar)


def neu(klein):
    m = Maler(24 if klein else 13)
    m.klein = klein
    return m


# --- Ideen -----------------------------------------------------------------
def k01_popup_buch(klein):
    m = neu(klein)
    if not klein:
        for x, y, r in ((110, 150, 26), (404, 120, 22), (420, 250, 16)):
            m.form(stern(x, y, r), GELB)
    kind(m, 256, 170, 54 if not klein else 62, KIND, "hoch")
    buch(m, 330, 440)
    return m


def k02_buch_play(klein):
    m = neu(klein)
    m.form("M318 400L318 488L342 466L366 488L366 400Z", ROT)
    m.form(rrect(132, 76, 290, 360, 26), WEISS)
    m.form(rrect(96, 56, 290, 360, 30), ELTERN)
    if not klein:
        m.form(rrect(96, 56, 40, 360, 20), "#2457ac")
    m.form("M206 170L206 302Q206 318 220 310L320 250Q332 242 320 234L220 176Q206 168 206 170Z", GELB)
    return m


def k03_film_aus_buch(klein):
    m = neu(klein)
    d = "M256 350C246 250 300 200 380 190C440 182 470 130 460 70"
    m.strich(d, 96 + 26, "#25273a", rolle="ink", rand=True)
    m.strich(d, 96, NACHT, rolle="ink")
    if not klein:
        m.strich(d, 80, WEISS, dash="10 16", cap="butt")
        m.strich(d, 58, NACHT, rolle="ink")
    m.strich(d, 50 if not klein else 60, HIMMEL, dash="44 12" if not klein else "60 16", cap="butt")
    buch(m, 340, 440)
    return m


def k04_marionette(klein):
    m = neu(klein)
    faden = "#5a5a5a"
    if not klein:
        for d in ("M136 96L185 300", "M376 96L327 300", "M256 112L256 200"):
            m.linie(d, 4, faden)
    else:
        for d in ("M136 96L169 312", "M376 96L343 312"):
            m.linie(d, 10, faden)
    m.form(rrect(116, 78, 280, 34, 17), HOLZ)
    m.band("M256 -20L256 40", 64, ELTERN)
    m.form("M206 96Q200 30 256 26Q312 30 306 96Q256 116 206 96Z", HAUT)
    m.wolke([(196, 92, 20)], HAUT)
    kind(m, 256, 250, 46 if not klein else 56, GRUEN, "seite")
    for sx in (-1, 1):
        m.band(f"M{256 + sx * 20} 380L{256 + sx * 34} 448", 26, ELTERN)
    return m


def k05_handpuppe(klein):
    m = neu(klein)
    m.form("M196 380L190 512L322 512L316 380Z", ELTERN)
    if not klein:
        m.form(rrect(184, 384, 144, 30, 12), "#2457ac")
    m.form("M140 270Q140 236 176 230L336 230Q372 236 372 270L344 400Q256 420 168 400Z", KIND)
    for sx in (-1, 1):
        m.wolke([(256 + sx * 118, 286, 32)], HAUT)
    kopf(m, 256, 160, 86, HAAR2)
    return m


def k06_familie_im_buch(klein):
    m = neu(klein)
    for cx, cy, r, farbe, haar in ((168, 208, 54, ELTERN, HAAR), (344, 200, 58, VIOLETT, "#3b2a20"),
                                   (256, 246, 46, KIND, HAAR2)):
        m.form(f"M{cx - r * 1.1} {cy + r * 2.4}L{cx - r * 1.1} {cy + r * 1.6}Q{cx - r * 1.1} {cy + r * .85} {cx} {cy + r * .85}"
               f"Q{cx + r * 1.1} {cy + r * .85} {cx + r * 1.1} {cy + r * 1.6}L{cx + r * 1.1} {cy + r * 2.4}Z", farbe)
        kopf(m, cx, cy, r, haar, wangen=(r < 50))
    buch(m, 336, 444)
    return m


def k07_buehne(klein):
    m = neu(klein)
    m.form(rrect(56, 60, 400, 380, 24), NACHT)
    if not klein:
        m.wolke([(256, 300, 120)], "#4a4e6e")
    m.form("M56 420L456 420L456 448Q256 468 56 448Z", HOLZ)
    kind(m, 256, 240, 44 if not klein else 54, KIND, "hoch")
    m.form("M56 72L176 72Q150 250 196 420L56 420Z", ROT)
    m.form("M456 72L336 72Q362 250 316 420L456 420Z", ROT)
    sc = "".join(f"Q{468 - k * 53 - 26.5} 142 {468 - (k + 1) * 53} 112" for k in range(8))
    m.form(f"M44 52L468 52L468 112{sc}Z", ROT)
    return m


def k08_gute_nacht(klein):
    m = neu(klein)
    m.form("M292 66A120 120 0 1 0 418 230A96 96 0 1 1 292 66Z", GELB)
    if not klein:
        for x, y, r in ((130, 110, 24), (420, 80, 18), (110, 230, 14)):
            m.form(stern(x, y, r), GELB)
    else:
        m.form(stern(126, 120, 40), GELB)
    buch(m, 330, 440, VIOLETT)
    return m


def k09_buch_haus(klein):
    m = neu(klein)
    m.form(rrect(132, 250, 248, 210, 14), "#fbe7c6")
    m.form("M256 72L452 262L420 290L256 140L92 290L60 262Z", ROT)
    if not klein:
        m.form("M256 104L420 262L404 276L256 136L108 276L92 262Z", WEISS)
    m.form("M216 460L216 370Q216 330 256 330Q296 330 296 370L296 460Z", KIND)
    m.form("M256 214C240 196 214 204 214 224C214 246 256 262 256 262C256 262 298 246 298 224C298 204 272 196 256 214Z", ROT)
    return m


def k10_seite_wird_film(klein):
    m = neu(klein)
    m.form(rrect(70, 90, 260, 330, 22), WEISS)
    if not klein:
        for k in range(4):
            m.linie(f"M106 {300 + k * 28}H{294 - (k % 2) * 50}", 8, LINIE)
    m.form(rrect(106, 126, 188, 150, 14), HIMMEL)
    m.form("M106 276L106 236Q160 200 210 232Q250 210 294 240L294 276Z", GRUEN, rand=False)
    m.wolke([(250, 168, 20)], GELB)
    m.form(rrect(230, 210, 220, 200, 30), NACHT)
    m.form("M310 262L310 358Q310 372 322 364L392 320Q402 312 392 304L322 256Q310 248 310 262Z", GELB)
    return m


IDEEN = [
    (k01_popup_buch, "Pop-up-Buch", "Das Kind springt aus dem offenen Buch – die Geschichte handelt von ihm. (Das „Pop“ steckt noch drin.)"),
    (k02_buch_play, "Buch mit Play", "Ein Buch, dessen Deckel ein Abspiel-Knopf ist: Buch und Video in einem Zeichen."),
    (k03_film_aus_buch, "Film aus dem Buch", "Aus dem offenen Buch läuft ein Filmstreifen – aus der Geschichte wird ein Video."),
    (k04_marionette, "Hand führt die Figur", "Eine runde Hand hält das Spielkreuz, an den Fäden tanzt die Figur – Eltern gestalten, das Kind spielt mit."),
    (k05_handpuppe, "Handpuppe", "Die Puppe ist das Kind, der Arm darin (blau) gehört den Eltern – gemeinsam erzählen."),
    (k06_familie_im_buch, "Familie im Buch", "Eltern und Kind schauen aus dem Buch heraus – die eigene Familie ist die Hauptfigur."),
    (k07_buehne, "Bühne", "Vorhang auf: das Kind steht im Mittelpunkt – Theater, Film und Vorlesen zugleich."),
    (k08_gute_nacht, "Gute-Nacht-Buch", "Offenes Buch unter Mond und Sternen – das Vorlese-Ritual am Abend."),
    (k09_buch_haus, "Zuhause-Geschichten", "Ein aufgeschlagenes Buch bildet das Dach über einem Haus mit Herz – Geschichten aus der eigenen Familie."),
    (k10_seite_wird_film, "Seite wird Film", "Eine Bilderbuch-Seite und davor ein Abspiel-Fenster – Bild, Buch und Video."),
]


def main():
    OUT.mkdir(exist_ok=True)
    wm = (HIER / "svg" / "wortmarke.svg").read_text()
    (OUT / "wortmarke_papier.svg").write_text(wm.replace("currentColor", "#222222"))
    karten = []
    for nr, (fn, titel, text) in enumerate(IDEEN, 1):
        n = fn.__name__
        for v in ("farbig", "dunkel", "mono"):
            (OUT / f"{n}_{v}.svg").write_text(fn(False).render(v))
            (OUT / f"{n}_klein_{v}.svg").write_text(fn(True).render(v))

        def img(datei, px):
            return f'<img src="konzepte/{datei}.svg" width="{px}" height="{px}" alt="">'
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
  <div class="lockup papier">{img(n + "_farbig", 52)}<img class="wm" src="konzepte/wortmarke_papier.svg" alt=""></div>
</article>""")
    html = f"""<!doctype html><html lang="de"><meta charset="utf-8">
<title>Logo-Ideen · Buch, Video, Figur</title>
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
<h1>Logo-Ideen · Buch, Video, Figur, Familie</h1>
<p class="lead">Zehn Bildzeichen, die zeigen, was die App macht – nicht, wie sie heißt. Stil „Klare Linien“, Farben aus der App
(Eltern blau, Kind orange). Je Idee: farbig, Nachtmodus, einfarbig; darunter Klein-Fassung 16/32/64 px und mit Wortmarke.</p>
<main>{''.join(karten)}</main>
</html>"""
    (HIER / "konzepte.html").write_text(html)
    print(len(list(OUT.glob("*.svg"))), "SVG-Dateien")


if __name__ == "__main__":
    main()
