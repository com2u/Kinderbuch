"""Erzeugt dieselbe Szene (Kind + Fuchs am Leuchtturm) in mehreren Grafikstilen.

Idee: Die Szene wird EINMAL als Formen definiert. Der Stil ergibt sich nur aus
Palette, Konturen und SVG-Filtern. Genau so koennte die App spaeter Stile
umschalten, ohne Grafiken neu zu zeichnen.

Aufruf:  python3 scripts/stilproben.py   → schreibt nach prototypes/stilproben/
"""
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "prototypes" / "stilproben"

# ---------------------------------------------------------------- Paletten
TAG = dict(
    sky="#9ad8f2", sun="#ffcc33", cloud="#ffffff", sea="#2e86de", wave="#a5d8ff",
    boat="#f1f2f6", sail="#ffffff", hill="#5cb85c", tower="#ffffff", stripe="#e63946",
    light="#ffe066", door="#5b3a29", sand="#f6d38b", gull="#ffffff", legs="#34495e",
    shoes="#2b2d42", coat="#ffc300", skin="#f1c27d", hair="#d35400", cheek="#f5a3a3",
    fox="#f0802a", foxlight="#fff4e6", ink="#2b2d42",
)
PASTELL = dict(TAG, sky="#c4e6f3", sun="#ffd866", sea="#6fa8dc", wave="#d6ecff",
               hill="#93c47d", stripe="#e06666", coat="#ffd966", hair="#e06c2a",
               fox="#f6a04d", sand="#f9e3b0", legs="#5d6d7e", ink="#3a3a3a")
NACHT = dict(TAG, sky="#1b2a49", sun="#f5f3ce", cloud="#3c4f76", sea="#14325c",
             wave="#2e5b8a", boat="#9aa5b8", sail="#c0c8d6", hill="#2d5a3d",
             tower="#d8dde6", stripe="#a83246", light="#ffe066", sand="#8c7a5b",
             gull="#8fa3bf", legs="#22303f", coat="#c9a227", skin="#c9a27a",
             hair="#8e3b16", cheek="#b77b7b", fox="#b8642a", foxlight="#d9d2c5",
             ink="#10151f", stars=True)
MALEN = {k: "#ffffff" for k in TAG} | dict(ink="#1d1d1d", wave="#1d1d1d", gull="#1d1d1d")

