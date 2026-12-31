# Geschichte: Eine Reise ins Meer

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `meer` |
| Anlass | Lernen: Meer, Wind, Tiere, Umwelt |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 12 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Das Meer gehört allen. |
| Erzählform | Er/Sie-Form im Präsens; jede Seite endet mit einer Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz) |
| Musik | Wellenrauschen, Möwen, Segelmusik; unter Wasser sanfte, tiefe Klänge |

### Besetzung

- kind: Pflicht (Avatar B/A)
- eltern: optional, an Bord (Avatar)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`
- `{eltern.wer}`

### Bild-Platzhalter

- Lieblingsfarbe: Schirm bleibt unbenutzt; Kleidung nach Avatar

## Seiten

### Seite 1: Am Hafen

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-01-start.svg) | ![Ende](meer/seite-01-ende.svg) |

- **Hintergrund:** Hafen (bg_hafen), Segelschiff am Kai
- **Animation (Start → Ende):** Das Segelschiff gleitet an den Kai, das Kind läuft zum Steg.
- **Ton:** Möwen, Wellen, Schiffsglocke

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_hafen` |  | 0 | – | – |  |  |
| schiff | `segelschiff` |  | 1.5 | x150 y160 s0.85 | x214 y160 s0.85 |  |  |
| wellen | `wellen` | `{"y":154,"h":19}` | 2.5 | – | – |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 3 | x40 y194 s0.4 | x76 y194 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | {kind.name} steht am Hafen. Ein großes Segelschiff liegt am Steg. Heute geht es aufs Meer! | {kind.name} steht am Hafen. Dort liegt ein großes Segelschiff mit weißen Segeln. Es hat keinen Motor, aber heute fährt es trotzdem los. Wie geht das nur? |
| wissen | 196, 64, 92 |  | immer, nur 6–8 | – | Früher fuhren alle Schiffe mit Segeln. Der Wind war ihr Motor. |

### Seite 2: Der Wind schiebt

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-02-start.svg) | ![Ende](meer/seite-02-ende.svg) |

- **Hintergrund:** Offenes Meer (bg_meer), Segelschiff mit Wind
- **Animation (Start → Ende):** Der Wind weht von links, die Segel blähen sich, das Schiff nimmt Fahrt auf.
- **Ton:** Pfeifender Wind, Segel knattern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| wind | `wind` |  | 3 | x50 y64 o0 | x96 y64 |  |  |
| schiff | `segelschiff` |  | 1.5 | x130 y156 s1.15 | x176 y154 s1.15 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x130 y132 s0.26 | x176 y130 s0.26 | Avatar · kind |  |
| wellen | `wellen` | `{"y":150}` | 2.5 | – | – |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Husch! Der Wind bläst in die Segel. Sie werden ganz rund. Das Schiff fährt los – ohne Motor! | Husch! Der Wind pustet in die Segel, und sie werden ganz rund und prall. Der Wind schiebt das Schiff vorwärts, ganz leise und ohne Motor. {kind.name} spürt ihn im Gesicht. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Wind kostet nichts und ist sauber. Das Segelschiff nutzt die Kraft der Natur. |

### Seite 3: So viel Wasser

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-03-start.svg) | ![Ende](meer/seite-03-ende.svg) |

- **Hintergrund:** Offenes Meer (bg_meer), kleines Schiff, Kuchen-Bild der Erde
- **Animation (Start → Ende):** Das Schiff wird kleiner, der Kuchen der Erde erscheint.
- **Ton:** Wellen, Weite

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| schiff | `segelschiff` |  | 1.5 | x100 y150 s0.9 | x70 y134 s0.4 |  |  |
| wellen | `wellen` | `{"y":146}` | 2.5 | – | – |  |  |
| anteil | `meeranteil` |  | 3 | x236 y50 s0.2 o0 | x236 y56 s1.05 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | So weit {kind.name} schauen kann: nur Wasser! Das Meer ist riesig. Land gibt es viel weniger. | So weit {kind.name} auch schaut, überall ist nur Wasser. Das Meer ist riesig. Fast drei von vier Teilen der Erde sind Meer. Das Land ist nur der kleine grüne Teil – und dort wohnen alle Menschen. |
| wissen | 196, 104, 92 |  | immer, nur 6–8 | – | Etwa 7 von 10 Teilen der Erde sind Meer. Darum nennt man sie auch den blauen Planeten. |

### Seite 4: Delphine!

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-04-start.svg) | ![Ende](meer/seite-04-ende.svg) |

