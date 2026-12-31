#!/usr/bin/env python3
"""Sammlung 4: Bildzeichen mit Doppelbedeutung (Buch + Figur, Seite + Play, Blende + Seiten …).

Ausgabe: kreativ/*.svg + kreativ.html
"""
import math
from pathlib import Path

from erzeuge_logos import INK, WEISS
from konzept_sammlung import (ELTERN, GELB, GRUEN, HAUT, HOLZ, KIND, NACHT, ROT, VIOLETT,
                              buch, neu, rrect)

HIER = Path(__file__).parent
OUT = HIER / "kreativ"
PAPIERGRAU, MEER = "#e8e2d4", "#2e86de"


def augen(m, pts, r):
    for x, y in pts:
        m.punkt(x, y, r, INK)
        if not m.klein:
            m.punkt(x + r * .35, y - r * .35, r * .35, WEISS, "glanz")


# ---------------------------------------------------------------------------
def c01_buch_kind(klein):
    """Das offene Buch ist der Körper: Seiten = hochgereckte Arme, Kopf über dem Rücken."""
    m = neu(klein)
    m.form("M256 440L36 300L58 214L256 332L454 214L476 300Z", ELTERN)
    m.form("M256 318Q170 250 70 212L54 290Q160 330 256 414Z", WEISS)
    m.form("M256 318Q342 250 442 212L458 290Q352 330 256 414Z", WEISS)
    m.wolke([(256, 196, 66 if not klein else 76)], KIND)
    return m


def c02_buch_gesicht(klein):
    """Offenes Buch, das lächelt: die Seiten-Unterkanten sind der Mund."""
    m = neu(klein)
    buch(m, 200, 380, KIND, linien=False)
    augen(m, [(168, 270), (344, 270)], 22 if not klein else 28)
    if not klein:
        m.punkt(118, 318, 18, "#f4978e", "wange")
        m.punkt(394, 318, 18, "#f4978e", "wange")
    return m


def c03_eselsohr_play(klein):
    """Aus einer Seite ist ein Dreieck ausgeschnitten und umgeklappt – der Play-Knopf."""
    m = neu(klein)
    m.form(rrect(150, 92, 280, 370, 24), GELB)
    m.form(rrect(110, 60, 280, 370, 24), WEISS)
    m.form("M214 170L214 330L120 250Z", PAPIERGRAU)
    m.form("M214 170L214 330L330 250Z", KIND)
    if not klein:
        for y in (110, 380, 404):
            m.linie(f"M150 {y}H{350 if y != 404 else 290}", 8, "#cfc8b8")
    return m


def c04_seiten_blende(klein):
    """Sechs Seiten bilden eine Kamera-Blende (Bilderbuch + Video)."""
    m = neu(klein)
    cx = cy = 256
    R, ri = 220, 62 if not klein else 52
    farben = [ROT, "#ff8c42", GELB, GRUEN, MEER, VIOLETT]
    n = 6
    a = [math.radians(-90 + k * 60) for k in range(n)]

    def ecke(k):  # Schnitt der Tangenten k und k+1
        w = a[k] + math.radians(30)
        r = ri / math.cos(math.radians(30))
        return cx + r * math.cos(w), cy + r * math.sin(w)

    def aussen(k):  # Tangente k bis zum Außenkreis (in Drehrichtung)
        t = math.sqrt(R * R - ri * ri)
        tx, ty = cx + ri * math.cos(a[k]), cy + ri * math.sin(a[k])
        return tx - t * math.sin(a[k]), ty + t * math.cos(a[k])

    for k in range(n):
        v0, o0 = ecke(k), aussen((k + 1) % n)
        v1, o1 = ecke((k + 1) % n), aussen((k + 2) % n)
        d = (f"M{v0[0]:.1f} {v0[1]:.1f}L{o0[0]:.1f} {o0[1]:.1f}A{R} {R} 0 0 1 {o1[0]:.1f} {o1[1]:.1f}"
             f"L{v1[0]:.1f} {v1[1]:.1f}Z")
        m.form(d, farben[k])
    pts = "L".join(f"{ecke(k)[0]:.1f} {ecke(k)[1]:.1f}" for k in range(n))
    m.form(f"M{pts}Z", NACHT)
    if not klein:
        m.punkt(cx + 16, cy - 18, 12, WEISS, "glanz")
    return m


