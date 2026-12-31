# Geschichte: Reise durch Deutschland

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `deutschlandreise` |
| Anlass | Neugier / Urlaub / Geschenk |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | abspielen, wizard, live |
| Refrain | Tschu-tschu, und weiter geht’s! |
| Erzählform | Er/Sie-Form im Präsens; Refrain auf Titel, Karte und Heimfahrt; jede Station gleich aufgebaut (Ort – Staunen – Stempel) |
| Musik | Fröhliches Reiselied mit Zug-Rhythmus (vorproduziert); Seite 8–9 ruhige Nachtversion |

### Besetzung

- kind: Pflicht (Avatar B/A)
- haustier: Reisebegleiter, Standard Hund; austauschbar oder KI-Grafik

### Text-Platzhalter

- `{kind.name}, {kind.spitzname}, {kind.name_gen} + Pronomenformen`
- `{wohnort}: Start und Ziel der Reise`
- `{haustier.name}, {haustier.laut}`

### Bild-Platzhalter

- haustier.{art}
- Wohnort-Markierung auf der Karte (Geo-Position aus Ortsliste)
- Lieblingsfarbe: Rucksack, Haus-Markierung
- Stempel: leuchtturm, schiff, dom, schloss (Sammelobjekte)

## Seiten

### Seite 1: Titel

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-01-start.svg) | ![Ende](deutschlandreise/seite-01-ende.svg) |

- **Hintergrund:** Landschaft am Tag (bg_land): Himmel, Hügel, Gleise
- **Animation (Start → Ende):** Der Zug fährt von links ins Bild bis hinter das Kind.
- **Ton:** Zugpfeife, Musik-Intro

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` |  | 0 | – | – |  |  |
| sonne | `sonne` |  | 0.5 | x262 y36 | x262 y36 |  |  |
| wolke | `wolke` |  | 0.5 | x60 y70 s0.8 | x80 y70 s0.8 |  |  |
| zug | `zug` |  | 1 | x-90 y179 s1.4 | x196 y179 s1.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x84 y200 s0.44 | x84 y200 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 2 | x118 y202 | x118 y202 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| titel | 22, 20, 253 |  | immer | {kind.name_gen} Reise durch Deutschland | {kind.name_gen} Reise durch Deutschland |
| untertitel | 58, 52, 181 |  | immer | Tschu-tschu, und weiter geht’s! | Tschu-tschu, und weiter geht’s! |

### Seite 2: Zuhause in {wohnort}

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-02-start.svg) | ![Ende](deutschlandreise/seite-02-ende.svg) |

- **Hintergrund:** Kinderzimmer am Morgen (bg_zimmer)
- **Animation (Start → Ende):** Die Landkarte wandert aus der Hand in den Rucksack. Das Haustier kommt angelaufen.
- **Ton:** Reißverschluss, Hecheln oder Laut des Haustiers

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` |  | 1 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x104 y202 s0.44 | x104 y202 s0.44 | Avatar · kind |  |
| rucksack | `rucksack` |  | 2 | x162 y203 s1.25 | x162 y203 s1.25 | Farbe · Rucksack ({farbe}) |  |
| karte | `kartenrolle` |  | 2.1 | x124 y150 s1.3 r-20° | x162 y170 s0.8 r60° o0 |  |  |
| haustier | `haustier` |  | 3 | x262 y204 | x212 y204 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 175 |  | immer | Das ist {kind.name}. {kind.Er_sie} wohnt in {wohnort}. Heute packt {kind.er_sie} {kind.seinen_ihren} Rucksack, denn es geht auf große Reise! | Das ist {kind.name}, aber alle nennen {kind.ihn_sie} {kind.spitzname}. {kind.Er_sie} wohnt in {wohnort}. Heute packt {kind.er_sie} {kind.seinen_ihren} Rucksack: eine Brotdose, eine Taschenlampe und das Wichtigste von allem – die Landkarte! |
| blase | 10, 92, 80, 28 | kind → (96, 138) | ende | Komm mit, {haustier.name}! Wir reisen durch ganz Deutschland! | Komm mit, {haustier.name}! Wir reisen durch ganz Deutschland! |

