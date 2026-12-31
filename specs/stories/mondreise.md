# Geschichte: Die Reise zum Mond

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `mondreise` |
| Anlass | Fantasie, Einschlafen und Träumen |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 10 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Drei, zwei, eins – los! |
| Erzählform | Er/Sie-Form im Präsens; Traumreise, am Ende im eigenen Bett |
| Musik | Sphärische Klänge, Countdown-Stimme, Schlaflied zum Schluss |

### Besetzung

- kind: Pflicht (Avatar B/A)
- haustier: optional, begleitet am Anfang
- Alien: Nebenfigur

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`
- `{haustier.name}`

### Bild-Platzhalter

- Lieblingsfarbe: Fähnchen auf dem Mond

## Seiten

### Seite 1: Eine Rakete im Garten

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-01-start.svg) | ![Ende](mondreise/seite-01-ende.svg) |

- **Hintergrund:** Park bei Nacht (bg_park, Nachtfarben), Rakete landet
- **Animation (Start → Ende):** Die Rakete sinkt vom Himmel und landet im Park.
- **Ton:** Zischen, sanftes Aufsetzen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` | `{"nacht":true}` | 0 | – | – |  |  |
| rakete | `rakete` | `{"boden":true}` | 1.5 | x200 y-30 s0.9 | x200 y200 s0.9 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x90 y203 s0.46 | x90 y203 s0.46 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Mitten in der Nacht landet eine Rakete im Park. Wow! Wohin die wohl fliegt? | Mitten in der Nacht hört {kind.name} ein leises Zischen. Eine echte Rakete landet im Park! Die Luke geht auf, und eine Stimme ruft: „Wir fliegen zum Mond. Kommst du mit?“ |

### Seite 2: Einsteigen

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-02-start.svg) | ![Ende](mondreise/seite-02-ende.svg) |

- **Hintergrund:** Park bei Nacht (bg_park, Nachtfarben), Kind mit Helm
- **Animation (Start → Ende):** Das Kind setzt den Helm auf und winkt.
- **Ton:** Klicken, Countdown

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` | `{"nacht":true}` | 0 | – | – |  |  |
| rakete | `rakete` | `{"boden":true}` | 1.5 | x200 y200 s0.9 | x200 y200 s0.9 |  |  |
| haustier | `haustier` |  | 2 | x60 y201 | x60 y201 | Bild · haustier.{tier} |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.1 | x120 y203 s0.46 | x120 y203 s0.46 | Avatar · kind |  |
| helm | `helm` |  | 2.2 | x120 y190 s0.46 o0 | x120 y203 s0.46 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} setzt den Helm auf und winkt {haustier.name} zu. Gleich geht es los! | {kind.name} setzt den Raumhelm auf und winkt {haustier.name} noch einmal zu. Dann steigt {kind.er_sie} in die Rakete. Der Countdown läuft: Drei, zwei, eins! |
| blase | 160, 16, 110, 18 | kind → (196, 70) | ende | Drei, zwei, eins – los! | Drei, zwei, eins – los! |

### Seite 3: Start!

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-03-start.svg) | ![Ende](mondreise/seite-03-ende.svg) |

- **Hintergrund:** Himmel (bg_himmel), Rakete mit Feuer
- **Animation (Start → Ende):** Die Rakete startet und steigt schräg nach oben.
- **Ton:** Donnern, Rumpeln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_himmel` |  | 0 | – | – |  |  |
| wolke | `wolke` |  | 0.5 | x70 y150 s1.2 | x70 y150 s1.2 |  |  |
| rakete | `rakete` | `{"feuer":true}` | 1.5 | x130 y200 s0.9 | x200 y60 s0.9 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wumm! Die Rakete startet. Immer höher geht es, über die Wolken hinaus. | Wumm! Die Triebwerke donnern, und die Rakete hebt ab. Immer höher steigt sie, an den Wolken vorbei, bis der Himmel dunkel wird und die ersten Sterne funkeln. |

