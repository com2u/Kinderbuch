# 04 · brot – Vom Korn zum Brot

**Alter:** 4–8 Jahre (Textstufen 4–5 und 6–8) · **Seiten:** 9 · **Refrain:** „Aus einem Korn wird Brot.“
**Besetzung:** `kind` als Entdecker:in (Avatar), Bäcker als Nebenfigur (ohne Namen).

## Lernziele
1. Brot beginnt als Korn: Weizen wird im Herbst gesät, keimt, wächst zur Ähre und wird im Sommer reif.
2. Der Mähdrescher mäht und drischt in einem Arbeitsgang; zurück bleiben Stoppeln und Stroh.
3. In der Mühle zermahlen zwei Steine die Körner zu Mehl.
4. Teig = Mehl + Wasser + Salz + Hefe; Hefe sind winzige Lebewesen, die Gas bilden und den Teig aufgehen lassen.
5. Im heißen Ofen wird der Teig fest, außen entsteht die Kruste; Bäcker arbeiten früh am Morgen.
6. Es gibt viele Brotsorten; die Löcher im Brot sind die Bläschen der Hefe; ein Teil der Körner wird wieder gesät (Kreislauf).

## Rahmenhandlung
{kind.name} schaut dem Weg des Korns zu: vom Acker über Feld, Mähdrescher, Mühle und Backstube bis zum Frühstückstisch. Am Ende steht ein Glas mit Ähren auf dem Tisch: Aus den Körnern wächst im nächsten Jahr neues Getreide.

## Seitenplan

### b1 · Ein Korn in der Erde (`bg_acker`)
- **Szene:** Herbst, gepflügter Acker mit Furchen, Herbstbäume; rechts eine aufgeschnittene Erdscholle (Gras oben, Erdschichten, Steinchen).
- **Objekte:** `traktor` fährt nach **rechts** (x 30 → 130, ohne flip) auf dem Feld hinten; `korn` fällt von oben in die Erde (y 84 → 157); `keimling` t=.5 und t=.95 blenden ein (Wurzel nach unten, Keim nach oben); `kind` winkt.
- **Kernaussage:** Ein Korn ist ein Same, aus ihm wächst eine neue Pflanze. Im Herbst gesäter Weizen heißt Winterweizen.
- **Text 4–5:** Es ist Herbst. Der Bauer sät Weizenkörner auf den Acker. Ein Korn fällt in die weiche, dunkle Erde und wartet.
- **Text 6–8:** siehe Story-Datei (Traktor, Blick in die Erde, Wurzel nach unten, Keim nach oben).

### b2 · Das Feld wächst (`bg_feld`)
- **Szene:** Frühling → Sommer; zwei Hintergrundlagen und je zwei Feld- und Pflanzenlagen blenden von Grün zu Goldgelb über.
- **Objekte:** `kornfeld` (reif .1 → 1), große `weizen`-Pflanze im Vordergrund (reif .1 → 1) mit Halm, Blättern, Ähre und Grannen; `kind`.
- **Kernaussage:** Eine Weizenähre trägt etwa 30 bis 50 Körner; reif ist das Feld goldgelb. (Fachwort Granne wird erklärt.)

### b3 · Ernte mit dem Mähdrescher (`bg_feld`)
- **Szene:** Reifes Feld; der Mähdrescher fährt von links nach **rechts** (x 88 → 156, s .9, **ohne flip**, Schneidwerk vorn rechts). Vor ihm steht das Getreide (`kornfeld`, Anker links), hinter ihm die Stoppeln (`stoppelfeld`, Anker rechts); beide Streifen wandern mit der Schnittkante mit (gleiches Δx). Strohballen links auf dem Stoppelfeld (vom Mähdrescher am Anfang teilweise verdeckt, am Ende frei).
- **Details:** Haspel dreht im Uhrzeigersinn (oben nach vorn, unten nach hinten, wie in Wirklichkeit), Korntank mit Sichtfenster, Auswurfrohr eingeklappt, Fahrer in der Kabine.
- **Kernaussage:** Der Mähdrescher mäht und drischt in einem Arbeitsgang; Dreschen = Körner aus den Ähren lösen.

### b4 · In der Mühle (`bg_muehle`)
- **Szene:** Holzmühle innen, hölzernes Zahnrad an der Wand, Fenster, Dielen.
- **Objekte:** `muehle_innen` (Trichter mit Körnern, Mahlgang mit Schnitt durch beide Steine, Rutsche); `mehlsack` unter der Rutsche; `muehlstein` von oben (dreht sich); animiert: Körner fallen, Mehl rieselt nach **unten**, Mehlstaub.
- **Kernaussage:** Zwei Steine mahlen die Körner zu Mehl; früher trieben Wind oder Wasser die Mühle an.

### b5 · Mehl wird Teig (`bg_backstube`, Arbeitstisch)
- **Objekte:** Mehlschüssel, Wasserkrug, Salzschale, Hefewürfel wandern nach **rechts** in die Glasschüssel und blenden aus; dort erscheint der Teig. Bäcker winkt, `kind` schaut zu.
- **Kernaussage:** Brotteig = Mehl, Wasser, Salz, Hefe; Kneten macht ihn elastisch.

