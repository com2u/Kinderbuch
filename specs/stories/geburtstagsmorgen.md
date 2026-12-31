# Geschichte: Der große Geburtstagsmorgen

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `geburtstagsmorgen` |
| Anlass | Geburtstag |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Heute ist {kind.name_gen} Geburtstag! |
| Erzählform | Er/Sie-Form im Präsens, kurze Sätze; direkte Rede nur in Sprechblasen; Refrain auf Seite 2 und 8 |
| Musik | Fröhlicher Geburtstagssong (vorproduziert); Seite 8 ruhige Spieluhr-Variante |

### Besetzung

- kind: Pflicht (Avatar B/A)
- eltern: Mama, Papa oder beide (Avatar)
- geschwister: optional, 0–1 (Avatar)
- haustier: Standard Hund; austauschbar (Katalog) oder KI-Grafik
- freund1, freund2: Gäste (Avatar)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname}, {kind.name_gen}, {kind.alter}`
- `{kind.er_sie}, {kind.ihn_sie}, {kind.ihm_ihr}, {kind.seinen_ihren} … (Großschreibung: {kind.Er_sie})`
- `{eltern.wer} + Mehrzahl {eltern?strahlen|strahlt}`
- `{geschenk.ein}`
- `{haustier.name}, {haustier.laut}`
- `{freund1.name}, {freund2.name}`

### Bild-Platzhalter

- kuchen.kerzen-{alter}: eigene Grafik je Alter 2–12
- geschenkinhalt.{wunschgeschenk}: Fahrrad, Teddy, Dino, Buch
- haustier.{art}: Hund (Standard), Katze, Hase, Meerschweinchen, Wellensittich, KI-Tier
- Lieblingsfarbe: Pyjama, Ballons, Girlande, Geschenkpapier, Rucksack

## Seiten

### Seite 1: Titel

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-01-start.svg) | ![Ende](geburtstagsmorgen/seite-01-ende.svg) |

- **Hintergrund:** Partyraum (bg_titel): hellblaue Wand, Konfetti, rosa Boden
- **Animation (Start → Ende):** Ballons steigen von unten ins Bild; der Titel steht von Anfang an.
- **Ton:** Musik-Intro

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_titel` |  | 0 | – | – |  |  |
| girlande | `girlande` | `{"w":230,"sag":10,"k":13}` | 1 | x148 y4 | x148 y4 | Farbe · Girlande ({farbe}) |  |
| ballon1 | `ballon` | `{"f":"#e63946"}` | 1 | x36 y250 | x36 y150 |  |  |
| ballon2 | `ballon` | `{"f":"$farbe"}` | 1 | x58 y270 | x58 y138 | Farbe · Ballon ({farbe}) |  |
| ballon3 | `ballon` | `{"f":"#ffc300"}` | 1 | x254 y262 | x254 y142 |  |  |
| ballon4 | `ballon` | `{"f":"#9b5de5"}` | 1 | x232 y280 | x232 y156 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 3 | x118 y198 s0.46 | x118 y198 s0.46 | Avatar · kind |  |
| haustier | `haustier` |  | 3 | x160 y199 s1.1 | x160 y199 s1.1 | Bild · haustier.{tier} |  |
| kuchen | `kuchen` | `{"n":"$alter"}` | 3 | x212 y197 s1.25 | x212 y197 s1.25 | Bild · kuchen.kerzen-{alter} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| titel | 28, 24, 241 |  | immer | Der große Geburtstagsmorgen | Der große Geburtstagsmorgen |
| untertitel | 68, 56, 161 |  | immer | Eine Geschichte für {kind.name} | Eine Geschichte für {kind.name} |

### Seite 2: Aufwachen

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-02-start.svg) | ![Ende](geburtstagsmorgen/seite-02-ende.svg) |

