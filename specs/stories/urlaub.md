# Geschichte: Wir fahren in den Urlaub!

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `urlaub` |
| Anlass | Vor der Reise (Vorfreude), als Andenken danach |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Sind wir bald da? |
| Erzählform | Er/Sie-Form im Präsens; Refrain als Sprechblase des Kindes unterwegs; Schluss mit Umkehrung „Wann fahren wir wieder in den Urlaub?“ |
| Musik | Fröhliches Reiselied (vorproduziert), Fahrgeräusch je Verkehrsmittel; Seite 8 ruhige Version |

### Besetzung

- kind: Pflicht (Avatar B/A)
- eltern: Mama, Papa oder beide (Avatar)
- geschwister: optional, 0–1 (Avatar)
- haustier: optional, Standard Hund
- kuscheltier: kommt in den Koffer

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`
- `{urlaub.ziel} (ans Meer / in die Berge / in die große Stadt), {urlaub.ort} (Name ohne Artikel, z. B. „Italien“)`
- `{urlaub.fahrzeug}, {urlaub.laut}, {urlaub.sache}, {urlaub.draussen}`
- `{urlaub.ankunft}, {urlaub.tag}, {urlaub.wissen} (je Reiseziel ein ganzer Satz)`
- `{eltern.wer}, {kuscheltier.name}, {postkarte.an}`

### Bild-Platzhalter

- **reiseziel**: meer | berge | stadt → Hintergrund, Aktivität, Postkartenmotiv, Wissensbox
- **verkehrsmittel**: auto | zug | flugzeug → Fahrzeug, Position (Straße/Gleis/Himmel), Landschaft unterwegs
- zielsache: Eimer & Schaufel | Fernglas | Fotoapparat
- Lieblingsfarbe: Auto, Hutband, Fähnchen auf der Sandburg, Briefmarke

## Seiten

### Seite 1: Titel

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-01-start.svg) | ![Ende](urlaub/seite-01-ende.svg) |

- **Hintergrund:** Landschaft am Tag (bg_land)
- **Animation (Start → Ende):** Das Fahrzeug fährt (bzw. fliegt) ins Bild, die Familie wartet schon.
- **Ton:** Musik-Intro, Hupe / Zugpfeife / Triebwerk

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` | `{"weg":"$verkehr"}` | 0 | – | – |  |  |
| sonne | `sonne` |  | 0.5 | x262 y36 | x262 y36 |  |  |
| auto | `auto` |  | 1 | x-60 y186 s1.3 | x212 y186 s1.3 | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:auto |
| zug | `zug` |  | 1 | x-90 y179 s1.4 | x200 y179 s1.4 | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:zug |
| flugzeug | `flugzeug` |  | 1 | x-60 y100 s1.1 | x214 y104 s1.3 r-6° | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:flugzeug |
| mama | `elternteil` | `{"rolle":"mama","arms":"wave"}` | 2 | x52 y200 s0.62 | x52 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"down"}` | 2 | x84 y200 s0.62 | x84 y200 s0.62 | Avatar · papa | papa |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.1 | x118 y202 s0.44 | x118 y202 s0.44 | Avatar · kind |  |
| geschwister | `geschwister` | `{"arms":"wave"}` | 2.1 | x146 y204 s0.38 | x146 y204 s0.38 | Avatar · geschwister | geschwister |
| koffer | `koffer` |  | 2.2 | x20 y204 s0.6 | x20 y204 s0.6 |  |  |
| haustier | `haustier` |  | 2.2 | x166 y205 s0.9 | x166 y205 s0.9 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| titel | 22, 18, 253 |  | immer | Wir fahren in den Urlaub! | Wir fahren in den Urlaub! |
| untertitel | 58, 48, 181 |  | immer | {kind.name_gen} großes Ferienabenteuer | {kind.name_gen} großes Ferienabenteuer |

### Seite 2: Koffer packen

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-02-start.svg) | ![Ende](urlaub/seite-02-ende.svg) |

- **Hintergrund:** Kinderzimmer (bg_zimmer)
- **Animation (Start → Ende):** Sonnenhut, Ziel-Sache und Kuscheltier fliegen nacheinander in den offenen Koffer.
- **Ton:** „Plopp“ pro Gegenstand

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` |  | 1 | x250 y118 s0.95 | x250 y118 s0.95 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x250 y118 s0.95 | x250 y118 s0.95 |  |  |
| koffer | `koffer` |  | 2 | x160 y202 s1.4 | x160 y202 s1.4 |  |  |
| sonnenhut | `sonnenhut` |  | 2.1 | x108 y112 s1.3 r-20° | x146 y166 s1.1 r-8° | Farbe · Hutband ({farbe}) |  |
| zielsache | `zielsache` |  | 2.1 | x70 y150 s1.4 | x166 y168 s1.1 | Bild · zielsache.{reiseziel} |  |
| kuscheltier | `kuscheltier` |  | 2.2 | x210 y134 r15° | x182 y168 s0.8 r-10° | Bild · kuscheltier.{kuscheltier} |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.5 | x84 y203 s0.44 | x84 y203 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 2.5 | x238 y205 s0.9 | x238 y205 s0.9 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Morgen geht es in den Urlaub! {kind.name} packt {kind.seinen_ihren} Koffer: einen Sonnenhut, {urlaub.sache} und natürlich {kuscheltier.name}. | Morgen geht es {urlaub.ziel}! {kind.name} packt {kind.seinen_ihren} Koffer ganz allein: einen Sonnenhut, {urlaub.sache} und natürlich {kuscheltier.name}. Ohne {kuscheltier.name} fährt {kind.er_sie} nirgendwohin. |
| blase | 10, 76, 78, 20 | kind → (84, 124) | ende | {kuscheltier.name} kommt auch mit! | {kuscheltier.name} kommt auch mit! |

