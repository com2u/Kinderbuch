# Geschichte: Reise durch das Sonnensystem

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `sonnensystem` |
| Anlass | Lernen: Sonne, Planeten, Monde, Kometen |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 10 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Eins, zwei, drei – ab ins All! |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Größen der Planeten nur qualitativ. |
| Musik | ruhige, weite Weltraumklänge |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname}, {kind.name_gen}, {kind.alter} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Start mit der Rakete

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-01-start.svg) | ![Ende](sonnensystem/seite-01-ende.svg) |

- **Hintergrund:** bg_raketenstart
- **Animation (Start → Ende):** Die Rakete hebt ab: sie steigt senkrecht nach oben, Nase oben, Feuerstrahl unten.
- **Ton:** Countdown, Rumpeln, Zischen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_raketenstart` |  | 0 | – | – |  |  |
| rauch | `rauch` |  | 1.2 | x236 y182 s1.1 o0.2 | x236 y182 s1.7 o0.9 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.5 | x236 y178 | x236 y124 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x70 y204 s0.4 | x70 y204 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x70 y204 s0.4 | x70 y204 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} setzt den Helm auf. Die Rakete ist startklar! Fünf, vier, drei, zwei, eins – los geht es! | Heute darf {kind.name} mit einer Rakete ins Weltall fliegen! {kind.Er_sie} setzt den Raumhelm auf und winkt zum Abschied. Dann zählt der Countdown rückwärts: fünf, vier, drei, zwei, eins – die Rakete hebt ab. Ein heißer Feuerstrahl schiebt sie nach oben, immer höher in den Himmel. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Rakete stößt heiße Gase nach unten aus. Dadurch wird sie nach oben geschoben. |

### Seite 2: Die Sonne ist ein Stern

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-02-start.svg) | ![Ende](sonnensystem/seite-02-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Die Rakete fliegt nach rechts, die Nase zeigt nach rechts, der Feuerstrahl hinten. Das Kind schwebt leicht.
- **Ton:** leises Rauschen, warmer Klang

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| sonne | `sonne_gross` |  | 1 | x24 y226 s1.45 | x24 y226 s1.45 |  |  |
| erde | `erde` |  | 1.2 | x186 y112 s0.22 | x186 y112 s0.22 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.6 | x176 y172 s0.62 r78° | x238 y158 s0.62 r78° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x126 y206 s0.4 | x126 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x126 y206 s0.4 | x126 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Weltall wird es hell: Das ist die Sonne! Sie ist ein riesiger, glühender Stern. Die Erde ist daneben nur ein winziger Punkt. | {kind.name} fliegt zuerst zur Sonne – aber nur bis auf sicheren Abstand! Die Sonne ist ein Stern: eine riesige Kugel aus glühend heißem Gas. Mehr als eine Million Erden würden hineinpassen. Siehst du den winzigen blauen Punkt? Das ist unsere Erde. Die Sonne schickt Licht und Wärme zu allen Planeten. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Sonne ist ein Stern. Sie leuchtet selbst und gibt uns Licht und Wärme. Schau nie direkt hinein! |

### Seite 3: Merkur und Venus

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-03-start.svg) | ![Ende](sonnensystem/seite-03-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Die Rakete fliegt nach rechts an Merkur und Venus vorbei (Nase rechts).
- **Ton:** sanftes Summen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| sonne | `sonne_gross` |  | 1 | x-28 y205 s1.6 | x-28 y205 s1.6 |  |  |
| merkur | `merkur` |  | 1.3 | x112 y133 s0.42 | x112 y133 s0.42 |  |  |
| venus | `venus` |  | 1.3 | x196 y150 s0.98 | x196 y150 s0.98 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.6 | x140 y186 s0.6 r88° | x226 y180 s0.6 r88° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x84 y206 s0.4 | x84 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x84 y206 s0.4 | x84 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Zuerst kommt Merkur, der kleinste Planet. Er ist grau und hat viele Krater. Dann kommt die Venus, in dicke gelbe Wolken gepackt. | Acht Planeten kreisen um die Sonne. Der erste ist Merkur: klein, grau und voller Krater. Er ist der Sonne am nächsten. Der zweite ist die Venus. Sie ist in dicke, gelbliche Wolken gehüllt. Darunter ist es so heiß, dass sie der heißeste Planet von allen ist. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Venus ist der heißeste Planet: Ihre dicken Wolken halten die Wärme fest. |

### Seite 4: Erde und Mond

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-04-start.svg) | ![Ende](sonnensystem/seite-04-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Raumstation und Satellit ziehen nach rechts, der Mond wandert langsam weiter.
- **Ton:** sanfte Töne, leises Piepen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| erde | `erde` |  | 1 | x140 y190 s2.9 | x140 y190 s2.9 |  |  |
| mond | `ss_mond` |  | 1.2 | x226 y112 s0.5 | x240 y102 s0.5 |  |  |
| station | `raumstation` |  | 1.6 | x92 y182 s0.5 | x196 y156 s0.5 |  |  |
| satellit | `satellit` |  | 1.6 | x196 y208 s0.36 | x256 y196 s0.36 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x40 y206 s0.4 | x40 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x40 y206 s0.4 | x40 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das ist unsere Erde! Sie ist blau, weil es dort so viel Wasser gibt. Der Mond und die Raumstation kreisen um sie. | Der dritte Planet ist die Erde, unser Zuhause. Von oben sieht sie blau aus, denn viel von ihr ist mit Wasser bedeckt. Nur hier gibt es – soweit wir wissen – Leben. Der Mond begleitet sie auf ihrer Reise. In der Raumstation leben Astronautinnen und Astronauten, und viele Satelliten helfen uns beim Wetter und beim Telefonieren. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Mond braucht etwa einen Monat für eine Runde um die Erde. |

### Seite 5: Der Mars und der Rover

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-05-start.svg) | ![Ende](sonnensystem/seite-05-ende.svg) |

- **Hintergrund:** bg_mars
- **Animation (Start → Ende):** Der Rover fährt nach rechts, die Räder drehen sich, der Mast mit der Kamera zeigt nach vorn (rechts).
- **Ton:** Wind, leises Surren

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_mars` |  | 0 | – | – |  |  |
| rakete | `rakete` | `{"boden":1}` | 1.4 | x262 y184 s0.8 | x262 y184 s0.8 |  |  |
| rover | `mars_rover` |  | 1.6 | x92 y198 s1.15 | x190 y192 s1.15 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x44 y206 s0.4 | x44 y206 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x44 y206 s0.4 | x44 y206 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Auf dem Mars ist alles rot und staubig. Dort fährt ein Rover und macht Fotos. Er forscht für uns. | Auf dem vierten Planeten, dem Mars, landet die Rakete. Der Boden ist rot und staubig. Der Mars ist kleiner als die Erde und hat zwei winzige Monde. Hier fährt ein Rover, ein Roboter auf Rädern. Er hat Kameras und einen Arm, schaut sich Steine an und schickt Bilder zur Erde. Menschen waren noch nie auf dem Mars, Rover aber schon. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Mars ist rot, weil sein Staub viel rostiges Eisen enthält. |

