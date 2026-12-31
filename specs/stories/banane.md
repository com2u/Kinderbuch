# Geschichte: Die Reise einer Banane

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `banane` |
| Anlass | Lernen: Woher kommt unser Obst? Plantage, Schiff, Reifen, Handel |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 11 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Von weit, weit her kommt die Banane zu uns. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Station der Reise mit Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Lkw, Schiff und Kran bewegen sich in Blickrichtung (Fahrzeuge zeigen nach rechts, Bewegung nach rechts). |
| Musik | Warme, leicht tropische Musik (Marimba), später Meeresrauschen, zum Schluss ruhige Küchenmusik |

### Besetzung

- kind: Pflicht (Avatar B/A), begleitet die Banane auf ihrer Reise

### Text-Platzhalter

- `{kind.name}, {kind.spitzname}, {kind.alter} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Woher kommt die Banane?

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-01-start.svg) | ![Ende](banane/seite-01-ende.svg) |

- **Hintergrund:** bg_kueche
- **Animation (Start → Ende):** Die Banane auf dem Tisch wackelt leicht, der Globus dreht sich ein Stück (Drehung nach rechts).
- **Ton:** Frühstücksgeräusche

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueche` |  | 0 | – | – |  |  |
| tisch | `tisch` |  | 1 | x160 y200 s1.35 | x160 y200 s1.35 |  |  |
| globus | `globus` |  | 1.4 | x250 y150 s0.5 | x250 y150 s0.5 |  |  |
| banane | `banane` |  | 1.6 | x152 y148 s1.05 r-4° | x152 y148 s1.05 r4° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x62 y206 s0.4 | x62 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} isst zum Frühstück eine Banane. Mmh, so süß! Aber woher kommt sie eigentlich? | Zum Frühstück liegt eine gelbe Banane auf dem Tisch. {kind.name} schaut sie genau an: Sie ist krumm, gelb und schmeckt süß. Aber bei uns wachsen gar keine Bananen! Woher kommt sie nur? Das will {kind.name} heute herausfinden. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bananen wachsen nur in warmen Ländern. Bei uns ist es dafür zu kalt. |

### Seite 2: Auf der Plantage

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-02-start.svg) | ![Ende](banane/seite-02-ende.svg) |

