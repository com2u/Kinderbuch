# Geschichte: Picknick mit {freund1.name}

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `picknick` |
| Anlass | Freundschaft, Ausflug im Grünen |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Teilen macht doppelt satt. |
| Erzählform | Er/Sie-Form im Präsens; ruhiges Tempo; Schluss mit Abendstimmung |
| Musik | Leichte Gitarre, Vogelgezwitscher |

### Besetzung

- kind: Pflicht (Avatar B/A)
- freund1: Pflicht (Avatar)
- eltern: optional, packen den Korb

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`
- `{freund1.name}`
- `{eltern.wer}`

### Bild-Platzhalter

- Lieblingsfarbe: Drachen und Ball

## Seiten

### Seite 1: Wir packen den Korb

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-01-start.svg) | ![Ende](picknick/seite-01-ende.svg) |

- **Hintergrund:** Küche (bg_kueche) mit Picknickkorb
- **Animation (Start → Ende):** Apfel und Getränk wandern in den Korb.
- **Ton:** Raschelndes Papier

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueche` |  | 0 | – | – |  |  |
| korb | `picknickkorb` | `{"offen":true}` | 1.5 | x200 y200 s1.5 | x200 y200 s1.5 |  |  |
| apfel | `apfel` |  | 1.6 | x130 y160 s1.4 | x196 y176 s1.4 |  |  |
| getraenk | `getraenk` |  | 1.6 | x240 y200 s1.5 | x240 y200 s1.5 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x90 y200 s0.44 | x90 y200 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Heute gibt es ein Picknick! {kind.name} packt Äpfel und etwas zu trinken in den Korb. | Heute gibt es ein Picknick mit {freund1.name}! {kind.name} packt rote Äpfel und etwas zu trinken in den Korb. Nur das Wichtigste darf mit. |

### Seite 2: Ein Gast kommt

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-02-start.svg) | ![Ende](picknick/seite-02-ende.svg) |

- **Hintergrund:** Park (bg_park), Picknickdecke
- **Animation (Start → Ende):** {freund1.name} läuft von rechts heran und winkt.
- **Ton:** Fröhliches Rufen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| decke | `picknickdecke` |  | 1.4 | x110 y200 s1.5 | x110 y200 s1.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x60 y203 s0.44 | x60 y203 s0.44 | Avatar · kind |  |
| freund1 | `freund` | `{"v":1,"arms":"wave","expr":"happy"}` | 2.1 | x290 y203 s0.44 | x220 y203 s0.44 | Avatar · freund1 |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Park breitet {kind.name} die Decke aus. Da kommt schon {freund1.name} angelaufen! | Im Park breitet {kind.name} die bunte Decke auf der Wiese aus. Da kommt auch schon {freund1.name} angelaufen und winkt schon von Weitem. |
| blase | 178, 60, 90, 18 | freund1 → (222, 128) | ende | Hallo, {kind.spitzname}! | Hallo, {kind.spitzname}! |

### Seite 3: Mmh, lecker!

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-03-start.svg) | ![Ende](picknick/seite-03-ende.svg) |

- **Hintergrund:** Park (bg_park), Picknick auf der Decke
- **Animation (Start → Ende):** Die Kinder essen, der Korb steht offen.
- **Ton:** Knackiges Apfelbeißen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| decke | `picknickdecke` |  | 1.4 | x150 y200 s2 | x150 y200 s2 |  |  |
| korb | `picknickkorb` | `{"offen":true}` | 1.5 | x150 y182 s1.2 | x150 y182 s1.2 |  |  |
| apfel | `apfel` |  | 1.6 | x190 y190 s1.4 | x190 y190 s1.4 |  |  |
| getraenk | `getraenk` |  | 1.6 | x110 y190 s1.3 | x110 y190 s1.3 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2 | x60 y200 s0.42 | x60 y200 s0.42 | Avatar · kind |  |
| freund1 | `freund` (gespiegelt) | `{"v":1,"arms":"down","expr":"happy"}` | 2.1 | x240 y200 s0.42 | x240 y200 s0.42 | Avatar · freund1 |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Mmh, lecker! {kind.name} und {freund1.name} teilen sich alles: Äpfel, Brot und Saft. | Mmh, lecker! {kind.name} und {freund1.name} sitzen im Gras und teilen sich alles: die knackigen Äpfel, das Brot und den kalten Saft. Geteilt schmeckt es gleich noch besser. |

### Seite 4: Der kleine Dieb

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-04-start.svg) | ![Ende](picknick/seite-04-ende.svg) |

- **Hintergrund:** Park (bg_park), Ameise auf der Decke
- **Animation (Start → Ende):** Eine Ameise krabbelt über die Decke zum Apfel.
- **Ton:** Leises Krabbeln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| decke | `picknickdecke` |  | 1.4 | x150 y200 s2 | x150 y200 s2 |  |  |
| apfel | `apfel` |  | 1.6 | x190 y190 s1.4 | x190 y190 s1.4 |  |  |
| ameise | `ameise` |  | 1.7 | x90 y192 s1.6 | x176 y192 s1.6 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x50 y200 s0.42 | x50 y200 s0.42 | Avatar · kind |  |
| freund1 | `freund` (gespiegelt) | `{"v":1,"arms":"up","expr":"wow"}` | 2.1 | x250 y200 s0.42 | x250 y200 s0.42 | Avatar · freund1 |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Huch! Eine kleine Ameise krabbelt zum Apfel. „Sie darf ruhig probieren“, sagt {freund1.name}. | Huch! Eine kleine Ameise krabbelt über die Decke, genau auf den Apfel zu. „Lass sie ruhig probieren“, sagt {freund1.name}. „Wir haben ja genug.“ |
| wissen | 200, 14, 88 |  | immer, nur 6–8 | – | Ameisen können Dinge tragen, die viel schwerer sind als sie selbst – oft das Vielfache ihres Gewichts. |