# ---------------------------------------------------------------- Szene
HINTERGRUND = [
    '<rect width="400" height="300" fill="{sky}"/>',
]
OBJEKTE = [
    '<circle cx="330" cy="60" r="26" fill="{sun}"/>',
    '<path d="M60 68 Q62 50 82 54 Q92 36 112 46 Q130 42 132 60 Q140 70 124 72 L70 72 Q56 72 60 68Z" fill="{cloud}"/>',
    '<polygon points="309,80 398,60 398,104" fill="{light}" opacity=".55" stroke="none"/>',
    '<polygon points="291,80 228,68 228,94" fill="{light}" opacity=".55" stroke="none"/>',
    '<path d="M0 190 H400 V300 H0Z" fill="{sea}"/>',
    '<path d="M20 215 q10 -6 20 0 t20 0 M240 232 q10 -6 20 0 t20 0 M120 205 q8 -5 16 0" fill="none" stroke="{wave}" stroke-width="2" stroke-linecap="round"/>',
    '<path d="M40 178 L90 178 L82 190 L48 190Z" fill="{boat}"/>',
    '<path d="M65 178 V140" fill="none" stroke="{ink}" stroke-width="2"/>',
    '<path d="M67 142 L67 175 L88 175Z" fill="{sail}"/>',
    # Leuchtturm
    '<polygon points="284,210 316,210 309,100 291,100" fill="{tower}"/>',
    '<polygon points="284,210 316,210 314.7,190 285.3,190" fill="{stripe}"/>',
    '<polygon points="286.5,170 313.5,170 312.2,150 287.8,150" fill="{stripe}"/>',
    '<polygon points="289.1,130 310.9,130 309.8,112 290.2,112" fill="{stripe}"/>',
    '<rect x="291" y="74" width="18" height="18" fill="{light}"/>',
    '<rect x="285" y="92" width="30" height="8" fill="{stripe}"/>',
    '<polygon points="287,74 313,74 300,58" fill="{stripe}"/>',
    '<path d="M170 300 Q250 170 400 185 V300Z" fill="{hill}"/>',
    '<path d="M0 300 V255 Q90 238 190 262 Q215 272 220 300Z" fill="{sand}"/>',
    '<path d="M200 90 q8 -8 14 0 q6 -8 14 0 M240 112 q6 -6 11 0 q5 -6 11 0" fill="none" stroke="{gull}" stroke-width="2.5" stroke-linecap="round"/>',
    # Fuchs
    '<path d="M175 262 Q205 255 198 232 Q192 250 172 252Z" fill="{fox}"/>',
    '<path d="M190 248 Q200 242 198 232 Q191 238 188 247Z" fill="{foxlight}"/>',
    '<path d="M152 266 Q150 238 165 234 Q180 238 178 266Z" fill="{fox}"/>',
    '<path d="M159 266 Q160 246 165 244 Q170 246 171 266Z" fill="{foxlight}"/>',
    '<polygon points="150,222 153,205 161,220" fill="{fox}"/>',
    '<polygon points="180,222 177,205 169,220" fill="{fox}"/>',
    '<polygon points="149,222 181,222 165,241" fill="{fox}"/>',
    '<g fill="{ink}" stroke="none"><circle cx="165" cy="239" r="2.2"/><circle cx="159" cy="228" r="1.7"/><circle cx="171" cy="228" r="1.7"/></g>',
    # Kind
    '<rect x="102" y="244" width="6" height="22" fill="{legs}"/>',
    '<rect x="113" y="244" width="6" height="22" fill="{legs}"/>',
    '<ellipse cx="104" cy="267" rx="6" ry="3.5" fill="{shoes}"/>',
    '<ellipse cx="117" cy="267" rx="6" ry="3.5" fill="{shoes}"/>',
    '<rect x="0" y="-20" width="8" height="22" rx="4" transform="translate(119 220) rotate(30)" fill="{coat}"/>',
    '<circle cx="133" cy="203" r="4.5" fill="{skin}"/>',
    '<rect x="-8" y="0" width="8" height="22" rx="4" transform="translate(101 222) rotate(15)" fill="{coat}"/>',
    '<circle cx="91.5" cy="243" r="4.5" fill="{skin}"/>',
    '<path d="M100 218 Q110 212 120 218 L126 248 L94 248Z" fill="{coat}"/>',
    '<circle cx="110" cy="200" r="15" fill="{skin}"/>',
    '<path d="M95 200 Q93 182 110 182 Q127 182 125 200 Q122 190 110 191 Q98 190 95 200Z" fill="{hair}"/>',
    '<circle cx="95" cy="195" r="5" fill="{hair}"/>',
    '<circle cx="125" cy="195" r="5" fill="{hair}"/>',
    '<circle cx="110" cy="182" r="5" fill="{hair}"/>',
    '<g stroke="none"><circle cx="100" cy="207" r="2.5" fill="{cheek}"/><circle cx="120" cy="207" r="2.5" fill="{cheek}"/></g>',
    '<g fill="none" stroke="{ink}" stroke-width="1.5" stroke-linecap="round"><circle cx="104" cy="201" r="4.5"/><circle cx="116" cy="201" r="4.5"/><path d="M108.5 201 h3"/><path d="M105 208 q5 4 10 0"/></g>',
    '<g fill="{ink}" stroke="none"><circle cx="104" cy="201" r="1.5"/><circle cx="116" cy="201" r="1.5"/></g>',
]
STERNE = '<g fill="#fff8d6" stroke="none">' + "".join(
    f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x, y, r in
    [(30, 30, 1.5), (70, 100, 1), (150, 25, 1.8), (190, 60, 1), (250, 35, 1.4),
     (270, 120, 1), (370, 130, 1.2), (220, 140, 1), (20, 150, 1.3)]) + "</g>"