- **Hintergrund:** bg_plantage
- **Animation (Start → Ende):** Der Arbeiter läuft zwischen den Pflanzen nach rechts; die Pflanzen wachsen ein kleines Stück.
- **Ton:** Vögel, Insekten, warmer Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_plantage` |  | 0 | – | – |  |  |
| pflanze1 | `bananenpflanze` | `{"alter":"bluete"}` | 1 | x66 y186 s0.52 | x66 y186 s0.6 |  |  |
| pflanze2 | `bananenpflanze` | `{"alter":"gruen"}` | 1 | x154 y186 s0.52 | x154 y186 s0.6 |  |  |
| pflanze3 | `bananenpflanze` | `{"alter":"gruen","huelle":true}` | 1 | x240 y186 s0.52 | x240 y186 s0.6 |  |  |
| arbeiter | `plantagenarbeiter` |  | 2 | x110 y208 s0.4 | x196 y208 s0.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x34 y206 s0.4 | x34 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Banane kommt aus einem warmen Land, zum Beispiel aus Ecuador. Dort wachsen die Bananenpflanzen in langen Reihen. Sie sind riesig! | {kind.name} reist in Gedanken in ein warmes Land, zum Beispiel nach Ecuador. Dort wachsen Bananen auf einer großen Plantage. Die Pflanze sieht aus wie ein Baum, ist aber keiner: Ihr „Stamm“ besteht aus eng gewickelten Blattscheiden. Links hängt die Blüte, in der Mitte wachsen schon die Früchte. Die blaue Hülle schützt sie vor Staub und Insekten. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Bananenpflanze ist eine riesige Staude, kein Baum. Die Bananen wachsen in Büscheln und biegen sich dabei nach oben, zum Licht. |

### Seite 3: Die Ernte

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-03-start.svg) | ![Ende](banane/seite-03-ende.svg) |

- **Hintergrund:** bg_plantage
- **Animation (Start → Ende):** Die Stauden hängen an einem Kabel und gleiten nach rechts; der Arbeiter geht mit seiner Staude auf der Schulter nach rechts zum Kabel.
- **Ton:** Surren des Kabels, Schritte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_plantage` |  | 0 | – | – |  |  |
| mast1 | `ba_kabelmast` |  | 1 | x16 y190 s0.9 | x16 y190 s0.9 |  |  |
| mast2 | `ba_kabelmast` |  | 1 | x281 y190 s0.9 | x281 y190 s0.9 |  |  |
| kabel | `ba_seil` |  | 1.1 | x16 y101 s2.65 r90° | x16 y101 s2.65 r90° |  |  |
| haken1 | `ba_haken` |  | 1.3 | x150 y116 s0.7 | x200 y116 s0.7 |  |  |
| staude1 | `bananenstaude_ernte` |  | 1.35 | x150 y166 s0.42 | x200 y166 s0.42 |  |  |
| haken2 | `ba_haken` |  | 1.3 | x214 y116 s0.7 | x264 y116 s0.7 |  |  |
| staude2 | `bananenstaude_ernte` |  | 1.35 | x214 y166 s0.42 | x264 y166 s0.42 |  |  |
| arbeiter | `plantagenarbeiter` | `{"trag":true}` | 2 | x36 y208 s0.4 | x90 y208 s0.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x140 y208 s0.4 | x140 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Bananen werden noch grün geerntet. Ein Arbeiter trägt die schwere Staude vorsichtig. Am Kabel gleiten die Stauden zur Packhalle. | Geerntet werden die Bananen noch grün, lange bevor sie gelb sind. Ein Arbeiter schneidet die schwere Staude ab und trägt sie behutsam zum Kabel. Eine Staude kann viele Kilo wiegen. Am Kabel gleiten die Stauden sanft zur Packhalle, damit die Früchte keine Druckstellen bekommen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bananen werden grün geerntet. Gelb und süß werden sie erst später. |

### Seite 4: Waschen und Einpacken

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-04-start.svg) | ![Ende](banane/seite-04-ende.svg) |