def c05_buch_boot(klein):
    """Das offene Buch ist ein Boot, eine Seite das Segel – Geschichten als Abenteuer."""
    m = neu(klein)
    if not klein:
        m.strich("M40 452Q90 424 140 452T240 452T340 452T440 452", 18, MEER)
    m.band("M256 330L256 70", 16 if not klein else 26, HOLZ)
    m.form("M276 84Q388 180 392 310L276 310Z", WEISS)
    m.form("M236 128L236 310L134 310Q150 210 236 128Z", KIND)
    m.form("M256 66L304 82L256 98Z", ROT)
    m.form("M64 320Q256 296 448 320L392 422Q256 446 120 422Z", ELTERN)
    m.form("M80 318Q170 292 256 330Q342 292 432 318L420 350Q340 326 256 362Q172 326 92 350Z", WEISS)
    return m


def c06_stammbaum(klein):
    """Ein Baum wächst aus dem Buch, in der Krone hängt die Familie."""
    m = neu(klein)
    m.form("M226 400L236 290Q256 268 276 290L286 400Z", HOLZ)
    m.wolke([(256, 190, 112), (154, 232, 82), (358, 232, 82), (196, 128, 74), (316, 128, 74)], GRUEN)
    if klein:
        m.wolke([(256, 200, 50)], KIND)
    else:
        for x, y, r, c in ((176, 222, 38, ELTERN), (336, 222, 38, VIOLETT), (256, 250, 30, KIND)):
            m.wolke([(x, y, r)], c)
            augen(m, [(x - r * .34, y), (x + r * .34, y)], r * .14)
    buch(m, 380, 466, ELTERN, x0=96, x1=416, linien=False)
    return m


def c07_papierflieger(klein):
    """Eine Buchseite wird zum Papierflieger – die Geschichte geht auf Reisen."""
    m = neu(klein)
    m.strich("M196 236C110 270 70 360 130 410C190 460 250 380 200 344C150 310 90 380 56 452",
             16 if not klein else 30, KIND, dash="1 30" if not klein else "1 52", rolle="ink")
    m.form("M450 76L300 246L318 330Z", "#d9d2c3")
    m.form("M450 76L176 214L300 246Z", WEISS)
    m.form("M450 76L300 246L262 306L232 262Z", PAPIERGRAU)
    return m


def c08_sprechblase(klein):
    """Vorlesen: in der Sprechblase liegt ein offenes Buch."""
    m = neu(klein)
    m.form("M140 360L96 470L236 372Z", GELB)
    m.form(rrect(48, 64, 416, 320, 140), GELB)
    buch(m, 170, 300, ELTERN, x0=132, x1=380, linien=not klein)
    return m


def c09_buch_hut(klein):
    """Ein Kind trägt das offene Buch wie ein Dach auf dem Kopf."""
    m = neu(klein)
    m.wolke([(256, 330, 126)], KIND if klein else "#f3c7a1")
    if not klein:
        augen(m, [(214, 318), (298, 318)], 15)
        m.punkt(182, 362, 16, "#f4978e", "wange")
        m.punkt(330, 362, 16, "#f4978e", "wange")
        m.linie("M226 382Q256 408 286 382", 10)
    m.form("M256 104L48 236L66 268L256 152L446 268L464 236Z", ELTERN)
    m.form("M256 140Q170 160 76 250L94 274Q176 200 256 178Q336 200 418 274L436 250Q342 160 256 140Z", WEISS)
    return m