- **Hintergrund:** Offenes Meer (bg_meer), zwei Delphine springen
- **Animation (Start → Ende):** Zwei Delphine springen im Bogen aus dem Wasser.
- **Ton:** Platschen, Delphin-Klicken

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| delphin1 | `delphin` |  | 1.5 | x40 y150 r-40° | x100 y150 r35° |  |  |
| delphin2 | `delphin` |  | 1.6 | x110 y160 s0.8 r-35° | x160 y150 s0.8 r30° |  |  |
| schiff | `segelschiff` |  | 1.4 | x238 y156 s0.9 | x238 y156 s0.9 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x228 y136 s0.22 | x228 y136 s0.22 | Avatar · kind |  |
| wellen | `wellen` | `{"y":150}` | 2.5 | – | – |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Da! Delphine springen aus dem Wasser! {kind.name} jubelt. Sie atmen Luft, wie wir. | Da, neben dem Schiff! Zwei Delphine springen im hohen Bogen aus dem Wasser. {kind.name} jubelt. Sie spielen im Wind und folgen dem Schiff. Delphine sind schlau und lieben es, miteinander zu spielen. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Delphine sind keine Fische. Sie atmen Luft und müssen zum Atmen auftauchen. |

### Seite 5: Müll im Meer

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-05-start.svg) | ![Ende](meer/seite-05-ende.svg) |

- **Hintergrund:** Offenes Meer (bg_meer), Müll treibt, Schildkröte
- **Animation (Start → Ende):** Flasche, Tüte und Dose treiben vorbei, die Schildkröte schwimmt auf eine Tüte zu.
- **Ton:** Leises Plätschern, trauriger Klang

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| wellen | `wellen` | `{"y":140}` | 1.2 | – | – |  |  |
| flasche | `muell` | `{"art":"flasche"}` | 2 | x100 y160 s1.3 | x112 y162 s1.3 |  |  |
| dose | `muell` | `{"art":"dose"}` | 2 | x200 y182 s1.2 | x186 y184 s1.2 |  |  |
| tuete | `muell` | `{"art":"tuete"}` | 2 | x132 y170 s1.3 | x146 y172 s1.3 |  |  |
| schildkroete | `schildkroete` (gespiegelt) |  | 2.1 | x230 y176 | x176 y172 |  |  |
| schiff | `segelschiff` |  | 1.5 | x44 y150 s0.7 | x44 y150 s0.7 |  |  |
| kind | `kind` | `{"arms":"down","expr":"tired"}` | 2.2 | x46 y134 s0.2 | x46 y134 s0.2 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Oh nein! Im Wasser schwimmt Müll: eine Flasche, eine Tüte, eine Dose. Die Schildkröte hält die Tüte für eine Qualle. | Oh nein! Im Wasser treiben eine Flasche, eine Dose und eine Plastiktüte. Die Schildkröte schwimmt auf die Tüte zu, denn sie hält sie für eine Qualle, ihr Lieblingsessen. {kind.name} ist ganz traurig. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Müll gehört nicht ins Meer. Plastik verrottet fast nie, und Tiere können daran krank werden. |

### Seite 6: Wir räumen auf

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-06-start.svg) | ![Ende](meer/seite-06-ende.svg) |

- **Hintergrund:** Offenes Meer (bg_meer), Kind mit Müllsack an Deck
- **Animation (Start → Ende):** Der Müll fliegt in den Sack, die Schildkröte schwimmt weg.
- **Ton:** Platsch, Raschelsack, fröhliche Musik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| schiff | `segelschiff` |  | 1.5 | x170 y158 s1.2 | x170 y158 s1.2 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x178 y130 s0.28 | x178 y130 s0.28 | Avatar · kind |  |
| sack | `muellsack` |  | 2.1 | x206 y132 s0.8 | x206 y132 s0.8 |  |  |
| flasche | `muell` | `{"art":"flasche"}` | 2.3 | x70 y176 s1.2 | x204 y118 s0.5 o0 |  |  |
| dose | `muell` | `{"art":"dose"}` | 2.3 | x50 y186 s1.1 | x206 y118 s0.5 o0 |  |  |
| schildkroete | `schildkroete` (gespiegelt) |  | 2.4 | x100 y170 s0.9 | x30 y176 s0.9 |  |  |
| wellen | `wellen` | `{"y":150}` | 2.5 | – | – |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | {kind.name} fischt den Müll aus dem Wasser und steckt ihn in den Sack. Die Schildkröte ist gerettet! | {kind.name} lässt nicht locker. Mit einem Kescher holt {kind.er_sie} Flasche und Dose aus dem Wasser und steckt sie in den Sack. Die Schildkröte schwimmt erleichtert davon. Wieder ein Stück Meer gerettet! |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Jeder kann helfen: Müll in die Tonne, nicht in die Natur. So bleibt das Meer sauber. |