# ---------------------------------------------------------------- Filter
FILTER = {
    "pencil": """<filter id="f" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="w"/>
  <feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G" result="wob"/>
  <feTurbulence type="fractalNoise" baseFrequency="1.6 0.25" numOctaves="2" seed="8" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  3.2 0 0 0 -0.55" result="ga"/>
  <feComposite in="wob" in2="ga" operator="in"/>
</filter>""",
    "water": """<filter id="f" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="4" seed="5" result="w"/>
  <feDisplacementMap in="SourceGraphic" in2="w" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feGaussianBlur in="d" stdDeviation="1.8" result="b"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="3" seed="2" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 0.2" result="ga"/>
  <feComposite in="b" in2="ga" operator="in" result="t"/>
  <feComponentTransfer in="t"><feFuncA type="linear" slope="0.85"/></feComponentTransfer>
</filter>""",
    "paper": """<filter id="s" x="-20%" y="-20%" width="140%" height="140%">
  <feDropShadow dx="1.5" dy="2.5" stdDeviation="1.6" flood-color="#000" flood-opacity=".35"/>
</filter>
<filter id="tex"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/>
  <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.12 0"/>
  <feComposite in2="SourceGraphic" operator="in"/></filter>""",
}

# ---------------------------------------------------------------- Stile
STILE = [
    dict(id="1_flach", titel="Flach & geometrisch", pal=TAG),
    dict(id="2_klare_linien", titel="Klare Linien", pal=TAG,
         stroke='stroke="#1d1d1d" stroke-width="2.2" stroke-linejoin="round"'),
    dict(id="3_buntstift", titel="Buntstift", pal=PASTELL, filt="pencil",
         stroke='stroke="#3a3a3a" stroke-width="1.3" stroke-linejoin="round"'),
    dict(id="4_aquarell", titel="Aquarell", pal=PASTELL, filt="water"),
    dict(id="5_papierschnitt", titel="Papierschnitt / Collage", pal=TAG, filt="paper"),
    dict(id="6_malvorlage", titel="Malvorlage (aus Stil 2)", pal=MALEN,
         stroke='stroke="#1d1d1d" stroke-width="2.2" stroke-linejoin="round"'),
    dict(id="7_flach_nacht", titel="Flach, Nacht-Palette", pal=NACHT),
]


def render(stil: dict) -> str:
    pal, filt = stil["pal"], stil.get("filt")
    fill = lambda s: s.format(**pal)
    defs = f"<defs>{FILTER[filt]}</defs>" if filt else ""
    bg = "".join(fill(e) for e in HINTERGRUND)
    if pal.get("stars"):
        bg += STERNE
    if filt == "paper":
        objs = "".join(f'<g filter="url(#s)">{fill(e)}</g>' for e in OBJEKTE)
        bg += '<rect width="400" height="300" fill="#fff" filter="url(#tex)"/>'
    else:
        objs = "".join(fill(e) for e in OBJEKTE)
    stroke = stil.get("stroke", "")
    body = f'<g>{bg}</g><g {stroke}>{objs}</g>'
    if filt in ("pencil", "water"):
        body = f'<rect width="400" height="300" fill="#fbf7ee"/><g filter="url(#f)">{body}</g>'
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" '
           f'width="800" height="600">{defs}{body}</svg>')
    # eindeutige Filter-IDs, damit mehrere SVGs in einer HTML-Seite sich nicht stören
    sid = stil["id"]
    return svg.replace('<filter id="', f'<filter id="{sid}-').replace('url(#', f'url(#{sid}-')


