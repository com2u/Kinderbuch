# Logo – Grundlage für den Entwurf

Stand 28.12.2026. Es gibt noch **kein Logo** (specs/12 Nr. 17, specs/07 §7: „Logo-Entwurf später“). Diese Seite sammelt, was schon feststeht und das Design bestimmt. Das Bildzeichen entsteht danach im Stil „Klare Linien“.

## Name und Aussage
- Produktname: **RainbowPopcornFactory** (Arbeitstitel). Kurzform für Tab und App-Symbol: Popcorn-Tüte oder Popcorn-Flocke mit Regenbogen.
- Zielgruppe: Eltern (kaufen, gestalten) und Kinder von 2 bis 8 Jahren (sehen, hören, antippen). Das Logo wird von Eltern gelesen, nicht von Kindern; es darf spielerisch sein, aber nicht kindisch.
- Inhalt der App: persönliche Geschichten und Bilder, in denen das eigene Kind und die Familie vorkommen. Ideen für ein Zeichen: Popcorn, das wie Seiten oder Wolken aufpoppt; eine Tüte, aus der ein Buch oder ein Regenbogen kommt; die winkende Kind-Figur.

## Farben (aus der App)
- Regenbogen-Verlauf der Wortmarke: `#e63946` → `#ffc300` → `#5cb85c` → `#2e86de` → `#9b5de5` (specs/07 §7, `--rainbow`).
- Papier-Hintergrund `#f4f1ea`, Karten `#ffffff`, Text `#222`, gedämpft `#5a5a5a`.
- Rollenfarben: Eltern `#2e6fd8`, Admin `#7b2cbf`, Kind `#e76f51`, Erfolg `#5cb85c`.
- Das Logo muss auch einfarbig (Schwarz/Weiß, Druck, Stempel) und auf dunklem Grund (Nachtmodus) funktionieren.

## Zeichenstil (specs/03 §1, docs/04_Stilguide.md)
- „Klare Linien“: farbige Kontur (Flächenfarbe 55 % dunkler), mittlere Strichstärke, runde Enden, keine Finger, runde Hände.
- Schlagschatten nur als flache Ellipse; Schraffur nur auf großen Flächen.
- Verboten in Bildern: Text, Zahlen, Schriften im SVG. **Bildzeichen und Wortmarke sind deshalb getrennte Dateien**; die Wortmarke wird als Schrift/Pfad außerhalb des Katalogs geführt.
- Jede Grafik läuft durch die SVG-Prüfung (specs/03 §5); das Logo bleibt klein (wenige Pfade, keine Rasterbilder).

## Schrift
- Buch-Schrift: **Andika** (OFL, mindestens 14 pt im Druck, docs/03 Nr. 153).
- UI-Schrift: System-UI oder eine runde freie Sans (z. B. Nunito). Die Wortmarke sollte dazu passen: rund, gut lesbar, groß- und kleingeschrieben.

## Wo das Logo vorkommt
- Kopf der App und Startseite, Tab-Symbol (`frontend/public/favicon.svg`, heute nur ein Platzhalter), Anmeldung, Hilfe.
- Titelseite und letzte Seite der PDF-Bücher (klein, am Rand; der Druck muss auch ohne gehen), Abspann des Videos, geteilte Links.
- Mindestgrößen: Bildzeichen lesbar ab 16 px (Tab), Wortmarke ab 24 px Höhe.

## Offene Fragen an den Entwickler
1. Soll der Name bleiben oder gibt es einen Verkaufsnamen? (Domain, Markenrecht prüfen.)
2. Tüte, Flocke oder Figur als Hauptmotiv?
3. Regenbogen im Zeichen selbst oder nur in der Wortmarke?
4. Soll das Logo in den Büchern erscheinen (Impressum-Seite) oder nur in der App?

## Entwürfe und Entscheidung (28.12.2026)
Drei Skizzen liegen in `prototypes/logo/` (Vorschau: `vorschau.html`, Erzeuger: `erzeuge_logos.py`):
- **A · Tüte mit Regenbogen** – rot-weiß gestreifte Tüte, Popcorn quillt heraus, Regenbogen steigt dahinter auf. **Gewählt.**
- B · Regenbogen zwischen zwei Popcorn-Wolken – ruhig, bei 16 px aber nur noch als Regenbogen erkennbar.
- C · Popcorn-Figur hält einen Regenbogen – Maskottchen, evtl. später für Anmeldung/Hilfe.

Varianten je Zeichen: `farbig`, `dunkel` (Papier-Rand für den Nachtmodus), `mono` (Kontur `#1d1d1d`, Druck/Stempel) sowie `klein_*` für Tab-Symbol 16/32 px (dickere Linien, 3 Bänder).
`frontend/public/favicon.svg` ist jetzt `1_tuete_klein_farbig.svg`.

Offen:
- Die große Fassung hat 5 Regenbogenfarben plus Popcorn und überschreitet damit „höchstens 4 Farben je Objekt“ – als Ausnahme fürs Logo bestätigen oder auf 3 Bänder reduzieren.
- Wortmarke `svg/wortmarke.svg`: Nunito 800/400 als Platzhalter („Rainbow“ im Verlauf); Schrift festlegen und in Pfade wandeln.
- Fragen 1, 3 und 4 oben.