- **Hintergrund:** bg_packhalle
- **Animation (Start → Ende):** Die Bananenhände treiben im Wasser nach rechts; ein Karton wird zur Palette getragen (nach rechts).
- **Ton:** Plätschern, Kartons schieben

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_packhalle` |  | 0 | – | – |  |  |
| becken | `ba_wasserbecken` | `{"leer":true}` | 1 | x118 y190 | x118 y190 |  |  |
| hand1 | `bananenhand` | `{"reife":"gruen","n":5,"ohne":true}` | 1.2 | x76 y166 s0.52 | x98 y166 s0.52 |  |  |
| hand2 | `bananenhand` | `{"reife":"gruen","n":4,"ohne":true}` | 1.2 | x118 y164 s0.52 | x140 y164 s0.52 |  |  |
| hand3 | `bananenhand` | `{"reife":"gruen","n":5,"ohne":true}` | 1.2 | x156 y166 s0.5 | x174 y166 s0.5 |  |  |
| palette | `ba_palette` | `{"lagen":3}` | 1.1 | x268 y194 s0.72 | x268 y194 s0.72 |  |  |
| karton | `ba_karton` |  | 1.5 | x198 y196 s0.8 | x238 y196 s0.8 |  |  |
| arbeiter | `plantagenarbeiter` | `{"arms":"wave"}` | 2 | x216 y208 s0.4 | x216 y208 s0.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x24 y208 s0.4 | x24 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | In der Halle werden die Bananen im Wasser gewaschen. Dann packt man sie in Kartons auf eine Palette. | In der Packhalle zerteilt man die Staude in einzelne Büschel. Im Wasserbecken werden sie gewaschen, dabei läuft der klebrige Pflanzensaft ab. Danach legt man sie behutsam in Kartons und stapelt viele Kartons auf eine Palette. Wichtig ist, dass alle, die hier arbeiten, fair bezahlt werden und gute Arbeitsbedingungen haben. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ein Büschel Bananen heißt „Hand“, eine einzelne Banane heißt „Finger“. |

### Seite 5: Mit dem Lkw zum Hafen

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-05-start.svg) | ![Ende](banane/seite-05-ende.svg) |

- **Hintergrund:** bg_hafen_ba
- **Animation (Start → Ende):** Der Lkw fährt nach rechts (Fahrerhaus vorn rechts) auf den Hafen zu; ein Schiff liegt schon am Kai.
- **Ton:** Motor, Möwen, Schiffshorn

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_hafen_ba` |  | 0 | – | – |  |  |
| schiff | `containerschiff` |  | 1 | x196 y150 s0.42 | x196 y150 s0.42 |  |  |
| wasser | `wellen` | `{"y":146,"h":10}` | 1.2 | x0 y0 | x0 y0 |  |  |
| kran | `ba_kran` |  | 1.4 | x140 y176 s0.5 | x140 y176 s0.5 |  |  |
| lkw | `lkw` | `{"last":"container"}` | 1.8 | x36 y203 s0.8 | x150 y203 s0.8 |  |  |
| moewen | `moewen` |  | 1.9 | x196 y70 | x250 y64 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x270 y208 s0.38 | x270 y208 s0.38 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Kartons stehen jetzt in einem Kühlcontainer. Ein Lkw fährt ihn zum Hafen. Dort wartet schon ein Schiff. | Die Paletten stehen jetzt in einem Kühlcontainer. Ein Lkw fährt ihn zum Hafen, mitten hinein in den Trubel. Dort liegt schon ein großes Schiff am Kai. Im Kühlcontainer bleibt es die ganze Zeit kühl, damit die Bananen grün bleiben. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Kühlcontainer ist es kühl, aber nicht eiskalt: Bei etwa 13 Grad bleiben Bananen lange grün. |

### Seite 6: Der Kran lädt das Schiff

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-06-start.svg) | ![Ende](banane/seite-06-ende.svg) |