### Seite 6: Jupiter, der Riese

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-06-start.svg) | ![Ende](sonnensystem/seite-06-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Die Rakete fliegt nach rechts auf Jupiter zu (Nase rechts).
- **Ton:** tiefes Grollen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| jupiter | `jupiter` |  | 1.3 | x214 y185 s2.1 | x214 y185 s2.1 |  |  |
| erde | `erde` |  | 1.4 | x118 y199 s0.29 | x118 y199 s0.29 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.6 | x80 y172 s0.55 r80° | x100 y168 s0.55 r80° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x44 y206 s0.4 | x44 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x44 y206 s0.4 | x44 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Jupiter ist riesig! Er ist der größte Planet. Er hat bunte Streifen und einen großen roten Fleck. | Hinter dem Mars wartet Jupiter, der größte Planet von allen. Mehr als tausend Erden würden hineinpassen – die kleine blaue Erde unten siehst du zum Vergleich. Jupiter ist ein Gasplanet und hat keinen festen Boden. Seine Wolken bilden bunte Streifen. Der Große Rote Fleck ist ein Wirbelsturm, der größer ist als die Erde. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Jupiter ist der größte Planet. Er besteht aus Gas, man kann auf ihm nicht landen. |

### Seite 7: Saturn und seine Ringe

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-07-start.svg) | ![Ende](sonnensystem/seite-07-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Die Rakete fliegt nach rechts zu Saturn (Nase rechts).
- **Ton:** glitzernde, helle Klänge

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| saturn | `saturn` |  | 1.3 | x218 y162 s1.35 | x218 y162 s1.35 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.6 | x80 y152 s0.5 r80° | x90 y150 s0.5 r80° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x44 y206 s0.4 | x44 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x44 y206 s0.4 | x44 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Saturn trägt wunderschöne Ringe. Sie bestehen aus Eis- und Gesteinsbrocken. Sie sind riesig breit, aber ganz dünn. | Saturn ist der Planet mit den berühmten Ringen. Aus der Nähe sieht man: Sie sind keine feste Scheibe. Sie bestehen aus unzähligen Eis- und Gesteinsbrocken, manche klein wie Sandkörner, manche groß wie ein Haus. Alle kreisen gemeinsam um den Planeten. Auch Saturn ist ein Gasplanet. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Saturns Ringe sind aus Eis- und Gesteinsbrocken. Sie sind sehr breit, aber dünn. |

### Seite 8: Uranus und Neptun

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-08-start.svg) | ![Ende](sonnensystem/seite-08-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Die Rakete fliegt nach rechts weiter nach draußen (Nase rechts).
- **Ton:** leiser Wind, Kälteklänge

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| uranus | `uranus` |  | 1.3 | x166 y166 s0.95 | x166 y166 s0.95 |  |  |
| neptun | `neptun` |  | 1.3 | x252 y156 s0.92 | x252 y156 s0.92 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.6 | x80 y152 s0.55 r80° | x94 y150 s0.55 r80° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x44 y206 s0.4 | x44 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x44 y206 s0.4 | x44 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Uranus ist hellblau und kippt auf die Seite. Neptun ist tiefblau und sehr windig. Beide sind eiskalt. | Ganz weit draußen kreisen Uranus und Neptun. Uranus ist hellblau und liegt gleichsam auf der Seite, deshalb stehen seine Ringe fast senkrecht. Neptun ist tiefblau und der äußerste Planet. Dort wehen die stärksten Winde im Sonnensystem. Beide sind eiskalt, denn die Sonne ist sehr weit weg. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Uranus kippt auf die Seite. Neptun hat die stärksten Winde im Sonnensystem. |

### Seite 9: Kometen und Asteroiden

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-09-start.svg) | ![Ende](sonnensystem/seite-09-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Der Komet fliegt nach links auf die Sonne zu, sein Schweif zeigt nach rechts, von der Sonne weg. Die Rakete fliegt nach links Richtung Heimat (Nase links).
- **Ton:** Zischen, Klackern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| sonne | `sonne_gross` |  | 1 | x-44 y200 s1.5 | x-44 y200 s1.5 |  |  |
| gurtel | `asteroiden` |  | 1.2 | x160 y196 s1.2 | x160 y196 s1.2 |  |  |
| komet | `komet` (gespiegelt) |  | 1.4 | x218 y112 s0.9 | x140 y118 s0.9 |  |  |
| ast1 | `asteroid` |  | 1.3 | x236 y160 s0.8 | x236 y160 s0.8 |  |  |
| ast2 | `asteroid` | `{"v":3}` | 1.8 | x112 y176 s0.45 | x112 y176 s0.45 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.6 | x262 y178 s0.6 r-90° | x176 y178 s0.6 r-90° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x44 y206 s0.4 | x44 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x44 y206 s0.4 | x44 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Auf dem Rückweg sieht {kind.name} einen Kometen. Sein Schweif zeigt immer von der Sonne weg. Dann fliegt die Rakete durch viele Gesteinsbrocken. | Auf dem Rückflug begegnet {kind.name} einem Kometen, einem Brocken aus Eis und Staub. Kommt er der Sonne nahe, entsteht ein leuchtender Schweif, und der zeigt immer von der Sonne weg. Danach fliegt die Rakete vorsichtig durch den Asteroidengürtel. Dort kreisen viele Gesteinsbrocken, aber weit auseinander, man kommt gut hindurch. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Schweif eines Kometen zeigt immer von der Sonne weg. Asteroiden sind Gesteinsbrocken zwischen Mars und Jupiter. |

### Seite 10: Heimflug und Milchstraße

| Startbild | Endbild |
|---|---|
| ![Start](sonnensystem/seite-10-start.svg) | ![Ende](sonnensystem/seite-10-ende.svg) |

- **Hintergrund:** bg_sonnensystem
- **Animation (Start → Ende):** Die Rakete fliegt nach rechts auf die wachsende Erde zu (Nase rechts).
- **Ton:** ruhige Heimkehrmusik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sonnensystem` |  | 0 | – | – |  |  |
| galaxie | `galaxie` | `{"marker":1}` | 1 | x150 y164 | x150 y164 |  |  |
| erde | `erde` |  | 1.4 | x252 y176 s1.8 | x254 y184 s2.3 |  |  |
| rakete | `rakete` | `{"feuer":1}` | 1.6 | x96 y192 s0.6 r80° | x150 y182 s0.6 r80° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x44 y206 s0.4 | x44 y200 s0.4 | Avatar · kind |  |
| helm | `helm` |  | 2.3 | x44 y206 s0.4 | x44 y200 s0.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Rakete fliegt nach Hause. Unsere Sonne ist ein Stern von sehr, sehr vielen. Alle zusammen sind die Milchstraße. Willkommen zu Hause, {kind.name}! | Der Heimflug beginnt. Die Sonne ist nur ein Stern von unzähligen. Alle zusammen bilden unsere Galaxie, die Milchstraße. Von außen sieht sie wie ein riesiges Spiralrad aus, der orange Ring zeigt ungefähr, wo unsere Sonne liegt. Dann wird die Erde wieder größer. Zu Hause ist es doch am schönsten! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Sonne ist ein Stern in der Milchstraße – einer von vielen Milliarden. |