### Seite 4: Im Weltall

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-04-start.svg) | ![Ende](mondreise/seite-04-ende.svg) |

- **Hintergrund:** Weltraum (bg_weltraum) mit Erde
- **Animation (Start → Ende):** Die Rakete gleitet durchs All, die Erde wird kleiner.
- **Ton:** Weite, leise Klänge

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_weltraum` |  | 0 | – | – |  |  |
| erde | `erde` |  | 1 | x60 y170 s1.8 | x60 y170 s1.8 |  |  |
| rakete | `rakete` | `{"feuer":true}` | 1.5 | x130 y150 s0.7 | x220 y80 s0.7 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Es wird ganz still im Weltall. Unten leuchtet die Erde blau und weiß. | Im Weltall wird es ganz still. Weit unten leuchtet die Erde, blau und weiß wie eine Murmel. {kind.name} drückt die Nase an die Scheibe und staunt. |
| wissen | 198, 130, 92 |  | immer, nur 6–8 | – | Im Weltall gibt es keine Luft. Darum hört man dort keine Geräusche. |

### Seite 5: Bunte Planeten

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-05-start.svg) | ![Ende](mondreise/seite-05-ende.svg) |

- **Hintergrund:** Weltraum (bg_weltraum) mit zwei Planeten
- **Animation (Start → Ende):** Die Rakete fliegt zwischen den Planeten hindurch.
- **Ton:** Glitzernde Töne

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_weltraum` |  | 0 | – | – |  |  |
| planet1 | `planet` | `{"f":"#9b5de5","ring":true}` | 1 | x70 y170 s2.2 | x70 y170 s2.2 |  |  |
| planet2 | `planet` | `{"f":"#f4a261","streifen":true}` | 1 | x250 y110 s1.3 | x250 y110 s1.3 |  |  |
| rakete | `rakete` | `{"feuer":true}` | 1.5 | x100 y190 s0.7 | x196 y100 s0.7 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Da vorne ist ein lila Planet mit Ring und dort ein oranger mit Streifen. Wie bunt! | Die Rakete fliegt an einem lila Planeten mit Ring vorbei, dann an einem orangen mit Streifen. „Hier wohnt bestimmt jemand!“, ruft {kind.name}. „Aber heute fliegen wir zum Mond.“ |

### Seite 6: Sternschnuppe

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-06-start.svg) | ![Ende](mondreise/seite-06-ende.svg) |

- **Hintergrund:** Weltraum (bg_weltraum), Sternschnuppe
- **Animation (Start → Ende):** Eine Sternschnuppe zieht über das Bild.
- **Ton:** Zarter Glöckchenton

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_weltraum` |  | 0 | – | – |  |  |
| stern | `sternschnuppe` |  | 1 | x290 y20 s2 | x90 y110 s2 |  |  |
| rakete | `rakete` | `{"feuer":true}` | 1.5 | x200 y160 s0.7 | x200 y160 s0.7 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Eine Sternschnuppe flitzt vorbei! {kind.name} darf sich etwas wünschen. | Eine Sternschnuppe zischt am Fenster vorbei. {kind.name} schließt die Augen und wünscht sich etwas ganz Besonderes. Was das ist, verrät {kind.er_sie} nicht. |

### Seite 7: Landung

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-07-start.svg) | ![Ende](mondreise/seite-07-ende.svg) |

- **Hintergrund:** Mond (bg_mond), Rakete setzt auf
- **Animation (Start → Ende):** Die Rakete setzt behutsam auf dem Mond auf.
- **Ton:** Sanftes Aufsetzen, Staub

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_mond` |  | 0 | – | – |  |  |
| rakete | `rakete` | `{"feuer":true,"boden":true}` | 1.5 | x130 y60 s0.8 | x130 y186 s0.8 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ganz sanft setzt die Rakete auf dem Mond auf. Geschafft! | Ganz sanft setzt die Rakete auf dem Mond auf. Der Staub wirbelt kurz auf und legt sich wieder. Es ist grau, still und überall gibt es Krater. Geschafft! |

