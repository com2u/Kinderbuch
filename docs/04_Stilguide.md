# Stil-Guide „Klare Linien“ (v0.2)

> Entschieden am 26.12.2026. Gilt für alle Grafiken: selbst gezeichnet, vom Illustrator, von der KI erzeugt.
> Referenz: `prototypes/stilproben/varianten.html` mit der unten festgelegten Auswahl. Die Malvorlage dazu ist `prototypes/stilproben/6_malvorlage.svg`.

## 0. Festgelegte Stil-Parameter (Auswahl vom 26.12.2026)

| Parameter | Festlegung | Umsetzung |
|---|---|---|
| Linienfarbe | **Farbig** | Kontur = Flächenfarbe um 55 % abgedunkelt. Feine Linien (Augen, Mund, Brille) in der Paletten-Farbe `ink`. **Malvorlage: immer `#1d1d1d`.** |
| Linienstärke | **Mittel** | Grundwert 13 bei 2400 Breite (siehe §2) |
| Tiefenwirkung | **Abgestuft** | Faktor je Ebene: fern 0,5 · mitte 0,8 · vorne/Figuren 1,15 · Himmel ohne Kontur |
| Proportionen | **Kopf ⅓** | Kopfdurchmesser = ⅓ der Körperhöhe |
| Augen | **Punkt + Glanz** | dunkler Punkt (Radius 0,13 × Kopfradius) mit weißem Glanzpunkt oben rechts |
| Licht & Schatten | **Schlagschatten** | flache Ellipse unter Figuren/Objekten (Schwarz, 18 % Deckkraft) und ein Schattenstreifen auf Gebäuden (12 %). Keine Glanzlichter. |
| Farbwelt | **Kräftig** | Grundpalette `TAG`. Tag, Nacht und Jahreszeiten werden davon abgeleitet. |
| Textur | **Schraffur** | nur auf großen Flächen (Meer, Wiese, Sand, Felder): 45°-Linien, Abstand 5 (bei 400 Breite) bzw. 30 (bei 2400), Schwarz mit 16 % Deckkraft, als SVG-`pattern`. **Nicht** auf Figuren und Stickern, **nicht** in der Malvorlage. |
| Druck-Effekt | **Sauber** | Farbe exakt in der Kontur |
| Figuren | **B als Standard, A als Ersatz, C für Sonderseiten** | siehe §4a |

Dieser Guide hat zwei Aufgaben. Er sorgt dafür, dass alles aus einem Guss aussieht. Und er ist die Vorlage für die KI-Prompts, mit denen Sticker erzeugt werden.

## 1. Grundregeln

| Regel | Wert |
|---|---|
| Flächen | einfarbig, **keine Verläufe** in Objekten (nur der Himmel darf einen sanften Verlauf haben) |
| Schattierung | nur Schlagschatten (siehe §0), keine Verlaufsschatten und keine Glanzlichter |
| Kontur | farbig: abgedunkelte Flächenfarbe (siehe §0). Malvorlage `#1d1d1d`. |
| Linienenden/-ecken | immer `round` |
| Text, Zahlen, Logos, Flaggen mit Schrift | **verboten** (Zifferblätter ohne Zahlen, Schilder leer oder mit Symbol) |
| Raster in SVG | verboten (kein `<image>`, keine eingebetteten PNGs, keine Schriften) |
| Formen | weich und rund, einfache Grundformen, wenige Details |

## 2. Leinwand & Strichstärken

**Szenen-Leinwand:** `viewBox="0 0 2400 1500"`. Daraus werden zugeschnitten:
- 16:9 (Video): mittlere 2400 × 1350
- 4:3 (Buchseite): mittlere 2000 × 1500
- 1:1 (Quadrat-Buch / Social): mittlere 1500 × 1500
- Der Rand ist Spielraum für Parallaxe und Kamerafahrten. **Wichtiges liegt in der Mitte** (Sicherheitszone ca. 1400 × 1100).

| Element | Strichstärke (bei 2400 Breite) |
|---|---|
| Außenkontur von Figuren & Vordergrund (Faktor 1,15) | **15** |
| Innenlinien (Augen, Mund, Brille, Falten) | **7–8** |
| Mittlere Ebene: Häuser, Bäume, Wahrzeichen (Faktor 0,8) | **10,5** |
| Ferne Ebene: Berge, Skyline, Wolken, Boote (Faktor 0,5) | **6,5** |
| Himmel | keine Kontur |

Sticker liegen auf einer eigenen Leinwand (`viewBox="0 0 512 512"`) mit Strichstärke **10**. Sie werden nur einheitlich skaliert, damit die Linien zur Szene passen.

## 3. Farben