- **Hintergrund:** Kinderzimmer am Morgen (bg_zimmer) mit Fenster, Regal, Bild
- **Animation (Start → Ende):** Die Sonne steigt im Fenster auf. Das Kind wechselt von „verschlafen“ zu „hellwach mit Armen oben“ (Überblendung zweier Posen). Die Sprechblase erscheint am Ende.
- **Ton:** Vogelzwitschern, leise Musik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` |  | 1 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| sonne | `sonne` |  | 1.1 | x214 y104 s0.42 | x234 y80 s0.42 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| bett | `bett` |  | 1 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| kind_muede | `kind` | `{"arms":"down","expr":"tired"}` | 2 | x86 y174 s0.42 | x86 y174 s0.42 o0 | Avatar · kind (verschlafen) |  |
| kind_wach | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x86 y174 s0.42 o0 | x86 y174 s0.42 |  |  |
| decke | `decke` | `{"f":"$farbe"}` | 3 | x110 y192 s1.15 | x110 y192 s1.15 | Farbe · Bettdecke ({farbe}) |  |
| haustier | `haustier` | `{"schlaf":true}` | 3 | x205 y201 | x205 y201 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Die Sonne kitzelt {kind.name} an der Nase. {kind.Er_sie} reibt sich die Augen – und dann fällt es {kind.ihm_ihr} ein: Heute ist {kind.name_gen} Geburtstag! | Die ersten Sonnenstrahlen kitzeln {kind.name} an der Nase. Draußen zwitschern die Vögel. Plötzlich ist {kind.er_sie} hellwach: Heute ist {kind.name_gen} Geburtstag! {kind.Er_sie} wird {kind.alter} Jahre alt. |
| blase | 16, 84, 52, 15 | kind → (78, 116) | ende | Juhu! | Juhu! |

### Seite 3: Psst!

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-03-start.svg) | ![Ende](geburtstagsmorgen/seite-03-ende.svg) |

- **Hintergrund:** Flur (bg_flur) mit Bildern, Küchentür rechts (Lichtspalt unten)
- **Animation (Start → Ende):** Das Kind schleicht von links zur Küchentür, das Haustier tapst hinterher.
- **Ton:** Tapsende Schritte, Flüstern hinter der Tür

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_flur` |  | 0 | – | – |  |  |
| tuer | `tuer` |  | 1 | x228 y178 s1.3 | x228 y178 s1.3 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 3 | x46 y198 s0.42 | x150 y196 s0.42 | Avatar · kind |  |
| haustier | `haustier` |  | 3 | x-10 y201 | x100 y201 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 160 |  | immer | Leise, leise schleicht {kind.name} zur Küche. {haustier.name} tapst hinterher. Hinter der Tür flüstert jemand … | Auf Zehenspitzen schleicht {kind.name} durch den Flur, und {haustier.name} tapst leise hinterher. Hinter der Küchentür raschelt Papier, und jemand flüstert. Was ist da nur los? |
| blase | 194, 52, 94, 22 | eltern (hinter der Tür) → (222, 96) | immer | Psst! Gleich wacht {kind.spitzname} auf! | Psst! Gleich wacht {kind.spitzname} auf! |

### Seite 4: Überraschung!

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-04-start.svg) | ![Ende](geburtstagsmorgen/seite-04-ende.svg) |

