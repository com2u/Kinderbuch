#!/usr/bin/env python3
"""Logo-Entwürfe RainbowPopcornFactory im Stil „Klare Linien“.

Erzeugt drei Bildzeichen (Tüte, Wolken, Figur) je in den Varianten
  farbig   – Kontur = Flächenfarbe 55 % dunkler
  dunkel   – farbig mit Papier-Rand (Sticker-Kante) für den Nachtmodus
  mono     – Schwarz/Weiß, Kontur #1d1d1d (Druck, Stempel, Malvorlage)
und je eine vereinfachte Klein-Fassung für Tab-Symbol (16/32 px).
Keine Texte, keine Verläufe, keine Rasterbilder in den Bildzeichen.
"""
from pathlib import Path

OUT = Path(__file__).parent / "svg"

ROT, GELB, GRUEN, BLAU, VIOLETT = "#e63946", "#ffc300", "#5cb85c", "#2e86de", "#9b5de5"
REGENBOGEN = [ROT, GELB, GRUEN, BLAU, VIOLETT]
POPCORN = "#fff4d6"
WEISS = "#ffffff"
INK = "#222222"
WANGE = "#f4978e"
PAPIER = "#f4f1ea"
MONO = "#1d1d1d"


def dunkler(hexfarbe, faktor=0.45):
    h = hexfarbe.lstrip("#")
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return "#%02x%02x%02x" % tuple(round(c * faktor) for c in (r, g, b))


def f(v):
    return ("%.1f" % v).rstrip("0").rstrip(".")