- Farben werden **nie fest** eingetragen, sondern als Paletten-Schlüssel: `fill="var(--sky)"` bzw. im Datenmodell `fill: sky`. Der Renderer setzt die Palette ein (Tag, Abend, Nacht, Winter …).
- **Pro Objekt höchstens 4 Farben**, plus Kontur.
- Grundpalette (Tag): siehe `TAG` in `scripts/stilproben.py`. Später wird sie als `data/paletten.yaml` ausgelagert.
- Hauttöne: eine Skala mit 10 Stufen, mit Haar- und Wangenfarbe abgestimmt.

## 4. Figuren-Proportionen

- Kopf ≈ **⅓ der Körperhöhe** (kindlich, freundlich)
- Augen: Punkte, optional mit kleinem Glanzpunkt. Mund: eine einzelne Linie.
- Hände als runde Formen, keine einzelnen Finger. Füße als Ovale.
- Tiere: dieselben Regeln, also große Köpfe, Punktaugen und einfache Silhouetten.
- Wiedererkennbarkeit über die **Silhouette** prüfen: Auch komplett schwarz gefüllt muss die Figur noch erkennbar sein.

## 4a. Figuren-Varianten

| Variante | Einsatz | Quelle |
|---|---|---|
| **B · Avatar mit Foto-Merkmalen** | **Standard** für alle Seiten der Geschichte, mit allen Posen, Ansichten und Ausdrücken | Foto → lokales Vision-Modell → Parameter → Eltern korrigieren → Baukasten. Das Foto selbst wird nicht im Buch verwendet. |
| **A · Avatar aus Beschreibung** | Ersatz, wenn kein Foto hochgeladen wird; gleicher Baukasten wie B | Beschreibung oder Klick-Auswahl → Parameter → Baukasten |
| **C · Vektor-Porträt** | nur Sonderseiten: Widmung, Reisepass-Foto, Poster-Medaillon, Rückseite | Foto → Freistellen → Farbreduktion → Vektorisierung → Kontur und Palette annähern |
| D · Foto-Kopf auf Avatar-Körper | vorerst nicht vorgesehen | – |

B und A sind technisch derselbe Weg, sie unterscheiden sich nur darin, woher die Parameter kommen. C ist eine eigene Pipeline und kann später kommen (Phase 3).

## 5. Malvorlagen-Tauglichkeit

Jede Grafik ist automatisch auch eine Malvorlage. Daraus ergeben sich diese Regeln:
- Jede Farbfläche ist ein **geschlossener Pfad** mit eigener ID (`id="lighthouse-stripe-2"`). So wird beim Rück-Upload jede Fläche einzeln erkannt.
- **Mindestgröße einer Fläche:** ca. 8 mm auf A4 gedruckt, also etwa 70 Einheiten bei 2400 Breite. Kleinere Details werden nur als Linie gezeichnet, nicht als Fläche.
- Keine Flächen, die nur durch Farbunterschied ohne Kontur getrennt sind (außer Hintergrund-Ebenen).
- Altersstufe 2–3: eigene vereinfachte Malvorlage mit weniger und größeren Flächen (Attribut `data-detail="1|2|3"`).

## 6. SVG-Technik (für Admin-Studio & KI-Prüfung)

```xml
<svg viewBox="0 0 2400 1500" data-scene="de.sh.leuchtturm" data-version="1">
  <g id="layer-0-sky"   data-depth="0.05">…</g>
  <g id="layer-1-far"   data-depth="0.2">…</g>
  <g id="layer-2-mid"   data-depth="0.5">…</g>
  <g id="layer-3-ground" data-depth="0.8">…</g>
  <g id="slots" display="none">
    <rect data-slot="hero" data-pose="stand" data-facing="right" x="900" y="700" width="260" height="520"/>
  </g>
  <g id="layer-6-front" data-depth="1.3">…</g>
</svg>
```

- Ebenen als `<g id="layer-N-name" data-depth="…">` (siehe Themenkatalog §11)
- Slots als unsichtbare Rechtecke mit `data-slot`, `data-pose` und `data-facing`; die Füße der Figur stehen an der Unterkante
- Pfade mit SVGO optimieren, Zielgröße pro Szene **< 300 KB**, pro Sticker **< 30 KB**
- Keine tief verschachtelten `transform`s. Koordinaten möglichst „eingebacken“.

## 7. Automatische Prüfungen (Admin-Studio, später)

Jede neue Grafik, ob von der KI oder hochgeladen, wird vor der Freigabe geprüft:
1. Gültiges SVG, viewBox stimmt, keine `<image>`, `<text>` oder `<script>`
2. Alle Farben stammen aus der Palette, höchstens 4 je Objekt
3. Strichstärken im erlaubten Bereich
4. Flächen geschlossen und groß genug (Malvorlagen-Test)
5. Testrender: Tag, Nacht und Malvorlage nebeneinander zur Sichtprüfung