### Seite 3: Die Reiseroute

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-03-start.svg) | ![Ende](deutschlandreise/seite-03-ende.svg) |

- **Hintergrund:** Deutschlandkarte (bg_karte): Papier, Nord- und Ostsee, Umriss, Kompass
- **Animation (Start → Ende):** Der kleine Zug fährt vom Wohnort bis zur Nordsee. Im Video kann diese Karte vor jeder Station kurz wiederkommen und den Zug ein Stück weiterfahren lassen.
- **Ton:** Zug-Rhythmus, Refrain gesungen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_karte` |  | 0 | – | – |  |  |
| route | `route` |  | 1 | – | – | Bild · Wohnort-Markierung |  |
| icon_nordsee | `ortsicon` | `{"icon":"leuchtturm"}` | 2 | geo:nordsee dx-8 dy-3 | geo:nordsee dx-8 dy-3 |  |  |
| icon_hamburg | `ortsicon` | `{"icon":"schiff"}` | 2 | geo:hamburg dx14 dy-3 | geo:hamburg dx14 dy-3 |  |  |
| icon_koeln | `ortsicon` | `{"icon":"dom"}` | 2 | geo:koeln dx-10 dy-3 | geo:koeln dx-10 dy-3 |  |  |
| icon_schloss | `ortsicon` | `{"icon":"schloss"}` | 2 | geo:schloss dx12 dy-3 | geo:schloss dx12 dy-3 |  |  |
| minizug | `zug` |  | 3 | geo:$wohnort dy-1 s0.32 | geo:nordsee dy-1 s0.32 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 10, 16, 82 |  | immer | Auf der Karte zeigt {kind.name} die Reise: erst ans Meer, dann in große Städte und zum Schluss in die Berge. Tschu-tschu, und weiter geht’s! | {kind.name} breitet die Karte aus. Der rote Weg führt von {wohnort} hoch in den Norden ans Meer, dann nach Hamburg und Köln und ganz zum Schluss in die Berge im Süden. Tschu-tschu, und weiter geht’s! |

### Seite 4: Am Meer

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-04-start.svg) | ![Ende](deutschlandreise/seite-04-ende.svg) |

- **Hintergrund:** Nordseeküste (bg_kueste): Himmel, Meer mit Wellen, Strand, Dünengras
- **Animation (Start → Ende):** Das Haustier rennt am Strand entlang, das Boot treibt weiter, die Möwen fliegen. Am Ende erscheint der Stempel „Leuchtturm“.
- **Ton:** Meeresrauschen, Möwen, Laut des Haustiers

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueste` |  | 0 | – | – |  |  |
| boot | `boot` |  | 1 | x70 y122 s0.8 | x110 y122 s0.8 |  |  |
| moewen | `moewen` |  | 1 | x130 y52 | x168 y40 |  |  |
| leuchtturm | `leuchtturm` |  | 1 | x228 y176 s0.95 | x228 y176 s0.95 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2 | x110 y200 s0.44 | x110 y200 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 3 | x28 y203 | x158 y203 | Bild · haustier.{tier} |  |
| stempel | `stempel` | `{"icon":"leuchtturm"}` | 4 | x272 y26 s0.2 o0 | x272 y26 s1.3 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Ganz oben im Norden rauscht das Meer. Der rot-weiße Leuchtturm ist so hoch, dass {kind.name} staunt. | Ganz oben im Norden rauscht die Nordsee. Der Wind riecht nach Salz, und die Möwen kreischen. Der rot-weiße Leuchtturm ist so hoch, dass {kind.name} den Kopf ganz weit in den Nacken legen muss. |
| blase | 150, 136, 46, 15 | haustier → (172, 180) | ende | {haustier.laut} | {haustier.laut} |
| wissen | 12, 66, 100 |  | immer, nur 6–8 | – | Jeder Leuchtturm blinkt in seinem eigenen Rhythmus. So wissen Seeleute nachts genau, wo sie sind. |