BEWERTUNG = {  # KI, Malvorlage, Animation, Druck, Rendern, Charme
    "1_flach": [3, 2, 3, 3, 3, 2],
    "2_klare_linien": [3, 3, 3, 3, 3, 3],
    "3_buntstift": [2, 2, 2, 2, 1, 3],
    "4_aquarell": [2, 1, 2, 2, 1, 3],
    "5_papierschnitt": [3, 2, 3, 3, 2, 3],
}
NOTIZ = {
    "1_flach": "Einfachste Form, ideal für KI und Baukasten. Wirkt modern, aber etwas glatt.",
    "2_klare_linien": "Flächen plus Kontur. Die Malvorlage entsteht automatisch (Fläche weiß). Robuster Allrounder.",
    "3_buntstift": "Gleiche Formen wie Stil 2, nur ein SVG-Filter (Körnung + Wackeln) darüber. Warm und handgemacht.",
    "4_aquarell": "Gleiche Formen, Filter mit Verlaufen und Papierstruktur. Sehr stimmungsvoll, aber unscharf in Details.",
    "5_papierschnitt": "Flach + Schatten je Element. Wirkt wie ausgeschnittene Ebenen – passt perfekt zur Parallaxe im Video.",
    "6_malvorlage": "Automatisch aus Stil 2 abgeleitet: alle Flächen weiß. Grundlage für Ausmalen und Rück-Upload.",
    "7_flach_nacht": "Dieselbe Szene, nur andere Palette. Zeigt, wie Tageszeiten/Jahreszeiten ohne neue Grafik entstehen.",
}
KRIT = ["KI-Erzeugung", "Malvorlage", "Animation/Video", "Druck/Poster", "Render-Tempo", "Kindlicher Charme"]


def main():
    OUT.mkdir(exist_ok=True)
    cards = []
    for s in STILE:
        svg = render(s)
        (OUT / f"{s['id']}.svg").write_text(svg, encoding="utf-8")
        rows = ""
        if s["id"] in BEWERTUNG:
            rows = "<table>" + "".join(
                f"<tr><td>{k}</td><td class=st>{'★' * v}{'☆' * (3 - v)}</td></tr>"
                for k, v in zip(KRIT, BEWERTUNG[s["id"]])) + "</table>"
        cards.append(f"""<article><div class=img>{svg}</div>
<h2>{s['id'][0]}. {s['titel']}</h2><p>{NOTIZ[s['id']]}</p>{rows}
<a href="{s['id']}.svg" download>SVG herunterladen</a></article>""")
    html = f"""<!doctype html><html lang=de><meta charset=utf-8>
<meta name=viewport content="width=device-width,initial-scale=1">
<title>Stilproben – Kinderbuch-Studio</title>
<style>
body{{font:16px/1.5 system-ui,sans-serif;margin:0;background:#f4f1ea;color:#222}}
header{{padding:24px 28px 8px;max-width:1300px;margin:auto}}
h1{{margin:0 0 6px;font-size:26px}} header p{{margin:4px 0;max-width:75ch}}
main{{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:22px;padding:20px 28px 40px;max-width:1300px;margin:auto}}
article{{background:#fff;border-radius:14px;box-shadow:0 2px 8px #0001;overflow:hidden;padding-bottom:14px}}
.img svg{{width:100%;height:auto;display:block}}
h2{{font-size:18px;margin:12px 16px 4px}} article p{{margin:0 16px 8px;font-size:14px;color:#444}}
table{{margin:0 16px 8px;font-size:13px;border-collapse:collapse}} td{{padding:1px 10px 1px 0}}
.st{{color:#e0a100;letter-spacing:2px}} a{{margin:0 16px;font-size:13px;color:#2e6fd8}}
</style>
<header><h1>Stilproben: eine Szene, sieben Varianten</h1>
<p>Alle Bilder kommen aus <b>denselben SVG-Formen</b>. Nur Palette, Konturen und Filter sind verschieden. Stil 3–7 sind also keine neuen Zeichnungen, sondern Render-Varianten.</p>
<p>Bewertung: ★★★ = gut geeignet, ★☆☆ = schwierig.</p></header>
<main>{''.join(cards)}</main></html>"""
    (OUT / "index.html").write_text(html, encoding="utf-8")
    print(f"{len(STILE)} Stile → {OUT}")


if __name__ == "__main__":
    main()