def c10_buch_drachen(klein):
    """Ein halb geöffnetes Buch als Drachen – Fantasie, die fliegt."""
    m = neu(klein)
    sw = 6 if not klein else 12
    m.linie("M256 404C230 440 290 450 262 486", sw, "#5a5a5a")
    if not klein:
        for x, y, c in ((246, 430, ROT), (272, 466, GELB)):
            m.form(f"M{x} {y}L{x - 22} {y - 14}L{x - 22} {y + 14}ZM{x} {y}L{x + 22} {y - 14}L{x + 22} {y + 14}Z", c)
    m.form("M256 40L256 404L96 214Z", ELTERN)
    m.form("M256 40L416 214L256 404Z", KIND)
    m.form("M256 72L256 372L124 214Z" if not klein else "M256 40L256 404L96 214Z", WEISS if not klein else ELTERN)
    return m


def c11_lesezeichen(klein):
    """Das Lesezeichen ist die Hauptfigur und schaut aus dem Buch."""
    m = neu(klein)
    m.form("M206 150L306 150L306 470L256 432L206 470Z", KIND)
    m.wolke([(256, 132, 66 if not klein else 76)], KIND)
    augen(m, [(232, 128), (280, 128)], 10 if not klein else 16)
    m.form(rrect(80, 270, 352, 150, 22), ELTERN)
    m.form(rrect(98, 254, 316, 26, 10), WEISS)
    return m


IDEEN = [
    (c01_buch_kind, "Buch-Kind", "Das offene Buch ist der Körper, die Seiten sind die hochgereckten Arme – das Kind ist die Geschichte."),
    (c02_buch_gesicht, "Lächelndes Buch", "Zwei Augen auf den Seiten – und die Seitenkanten werden zum Lächeln."),
    (c03_eselsohr_play, "Ausgeschnittener Play-Knopf", "Aus der Seite ist ein Dreieck ausgeschnitten und umgeklappt: Papier wird Video."),
    (c04_seiten_blende, "Seiten-Blende", "Sechs Seiten in Regenbogenfarben bilden eine Kamera-Blende – Bilderbuch und Film."),
    (c05_buch_boot, "Buch-Boot", "Das Buch ist der Rumpf, eine Seite das Segel – jede Geschichte ist eine Reise."),
    (c06_stammbaum, "Stammbaum", "Aus dem Buch wächst ein Baum, in der Krone hängt die eigene Familie."),
    (c07_papierflieger, "Papierflieger", "Eine Buchseite wird zum Flieger und zieht eine Schleife – Geschichten, die man teilt."),
    (c08_sprechblase, "Erzählblase", "Ein offenes Buch in der Sprechblase – vorlesen, zuhören, erzählen."),
    (c09_buch_hut, "Buch auf dem Kopf", "Das Kind trägt das offene Buch als Dach – verspielt, ohne kindisch zu sein."),
    (c10_buch_drachen, "Buch-Drachen", "Ein aufgeklapptes Buch als Drachen mit Schleifenschwanz – Fantasie hebt ab."),
    (c11_lesezeichen, "Lesezeichen-Held", "Das Lesezeichen hat einen Kopf und schaut aus dem Buch – die Figur, die man selbst ist."),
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
            return f'<img src="kreativ/{datei}.svg" width="{px}" height="{px}" alt="">'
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
</article>""")
    html = f"""<!doctype html><html lang="de"><meta charset="utf-8">
<title>Logo-Ideen · Doppelbedeutungen</title>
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
</style>
<h1>Logo-Ideen · Doppelbedeutungen</h1>
<p class="lead">Jedes Zeichen ist zwei Dinge auf einmal: ein Buch, das ein Kind ist; eine Seite, die ein Play-Knopf wird;
Seiten, die eine Kamera-Blende bilden. Weniger Bildchen, mehr Logo.</p>
<main>{''.join(karten)}</main>
</html>"""
    (HIER / "kreativ.html").write_text(html)
    print(len(list(OUT.glob("*.svg"))), "SVG-Dateien")


if __name__ == "__main__":
    main()