### Seite 5: Im Hamburger Hafen

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-05-start.svg) | ![Ende](deutschlandreise/seite-05-ende.svg) |

- **Hintergrund:** Hafen (bg_hafen): Kräne, Container, Wasser, Kai
- **Animation (Start → Ende):** Das Containerschiff fährt von rechts ins Bild. Am Ende: „Tuuut!“ und der Stempel „Schiff“.
- **Ton:** Schiffshorn, Hafenlärm

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_hafen` |  | 0 | – | – |  |  |
| schiff | `schiff` |  | 1 | x390 y152 s1.2 | x190 y152 s1.2 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x66 y200 s0.44 | x66 y200 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 2 | x102 y202 | x102 y202 | Bild · haustier.{tier} |  |
| stempel | `stempel` | `{"icon":"schiff"}` | 4 | x272 y26 s0.2 o0 | x272 y26 s1.3 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | In Hamburg sind die Schiffe so groß wie Häuser. Das Schiff ruft: Tuuut! Und {kind.name} winkt dem Kapitän. | Weiter geht es nach Hamburg. Im Hafen stapeln riesige Kräne bunte Container auf die Schiffe. Ein Schiff, so groß wie ein Hochhaus, fährt ganz langsam vorbei. {kind.name} winkt dem Kapitän, und das Schiff antwortet: Tuuut! |
| blase | 206, 56, 46, 15 | schiff → (236, 100) | ende | Tuuut! | Tuuut! |
| wissen | 12, 68, 100 |  | immer, nur 6–8 | – | Die größten Containerschiffe sind fast so lang wie vier Fußballfelder hintereinander. |

### Seite 6: Der Dom in Köln

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-06-start.svg) | ![Ende](deutschlandreise/seite-06-ende.svg) |

- **Hintergrund:** Stadtplatz (bg_platz): bunte Häuser, Pflaster
- **Animation (Start → Ende):** Die Kamera neigt sich nach oben: Der Dom wird größer und rutscht nach unten. Das Kind staunt. Am Ende kommt der Stempel „Dom“.
- **Ton:** Glockenläuten

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| dom | `dom` |  | 1 | x182 y188 s0.95 | x182 y206 s1.08 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x76 y202 s0.44 | x76 y202 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 2 | x110 y204 | x110 y204 | Bild · haustier.{tier} |  |
| stempel | `stempel` | `{"icon":"dom"}` | 4 | x272 y26 s0.2 o0 | x272 y26 s1.3 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 124 |  | immer | In Köln steht ein riesiger Dom mit zwei spitzen Türmen. {kind.name} und {haustier.name} staunen. | In Köln steht der Dom. Seine zwei Türme sind so hoch, dass sie fast die Wolken kitzeln. {kind.name} zählt die Fenster und kommt durcheinander – es sind einfach zu viele! |
| wissen | 222, 56, 68 |  | immer, nur 6–8 | – | Am Kölner Dom wurde über 600 Jahre lang gebaut – mit einer sehr langen Pause dazwischen. |

### Seite 7: Berge und Schloss

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-07-start.svg) | ![Ende](deutschlandreise/seite-07-ende.svg) |

- **Hintergrund:** Alpen (bg_alpen): Berge mit Schnee, Hügel, Blumenwiese
- **Animation (Start → Ende):** Kind und Haustier springen hoch. Am Ende kommt der Stempel „Schloss“.
- **Ton:** Kuhglocken, Jodler-Motiv im Lied

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_alpen` |  | 0 | – | – |  |  |
| schloss | `schloss` |  | 1 | x222 y136 | x222 y136 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x92 y202 s0.44 | x92 y184 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 2 | x132 y204 | x138 y190 | Bild · haustier.{tier} |  |
| stempel | `stempel` | `{"icon":"schloss"}` | 4 | x272 y26 s0.2 o0 | x272 y26 s1.3 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Im Süden warten hohe Berge. Oben auf dem Felsen steht ein Schloss wie im Märchen. {kind.name} hüpft vor Freude. | Ganz im Süden ragen die Berge in den Himmel, auf ihren Spitzen liegt sogar im Sommer Schnee. Oben auf einem Felsen steht ein Schloss wie aus einem Märchen. {kind.name} hüpft vor Freude über die Blumenwiese. |
| wissen | 12, 70, 96 |  | immer, nur 6–8 | – | Die Zugspitze ist der höchste Berg Deutschlands. Sie ist fast 3000 Meter hoch. |