- **Hintergrund:** Küche (bg_kueche) mit Fliesen, Schränken, Lampe
- **Animation (Start → Ende):** Das Kind kommt von links herein. Eltern und Geschwister stehen schon da. Die Sprechblase „Überraschung!“ erscheint am Ende.
- **Ton:** „Überraschung!“ (Stimmen), Musik setzt ein

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueche` |  | 0 | – | – |  |  |
| girlande | `girlande` | `{"w":200,"sag":8,"k":11}` | 1 | x150 y4 | x150 y4 | Farbe · Girlande ({farbe}) |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"up","expr":"happy"}` | 1.5 | x232 y200 s0.62 | x232 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"wave","expr":"happy"}` | 1.5 | x268 y200 s0.62 | x268 y200 s0.62 | Avatar · papa | papa |
| tisch | `tisch` |  | 2 | x170 y198 s1.1 | x170 y198 s1.1 |  |  |
| kuchen | `kuchen` | `{"n":"$alter"}` | 3 | x150 y154 | x150 y154 | Bild · kuchen.kerzen-{alter} |  |
| geschenk | `geschenk` |  | 3 | x204 y154 s0.9 | x204 y154 s0.9 | Farbe · Geschenkpapier ({farbe}) |  |
| deckel | `deckel` |  | 3.1 | x204 y134.2 s0.9 | x204 y134.2 s0.9 |  |  |
| geschwister | `geschwister` | `{"arms":"up","expr":"happy"}` | 3 | x100 y203 s0.38 | x100 y203 s0.38 | Avatar · geschwister | geschwister |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 3 | x-25 y202 s0.42 | x62 y202 s0.42 | Avatar · kind |  |
| haustier | `haustier` |  | 3 | x-60 y205 s0.9 | x22 y205 s0.9 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 14, 122 |  | immer | Die Tür geht auf. Auf dem Tisch steht ein Kuchen mit {kind.alter} Kerzen! {eltern.wer} {eltern?strahlen\|strahlt} über das ganze Gesicht. | Die Tür schwingt auf, und {kind.name} bleibt der Mund offen stehen. Bunte Fähnchen hängen an der Decke, und auf dem Tisch steht ein Kuchen mit {kind.alter} brennenden Kerzen. {eltern.wer} {eltern?strahlen\|strahlt} über das ganze Gesicht. |
| blase | 196, 62, 96, 24 | eltern → (240, 108) | ende | Überraschung! Alles Gute zum Geburtstag, {kind.spitzname}! | Überraschung! Alles Gute zum Geburtstag, {kind.spitzname}! |
| wissen | 12, 98, 96 |  | immer, nur 6–8 | – | In Italien zupft man dem Geburtstagskind zum Spaß am Ohrläppchen – einmal für jedes Lebensjahr. |

### Seite 5: Wünschen und Pusten

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-05-start.svg) | ![Ende](geburtstagsmorgen/seite-05-ende.svg) |

- **Hintergrund:** Nahaufnahme Küche: Wand (bg_kueche) und Tischplatte im Vordergrund
- **Animation (Start → Ende):** Die Kamera ist nah. Start: Kerzen brennen. Ende: Kerzen sind aus, kleine Rauchfähnchen (Überblendung zweier Kuchen-Varianten).
- **Ton:** „Fffffuuuh!“, danach Applaus

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueche` |  | 0 | – | – |  |  |
| kind | `kind` | `{"arms":"down","expr":"blow"}` | 1 | x150 y250 s1.25 | x150 y250 s1.25 | Avatar · kind (Nahaufnahme) |  |
| tischplatte | `tischnah` |  | 1.5 | – | – |  |  |
| kuchen_an | `kuchen` | `{"n":"$alter","flammen":true}` | 2 | x150 y205 s2 | x150 y205 s2 o0 | Bild · kuchen.kerzen-{alter} |  |
| kuchen_aus | `kuchen` | `{"n":"$alter","flammen":false}` | 2 | x150 y205 s2 o0 | x150 y205 s2 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 10, 12, 96 |  | immer | {kind.name} macht die Augen zu und wünscht sich etwas. Dann pustet {kind.er_sie}: Fffffuuuh! Alle Kerzen sind aus! | {kind.name} macht die Augen ganz fest zu und denkt sich einen geheimen Wunsch aus. Dann holt {kind.er_sie} tief Luft und pustet – fffffuuuh! – alle {kind.alter} Kerzen auf einmal aus. |
| wissen | 197, 12, 90 |  | immer, nur 6–8 | – | Man sagt: Wer alle Kerzen mit einem Atemzug auspustet, dessen Wunsch geht in Erfüllung. Verraten darf man ihn aber nicht! |

### Seite 6: Das Geschenk

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-06-start.svg) | ![Ende](geburtstagsmorgen/seite-06-ende.svg) |

