# Geschichte: Durch die Wüste

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `wueste` |
| Anlass | Lernen: Wüste, Kamel, Oase und Tiere der Sahara |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Schritt für Schritt durch den Sand. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | Ruhige Flöten und Trommeln, Wind, Kamelglocken; nachts Grillen und Knistern |

### Besetzung

- kind: Pflicht (Avatar B/A)
- Figur Kameltreiber (feste Figur der Geschichte)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Dünenmeer

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-01-start.svg) | ![Ende](wueste/seite-01-ende.svg) |

- **Hintergrund:** Wüste mit Dünen (bg_wueste_duenen)
- **Animation (Start → Ende):** Das Kind geht nach rechts durch den Sand und staunt; von der Düne weht Sand nach rechts (Wind).
- **Ton:** Wind, leises Rieseln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wueste_duenen` |  | 0 | – | – |  |  |
| duene | `duenenkamm` |  | 1 | x222 y180 s1.15 | x222 y180 s1.15 |  |  |
| sandrose | `sandrose` |  | 1.5 | x150 y196 s0.9 | x150 y196 s0.9 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x34 y202 s0.44 | x92 y202 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wie ein Meer aus Sand! {kind.name} steht in der Sahara. Hier regnet es fast nie. | {kind.name} steht mitten in der Sahara. Soweit {kind.er_sie} schauen kann, wellen sich goldene Dünen wie ein Meer aus Sand. Der Wind schiebt die Sandkörner Stück für Stück den Hang hinauf, und so wandern die Dünen ganz langsam weiter. Regen fällt hier fast nie. |
| wissen | 196, 70, 92 |  | immer, nur 6–8 | – | Eine Wüste ist ein Gebiet mit sehr wenig Regen. Dünen entstehen, weil der Wind den Sand aufhäuft. Nicht jede Wüste besteht nur aus Sand. |

### Seite 2: Die Karawane

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-02-start.svg) | ![Ende](wueste/seite-02-ende.svg) |

- **Hintergrund:** Wüste mit Dünen (bg_wueste_duenen)
- **Animation (Start → Ende):** Die ganze Karawane zieht nach rechts: vorn (rechts) der Kameltreiber, dahinter drei Kamele hintereinander; das Kind geht davor mit.
- **Ton:** Kamelglocken, leise Schritte im Sand

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wueste_duenen` |  | 0 | – | – |  |  |
| kamel3 | `karawane_kamel` |  | 1.5 | x-30 y170 s0.8 | x28 y170 s0.8 |  |  |
| kamel2 | `karawane_kamel` |  | 1.55 | x52 y171 s0.8 | x110 y171 s0.8 |  |  |
| kamel1 | `karawane_kamel` |  | 1.6 | x134 y172 s0.8 | x192 y172 s0.8 |  |  |
| treiber | `kameltreiber` |  | 1.7 | x214 y173 s0.46 | x268 y173 s0.46 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x110 y205 s0.44 | x164 y205 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Da kommt eine Karawane! Die Kamele tragen schwere Lasten. Vorn geht der Kameltreiber. | Eine Karawane zieht durch den Sand: Viele Kamele laufen hintereinander, vorn geht der Kameltreiber und kennt den Weg. Die Tiere tragen Säcke, Teppiche und Wasserschläuche. {kind.name} geht mit und winkt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Karawane ist eine Reisegruppe mit Lasttieren. Früher brachten Karawanen Salz, Gewürze und Stoffe durch die Wüste. |

### Seite 3: Das Kamel

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-03-start.svg) | ![Ende](wueste/seite-03-ende.svg) |