class Maler:
    """Sammelt Grundformen und rendert sie in einer Variante."""

    def __init__(self, s):
        self.s = s          # Konturstärke
        self.teile = []     # (art, daten)

    # --- Grundformen -------------------------------------------------
    def schatten(self, cx, cy, rx, ry):
        self.teile.append(("schatten", (cx, cy, rx, ry)))

    def wolke(self, kreise, farbe):
        """Vereinigung von Kreisen mit gemeinsamer Außenkontur (Popcorn)."""
        self.teile.append(("wolke", (kreise, farbe)))

    def band(self, d, breite, farbe):
        """Breiter Strich mit Kontur (Regenbogen-Band, Arm)."""
        self.teile.append(("band", (d, breite, farbe)))

    def vieleck(self, punkte, farbe, streifen=None):
        self.teile.append(("vieleck", (punkte, farbe, streifen)))

    def regenbogenflocke(self, kreise, cx, cy, r_aussen, w, farben):
        """Popcorn-Umriss, innen mit Regenbogen-Ringen gefüllt."""
        self.teile.append(("rbflocke", (kreise, cx, cy, r_aussen, w, farben)))

    def punkt(self, cx, cy, r, farbe, rolle="ink"):
        self.teile.append(("punkt", (cx, cy, r, farbe, rolle)))

    def linie(self, d, breite, farbe=INK):
        self.teile.append(("linie", (d, breite, farbe)))

    def form(self, d, farbe, rand=True):
        """Freie geschlossene Fläche mit Kontur."""
        self.teile.append(("form", (d, farbe, rand)))

    def strich(self, d, breite, farbe, dash=None, cap="round", rolle="fl", rand=False):
        """Strich ohne Kontur (Filmstreifen, Fäden); rolle 'ink' bleibt im Mono dunkel."""
        self.teile.append(("strich", (d, breite, farbe, dash, cap, rolle, rand)))

    # --- Rendern -----------------------------------------------------
    def render(self, variante, vb=512):
        s = self.s
        mono = variante == "mono"
        halo = variante == "dunkel"
        h = s * 1.1
        out = []

        def fl(c):
            return WEISS if mono else c

        def ko(c):
            return MONO if mono else dunkler(c)

        if halo:  # Sticker-Kante in Papierfarbe hinter allem
            g = []
            for art, d in self.teile:
                if art in ("wolke", "rbflocke"):
                    g += [f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r + s / 2 + h)}"/>' for x, y, r in d[0]]
                elif art == "band":
                    g.append(f'<path d="{d[0]}" fill="none" stroke="{PAPIER}" stroke-width="{f(d[1] + s + 2 * h)}" stroke-linecap="round"/>')
                elif art == "vieleck":
                    pts = " ".join(f"{f(x)},{f(y)}" for x, y in d[0])
                    g.append(f'<polygon points="{pts}" stroke="{PAPIER}" stroke-width="{f(s + 2 * h)}" stroke-linejoin="round"/>')
                elif art == "form" and d[2]:
                    g.append(f'<path d="{d[0]}" stroke="{PAPIER}" stroke-width="{f(s + 2 * h)}" stroke-linejoin="round"/>')
                elif art == "strich" and d[6]:
                    g.append(f'<path d="{d[0]}" fill="none" stroke="{PAPIER}" stroke-width="{f(d[1] + 2 * h)}" stroke-linecap="round" stroke-linejoin="round"/>')
            out.append(f'<g id="rand" fill="{PAPIER}">' + "".join(g) + "</g>")

        for i, (art, d) in enumerate(self.teile):
            if art == "schatten":
                if mono or halo:
                    continue
                cx, cy, rx, ry = d
                out.append(f'<ellipse id="schatten" cx="{f(cx)}" cy="{f(cy)}" rx="{f(rx)}" ry="{f(ry)}" fill="#000" opacity=".18"/>')
            elif art == "wolke":
                kreise, farbe = d
                a = "".join(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r + s / 2)}"/>' for x, y, r in kreise)
                b = "".join(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r - s / 2)}"/>' for x, y, r in kreise)
                out.append(f'<g id="wolke-{i}"><g fill="{ko(farbe)}">{a}</g><g fill="{fl(farbe)}">{b}</g></g>')
            elif art == "rbflocke":
                kreise, cx, cy, r0, w, farben = d
                a = "".join(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r + s / 2)}"/>' for x, y, r in kreise)
                b = "".join(f'<circle cx="{f(x)}" cy="{f(y)}" r="{f(r - s / 2)}"/>' for x, y, r in kreise)
                ringe = [f'<rect x="0" y="0" width="{vb}" height="{vb}" fill="{fl(farben[0])}"/>']
                for k, farbe in enumerate(farben):
                    r = r0 - k * w
                    ringe.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="none" stroke="{ko(farbe)}" stroke-width="{f(w)}"/>')
                    ringe.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="none" stroke="{fl(farbe)}" stroke-width="{f(w - s * .6)}"/>')
                r_in = r0 - (len(farben) - 1) * w - w / 2
                ringe.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r_in + s * .3)}" fill="{ko(POPCORN)}"/>')
                ringe.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r_in - s * .3)}" fill="{fl(POPCORN)}"/>')
                out.append(f'<g id="rbflocke-{i}"><defs><clipPath id="cf{i}">{b}</clipPath></defs>'
                           f'<g fill="{ko(POPCORN)}">{a}</g><g clip-path="url(#cf{i})">{"".join(ringe)}</g></g>')
            elif art == "band":
                pd, w, farbe = d
                out.append(
                    f'<g id="band-{i}" fill="none" stroke-linecap="round">'
                    f'<path d="{pd}" stroke="{ko(farbe)}" stroke-width="{f(w + s)}"/>'
                    f'<path d="{pd}" stroke="{fl(farbe)}" stroke-width="{f(w - s)}"/></g>')
            elif art == "vieleck":
                pts, farbe, streifen = d
                p = " ".join(f"{f(x)},{f(y)}" for x, y in pts)
                g = [f'<polygon points="{p}" fill="{fl(farbe)}"/>']
                if streifen:
                    sf, polys = streifen
                    for sp in polys:
                        q = " ".join(f"{f(x)},{f(y)}" for x, y in sp)
                        g.append(f'<polygon points="{q}" fill="{fl(sf)}" stroke="{ko(sf)}" stroke-width="{f(s * .7)}" stroke-linejoin="round"/>')
                g.append(f'<polygon points="{p}" fill="none" stroke="{ko(streifen[0] if streifen else farbe)}" stroke-width="{f(s)}" stroke-linejoin="round"/>')
                out.append(f'<g id="vieleck-{i}">' + "".join(g) + "</g>")
            elif art == "punkt":
                cx, cy, r, farbe, rolle = d
                if mono and rolle == "wange":
                    continue
                c = (MONO if rolle == "ink" else WEISS) if mono else farbe
                out.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="{c}"/>')
            elif art == "linie":
                pd, w, farbe = d
                out.append(f'<path d="{pd}" fill="none" stroke="{MONO if mono else farbe}" stroke-width="{f(w)}" stroke-linecap="round" stroke-linejoin="round"/>')
            elif art == "form":
                pd, farbe, _ = d
                out.append(f'<path id="form-{i}" d="{pd}" fill="{fl(farbe)}" stroke="{ko(farbe)}" stroke-width="{f(s)}" stroke-linejoin="round"/>')
            elif art == "strich":
                pd, w, farbe, dash, cap, rolle, _ = d
                c = (MONO if rolle == "ink" else WEISS) if mono else farbe
                da = f' stroke-dasharray="{dash}"' if dash else ""
                out.append(f'<path d="{pd}" fill="none" stroke="{c}" stroke-width="{f(w)}" stroke-linecap="{cap}" stroke-linejoin="round"{da}/>')

        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vb} {vb}">'
                + "".join(out) + "</svg>\n")