### Seite 7: Das U-Boot

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-07-start.svg) | ![Ende](meer/seite-07-ende.svg) |

- **Hintergrund:** Offenes Meer (bg_meer), U-Boot taucht neben dem Schiff
- **Animation (Start → Ende):** Das U-Boot sinkt langsam unter die Wasseroberfläche, Blasen steigen auf.
- **Ton:** Blubbern, Motorbrummen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| schiff | `segelschiff` |  | 1.4 | x80 y152 s0.9 | x80 y152 s0.9 |  |  |
| uboot | `uboot` |  | 1.6 | x210 y150 | x210 y178 |  |  |
| wellen | `wellen` | `{"y":154}` | 1.8 | – | – |  |  |
| blasen | `blasen` | `{"n":6}` | 2 | x176 y176 o0 | x176 y176 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x92 y132 s0.22 | x92 y132 s0.22 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Jetzt geht es unter Wasser! {kind.name} winkt und steigt ins gelbe U-Boot. Blubb, blubb, es sinkt in die Tiefe. | Jetzt wird es spannend: Das gelbe U-Boot wartet schon. {kind.name} winkt noch einmal und steigt ein. Es lässt Wasser in seine Tanks, wird schwerer und sinkt langsam in die Tiefe. Blubb, blubb, Auf Wiedersehen, Schiff! |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Ein U-Boot taucht, indem es Wasser einlässt. Pumpt es das Wasser wieder aus, steigt es auf. |

### Seite 8: Bunte Welt unter Wasser

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-08-start.svg) | ![Ende](meer/seite-08-ende.svg) |

- **Hintergrund:** Flaches Wasser (bg_tiefsee, hell): Fische, Korallen, Seestern, Schildkröte
- **Animation (Start → Ende):** Ein Fischschwarm zieht vorbei, das U-Boot gleitet durch die Korallen.
- **Ton:** Gedämpfte Unterwasserklänge, Blubbern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_tiefsee` | `{"t":0.1}` | 0 | – | – |  |  |
| koralle1 | `koralle` |  | 1 | x50 y194 s1.5 | x50 y194 s1.5 |  |  |
| koralle2 | `koralle` | `{"f":"#f78fb3"}` | 1 | x236 y196 s1.7 | x236 y196 s1.7 |  |  |
| stern | `seestern` |  | 1.1 | x140 y196 s0.9 | x140 y196 s0.9 |  |  |
| schwarm | `schwarm` |  | 1.5 | x60 y90 | x130 y84 |  |  |
| schildkroete | `schildkroete` (gespiegelt) |  | 1.6 | x250 y120 | x200 y128 |  |  |
| uboot | `uboot` |  | 1.7 | x70 y150 s0.9 | x100 y150 s0.9 |  |  |
| blasen | `blasen` | `{"n":5}` | 2 | x44 y150 | x44 y150 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Wie bunt es hier ist! Fische, Korallen und ein Seestern. Hier oben ist das Wasser noch hell. | Wie bunt es hier ist! Ein Schwarm kleiner Fische zieht am Fenster vorbei, am Boden wachsen Korallen und ein Seestern liegt im Sand. Hier oben dringt noch viel Sonnenlicht durch das Wasser. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Nahe an der Oberfläche ist das Wasser hell und warm. Dort leben die meisten Meerestiere. |

### Seite 9: Die Krake

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-09-start.svg) | ![Ende](meer/seite-09-ende.svg) |

- **Hintergrund:** Meerestiefe (bg_tiefsee, mittel): Krake spritzt Tinte, U-Boot leuchtet
- **Animation (Start → Ende):** Die Krake erschrickt, spritzt Tinte und flitzt davon.
- **Ton:** Zisch! Klicken, leise Musik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_tiefsee` | `{"t":0.5}` | 0 | – | – |  |  |
| uboot | `uboot` | `{"licht":true}` | 1.2 | x60 y110 s0.9 | x60 y110 s0.9 |  |  |
| krake | `krake` | `{"tinte":true}` | 1.5 | x190 y140 s1.3 | x230 y120 s1.3 |  |  |
| koralle | `koralle` | `{"f":"#e9c46a"}` | 1 | x262 y196 s1.6 | x262 y196 s1.6 |  |  |
| stern | `seestern` | `{"f":"#9b5de5"}` | 1.1 | x170 y197 s0.8 | x170 y197 s0.8 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Eine Krake! Sie erschrickt vor dem Licht und spritzt Tinte ins Wasser. Dann flitzt sie davon. | Im Licht des U-Boots taucht plötzlich eine rote Krake auf. Sie erschrickt, spritzt eine dunkle Tintenwolke ins Wasser und flitzt davon. Mit der Wolke verwirrt sie ihre Feinde. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Kraken haben acht Arme und drei Herzen. Sie gehören zu den schlausten Tieren im Meer. |