### Seite 3: Es geht los!

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-03-start.svg) | ![Ende](urlaub/seite-03-ende.svg) |

- **Hintergrund:** Landschaft am Tag (bg_land)
- **Animation (Start → Ende):** Auto oder Zug fahren nach rechts, das Flugzeug hebt ab und steigt in den Himmel.
- **Ton:** Fahrgeräusch je Verkehrsmittel

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` | `{"weg":"$verkehr"}` | 0 | – | – |  |  |
| sonne | `sonne` |  | 0.5 | x262 y36 | x262 y36 |  |  |
| wolke | `wolke` |  | 0.5 | x120 y70 s0.8 | x100 y70 s0.8 |  |  |
| auto | `auto` |  | 1 | x40 y186 s1.3 | x240 y186 s1.3 | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:auto |
| zug | `zug` |  | 1 | x30 y179 s1.3 | x250 y179 s1.3 | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:zug |
| flugzeug | `flugzeug` |  | 1 | x60 y170 s0.9 | x236 y66 s1.3 r-12° | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:flugzeug |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Endlich geht es los! Die ganze Familie fährt {urlaub.fahrzeug} {urlaub.ziel}. {urlaub.laut} | Ganz früh am Morgen geht es endlich los. {eltern.wer}, {kind.name} und {haustier.name} reisen {urlaub.fahrzeug} {urlaub.ziel}. {urlaub.laut} Nach fünf Minuten fragt {kind.name} zum ersten Mal … |
| blase | 166, 112, 72, 16 | kind (Refrain) → (232, 150) | ende, nur wenn `verkehrsmittel!flugzeug` | Sind wir bald da? | Sind wir bald da? |
| blase | 150, 96, 72, 16 | kind (Refrain) → (226, 72) | ende, nur wenn `verkehrsmittel:flugzeug` | Sind wir bald da? | Sind wir bald da? |

### Seite 4: Unterwegs

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-04-start.svg) | ![Ende](urlaub/seite-04-ende.svg) |

- **Hintergrund:** Auto/Zug: Landschaft (bg_land); Flugzeug: über den Wolken (bg_himmel)
- **Animation (Start → Ende):** Parallaxe: Das Fahrzeug bleibt in der Mitte. Ferne Dinge (Windräder) ziehen langsam vorbei, mittlere (Kuh) schneller, nahe (Baum) sehr schnell. Beim Flugzeug ziehen Wolken und Vögel vorbei.
- **Ton:** gleichmäßiges Fahrgeräusch, Kinderlachen
- **Interaktion:** Suchen & Antippen: „Ich sehe was, was du nicht siehst“ – finde 3 Windräder (Auto/Zug) bzw. 3 Vögel (Flugzeug)

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund_land | `bg_land` | `{"weg":"$verkehr"}` | 0 | – | – |  | verkehrsmittel!flugzeug |
| windrad1 | `windrad` |  | 0.8 | x250 y142 | x214 y142 |  | verkehrsmittel!flugzeug |
| windrad2 | `windrad` |  | 0.8 | x290 y136 s0.8 | x254 y136 s0.8 |  | verkehrsmittel!flugzeug |
| windrad3 | `windrad` |  | 0.8 | x330 y140 s0.9 | x294 y140 s0.9 |  | verkehrsmittel!flugzeug |
| kuh | `kuh` |  | 1 | x270 y166 s1.2 | x80 y166 s1.2 |  | verkehrsmittel!flugzeug |
| auto | `auto` |  | 2 | x150 y188 s1.4 | x150 y188 s1.4 |  | verkehrsmittel:auto |
| zug | `zug` |  | 2 | x160 y179 s1.4 | x160 y179 s1.4 |  | verkehrsmittel:zug |
| baum | `baum` |  | 3 | x340 y206 s1.6 | x-50 y206 s1.6 |  | verkehrsmittel!flugzeug |
| hintergrund_himmel | `bg_himmel` |  | 0 | – | – |  | verkehrsmittel:flugzeug |
| wolke1 | `wolke` |  | 0.6 | x250 y70 s0.7 | x200 y70 s0.7 |  | verkehrsmittel:flugzeug |
| wolke2 | `wolke` |  | 2.5 | x340 y150 s1.3 | x-40 y150 s1.3 |  | verkehrsmittel:flugzeug |
| vogel1 | `moewen` |  | 0.7 | x230 y60 s0.8 | x140 y60 s0.8 |  | verkehrsmittel:flugzeug |
| vogel2 | `moewen` |  | 0.7 | x262 y80 s0.8 | x172 y80 s0.8 |  | verkehrsmittel:flugzeug |
| vogel3 | `moewen` |  | 0.7 | x300 y56 s0.8 | x210 y56 s0.8 |  | verkehrsmittel:flugzeug |
| flugzeug | `flugzeug` |  | 2 | x150 y110 s1.5 | x150 y110 s1.5 |  | verkehrsmittel:flugzeug |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Unterwegs spielen sie: Ich sehe was, was du nicht siehst! Draußen sausen {urlaub.draussen} vorbei. | Die Fahrt ist lang. Darum spielen sie: Ich sehe was, was du nicht siehst! Draußen sausen {urlaub.draussen} vorbei. Wer zuerst drei findet, hat gewonnen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8, nur wenn `verkehrsmittel!flugzeug` | – | Ein Windrad macht aus Wind elektrischen Strom. |
| wissen | 196, 12, 92 |  | immer, nur 6–8, nur wenn `verkehrsmittel:flugzeug` | – | Flugzeuge fliegen so hoch, dass sie oft über den Wolken sind. Dort scheint fast immer die Sonne. |

### Seite 5: Wir sind da!

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-05-start.svg) | ![Ende](urlaub/seite-05-ende.svg) |

- **Hintergrund:** je Reiseziel: Meer (bg_kueste + Boot), Berge (bg_alpen), Stadt (bg_platz)
- **Animation (Start → Ende):** Die Familie läuft von links ins Bild.
- **Ton:** je Ziel: Meeresrauschen / Kuhglocken / Stadtgeräusche

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| bg_meer | `bg_kueste` |  | 0 | – | – |  | reiseziel:meer |
| boot | `boot` |  | 1 | x70 y124 s0.8 | x96 y124 s0.8 |  | reiseziel:meer |
| moewen | `moewen` |  | 1 | x180 y56 | x180 y56 |  | reiseziel:meer |
| bg_berge | `bg_alpen` |  | 0 | – | – |  | reiseziel:berge |
| bg_stadt | `bg_platz` |  | 0 | – | – |  | reiseziel:stadt |
| mama | `elternteil` | `{"rolle":"mama","arms":"wave"}` | 2 | x-60 y200 s0.62 | x62 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"down"}` | 2 | x-90 y200 s0.62 | x30 y200 s0.62 | Avatar · papa | papa |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.1 | x-20 y202 s0.44 | x118 y202 s0.44 | Avatar · kind |  |
| geschwister | `geschwister` | `{"arms":"up"}` | 2.1 | x-40 y204 s0.38 | x150 y204 s0.38 | Avatar · geschwister | geschwister |
| haustier | `haustier` |  | 2.2 | x-70 y205 s0.9 | x184 y205 s0.9 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Endlich sind sie da! {urlaub.ankunft} | Nach einer langen Reise sind sie endlich da. {urlaub.ankunft} {kind.name} vergisst sofort, wie lange die Fahrt gedauert hat. |
| blase | 86, 76, 58, 15 | kind → (118, 118) | ende | Wir sind da! | Wir sind da! |