- **Hintergrund:** Wohnzimmer (bg_wohnzimmer) mit Sofa und Fenster
- **Animation (Start → Ende):** Der Deckel fliegt nach oben rechts und dreht sich. Das Wunschgeschenk wächst aus dem Paket. Das Haustier springt hoch.
- **Ton:** „Plopp!“, Jubel, Bellen (je nach Haustier)

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wohnzimmer` |  | 0 | – | – |  |  |
| geschwister | `geschwister` | `{"arms":"wave"}` | 2 | x108 y202 s0.38 | x108 y202 s0.38 | Avatar · geschwister | geschwister |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x70 y202 s0.44 | x70 y202 s0.44 | Avatar · kind |  |
| inhalt | `geschenkinhalt` |  | 2.5 | x150 y190 s0.6 o0 | x150 y160 s1.7 | Bild · geschenk.{geschenk} |  |
| geschenk | `geschenk` |  | 3 | x150 y196 s1.6 | x150 y196 s1.6 | Farbe · Geschenkpapier ({farbe}) |  |
| deckel | `deckel` |  | 3.1 | x150 y160.8 s1.6 | x212 y112 s1.6 r32° |  |  |
| haustier | `haustier` |  | 3 | x242 y203 | x242 y184 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 110, 12, 178 |  | immer | Da liegt ja noch ein Paket! {kind.name} zieht an der Schleife … und heraus kommt {geschenk.ein}! | Neben dem Sofa wartet ein großes Paket mit einer goldenen Schleife. {kind.name} zieht vorsichtig daran, der Deckel springt auf – und heraus kommt {geschenk.ein}! {haustier.name} hüpft vor Aufregung im Kreis. |
| blase | 8, 66, 82, 24 | kind → (66, 124) | ende | Genau das habe ich mir gewünscht! | Genau das habe ich mir gewünscht! |

### Seite 7: Die Gäste kommen

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-07-start.svg) | ![Ende](geburtstagsmorgen/seite-07-ende.svg) |

- **Hintergrund:** Wohnzimmer (bg_wohnzimmer), Haustür offen rechts
- **Animation (Start → Ende):** Die Freunde kommen durch die Tür. Sie starten klein und hinten und werden beim Hereinlaufen größer.
- **Ton:** Türklingel „Ding-dong!“, Kinderlachen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wohnzimmer` |  | 0 | – | – |  |  |
| tuer | `tuer` | `{"offen":true}` | 1 | x236 y186 s1.25 | x236 y186 s1.25 |  |  |
| girlande | `girlande` | `{"w":180,"sag":8,"k":11}` | 1 | x118 y4 | x118 y4 | Farbe · Girlande ({farbe}) |  |
| ballon1 | `ballon` | `{"f":"#e63946"}` | 1 | x32 y150 | x32 y150 |  |  |
| ballon2 | `ballon` | `{"f":"$farbe"}` | 1 | x50 y140 | x50 y140 |  |  |
| freund1 | `freund` | `{"v":1,"arms":"wave"}` | 1.5 | x236 y184 s0.28 o0 | x196 y203 s0.42 | Avatar · freund1 |  |
| freund2 | `freund` | `{"v":2,"arms":"up","expr":"wow"}` | 1.6 | x240 y184 s0.26 o0 | x156 y203 s0.42 | Avatar · freund2 |  |
| geschwister | `geschwister` | `{"arms":"up"}` | 2 | x118 y204 s0.38 | x118 y204 s0.38 | Avatar · geschwister | geschwister |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x88 y203 s0.44 | x88 y203 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 3 | x36 y206 s0.9 | x36 y206 s0.9 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 20, 150 |  | immer | Ding-dong! {freund1.name} und {freund2.name} kommen zur Feier. Jetzt wird gespielt, gelacht und Kuchen gegessen. | Ding-dong! Es klingelt an der Tür. {freund1.name} und {freund2.name} kommen zur Geburtstagsfeier. Den ganzen Nachmittag wird gespielt, gelacht, getanzt und natürlich Kuchen gegessen. |
| blase | 184, 30, 84, 18 | freund1 + freund2 → (186, 126) | ende | Hurra, {kind.spitzname}! | Hurra, {kind.spitzname}! |

### Seite 8: Gute Nacht

| Startbild | Endbild |
|---|---|
| ![Start](geburtstagsmorgen/seite-08-start.svg) | ![Ende](geburtstagsmorgen/seite-08-ende.svg) |

- **Hintergrund:** Kinderzimmer am Abend (bg_zimmer + Nachtfilter), Mond im Fenster
- **Animation (Start → Ende):** Der Mond steigt im Fenster auf, das Zimmer wird dunkler (Nachtfilter blendet ein).
- **Ton:** Spieluhr-Version des Geburtstagslieds, leiser werdend

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` | `{"nacht":true}` | 1 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| bett | `bett` |  | 1 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| kind | `kind` | `{"arms":"down","expr":"tired"}` | 2 | x86 y174 s0.42 | x86 y174 s0.42 | Avatar · kind |  |
| decke | `decke` | `{"f":"$farbe"}` | 3 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| inhalt | `geschenkinhalt` |  | 3 | x186 y203 | x186 y203 | Bild · geschenk.{geschenk} |  |
| haustier | `haustier` | `{"schlaf":true}` | 3 | x244 y204 | x244 y204 | Bild · haustier.{tier} |  |
| nachtfilter | `nachtfilter` |  | 3.5 | o0.3 | – |  |  |
| mond | `mond` |  | 3.6 | x214 y106 s0.6 | x236 y80 s0.6 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Am Abend liegt {kind.name} müde im Bett. Was für ein schöner Tag! Leise flüstert {kind.er_sie}: Heute war {kind.name_gen} Geburtstag. | Am Abend kuschelt sich {kind.name} müde in die Decke. Draußen geht der Mond auf. Was für ein wunderschöner Tag! Bevor {kind.er_sie} einschläft, flüstert {kind.er_sie} leise: Heute war {kind.name_gen} Geburtstag. Gute Nacht! |