- **Hintergrund:** bg_hafen_ba
- **Animation (Start → Ende):** Der Kran senkt einen Kühlcontainer von oben auf den Containerstapel des Schiffs (Bewegung nach unten, Seil verlängert sich).
- **Ton:** Kranmotor, Schiffshorn

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_hafen_ba` |  | 0 | – | – |  |  |
| schiff | `containerschiff` |  | 1 | x225 y167 s0.95 | x225 y167 s0.95 |  |  |
| wasser | `wellen` | `{"y":160,"h":12}` | 1.2 | x0 y0 | x0 y0 |  |  |
| kran | `ba_kran` |  | 1.6 | x190 y190 s1.5 | x190 y190 s1.5 |  |  |
| seil | `ba_seil` |  | 1.7 | x240 y90.3 s0.073 | x240 y106.3 s0.233 |  |  |
| container | `container` | `{"kran":true}` | 1.75 | x240 y100 s0.27 | x240 y116 s0.27 |  |  |
| moewen | `moewen` |  | 1.9 | x70 y84 | x120 y78 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x58 y208 s0.4 | x58 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein riesiger Kran hebt den Kühlcontainer hoch. Er setzt ihn vorsichtig auf das Schiff. | Im Hafen wartet ein riesiger Kran. Er greift den Container, hebt ihn hoch in die Luft und setzt ihn behutsam auf den Stapel auf dem Schiff. Ein großes Containerschiff kann Tausende solcher Container tragen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Container sind genormte Stahlkisten. Weil alle gleich groß sind, passen sie auf Schiffe, Züge und Lkw. |

### Seite 7: Über das Meer

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-07-start.svg) | ![Ende](banane/seite-07-ende.svg) |

- **Hintergrund:** bg_meer
- **Animation (Start → Ende):** Das Containerschiff fährt über das Meer nach rechts (Bug rechts), das Kind sitzt oben auf den Containern und fährt mit; die Möwen fliegen nach rechts.
- **Ton:** Meeresrauschen, Möwen, Schiffsmotor

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| moewen | `moewen` |  | 1 | x80 y46 | x150 y40 |  |  |
| schiff | `containerschiff` |  | 1.3 | x128 y162 s1.3 | x190 y162 s1.3 |  |  |
| wasser | `wellen` | `{"y":154,"h":70}` | 1.6 | x0 y0 | x0 y0 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 1.7 | x161 y92 s0.24 | x223 y92 s0.24 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das große Schiff fährt über das Meer. Die Reise dauert etwa zwei Wochen. Die Bananen bleiben kühl und grün. | Das Schiff fährt und fährt, über den Atlantik bis nach Europa. Der Atlantik ist ein riesiges Meer zwischen Südamerika und Europa. {kind.name} sitzt oben auf den Containern und winkt. Die Reise dauert etwa zwei Wochen. In den Kühlcontainern bleiben die Bananen die ganze Zeit grün und fest. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Transport kostet Energie. Ein Schiff kann aber sehr viele Container auf einmal tragen. |

### Seite 8: Angekommen in Europa

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-08-start.svg) | ![Ende](banane/seite-08-ende.svg) |

- **Hintergrund:** bg_hafen_ba
- **Animation (Start → Ende):** Das Schiff fährt nach rechts in den Hafen und hält unter dem Kran; der Kran hebt den ersten Container hoch; der Kühl-Lkw wartet im Vordergrund.
- **Ton:** Schiffshorn, Möwen, Kranmotor

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_hafen_ba` |  | 0 | – | – |  |  |
| schiff | `containerschiff` |  | 1 | x70 y167 s0.95 | x225 y167 s0.95 |  |  |
| wasser | `wellen` | `{"y":160,"h":12}` | 1.2 | x0 y0 | x0 y0 |  |  |
| kran | `ba_kran` |  | 1.6 | x190 y190 s1.5 | x190 y190 s1.5 |  |  |
| seil | `ba_seil` |  | 1.7 | x240 y106.3 s0.233 o0 | x240 y86.3 s0.033 |  |  |
| container | `container` | `{"kran":true}` | 1.75 | x240 y116 s0.27 o0 | x240 y96 s0.27 |  |  |
| lkw | `lkw` | `{"last":"kuehlkoffer"}` | 1.8 | x78 y206 s0.62 | x78 y206 s0.62 |  |  |
| moewen | `moewen` |  | 1.9 | x40 y76 | x96 y70 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x268 y208 s0.38 | x268 y208 s0.38 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Endlich ist das Schiff in Europa. Wieder arbeitet der Kran. Ein Lkw fährt die Bananen weiter. | Nach zwei Wochen erreicht das Schiff einen Hafen in Europa. Wieder arbeitet der große Kran und hebt die Container vom Schiff. Ein Kühl-Lkw wartet schon und bringt die Bananen zur Reiferei. Noch sind sie grün und hart. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Hafen werden Schiffe be- und entladen. So kommen viele Dinge zu uns, die hier nicht wachsen. |

### Seite 9: In der Reiferei

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-09-start.svg) | ![Ende](banane/seite-09-ende.svg) |