### Seite 6: Der erste Urlaubstag

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-06-start.svg) | ![Ende](urlaub/seite-06-ende.svg) |

- **Hintergrund:** je Reiseziel wie Seite 5
- **Animation (Start → Ende):** Meer: Die Sandburg wächst. Berge: Aus dem Schornstein der Hütte steigt Rauch. Stadt: Das Eis erscheint in der Hand des Kindes.
- **Ton:** je Ziel

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| bg_meer | `bg_kueste` |  | 0 | – | – |  | reiseziel:meer |
| boot | `boot` |  | 1 | x70 y124 s0.8 | x96 y124 s0.8 |  | reiseziel:meer |
| moewen | `moewen` |  | 1 | x180 y56 | x180 y56 |  | reiseziel:meer |
| bg_berge | `bg_alpen` |  | 0 | – | – |  | reiseziel:berge |
| bg_stadt | `bg_platz` |  | 0 | – | – |  | reiseziel:stadt |
| sandburg | `sandburg` |  | 2.3 | x206 y198 s0.3 o0 | x206 y198 s1.7 | Bild · aktivität.meer | reiseziel:meer |
| huette | `huette` |  | 1 | x228 y150 s1.3 | x228 y150 s1.3 | Bild · aktivität.berge | reiseziel:berge |
| rauch | `rauch` |  | 1.1 | x247 y89 o0 | x247 y89 |  | reiseziel:berge |
| mama | `elternteil` | `{"rolle":"mama","arms":"down","expr":"happy"}` | 2 | x62 y200 s0.62 | x62 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"wave","expr":"happy"}` | 2 | x30 y200 s0.62 | x30 y200 s0.62 | Avatar · papa | papa |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.1 | x130 y202 s0.44 | x130 y202 s0.44 | Avatar · kind |  |
| eis | `eis` |  | 2.2 | x149 y146 s0.2 o0 | x149 y146 s1.2 | Bild · aktivität.stadt | reiseziel:stadt |
| geschwister | `geschwister` | `{"arms":"up"}` | 2.1 | x160 y204 s0.38 | x160 y204 s0.38 | Avatar · geschwister | geschwister |
| haustier | `haustier` |  | 2.2 | x94 y205 s0.9 | x94 y205 s0.9 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | {urlaub.tag} | {urlaub.tag} Abends sind alle müde, aber {kind.name} grinst von einem Ohr zum anderen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | {urlaub.wissen} |

### Seite 7: Die Postkarte

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-07-start.svg) | ![Ende](urlaub/seite-07-ende.svg) |

- **Hintergrund:** je Reiseziel wie Seite 5
- **Animation (Start → Ende):** Die Postkarte wächst ins Bild und richtet sich gerade (später: fliegt in einen Briefkasten).
- **Ton:** Stift kratzt, „Klack“ beim Briefkasten

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| bg_meer | `bg_kueste` |  | 0 | – | – |  | reiseziel:meer |
| boot | `boot` |  | 1 | x70 y124 s0.8 | x96 y124 s0.8 |  | reiseziel:meer |
| moewen | `moewen` |  | 1 | x180 y56 | x180 y56 |  | reiseziel:meer |
| bg_berge | `bg_alpen` |  | 0 | – | – |  | reiseziel:berge |
| bg_stadt | `bg_platz` |  | 0 | – | – |  | reiseziel:stadt |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x66 y202 s0.44 | x66 y202 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 2 | x100 y205 s0.9 | x100 y205 s0.9 | Bild · haustier.{tier} |  |
| postkarte | `postkarte` |  | 4 | x190 y124 s0.2 r-20° o0 | x190 y112 s1.3 r-4° | Bild · postkarte.{reiseziel} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 124 |  | immer | {kind.name} malt eine Postkarte für {postkarte.an}. Darauf ist alles, was {kind.er_sie} hier erlebt. | Am letzten Tag malt {kind.name} eine Postkarte für {postkarte.an}. Darauf malt {kind.er_sie} alles, was {kind.er_sie} im Urlaub erlebt hat. Den Text darf {eltern.wer} schreiben. |
| blase | 10, 80, 84, 20 | kind → (70, 120) | ende | Viele Grüße aus {urlaub.ort}! | Viele Grüße aus {urlaub.ort}! |

### Seite 8: Heimfahrt

| Startbild | Endbild |
|---|---|
| ![Start](urlaub/seite-08-start.svg) | ![Ende](urlaub/seite-08-ende.svg) |

- **Hintergrund:** Landschaft bei Nacht (bg_land, Nachtfarben), Sterne, Mond
- **Animation (Start → Ende):** Das Fahrzeug fährt (fliegt) von rechts nach links nach Hause (gespiegelt).
- **Ton:** ruhige Version des Reiselieds

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` | `{"nacht":true,"weg":"$verkehr"}` | 0 | – | – |  |  |
| sterne | `sterne` |  | 0.5 | – | – |  |  |
| mond | `mond` |  | 0.6 | x250 y40 s1.2 | x250 y40 s1.2 |  |  |
| auto | `auto` (gespiegelt) |  | 1 | x330 y186 s1.3 | x110 y186 s1.3 | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:auto |
| zug | `zug` (gespiegelt) |  | 1 | x360 y179 s1.3 | x120 y179 s1.3 | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:zug |
| flugzeug | `flugzeug` (gespiegelt) |  | 1 | x330 y80 s1.2 | x110 y70 s1.2 | Bild · fahrzeug.{verkehrsmittel} | verkehrsmittel:flugzeug |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 160 |  | immer | Auf der Heimfahrt schläft {kind.name} ein und träumt vom Urlaub. Zu Hause reibt {kind.er_sie} sich die Augen und fragt … | Auf der Heimfahrt ist es ganz still. {kind.name} schläft ein, {kuscheltier.name} im Arm, und träumt von {urlaub.ort}. Als {kind.er_sie} zu Hause aufwacht, reibt {kind.er_sie} sich die Augen und fragt … |
| blase | 150, 104, 100, 20 | kind → (124, 150) | ende, nur wenn `verkehrsmittel!flugzeug` | Wann fahren wir wieder in den Urlaub? | Wann fahren wir wieder in den Urlaub? |
| blase | 150, 112, 100, 20 | kind → (120, 78) | ende, nur wenn `verkehrsmittel:flugzeug` | Wann fahren wir wieder in den Urlaub? | Wann fahren wir wieder in den Urlaub? |