### b6 · Hefe macht den Teig groß
- **Objekte:** Teig in der Glasschüssel mit rotem Gummiband am Startpegel; der Teig steigt darüber (t 0 → 1) und bekommt Bläschen; Lupe `hefe_zellen` zeigt winzige Zellen und aufsteigende Gasbläschen (animiert nach **oben**, ohne Gesichter).
- **Kernaussage:** Hefe sind winzige Lebewesen; ihr Gas macht Bläschen, der Teig geht auf.

### b7 · Im Backofen (`bg_backstube` ohne Tresen und Regal)
- **Objekte:** `backofen` (Steinofen, Glut, Holzfach, Rauch steigt nach oben), `baecker` hält den `brotschieber` mit zwei rohen Laiben; der Schieber wandert nach **rechts** in die Ofenöffnung (x 154 → 196, Stiel bleibt links in den Händen); Brotkorb mit fertigen Broten rechts.
- **Kernaussage:** Im Ofen (über 200 Grad) wird der Teig fest, außen entsteht die braune Kruste.

### b8 · Die Bäckerei am Morgen (`bg_morgenstrasse`)
- **Objekte:** Bäckerei mit Licht, Bäcker winkt, Brotkorb; Sonne steigt (y 98 → 78) und wird heller; `kind` geht nach **rechts** (x 20 → 90).
- **Kernaussage:** Bäcker beginnen oft mitten in der Nacht.

### b9 · Brot am Frühstückstisch (`bg_kueche`)
- **Objekte:** `tisch` mit Zopf, Laib (dampft), Brotscheibe mit Poren, Brötchen, Brezel und einem Glas Ähren (Kreislauf); `kind` freut sich.
- **Kernaussage:** Es gibt viele Brotsorten; die Löcher im Brot sind die Bläschen der Hefe; aus Körnern wächst wieder Getreide.

## Grafikliste (neu)
| Symbol | Echte Merkmale |
|---|---|
| `korn` | goldbrauner Weizenkorn-Oval, Bauchfurche, heller Keimling am unteren Ende, Härchen am anderen Ende |
| `keimling` (t) | Korn, Keimwurzeln mit Wurzelhaaren nach unten, heller Keimspross, später grüne Blätter |
| `weizen` (reif, n, h, blatt) | Halme mit Knoten und Blättern, Ähre aus zweizeiligen Ährchen, lange Grannen; Farbe mischt grün → gold, Ähre neigt sich bei Reife |
| `kornfeld` (reif, w, anker) | fünf Pflanzenreihen mit Ähren, Halmen, Blättern |
| `stoppelfeld` (w, anker) | abgeschnittene Stoppeln, Strohhalme am Boden |
| `maehdrescher` | Schneidwerk mit Messerbalken und Haspel (SMIL im Uhrzeigersinn), Schrägförderer, Kabine mit Fahrer, Korntank mit Fenster, eingeklapptes Auswurfrohr, große Vorder-, kleine Hinterräder; Blick nach rechts |
| `strohballen` (n) | runde Rundballen mit Spiralmuster und Netz |
| `mehlsack` (offen) | Stoffsack mit Naht, Mehlhaufen bzw. Schnur, Ähren-Bildzeichen |
| `muehlstein` | Stein von oben mit Rillenfeldern, Auge, Eisenkreuz, Holzring; dreht sich |
| `muehle_innen` | Gestell, Trichter mit Getreide, Mahlgang mit Fenster auf zwei Steine, Rutsche, Mehlrieseln und Körnerfall (SMIL) |
| `teig_schuessel` (t) | Glasschüssel, Gummiband, Teig flach bis hochgewölbt mit Bläschen; t<0 = leer |
| `mehlschuessel`, `wasserkrug`, `salzschale`, `hefewuerfel` | Zutaten |
| `hefe_zellen` | Lupe mit Hefezellen (teils mit Knospe) und aufsteigenden Gasbläschen |
| `backofen` | Steinofen mit Kuppel, Torbogen mit Steinen, Glut und Flammen, Holzfach, Schornstein und Rauch |
| `brotschieber` | langer Holzstiel, flaches Blatt, optional Laibe |
| `brotlaib` (g), `broetchen` (g), `zopf`, `brotscheibe`, `brotkorb` | Brotsorten, roh bis gebacken, Scheibe mit Poren |
| `weizenstrauss`, `dampf` | Ähren im Glas, aufsteigender Dampf |
| `bg_acker`, `bg_feld`, `bg_muehle`, `bg_backstube`, `bg_morgenstrasse` | Hintergründe |

Wiederverwendet: `kind`, `baecker`, `baeckerei`, `traktor`, `sonne`, `tisch`, `brezel`, `bg_kueche`.

## Sachprüfung / offene Punkte
- Winterweizen wird im Herbst gesät, überwintert als kleine Pflanze, Ernte im Sommer: korrekt. „30 bis 50 Körner pro Ähre“ ist ein üblicher Richtwert.
- Haspel schiebt die Halme zum Messer; Körner werden im Inneren gedroschen und im Korntank gesammelt; Stroh bleibt als Schwad zurück.
- Hefe: einzellige Pilze, „winzige Lebewesen“ ist kindgerecht; das Gas (Kohlendioxid) wird nicht benannt.
- Offen: Die Brezel wird in b9 klein skaliert (s .28); Dampf (SMIL) ist nur in der laufenden Darstellung sichtbar.