- **Hintergrund:** Wüste mit Dünen (bg_wueste_duenen)
- **Animation (Start → Ende):** Das Kamel geht langsam nach rechts; die Lupe zeigt das Auge mit den langen Wimpern, im Sand liegen breite Fußspuren.
- **Ton:** Schnauben, weiche Schritte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wueste_duenen` |  | 0 | – | – |  |  |
| spur | `kamelspur` |  | 1.2 | x100 y200 s0.8 | x100 y200 s0.8 |  |  |
| kamel | `dromedar` |  | 1.6 | x128 y194 s1.2 | x154 y194 s1.2 |  |  |
| auge | `kamel_auge` |  | 2.4 | x264 y94 s0.95 | x264 y94 s0.95 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x32 y204 s0.44 | x32 y204 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 128 |  | immer | Das ist ein Kamel. Im Höcker hat es einen Vorrat aus Fett. Lange Wimpern schützen die Augen vor Sand. | Das Kamel mit einem Höcker heißt Dromedar. Im Höcker steckt Fett als Vorrat, kein Wasser. Lange Wimpern und Nasenlöcher, die sich schließen lassen, halten den Sand fern. Mit den breiten Füßen sinkt es kaum ein. |
| wissen | 196, 126, 92 |  | immer, nur 6–8 | – | Im Höcker speichert das Kamel Fett, kein Wasser. Davon kann es lange zehren, wenn es wenig zu fressen gibt. |

### Seite 4: Fennek und Skorpion

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-04-start.svg) | ![Ende](wueste/seite-04-ende.svg) |

- **Hintergrund:** Wüste im Abendlicht (bg_wueste_duenen, abend)
- **Animation (Start → Ende):** Der Fennek trabt nach rechts, der Skorpion krabbelt langsam nach rechts; die Echse sonnt sich auf dem Stein.
- **Ton:** Grillen, leises Rascheln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wueste_duenen` | `{"abend":true}` | 0 | – | – |  |  |
| stein | `felsen` |  | 1.4 | x214 y188 s0.9 | x214 y188 s0.9 |  |  |
| echse | `dornschwanzechse` |  | 1.5 | x216 y159 s0.46 | x216 y159 s0.46 |  |  |
| fennek | `fennek` |  | 1.6 | x40 y198 s0.9 | x104 y198 s0.9 |  |  |
| skorpion | `skorpion` |  | 1.6 | x150 y204 s0.85 | x176 y204 s0.85 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x266 y206 s0.4 | x266 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Am Abend wird es lebendig. Der Fennek hat riesige Ohren. Daneben krabbelt ein kleiner Skorpion. | Wenn die Hitze nachlässt, kommen die Wüstentiere aus ihren Verstecken. Der Fennek ist ein kleiner Wüstenfuchs. Über seine riesigen Ohren gibt er Wärme ab und kühlt sich. Der Skorpion ist ein Spinnentier mit acht Beinen und zwei Scheren, kein Insekt. Er ist scheu, und {kind.name} schaut nur aus der Ferne zu. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Viele Wüstentiere sind nachtaktiv: Tagsüber schlafen sie im Schatten oder im Bau und kommen erst abends heraus. |

### Seite 5: Der Sandsturm

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-05-start.svg) | ![Ende](wueste/seite-05-ende.svg) |

- **Hintergrund:** Wüste mit Dünen (bg_wueste_duenen) unter gelbem Schleier
- **Animation (Start → Ende):** Der Sandschleier wirbelt nach rechts über das Bild; die Karawane steht und wartet, das Kind hält sich das Tuch vors Gesicht.
- **Ton:** Pfeifender Wind, Sandrauschen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wueste_duenen` |  | 0 | – | – |  |  |
| kamel2 | `karawane_kamel` |  | 1.55 | x118 y172 s0.8 | x118 y172 s0.8 |  |  |
| kamel1 | `karawane_kamel` |  | 1.6 | x200 y173 s0.8 | x200 y173 s0.8 |  |  |
| treiber | `kameltreiber` | `{"schleier":true}` | 1.7 | x262 y174 s0.46 | x262 y174 s0.46 |  |  |
| kind | `kind` | `{"arms":"up","expr":"tired"}` | 2.2 | x62 y204 s0.44 | x62 y204 s0.44 | Avatar · kind |  |
| tuch | `tuch_schleier` |  | 2.21 | x62 y204 s0.44 | x62 y204 s0.44 |  |  |
| sturm | `sandsturm_schleier` |  | 1.95 | – | – |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Huch, ein Sandsturm! Der Wind wirbelt gelben Sand auf. {kind.name} zieht ein Tuch vors Gesicht. | Plötzlich pfeift der Wind und wirbelt so viel Sand auf, dass man kaum noch etwas sieht. {kind.name} bindet sich ein Tuch vor Mund und Nase. Die Karawane bleibt stehen und wartet, bis der Sturm vorbei ist. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bei einem Sandsturm trägt der Wind winzige Sandkörner weit durch die Luft. Man schützt Gesicht und Augen mit einem Tuch und wartet ab. |

### Seite 6: Die Oase

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-06-start.svg) | ![Ende](wueste/seite-06-ende.svg) |

- **Hintergrund:** Oase (bg_oase)
- **Animation (Start → Ende):** Kameltreiber und Kamel kommen von rechts zur Quelle und gehen nach links; das Kind winkt am Wasser.
- **Ton:** Plätschern, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_oase` |  | 0 | – | – |  |  |
| zelt | `nomadenzelt` |  | 1 | x250 y148 s0.42 | x250 y148 s0.42 |  |  |
| palme1 | `dattelpalme` |  | 1.1 | x40 y154 s0.64 | x40 y154 s0.64 |  |  |
| palme2 | `dattelpalme` |  | 1.1 | x228 y150 s0.6 | x228 y150 s0.6 |  |  |
| palme3 | `dattelpalme` |  | 1.15 | x200 y154 s0.72 | x200 y154 s0.72 |  |  |
| schlauch | `wasserschlauch` |  | 1.8 | x72 y203 s0.8 | x72 y203 s0.8 |  |  |
| kamel | `karawane_kamel` (gespiegelt) |  | 1.6 | x350 y196 s0.82 | x236 y196 s0.82 |  |  |
| treiber | `kameltreiber` (gespiegelt) |  | 1.7 | x300 y196 s0.46 | x186 y196 s0.46 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x108 y204 s0.44 | x108 y204 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wasser! Mitten im Sand liegt eine Oase. Die Palmen spenden Schatten. Alle trinken und ruhen sich aus. | Endlich eine Oase! Hier kommt Wasser aus der Tiefe nach oben, und rundherum wachsen Dattelpalmen mit süßen Datteln. Die Kamele trinken, der Kameltreiber füllt die Wasserschläuche, und {kind.name} ruht sich im Schatten aus. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Oase ist ein grüner Fleck in der Wüste. Dort kommt Wasser aus der Erde, und Pflanzen wie die Dattelpalme können wachsen. |