### Seite 8: Heimfahrt in der Nacht

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-08-start.svg) | ![Ende](deutschlandreise/seite-08-ende.svg) |

- **Hintergrund:** Landschaft bei Nacht (bg_land, Nachtfarben), Sterne, Mond
- **Animation (Start → Ende):** Der Zug fährt von rechts nach links durch die Nacht (gespiegelt), die Sterne funkeln.
- **Ton:** Gleichmäßiges Rattern, ruhige Musik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` | `{"nacht":true}` | 0 | – | – |  |  |
| sterne | `sterne` |  | 0.5 | – | – |  |  |
| mond | `mond` |  | 0.6 | x246 y42 s1.2 | x246 y42 s1.2 |  |  |
| zug | `zug` (gespiegelt) |  | 1 | x360 y179 s1.3 | x120 y179 s1.3 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 170 |  | immer | Tschu-tschu, jetzt geht es zurück nach {wohnort}. Draußen funkeln die Sterne. {haustier.name} schläft schon. | Tschu-tschu – der Zug fährt durch die Nacht zurück nach {wohnort}. Draußen funkeln die Sterne über den dunklen Hügeln. {haustier.name} hat sich schon zusammengerollt und schnarcht leise. |

### Seite 9: Der Reisepass

| Startbild | Endbild |
|---|---|
| ![Start](deutschlandreise/seite-09-start.svg) | ![Ende](deutschlandreise/seite-09-ende.svg) |

- **Hintergrund:** Kinderzimmer bei Nacht (bg_zimmer + Nachtfilter), Reisepass als helle Einblendung
- **Animation (Start → Ende):** Die vier Stempel fliegen von oben in den Reisepass, nacheinander oder gleichzeitig.
- **Ton:** „Klack“ pro Stempel, Spieluhr

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| bett | `bett` |  | 1 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| kind | `kind` | `{"arms":"down","expr":"tired"}` | 2 | x86 y174 s0.42 | x86 y174 s0.42 | Avatar · kind |  |
| decke | `decke` | `{"f":"$farbe"}` | 3 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| haustier | `haustier` | `{"schlaf":true}` | 3 | x160 y204 s0.9 | x160 y204 s0.9 | Bild · haustier.{tier} |  |
| nachtfilter | `nachtfilter` |  | 3.5 | – | – |  |  |
| reisepass | `reisepass` |  | 4 | x226 y146 s1.2 | x226 y146 s1.2 |  |  |
| stempel_leuchtturm | `stempel` | `{"icon":"leuchtturm"}` | 4.1 | x150 y-20 s0.5 o0 | x239.2 y131.6 s0.75 |  |  |
| stempel_schiff | `stempel` | `{"icon":"schiff"}` | 4.1 | x170 y-20 s0.5 o0 | x263.2 y131.6 s0.75 |  |  |
| stempel_dom | `stempel` | `{"icon":"dom"}` | 4.1 | x190 y-20 s0.5 o0 | x239.2 y160.4 s0.75 |  |  |
| stempel_schloss | `stempel` | `{"icon":"schloss"}` | 4.1 | x210 y-20 s0.5 o0 | x263.2 y160.4 s0.75 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 160 |  | immer | Zu Hause klebt {kind.name} alle Stempel in {kind.seinen_ihren} Reisepass. Dann schläft {kind.er_sie} ein. Gute Nacht! | Zu Hause klebt {kind.name} alle vier Stempel in {kind.seinen_ihren} Reisepass: Leuchtturm, Schiff, Dom und Schloss. Welcher Ort war am schönsten? Mit diesem Gedanken schläft {kind.er_sie} ein. Gute Nacht! |