### Seite 8: Spaziergang auf dem Mond

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-08-start.svg) | ![Ende](mondreise/seite-08-ende.svg) |

- **Hintergrund:** Mond (bg_mond), Flagge und Erde am Himmel
- **Animation (Start → Ende):** Das Kind hüpft in großen Sprüngen und pflanzt die Flagge.
- **Ton:** Weiche, dumpfe Schritte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_mond` |  | 0 | – | – |  |  |
| flagge | `flagge` |  | 1.5 | x200 y190 s1.2 | x200 y190 s1.2 | Farbe · Fähnchen ({farbe}) |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x60 y200 s0.46 | x130 y176 s0.46 | Avatar · kind |  |
| helm | `helm` |  | 2.2 | x60 y200 s0.46 | x130 y176 s0.46 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Auf dem Mond kann {kind.name} riesige Sprünge machen! Hoppla – und dann steckt {kind.er_sie} die Flagge in den Boden. | Auf dem Mond ist alles viel leichter. {kind.name} macht riesige Sprünge und steckt zum Schluss eine Flagge in den Boden. „Das ist mein Mond!“, ruft {kind.er_sie}. Aber natürlich gehört er allen. |
| wissen | 190, 100, 98 |  | immer, nur 6–8 | – | Auf dem Mond ist alles sechsmal leichter als auf der Erde. Darum kann man dort so hoch springen. |

### Seite 9: Ein neuer Freund

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-09-start.svg) | ![Ende](mondreise/seite-09-ende.svg) |

- **Hintergrund:** Mond (bg_mond), Alien kommt vorbei
- **Animation (Start → Ende):** Ein kleiner Alien kommt hinter einem Krater hervor und winkt.
- **Ton:** Piepsiges „Hallo!“

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_mond` |  | 0 | – | – |  |  |
| alien | `alien` |  | 2 | x300 y190 | x210 y190 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.1 | x120 y190 s0.46 | x120 y190 s0.46 | Avatar · kind |  |
| helm | `helm` |  | 2.2 | x120 y190 s0.46 | x120 y190 s0.46 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Plötzlich winkt ein kleiner grüner Alien! Er sagt: „Piep, hallo!“ | Plötzlich kommt hinter einem Krater ein kleiner grüner Alien hervor. Er winkt mit allen Armen und piepst: „Hallo! Wir haben dich schon erwartet.“ Die beiden werden sofort Freunde. |
| blase | 196, 112, 66, 16 | alien → (212, 160) | ende | Piep, hallo! | Piep, hallo! |

### Seite 10: Im eigenen Bett

| Startbild | Endbild |
|---|---|
| ![Start](mondreise/seite-10-start.svg) | ![Ende](mondreise/seite-10-ende.svg) |

- **Hintergrund:** Zimmer bei Nacht (bg_zimmer), Kind schläft
- **Animation (Start → Ende):** Das Kind schläft, der Mond scheint durchs Fenster.
- **Ton:** Schlaflied, leises Atmen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` | `{"nacht":true}` | 1 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| bett | `bett` |  | 1 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| kind | `kind` | `{"arms":"down","expr":"tired"}` | 2 | x86 y174 s0.42 | x86 y174 s0.42 | Avatar · kind (verschlafen) |  |
| decke | `decke` | `{"f":"$farbe"}` | 3 | x110 y192 s1.15 | x110 y192 s1.15 | Farbe · Bettdecke ({farbe}) |  |
| nachtfilter | `nachtfilter` |  | 3.5 | o0.5 | – |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Als {kind.name} die Augen aufmacht, liegt {kind.er_sie} im eigenen Bett. War das alles nur ein Traum? Gute Nacht, Mond! | Als {kind.name} die Augen öffnet, liegt {kind.er_sie} in {kind.sein_ihr} warmen Bett. Draußen scheint der Mond. Ob das alles nur ein Traum war? {kind.Er_sie} lächelt, kuschelt sich ein und sagt leise: „Gute Nacht, Mond.“ |