### Seite 7: Nacht in der Wüste

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-07-start.svg) | ![Ende](wueste/seite-07-ende.svg) |

- **Hintergrund:** Wüste bei Nacht (bg_wueste_nacht)
- **Animation (Start → Ende):** Eine Sternschnuppe fliegt von links oben nach rechts unten und verlischt; das Lagerfeuer wärmt.
- **Ton:** Knistern, Grillen, ferner Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wueste_nacht` |  | 0 | – | – |  |  |
| mond | `mond` |  | 0.5 | x262 y72 s1.5 | x262 y72 s1.5 |  |  |
| schnuppe | `sternschnuppe` |  | 0.6 | x150 y60 s1.1 | x226 y86 s1.1 o0 |  |  |
| kamel | `dromedar` |  | 1.2 | x192 y152 s0.6 | x192 y152 s0.6 |  |  |
| zelt | `nomadenzelt` |  | 1.4 | x258 y182 s0.7 | x258 y182 s0.7 |  |  |
| feuer | `lagerfeuer` |  | 1.6 | x112 y202 s0.7 | x112 y202 s0.7 |  |  |
| treiber | `kameltreiber` |  | 1.7 | x160 y196 s0.46 | x160 y196 s0.46 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2.2 | x54 y204 s0.44 | x54 y204 s0.44 | Avatar · kind |  |
| umhang | `decke_umhang` |  | 2.21 | x54 y204 s0.44 | x54 y204 s0.44 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Sonne ist weg, und es wird kalt. {kind.name} kuschelt sich ans Feuer. Am Himmel funkeln tausend Sterne. | Nach Sonnenuntergang kühlt die Luft schnell ab. {kind.name} sitzt in eine Decke gehüllt am Lagerfeuer. Über dem Zelt funkeln unzählige Sterne, denn der Himmel ist klar. Da fliegt eine Sternschnuppe! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | In der Wüste ist es tagsüber heiß und nachts kühl bis kalt. Es gibt kaum Wolken, und die Luft ist trocken. Darum geht die Wärme schnell verloren. |

### Seite 8: Kakteen gibt es woanders

| Startbild | Endbild |
|---|---|
| ![Start](wueste/seite-08-start.svg) | ![Ende](wueste/seite-08-ende.svg) |

- **Hintergrund:** Felswüste (bg_felswueste)
- **Animation (Start → Ende):** Das Kind winkt zum Abschied; die Szene zeigt die Wüste in Arizona (Traumbild).
- **Ton:** leiser Wind, ferner Greifvogelruf

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_felswueste` |  | 0 | – | – |  |  |
| canyon | `grandcanyon` |  | 0.8 | x176 y140 s0.62 | x176 y140 s0.62 |  |  |
| kaktus1 | `kaktus` |  | 1.4 | x48 y176 s0.95 | x48 y176 s0.95 |  |  |
| kaktus2 | `kaktus` |  | 1.5 | x250 y190 s1.1 | x250 y190 s1.1 |  |  |
| kaktus3 | `kaktus` |  | 1.3 | x206 y148 s0.5 | x206 y148 s0.5 |  |  |
| globus | `globus` |  | 1.9 | x176 y205 s0.55 | x176 y205 s0.55 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x132 y204 s0.44 | x132 y204 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wo sind die Kakteen? In der Sahara wachsen keine! Kakteen gibt es nur in Amerika. | Am Morgen fragt {kind.name} den Kameltreiber nach den Kakteen. Er lacht: In der Sahara wachsen keine, Kakteen gibt es nur in Amerika. {kind.name} schaut auf den Globus und träumt von Arizona mit roten Felsen und stacheligen Kakteen. Auch in Asien und Südamerika gibt es Wüsten. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Wüsten gibt es auf vielen Kontinenten. Kakteen wachsen von Natur aus nur in Amerika. In der Sahara wachsen stattdessen Dattelpalmen. |
