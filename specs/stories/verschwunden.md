# Geschichte: {haustier.name} ist verschwunden!

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `verschwunden` |
| Anlass | Spielen und Entdecken, Mut machen |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Wo steckt {haustier.name} nur? |
| Erzählform | Er/Sie-Form im Präsens; Suchen und Finden, Refrain als Sprechblase; gutes Ende ohne Schreck |
| Musik | Neugierige Pizzicato-Melodie, bei Seite 7 weich und warm |

### Besetzung

- kind: Pflicht (Avatar B/A)
- haustier: Pflicht, Standard Hund
- eltern: optional (Avatar)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`
- `{haustier.name}, {haustier.der_die}, {haustier.art}`
- `{eltern.wer}`

### Bild-Platzhalter

- **tier**: hund | katze | hase … → Haustier auf allen Seiten, Spuren bleiben Pfotenspuren
- Lieblingsfarbe: Ball

## Seiten

### Seite 1: Der leere Napf

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-01-start.svg) | ![Ende](verschwunden/seite-01-ende.svg) |

- **Hintergrund:** Zimmer (bg_zimmer), leerer Napf am Boden
- **Animation (Start → Ende):** Das Kind kommt ins Zimmer und schaut sich um.
- **Ton:** Stille, ein einsames Ticken

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| napf | `napf` | `{"voll":false}` | 1.5 | x210 y200 s1.2 | x210 y200 s1.2 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x40 y200 s0.44 | x104 y200 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Heute Morgen ist der Napf von {haustier.name} noch ganz leer. Und {haustier.name} ist gar nicht da! | Heute Morgen wartet {kind.name} auf {haustier.name}. Sonst wartet {haustier.name} schon an der Tür. Aber der Napf ist leer, und im ganzen Zimmer rührt sich nichts. |
| blase | 150, 70, 92, 20 | kind → (118, 150) | ende | {haustier.name}? Wo steckst du? | {haustier.name}? Wo steckst du? |

### Seite 2: Spuren im Flur

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-02-start.svg) | ![Ende](verschwunden/seite-02-ende.svg) |

- **Hintergrund:** Flur (bg_flur), Pfotenspuren zur Tür
- **Animation (Start → Ende):** Das Kind folgt den Spuren mit der Lupe zur Haustür.
- **Ton:** Tapsende Schritte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_flur` |  | 0 | – | – |  |  |
| spur | `pfotenspur` | `{"n":7,"d":17}` | 1.5 | x70 y198 | x70 y198 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2 | x60 y198 s0.42 | x150 y198 s0.42 | Avatar · kind |  |
| lupe | `lupe` |  | 2.1 | x76 y178 s0.7 | x166 y178 s0.7 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 160 |  | immer | Da! Kleine Pfotenspuren! {kind.name} holt die Lupe und folgt ihnen durch den Flur. | Im Flur entdeckt {kind.name} kleine Pfotenspuren. {kind.Er_sie} holt die Lupe und folgt ihnen Schritt für Schritt – bis zur Haustür, die einen Spalt offen steht. |
| blase | 196, 46, 86, 18 | kind → (176, 86) | ende | Hier lang! | Hier lang! |

### Seite 3: Im Park

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-03-start.svg) | ![Ende](verschwunden/seite-03-ende.svg) |

- **Hintergrund:** Park (bg_park), Pfotenspuren im Gras
- **Animation (Start → Ende):** Ein Schmetterling flattert vorbei, das Kind sucht weiter.
- **Ton:** Vogelgezwitscher

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| spur | `pfotenspur` | `{"n":5,"d":19}` | 1.5 | x150 y204 | x150 y204 |  |  |
| ball | `ball` |  | 1.6 | x262 y200 | x262 y200 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x56 y203 s0.44 | x116 y203 s0.44 | Avatar · kind |  |
| schmetterling | `schmetterling` |  | 3 | x60 y110 s0.8 | x130 y92 s0.8 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Spuren führen in den Park. Ein Schmetterling flattert vorbei. Aber wo ist {haustier.name}? | Die Spuren führen bis in den Park. Ein Schmetterling tanzt an {kind.name} vorbei, doch von {haustier.name} gibt es nur diese Spuren im Gras. Neben dem Weg liegt ein roter Ball. |

### Seite 4: Beim Bäcker

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-04-start.svg) | ![Ende](verschwunden/seite-04-ende.svg) |

- **Hintergrund:** Platz (bg_platz), Bäcker vor den Häusern
- **Animation (Start → Ende):** Das Kind läuft zum Bäcker, der Bäcker zeigt Richtung Park.
- **Ton:** Laden-Glöckchen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| baecker | `baecker` | `{"arms":"wave","expr":"happy"}` | 2 | x214 y200 s0.46 | x214 y200 s0.46 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.1 | x40 y203 s0.44 | x130 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Vor der Bäckerei fragt {kind.name} den Bäcker. „Ja, {haustier.name} war hier!“, ruft er. | Vor der Bäckerei steht der Bäcker. „Hast du {haustier.name} gesehen?“, fragt {kind.name}. „Aber ja!“, sagt er. „{haustier.name} hat an meinem Brötchenkorb geschnuppert und ist dann zum Hügel dort hinten gelaufen.“ |
| blase | 176, 60, 100, 20 | bäcker → (212, 118) | ende | {haustier.name} lief zum Hügel! | {haustier.name} lief zum Hügel! |