def bogen(cx, cy, r):
    return f"M{f(cx - r)} {f(cy)}A{f(r)} {f(r)} 0 0 1 {f(cx + r)} {f(cy)}"


def regenbogen(m, cx, cy, r_aussen, w, farben):
    for k, farbe in enumerate(farben):
        m.band(bogen(cx, cy, r_aussen - k * w), w, farbe)


# --- 1 · Tüte ------------------------------------------------------------
def tuete(klein=False):
    s = 30 if klein else 13
    m = Maler(s)
    if not klein:
        m.schatten(256, 474, 140, 14)
    if klein:
        regenbogen(m, 256, 250, 150, 44, [ROT, GELB, BLAU])
        m.wolke([(150, 250, 52), (256, 205, 70), (362, 250, 52)], POPCORN)
    else:
        regenbogen(m, 256, 236, 150, 22, REGENBOGEN)
        m.wolke([(140, 244, 30), (175, 218, 36), (222, 196, 42), (280, 192, 44),
                 (334, 206, 38), (370, 236, 32)], POPCORN)
    top, unten, y0, y1 = (118, 394), (168, 344), 246, 462
    if klein:
        top, unten, y0, y1 = (96, 416), (150, 362), 262, 476
    huelle = [(top[0], y0), (top[1], y0), (unten[1], y1), (unten[0], y1)]
    n = 3 if klein else 5
    polys = []
    for k in range(0, n, 2):  # rote Streifen 1, 3, 5
        xt0 = top[0] + (top[1] - top[0]) * k / n
        xt1 = top[0] + (top[1] - top[0]) * (k + 1) / n
        xb0 = unten[0] + (unten[1] - unten[0]) * k / n
        xb1 = unten[0] + (unten[1] - unten[0]) * (k + 1) / n
        polys.append([(xt0, y0), (xt1, y0), (xb1, y1), (xb0, y1)])
    m.vieleck(huelle, WEISS, (ROT, polys))
    return m