### Seite 10: Der Riese

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-10-start.svg) | ![Ende](meer/seite-10-ende.svg) |

- **Hintergrund:** Meerestiefe (bg_tiefsee, mittel, ohne Boden): Blauwal zieht vorbei
- **Animation (Start → Ende):** Der große Wal gleitet ruhig durch das Bild, das U-Boot ist winzig daneben.
- **Ton:** Tiefer, ruhiger Walgesang

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_tiefsee` | `{"t":0.4,"boden":false}` | 0 | – | – |  |  |
| wal | `wal` |  | 1.4 | x90 y100 s1.3 | x180 y98 s1.3 |  |  |
| uboot | `uboot` | `{"licht":true}` | 1.6 | x50 y170 s0.5 | x50 y170 s0.5 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Ein riesiger Wal! Neben ihm ist das U-Boot winzig. Der Wal singt ein tiefes Lied. | Ein riesiger Blauwal gleitet vorbei! Neben ihm sieht das U-Boot winzig aus. Er singt tief und leise, und {kind.name} kann es durch die Wände hören. Walgesang reicht oft viele Kilometer weit. |
| wissen | 196, 150, 92 |  | immer, nur 6–8 | – | Der Blauwal ist das größte Tier, das je gelebt hat. Er ist so lang wie drei Busse. |

### Seite 11: Ganz tief unten

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-11-start.svg) | ![Ende](meer/seite-11-ende.svg) |

- **Hintergrund:** Tiefsee (bg_tiefsee, tief): Anglerfisch und Quallen leuchten
- **Animation (Start → Ende):** Der Anglerfisch bewegt sein Licht, Quallen schweben vorbei.
- **Ton:** Dumpfes Rauschen, leises Knacken

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_tiefsee` | `{"t":0.95}` | 0 | – | – |  |  |
| uboot | `uboot` | `{"licht":true}` | 1.2 | x58 y96 s0.8 | x58 y96 s0.8 |  |  |
| qualle1 | `qualle` | `{"f":"#9fb8ff"}` | 1.5 | x200 y60 s1.1 | x196 y50 s1.1 |  |  |
| qualle2 | `qualle` | `{"f":"#b8f2e6"}` | 1.5 | x262 y110 s0.9 | x268 y98 s0.9 |  |  |
| angler | `anglerfisch` (gespiegelt) |  | 1.6 | x210 y160 s1.6 | x190 y154 s1.6 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Hier unten ist es ganz dunkel und kalt. Ein Fisch hat eine Laterne an der Stirn. Er leuchtet selbst! | Ganz tief unten ist es stockdunkel und eiskalt. Nur der Strahl des U-Boots erhellt das Wasser. Da! Ein Fisch mit einer Laterne an der Stirn. Er lockt damit kleine Fische an. Auch Quallen leuchten hier unten. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | In der Tiefsee ist es dunkel und kalt. Viele Tiere machen sich ihr Licht selbst. |

### Seite 12: Zurück an die Sonne

| Startbild | Endbild |
|---|---|
| ![Start](meer/seite-12-start.svg) | ![Ende](meer/seite-12-ende.svg) |

- **Hintergrund:** Meer bei Sonnenuntergang (bg_meer + Abendlicht), Schiff, Delphin
- **Animation (Start → Ende):** Das Schiff segelt in den Abend, der Delphin begleitet es.
- **Ton:** ruhige Musik, Wellen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer` |  | 0 | – | – |  |  |
| abend | `abendlicht` |  | 0.5 | – | – |  |  |
| schiff | `segelschiff` |  | 1.5 | x90 y156 s1.1 | x150 y156 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x90 y130 s0.26 | x150 y130 s0.26 | Avatar · kind |  |
| delphin | `delphin` |  | 1.6 | x200 y168 s0.8 r-35° | x238 y146 s0.8 r20° |  |  |
| wellen | `wellen` | `{"y":150}` | 2.5 | – | – |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Die Sonne geht unter. {kind.name} hat viel gesehen. Das Meer ist schön, und wir müssen gut auf es aufpassen. | Die Sonne sinkt, und das Meer glüht orange. {kind.name} hat heute riesige Wale, schlaue Kraken und leuchtende Fische gesehen. Das Meer ist das Zuhause von unzähligen Tieren, und wir alle müssen gut darauf aufpassen. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Das Meer gehört allen Lebewesen. Wenn wir es sauber halten, schützen wir seine Tiere. |
