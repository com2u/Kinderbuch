# Geschichte: Ein Tag auf dem Bauernhof

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `bauernhof` |
| Anlass | Tiere kennenlernen, Ausflug |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Wer wohnt denn hier? |
| Erzählform | Er/Sie-Form im Präsens; Tiere mit Lauten, Wissensboxen für 6–8 |
| Musik | Fröhliche Hofmusik, Tierlaute |

### Besetzung

- kind: Pflicht (Avatar B/A)
- Bauer: Nebenfigur
- Tiere des Hofs

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Lieblingsfarbe: Traktor bleibt grün, Kleidung nach Avatar

## Seiten

### Seite 1: Ankunft auf dem Hof

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-01-start.svg) | ![Ende](bauernhof/seite-01-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof) mit Scheune
- **Animation (Start → Ende):** Das Kind läuft zum Bauern, der winkt.
- **Ton:** Hahnenschrei

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| scheune | `scheune` |  | 1 | x236 y140 s1.1 | x236 y140 s1.1 |  |  |
| bauer | `bauer` | `{"arms":"wave","expr":"happy"}` | 2 | x190 y200 s0.46 | x190 y200 s0.46 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.1 | x30 y203 s0.44 | x100 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Heute ist {kind.name} auf dem Bauernhof. Der Bauer winkt schon: „Willkommen! Komm, wir sehen nach den Tieren.“ | Heute besucht {kind.name} einen echten Bauernhof. Der Bauer wartet schon vor der großen roten Scheune und winkt: „Willkommen! Komm mit, die Tiere warten schon auf dich.“ |

### Seite 2: Die Hühner

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-02-start.svg) | ![Ende](bauernhof/seite-02-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof), Hühner und Küken
- **Animation (Start → Ende):** Die Hühner picken, die Küken wuseln.
- **Ton:** Gack, gack!

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| huhn1 | `huhn` |  | 2 | x180 y196 s1.3 | x196 y196 s1.3 |  |  |
| huhn2 | `huhn` (gespiegelt) |  | 2 | x250 y200 s1.2 | x236 y200 s1.2 |  |  |
| kueken | `kueken` |  | 2.1 | x210 y204 s1.3 | x222 y204 s1.3 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x90 y203 s0.44 | x90 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Gack, gack! Die Hühner picken Körner. Und die Küken wuseln hinterher. | Gack, gack! Die Hühner picken Körner aus dem Gras, und die kleinen gelben Küken wuseln hinter ihnen her. „Sind die flauschig!“, flüstert {kind.name}. |
| wissen | 192, 62, 96 |  | immer, nur 6–8 | – | Eine Henne legt fast jeden Tag ein Ei. Nach 21 Tagen im Nest schlüpfen daraus die Küken. |

### Seite 3: Die Kuh

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-03-start.svg) | ![Ende](bauernhof/seite-03-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof), Kuh mit Milchkanne
- **Animation (Start → Ende):** Die Kuh kaut und wedelt mit dem Schwanz.
- **Ton:** Muh!

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| kuh | `kuh` |  | 2 | x200 y200 s1.3 | x200 y200 s1.3 |  |  |
| kanne | `milchkanne` |  | 2.1 | x130 y202 s1.3 | x130 y202 s1.3 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x80 y203 s0.44 | x80 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Muh! Die Kuh kaut ganz gemütlich Gras. Sie gibt uns die frische Milch. | Muh! Die Kuh steht auf der Wiese und kaut ganz gemütlich. Aus ihrer Milch machen die Menschen Käse, Butter und Joghurt. „Dann bedanke ich mich!“, sagt {kind.name}. |
| wissen | 192, 62, 96 |  | immer, nur 6–8 | – | Eine Kuh trinkt an einem Tag über 100 Liter Wasser und frisst viel Gras. |

### Seite 4: Das Schwein

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-04-start.svg) | ![Ende](bauernhof/seite-04-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof), Schwein am Zaun
- **Animation (Start → Ende):** Das Schwein schnüffelt am Boden.
- **Ton:** Grunz, grunz!

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| zaun | `zaun` | `{"n":8}` | 1.5 | x200 y186 | x200 y186 |  |  |
| schwein | `schwein` |  | 2 | x240 y198 s1.3 | x200 y198 s1.3 |  |  |
| heu | `heuballen` |  | 2.1 | x120 y202 s1.2 | x120 y202 s1.2 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x70 y203 s0.44 | x70 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Grunz, grunz! Das Schwein schnüffelt mit seiner Rüsselnase. Es riecht etwas Gutes. | Grunz, grunz! Das Schwein schnüffelt mit seinem Rüssel am Boden entlang. Es riecht etwas Leckeres. „Du bist ja ein Feinschmecker!“, lacht der Bauer. |
| wissen | 192, 62, 96 |  | immer, nur 6–8 | – | Schweine haben eine ganz feine Nase. Sie können sogar Trüffel unter der Erde finden. |