# --- 2 · Wolken (Regenbogen zwischen zwei Popcorn-Flocken) -----------------
def flocke(cx, cy, klein):
    if klein:
        return [(cx - 40, cy + 6, 46), (cx + 2, cy - 24, 52), (cx + 40, cy + 12, 44)]
    return [(cx - 46, cy + 10, 42), (cx - 8, cy - 22, 50), (cx + 40, cy - 2, 44),
            (cx + 30, cy + 36, 38), (cx - 18, cy + 36, 40)]


def wolken(klein=False):
    s = 30 if klein else 13
    m = Maler(s)
    if klein:
        regenbogen(m, 256, 330, 196, 46, [ROT, GELB, BLAU])
        m.wolke(flocke(110, 344, True), POPCORN)
        m.wolke(flocke(402, 344, True), POPCORN)
    else:
        m.schatten(256, 466, 190, 12)
        regenbogen(m, 256, 320, 200, 26, REGENBOGEN)
        # kleine Schalen-Reste (Mais-Hülle) unter den Flocken
        m.wolke([(118, 384, 22)], GELB)
        m.wolke([(394, 384, 22)], GELB)
        m.wolke(flocke(118, 330, False), POPCORN)
        m.wolke(flocke(394, 330, False), POPCORN)
    return m


# --- 3 · Figur (Popcorn-Flocke hält einen Regenbogen) ----------------------
def figur(klein=False):
    s = 28 if klein else 13
    m = Maler(s)
    if klein:
        regenbogen(m, 256, 250, 196, 42, [ROT, GELB, BLAU])
        m.wolke([(256, 330, 150), (130, 380, 90), (382, 380, 90)], POPCORN)
        m.wolke([(110, 254, 40)], POPCORN)
        m.wolke([(402, 254, 40)], POPCORN)
        m.punkt(206, 320, 22, INK)
        m.punkt(306, 320, 22, INK)
        m.linie("M206 388Q256 424 306 388", 22)
        return m
    m.schatten(256, 488, 130, 13)
    regenbogen(m, 256, 254, 170, 18, [ROT, GELB, BLAU])
    m.band("M168 322L112 262", 26, POPCORN)
    m.band("M344 322L400 262", 26, POPCORN)
    m.wolke([(256, 312, 104), (180, 362, 70), (332, 362, 70), (256, 404, 76),
             (196, 262, 62), (316, 262, 62)], POPCORN)
    m.wolke([(110, 256, 26)], POPCORN)   # runde Hände
    m.wolke([(402, 256, 26)], POPCORN)
    kopf_r = 104
    for x in (218, 294):
        m.punkt(x, 306, kopf_r * .13, INK)
        m.punkt(x + 5, 301, 4.5, WEISS, "glanz")
    m.punkt(192, 344, 15, WANGE, "wange")
    m.punkt(320, 344, 15, WANGE, "wange")
    m.linie("M228 346Q256 370 284 346", 8)
    return m


ENTWUERFE = {"1_tuete": tuete, "2_wolken": wolken, "3_figur": figur}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, fn in ENTWUERFE.items():
        for variante in ("farbig", "dunkel", "mono"):
            (OUT / f"{name}_{variante}.svg").write_text(fn().render(variante))
        for variante in ("farbig", "dunkel", "mono"):
            (OUT / f"{name}_klein_{variante}.svg").write_text(fn(klein=True).render(variante))
    for p in sorted(OUT.glob("*.svg")):
        print(f"{p.name:32} {p.stat().st_size:6} B")


if __name__ == "__main__":
    main()


# --- Vorschauseite --------------------------------------------------------
TITEL = {"1_tuete": "A · Tüte mit Regenbogen", "2_wolken": "B · Regenbogen zwischen Popcorn-Wolken",
         "3_figur": "C · Popcorn-Figur hält den Regenbogen"}