### Seite 5: Zur Höhle

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-05-start.svg) | ![Ende](verschwunden/seite-05-ende.svg) |

- **Hintergrund:** Park (bg_park), Hügel mit einer Höhle
- **Animation (Start → Ende):** Das Kind schleicht leise zur Höhle.
- **Ton:** Leises Rascheln, Flüstern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| hoehle | `hoehle` |  | 1 | x230 y200 s0.9 | x230 y200 s0.9 |  |  |
| spur | `pfotenspur` | `{"n":4,"d":17}` | 1.5 | x130 y198 | x130 y198 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x50 y203 s0.44 | x120 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Spuren enden vor einer kleinen Höhle. Es ist ganz still. Was ist da drin? | Die Spuren enden vor einer kleinen Höhle am Hügel. Drinnen ist es dunkel und ganz still. {kind.name} holt tief Luft und schleicht leise näher. |
| blase | 150, 60, 70, 16 | kind → (126, 160) | ende | Psst … | Psst … |

### Seite 6: Gefunden!

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-06-start.svg) | ![Ende](verschwunden/seite-06-ende.svg) |

- **Hintergrund:** Park (bg_park), Höhle mit schlafendem Haustier
- **Animation (Start → Ende):** Das Haustier liegt zusammengerollt in der Höhle, das Kind schaut hinein.
- **Ton:** Leises Schnarchen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| hoehle | `hoehle` |  | 1 | x200 y200 s1.3 | x200 y200 s1.3 |  |  |
| haustier | `haustier` | `{"schlaf":true}` | 1.4 | x200 y196 s0.8 | x200 y196 s0.8 | Bild · haustier.{tier} |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x96 y203 s0.46 | x96 y203 s0.46 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Da liegt {haustier.name}! Zusammengerollt und müde. Das war ein gemütliches Versteck. | Und da liegt {haustier.name}! Zusammengerollt wie ein Knäuel schläft {haustier.name} in der Höhle. Das viele Schnuppern und Rennen hat müde gemacht. |
| blase | 80, 76, 84, 18 | kind → (98, 134) | ende | Da bist du ja! | Da bist du ja! |

### Seite 7: Umarmung

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-07-start.svg) | ![Ende](verschwunden/seite-07-ende.svg) |

- **Hintergrund:** Park (bg_park), Kind und Haustier mit Ball
- **Animation (Start → Ende):** Das Haustier wacht auf und springt dem Kind entgegen.
- **Ton:** Freudiges Bellen/Miauen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| ball | `ball` |  | 1.6 | x240 y201 s1.1 | x240 y201 s1.1 |  |  |
| haustier | `haustier` |  | 2 | x240 y201 | x150 y201 | Bild · haustier.{tier} |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.1 | x96 y203 s0.46 | x96 y203 s0.46 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {haustier.name} wacht auf und springt los. Wie schön, dass {kind.name} den Ausreißer gefunden hat! | {haustier.name} blinzelt, streckt sich und springt {kind.name} entgegen. „Ich habe dich überall gesucht!“, lacht {kind.name}. Das Abenteuer war schön, aber nach Hause geht es jetzt doch am besten zusammen. |
| wissen | 192, 64, 96 |  | immer, nur 6–8 | – | Tiere haben eine feine Nase: Hunde riechen viel besser als Menschen. |

### Seite 8: Wieder zu Hause

| Startbild | Endbild |
|---|---|
| ![Start](verschwunden/seite-08-start.svg) | ![Ende](verschwunden/seite-08-ende.svg) |

- **Hintergrund:** Zimmer (bg_zimmer), voller Napf
- **Animation (Start → Ende):** Das Haustier frisst, das Kind lächelt.
- **Ton:** Knusperndes Fressen, Musik zum Ausklang

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| napf | `napf` | `{"voll":true}` | 1.5 | x210 y200 s1.2 | x210 y200 s1.2 |  |  |
| haustier | `haustier` |  | 2 | x180 y201 | x180 y201 | Bild · haustier.{tier} |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.1 | x96 y200 s0.44 | x96 y200 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Zu Hause ist der Napf wieder voll. Mmh! {haustier.name} hat großen Hunger. Und {kind.name} ist jetzt ein echter Spurensucher. | Zu Hause wartet der volle Napf. {haustier.name} lässt es sich schmecken, und {kind.name} schaut zufrieden zu. Morgen bleibt die Tür zu – und wenn nicht, weiß {kind.name} ja jetzt, wie man Spuren liest. |