- **Hintergrund:** bg_reiferaum
- **Animation (Start → Ende):** Die grünen Bananen werden langsam gelb (Überblendung grün → gelb).
- **Ton:** Summen der Ventilatoren

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_reiferaum` |  | 0 | – | – |  |  |
| pal1g | `ba_palette` | `{"lagen":3,"reife":"gruen"}` | 1 | x58 y196 s0.95 | x58 y196 s0.95 o0 |  |  |
| pal1y | `ba_palette` | `{"lagen":3,"reife":"gelb"}` | 1 | x58 y196 s0.95 o0 | x58 y196 s0.95 |  |  |
| pal2g | `ba_palette` | `{"lagen":3,"reife":"gruen"}` | 1 | x128 y196 s0.95 | x128 y196 s0.95 o0 |  |  |
| pal2y | `ba_palette` | `{"lagen":3,"reife":"gelb"}` | 1 | x128 y196 s0.95 o0 | x128 y196 s0.95 |  |  |
| pal3g | `ba_palette` | `{"lagen":3,"reife":"gruen"}` | 1 | x198 y196 s0.95 | x198 y196 s0.95 o0 |  |  |
| pal3y | `ba_palette` | `{"lagen":3,"reife":"gelb"}` | 1 | x198 y196 s0.95 o0 | x198 y196 s0.95 |  |  |
| bananeg | `banane` | `{"reife":"gruen"}` | 1.5 | x264 y207 | x264 y207 o0 |  |  |
| bananey | `banane` | `{"reife":"gelb"}` | 1.5 | x264 y207 o0 | x264 y207 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x26 y208 s0.4 | x26 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | In der Reiferei ist es mild. Nach ein paar Tagen werden die Bananen gelb. Jetzt sind sie süß. | Die Bananen kommen in einen besonderen Raum, die Reiferei. Dort ist es mild, und Ventilatoren bewegen die Luft. Ein Reifegas, das auch Äpfel selbst abgeben, sorgt dafür, dass alle Bananen gleichzeitig reifen. Nach ein paar Tagen sind aus den grünen Bananen gelbe geworden. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Beim Reifen wird die Stärke in der Banane zu Zucker. Darum werden reife Bananen süß und weich. |

### Seite 10: Im Supermarkt

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-10-start.svg) | ![Ende](banane/seite-10-ende.svg) |

- **Hintergrund:** bg_laden
- **Animation (Start → Ende):** Das Kind geht nach rechts zum Obstregal.
- **Ton:** Supermarkt, Einkaufswagen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_laden` |  | 0 | – | – |  |  |
| regal | `ba_obstregal` |  | 1 | x140 y200 s0.9 | x140 y200 s0.9 |  |  |
| verkaeufer | `beruf` | `{"art":"verkaeufer","arms":"wave"}` | 1.8 | x254 y206 s0.4 | x254 y206 s0.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x20 y208 s0.4 | x50 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Zuletzt bringt ein Lkw die gelben Bananen in den Supermarkt. Sie liegen im Obstregal. {kind.name} nimmt ein Büschel mit. | Zuletzt fährt wieder ein Lkw: Er bringt die gelben Bananen in den Supermarkt. Dort liegen sie zwischen Äpfeln und Orangen im Obstregal. Äpfel aus der Region haben einen viel kürzeren Weg hinter sich. Bananen wachsen bei uns nicht, darum kommen sie von weit her. {kind.name} nimmt ein Büschel mit nach Hause. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Je weiter Obst reist, desto mehr Energie kostet meist sein Transport. Obst aus der Region hat einen kürzeren Weg. |

### Seite 11: Die Schale wird Erde

| Startbild | Endbild |
|---|---|
| ![Start](banane/seite-11-start.svg) | ![Ende](banane/seite-11-ende.svg) |

- **Hintergrund:** bg_garten_ba
- **Animation (Start → Ende):** Die Bananenschale fliegt vom Kind nach rechts in die Biotonne.
- **Ton:** Klappern des Deckels, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_garten_ba` |  | 0 | – | – |  |  |
| tonne | `ba_biotonne` | `{"offen":true}` | 1 | x150 y198 s1.7 | x150 y198 s1.7 |  |  |
| schale | `ba_schale` |  | 0.8 | x92 y146 s0.7 r-20° | x152 y156 s0.7 r20° |  |  |
| kompost | `ba_kompost` |  | 1 | x243 y198 s1.4 | x243 y198 s1.4 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.2 | x66 y208 s0.4 | x66 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Mmh, die Banane ist aufgegessen! Die Schale kommt in die Biotonne. Daraus wird Kompost, also neue Erde. | Zu Hause schmeckt die Banane herrlich süß. Die Schale wirft {kind.name} in die Biotonne. Aus Pflanzenresten machen Regenwürmer, Pilze und winzige Lebewesen Kompost. Das ist gute Erde, in der neue Pflanzen wachsen können. So schließt sich der Kreis. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bioabfall wird zu Kompost. Aus Kompost wird Erde, in der neue Pflanzen wachsen. |