def vorschau():
    def svg(n):
        return (OUT / n).read_text()
    wm = svg("wortmarke.svg")
    teile = []
    for name in ENTWUERFE:
        groesse = "".join(
            f'<div class="sz"><div style="width:{p}px;height:{p}px">{svg(name + "_klein_farbig.svg")}</div><small>{p}px</small></div>'
            for p in (16, 24, 32, 48))
        dgr = "".join(
            f'<div class="sz"><div style="width:{p}px;height:{p}px">{svg(name + "_klein_dunkel.svg")}</div><small>{p}px</small></div>'
            for p in (16, 32, 48))
        teile.append(f"""
<section><h2>{TITEL[name]}</h2>
<div class="reihe">
  <figure class="papier">{svg(name + "_farbig.svg")}<figcaption>farbig · Papier</figcaption></figure>
  <figure class="karte">{svg(name + "_farbig.svg")}<figcaption>farbig · Karte</figcaption></figure>
  <figure class="nacht">{svg(name + "_dunkel.svg")}<figcaption>Nachtmodus (Papier-Rand)</figcaption></figure>
  <figure class="karte">{svg(name + "_mono.svg")}<figcaption>einfarbig · Druck/Stempel</figcaption></figure>
</div>
<div class="reihe klein">
  <div class="papier tab">{groesse}</div>
  <div class="nacht tab">{dgr}</div>
  <div class="karte tab">{"".join(f'<div class="sz"><div style="width:{p}px;height:{p}px">{svg(name + "_klein_mono.svg")}</div><small>{p}px</small></div>' for p in (16, 32, 48))}</div>
</div>
<div class="reihe">
  <div class="lockup papier"><div class="z">{svg(name + "_farbig.svg")}</div><div class="w">{wm}</div></div>
  <div class="lockup nacht"><div class="z">{svg(name + "_dunkel.svg")}</div><div class="w">{wm}</div></div>
</div>
</section>""")
    html = f"""<!doctype html><html lang="de"><meta charset="utf-8">
<title>Logo-Entwürfe RainbowPopcornFactory</title>
<style>
body{{margin:0;padding:32px;background:#f4f1ea;color:#222;font:16px/1.4 Nunito,system-ui,sans-serif}}
h1{{margin:0 0 4px}} p.lead{{color:#5a5a5a;margin:0 0 24px;max-width:70ch}}
section{{background:#fff;border-radius:16px;padding:20px 24px;margin:0 0 24px;box-shadow:0 1px 3px #0001}}
h2{{margin:0 0 12px;font-size:20px}}
.reihe{{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:16px}}
figure{{margin:0;padding:12px;border-radius:12px;text-align:center}}
figure svg{{width:180px;height:180px;display:block}}
figcaption,small{{font-size:12px;color:#5a5a5a}}
.papier{{background:#f4f1ea}} .karte{{background:#fff;border:1px solid #e5e1d8}}
.nacht{{background:#1b1e27;color:#f4f1ea}} .nacht figcaption,.nacht small{{color:#a9adb8}}
.tab{{display:flex;gap:18px;align-items:flex-end;padding:12px 16px;border-radius:12px}}
.sz{{display:flex;flex-direction:column;align-items:center;gap:4px}} .sz svg{{width:100%;height:100%;display:block}}
.lockup{{display:flex;align-items:center;gap:10px;padding:14px 20px;border-radius:12px}}
.lockup .z svg{{width:64px;height:64px;display:block}} .lockup .w svg{{height:40px;width:auto;display:block}}
</style>
<h1>Logo-Entwürfe · RainbowPopcornFactory</h1>
<p class="lead">Stil „Klare Linien“: farbige Kontur (Fläche 55 % dunkler), runde Enden, keine Verläufe und kein Text im Bildzeichen.
Große Fassung für Kopf und Startseite, eigene Klein-Fassung (dickere Linien, 3 Bänder) für das Tab-Symbol.
Die Wortmarke ist eine eigene Datei; Schrift Nunito 800/400 als Platzhalter.</p>
{''.join(teile)}
</html>"""
    (OUT.parent / "vorschau.html").write_text(html)


if __name__ == "__main__":
    vorschau()