### Seite 5: Der Drachen

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-05-start.svg) | ![Ende](picknick/seite-05-ende.svg) |

- **Hintergrund:** Park (bg_park), Drachen steigt in den Himmel
- **Animation (Start → Ende):** Der Drachen steigt von der Wiese in den Himmel.
- **Ton:** Wind, Flattern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| drachen | `drachen` |  | 3 | x150 y150 s0.8 | x190 y60 | Farbe · Drachen ({farbe}) |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x100 y203 s0.46 | x100 y203 s0.46 | Avatar · kind |  |
| freund1 | `freund` | `{"v":1,"arms":"wave","expr":"happy"}` | 2.1 | x150 y203 s0.44 | x150 y203 s0.44 | Avatar · freund1 |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Der Wind weht! {kind.name} lässt den Drachen steigen, und {freund1.name} jubelt. | Der Wind frischt auf. {kind.name} hält die Schnur fest und läuft los, und der Drachen steigt höher und höher. {freund1.name} jubelt: „Der fliegt am allerhöchsten!“ |

### Seite 6: Blumenwiese

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-06-start.svg) | ![Ende](picknick/seite-06-ende.svg) |

- **Hintergrund:** Park (bg_park), Blumen und Schmetterling
- **Animation (Start → Ende):** Der Schmetterling setzt sich auf eine Blume.
- **Ton:** Summen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| blume1 | `blume` | `{"f":"#f78fb3","h":30}` | 1.5 | x60 y200 s1.3 | x60 y200 s1.3 |  |  |
| blume2 | `blume` | `{"f":"#ffffff","h":24}` | 1.5 | x190 y198 s1.2 | x190 y198 s1.2 |  |  |
| blume3 | `blume` | `{"f":"#9b5de5","h":28}` | 1.5 | x250 y202 s1.3 | x250 y202 s1.3 |  |  |
| schmetterling | `schmetterling` |  | 3 | x120 y90 | x190 y160 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2 | x110 y203 s0.44 | x110 y203 s0.44 | Avatar · kind |  |
| freund1 | `freund` | `{"v":1,"arms":"down","expr":"wow"}` | 2.1 | x150 y203 s0.44 | x150 y203 s0.44 | Avatar · freund1 |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein Schmetterling setzt sich auf eine Blume. Leise, leise, damit er nicht wegfliegt! | Ein bunter Schmetterling setzt sich auf eine Blume. {kind.name} und {freund1.name} halten den Atem an und schauen ganz still zu. Hoffentlich bleibt er noch ein bisschen! |

### Seite 7: Ballspiel

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-07-start.svg) | ![Ende](picknick/seite-07-ende.svg) |

- **Hintergrund:** Park (bg_park), Ball fliegt zwischen den Kindern
- **Animation (Start → Ende):** Der Ball fliegt in einem Bogen hin und her.
- **Ton:** Lachen, Ball-Plopp

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| ball | `ball` | `{"f":"$farbe"}` | 3 | x90 y130 s1.3 | x215 y130 s1.3 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x60 y203 s0.46 | x60 y203 s0.46 | Avatar · kind |  |
| freund1 | `freund` (gespiegelt) | `{"v":1,"arms":"up","expr":"happy"}` | 2.1 | x240 y203 s0.44 | x240 y203 s0.44 | Avatar · freund1 |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 80, 12, 140 |  | immer | Nach dem Essen spielen die beiden Fangen mit dem Ball. Hin und her und hin und her! | Nach dem Essen spielen {kind.name} und {freund1.name} mit dem Ball. Er fliegt hin und her, mal hoch, mal flach – und fast nie fällt er ins Gras. |

### Seite 8: Abschied am Abend

| Startbild | Endbild |
|---|---|
| ![Start](picknick/seite-08-start.svg) | ![Ende](picknick/seite-08-ende.svg) |

- **Hintergrund:** Park (bg_park), Abendlicht
- **Animation (Start → Ende):** Die Kinder winken sich zum Abschied zu.
- **Ton:** Ruhige Musik, Grillen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| abend | `abendlicht` |  | 4 | – | – |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x100 y203 s0.46 | x100 y203 s0.46 | Avatar · kind |  |
| freund1 | `freund` (gespiegelt) | `{"v":1,"arms":"wave","expr":"happy"}` | 2.1 | x196 y203 s0.44 | x196 y203 s0.44 | Avatar · freund1 |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Die Sonne wird müde. Zeit zum Heimgehen! „Das machen wir wieder!“, sagt {freund1.name}. | Die Sonne steht schon tief, und alles ist in goldenes Licht getaucht. Zeit zum Heimgehen! „Das machen wir bald wieder“, sagt {freund1.name}. „Versprochen!“, ruft {kind.name} und winkt noch lange. |