### Seite 5: Die Schafe

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-05-start.svg) | ![Ende](bauernhof/seite-05-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof), Schafweide mit Zaun
- **Animation (Start → Ende):** Die Schafe grasen und blöken.
- **Ton:** Mäh!

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| zaun | `zaun` | `{"n":9}` | 1.5 | x190 y184 | x190 y184 |  |  |
| schaf1 | `schaf` |  | 2 | x160 y198 s1.3 | x160 y198 s1.3 |  |  |
| schaf2 | `schaf` (gespiegelt) |  | 2 | x250 y200 s1.1 | x236 y200 s1.1 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.2 | x70 y203 s0.44 | x70 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Mäh! Die Schafe haben ein dickes Fell aus Wolle. Es fühlt sich weich an. | Mäh! Auf der Weide grasen zwei Schafe. Ihr dickes Fell aus Wolle sieht aus wie eine Wolke. Aus Wolle werden warme Pullover und Mützen gemacht. |

### Seite 6: Der Traktor

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-06-start.svg) | ![Ende](bauernhof/seite-06-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof), Traktor mit Heuballen
- **Animation (Start → Ende):** Der Traktor tuckert von links nach rechts durchs Bild.
- **Ton:** Tuck, tuck, tuck

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| heu | `heuballen` |  | 1.5 | x70 y200 s1.4 | x70 y200 s1.4 |  |  |
| traktor | `traktor` |  | 2 | x-30 y196 s1.2 | x200 y196 s1.2 |  |  |
| kind | `kind` (gespiegelt) | `{"arms":"wave","expr":"happy"}` | 2.2 | x260 y203 s0.44 | x260 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Tuck, tuck, tuck! Der Traktor fährt über den Hof. Er bringt Heu für die Tiere. | Tuck, tuck, tuck! Da kommt der große grüne Traktor angetuckert. Er bringt Heu für die Tiere, denn im Winter gibt es nicht genug Gras. {kind.name} winkt dem Fahrer zu. |

### Seite 7: Eier sammeln

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-07-start.svg) | ![Ende](bauernhof/seite-07-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof), Kind mit Eierkorb
- **Animation (Start → Ende):** Das Kind trägt den Eierkorb vorsichtig zum Bauern.
- **Ton:** Vorsichtiges Rascheln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| huhn | `huhn` |  | 2 | x250 y200 s1.3 | x250 y200 s1.3 |  |  |
| korb | `eierkorb` |  | 2.2 | x60 y202 s1.4 | x140 y202 s1.4 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2.1 | x36 y203 s0.44 | x116 y203 s0.44 | Avatar · kind |  |
| bauer | `bauer` | `{"arms":"up","expr":"happy"}` | 2 | x190 y200 s0.46 | x190 y200 s0.46 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Stall findet {kind.name} frische Eier. Vorsichtig, vorsichtig! Der Korb ist voll. | Im Hühnerstall findet {kind.name} frische Eier im Stroh. Eins, zwei, drei, vier! Ganz vorsichtig trägt {kind.er_sie} den Korb zum Bauern. Es gibt heute Rührei zum Mittagessen. |

### Seite 8: Abschied vom Hof

| Startbild | Endbild |
|---|---|
| ![Start](bauernhof/seite-08-start.svg) | ![Ende](bauernhof/seite-08-ende.svg) |

- **Hintergrund:** Bauernhof (bg_bauernhof) im Abendlicht
- **Animation (Start → Ende):** Kind und Bauer winken, Tiere schauen zu.
- **Ton:** Ruhige Musik, Grillen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bauernhof` |  | 0 | – | – |  |  |
| abend | `abendlicht` |  | 4 | – | – |  |  |
| scheune | `scheune` |  | 1.1 | x236 y140 s1.1 | x236 y140 s1.1 |  |  |
| kanne | `milchkanne` |  | 2 | x150 y202 s1.3 | x150 y202 s1.3 |  |  |
| bauer | `bauer` | `{"arms":"wave","expr":"happy"}` | 2.1 | x196 y200 s0.46 | x196 y200 s0.46 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x100 y203 s0.44 | x100 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Der Tag ist schnell vorbei. Der Bauer schenkt {kind.name} eine Kanne frische Milch. Tschüss, Hof! | Der Tag auf dem Hof ist schnell vorbei. Zum Abschied schenkt der Bauer {kind.name} eine Kanne frische Milch. „Komm bald wieder“, sagt er. „Die Tiere freuen sich schon.“ Und {kind.name} winkt, bis die Scheune ganz klein ist. |
