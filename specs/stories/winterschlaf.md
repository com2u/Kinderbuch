# Geschichte: Wie überwintern Tiere?

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `winterschlaf` |
| Anlass | Lernen: Wie Tiere durch den Winter kommen (Zugvögel, Winterschlaf, Winterruhe, Kältestarre, Anpassung) |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Jedes Tier hat seinen eigenen Weg durch den Winter. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | Ruhige Herbst- und Winterklänge (Flöte, Harfe), leises Rascheln; im Frühling hell und fröhlich |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Herbst im Wald

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-01-start.svg) | ![Ende](winterschlaf/seite-01-ende.svg) |

- **Hintergrund:** Herbstwald (bg_herbstwald), bunte Blätter fallen
- **Animation (Start → Ende):** Bunte Blätter segeln langsam nach unten und drehen sich dabei; Eichhörnchen und Igel sind im Wald unterwegs.
- **Ton:** Rascheln, Wind, ferner Vogelruf

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_herbstwald` |  | 0 | – | – |  |  |
| eichhoernchen | `eichhoernchen` |  | 1.6 | x252 y200 s1.2 | x252 y200 s1.2 |  |  |
| igel | `igel` |  | 1.7 | x178 y205 s1.25 | x178 y205 s1.25 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x74 y205 s0.42 | x74 y205 s0.42 | Avatar · kind |  |
| blatt1 | `herbstblatt` | `{"f":"#d9731f","art":"ahorn"}` | 3 | x24 y-14 s1.2 | x38 y168 s1.2 r200° |  |  |
| blatt2 | `herbstblatt` | `{"f":"#c8452b","art":"eiche"}` | 3 | x96 y-44 s1.2 | x110 y196 s1.2 r-160° |  |  |
| blatt3 | `herbstblatt` | `{"f":"#e0a830","art":"birke"}` | 3 | x150 y-26 s1.2 | x164 y176 s1.2 r180° |  |  |
| blatt4 | `herbstblatt` | `{"f":"#b5521d","art":"ahorn"}` | 3 | x206 y-62 s1.2 | x220 y190 s1.2 r-200° |  |  |
| blatt5 | `herbstblatt` | `{"f":"#e6b83a","art":"eiche"}` | 3 | x268 y-18 s1.2 | x282 y150 s1.2 r160° |  |  |
| blatt6 | `herbstblatt` | `{"f":"#c8452b","art":"birke"}` | 3 | x120 y-74 s1.2 | x134 y184 s1.2 r220° |  |  |
| blatt7 | `herbstblatt` | `{"f":"#d9731f","art":"ahorn"}` | 3 | x238 y-36 s1.2 | x252 y204 s1.2 r-170° |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Es ist Herbst. Die Blätter werden bunt und fallen herunter. Es wird kalt, und die Tiere finden weniger Futter. Wie kommen sie durch den Winter? | Es ist Herbst im Wald. Die Blätter färben sich gelb, orange und rot und segeln zu Boden. {kind.name} spürt: Die Tage werden kürzer und kälter. Im Winter gibt es kaum noch Futter. Was machen die Tiere dann? {kind.name} will es herausfinden. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Winter ist es kalt und es gibt wenig zu fressen. Die Tiere haben ganz verschiedene Wege, damit umzugehen. |

### Seite 2: Die Kraniche ziehen weg

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-02-start.svg) | ![Ende](winterschlaf/seite-02-ende.svg) |

- **Hintergrund:** Herbstland (bg_herbstland), Kraniche in V-Formation
- **Animation (Start → Ende):** Sieben Kraniche fliegen in V-Formation von links nach rechts über das Land (Kopf und Hals voran, Beine nach hinten); der Anführer fliegt vorn.
- **Ton:** Trompetenruf der Kraniche, Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_herbstland` |  | 0 | – | – |  |  |
| kranich1 | `kranich` | `{"fl":"auf"}` | 1.6 | x30 y100 s0.36 | x246 y100 s0.36 |  |  |
| kranich2 | `kranich` | `{"fl":"ab"}` | 1.61 | x-6 y85.6 s0.36 | x210 y85.6 s0.36 |  |  |
| kranich3 | `kranich` | `{"fl":"mitte"}` | 1.62 | x-6 y114.4 s0.36 | x210 y114.4 s0.36 |  |  |
| kranich4 | `kranich` | `{"fl":"auf"}` | 1.6300000000000001 | x-42 y71.19999999999999 s0.36 | x174 y71.19999999999999 s0.36 |  |  |
| kranich5 | `kranich` | `{"fl":"ab"}` | 1.6400000000000001 | x-42 y128.8 s0.36 | x174 y128.8 s0.36 |  |  |
| kranich6 | `kranich` | `{"fl":"mitte"}` | 1.6500000000000001 | x-78 y56.800000000000004 s0.36 | x138 y56.800000000000004 s0.36 |  |  |
| kranich7 | `kranich` | `{"fl":"auf"}` | 1.6600000000000001 | x-78 y143.2 s0.36 | x138 y143.2 s0.36 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x48 y205 s0.42 | x48 y205 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Hoch am Himmel fliegen Kraniche. Sie fliegen in einem V. Im Süden ist es im Winter warm, und sie finden dort Futter. | Hoch am Himmel rufen Kraniche. Sie fliegen in einem V, und die Vögel wechseln sich vorn ab. Im Windschatten der anderen fliegt es sich leichter. Im Herbst ziehen sie weit nach Süden, wo der Winter milder ist und es genug Futter gibt. {kind.name} winkt ihnen nach. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Zugvögel wie Kraniche, Störche und viele Stare fliegen im Herbst in wärmere Länder. Im Frühling kommen sie zurück. |

### Seite 3: Der Igel im Laubhaufen

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-03-start.svg) | ![Ende](winterschlaf/seite-03-ende.svg) |

- **Hintergrund:** Herbstwald (bg_herbstwald), Laubhaufen
- **Animation (Start → Ende):** Der Igel läuft nach rechts zum Laubhaufen und verschwindet darin; im Haufen liegt er danach zusammengerollt.
- **Ton:** Rascheln von Laub, leises Schnaufen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_herbstwald` |  | 0 | – | – |  |  |
| laub | `laubhaufen` |  | 1.5 | x205 y204 s1.35 | x205 y204 s1.35 |  |  |
| laub_igel | `laubhaufen` | `{"igel":true}` | 1.55 | x205 y204 s1.35 o0 | x205 y204 s1.35 |  |  |
| igel_lauf | `igel` |  | 1.7 | x34 y205 s1.4 | x150 y205 s1.4 o0 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2.2 | x270 y206 s0.4 | x270 y206 s0.4 | Avatar · kind |  |
| blatt1 | `herbstblatt` | `{"f":"#d9731f","art":"ahorn"}` | 3 | x60 y-20 s1.2 | x74 y150 s1.2 r140° |  |  |
| blatt2 | `herbstblatt` | `{"f":"#c8452b","art":"eiche"}` | 3 | x180 y-50 s1.2 | x194 y170 s1.2 r-150° |  |  |
| blatt3 | `herbstblatt` | `{"f":"#e0a830","art":"birke"}` | 3 | x250 y-10 s1.2 | x264 y120 s1.2 r170° |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Igel hat sich dick gefressen. Jetzt baut er ein warmes Nest aus Laub. Er rollt sich ein und schläft. Das nennt man Winterschlaf. | Der Igel hat sich im Herbst dick gefressen. Jetzt kriecht er in einen Haufen aus Laub und rollt sich zur Kugel. Das ist sein Winterschlaf. Sein Herz schlägt dann ganz langsam, und sein Körper wird kühl. {kind.name} schleicht leise vorbei, um ihn nicht zu wecken. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Winterschlaf sinken Herzschlag und Körpertemperatur stark. Das Tier lebt von seinem Fett. |

### Seite 4: Das Eichhörnchen sammelt

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-04-start.svg) | ![Ende](winterschlaf/seite-04-ende.svg) |

- **Hintergrund:** Herbstwald (bg_herbstwald), Baum mit Vorrats-Höhle
- **Animation (Start → Ende):** Das Eichhörnchen rennt mit einer Nuss im Maul nach rechts zum Baum; am Boden wächst aus einer vergessenen Nuss ein kleiner Baum.
- **Ton:** Trippeln, Knacken von Nüssen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_herbstwald` |  | 0 | – | – |  |  |
| baum | `vorratsversteck` |  | 1.4 | x226 y201 s0.95 | x226 y201 s0.95 |  |  |
| vergessene_nuss | `nuss` |  | 1.5 | x118 y209 s1.5 | x118 y209 s1.5 |  |  |
| setzling | `setzling` |  | 1.55 | x118 y210 s0.4 o0 | x118 y210 s1.7 |  |  |
| eichhoernchen | `eichhoernchen` | `{"pose":"lauf","nuss":true}` | 1.7 | x22 y202 s1.2 | x166 y202 s1.2 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x274 y207 s0.38 | x274 y207 s0.38 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Eichhörnchen sammelt Nüsse und versteckt sie. Im Winter schläft es viel. Aber es wacht oft auf und frisst. Das nennt man Winterruhe. | Das Eichhörnchen schläft nicht den ganzen Winter. Im Herbst sammelt es Nüsse und versteckt sie in der Erde und in Baumhöhlen. Im Winter ruht es lange in seinem Nest, wacht aber immer wieder auf und frisst von seinem Vorrat. Manche Nüsse findet es nie wieder. Aus ihnen wachsen neue Bäume! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bei der Winterruhe schläft das Tier viel, wacht aber zwischendurch auf und frisst. Vergessene Verstecke lassen neue Bäume wachsen. |

### Seite 5: Murmeltiere im Bau

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-05-start.svg) | ![Ende](winterschlaf/seite-05-ende.svg) |

- **Hintergrund:** Querschnitt durch den Bau (bg_bau_schnitt), Schnee darüber
- **Animation (Start → Ende):** {kind.name} geht über den Schnee nach rechts; unten im Bau liegen drei Murmeltiere zusammengerollt im Heu.
- **Ton:** Wind, tiefes ruhiges Atmen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bau_schnitt` |  | 0 | – | – |  |  |
| murmel1 | `murmeltier_schlaf` |  | 1.6 | x122 y190 s1.5 | x122 y190 s1.5 |  |  |
| murmel2 | `murmeltier_schlaf` (gespiegelt) |  | 1.7 | x174 y193 s1.3 | x174 y193 s1.3 |  |  |
| murmel3 | `murmeltier_schlaf` |  | 1.6 | x222 y190 s1.5 | x222 y190 s1.5 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x-16 y64 s0.3 | x50 y64 s0.3 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 84, 8, 130 |  | immer | Tief unter der Erde liegen die Murmeltiere im Bau. Sie schlafen dicht zusammen im warmen Heu. Draußen liegt Schnee. | Hoch in den Bergen liegt Schnee. Tief unter der Erde, im Bau, schlafen die Murmeltiere dicht beieinander in einem Nest aus Heu. Den Eingang haben sie mit Erde verschlossen. Fast ein halbes Jahr schlafen sie, ohne zu fressen. Ihr Herz schlägt nur noch sehr langsam. |
| wissen | 8, 92, 78 |  | immer, nur 6–8 | – | Murmeltiere sind echte Winterschläfer. Ihre Körpertemperatur sinkt stark. Im Bau ist es nicht so kalt wie draußen. |

### Seite 6: Der Frosch im Teich

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-06-start.svg) | ![Ende](winterschlaf/seite-06-ende.svg) |

- **Hintergrund:** Teich im Querschnitt (bg_teich_schnitt), Eis oben, Frosch im Schlamm
- **Animation (Start → Ende):** Unter dem Eis schwimmen zwei Fische langsam durchs Wasser (einer nach rechts, einer nach links, jeweils mit dem Kopf voran); der Frosch am Grund bewegt sich nicht.
- **Ton:** Stille, leises Knacken des Eises

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_teich_schnitt` |  | 0 | – | – |  |  |
| fisch1 | `fisch_teich` |  | 1.5 | x92 y112 s0.55 | x176 y122 s0.55 |  |  |
| fisch2 | `fisch_teich` (gespiegelt) |  | 1.5 | x206 y140 s0.45 | x150 y134 s0.45 |  |  |
| frosch | `frosch_starre` |  | 1.6 | x150 y184 s1.1 | x150 y184 s1.1 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x24 y56 s0.33 | x24 y56 s0.33 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 56, 6, 134 |  | immer | Der Teich ist zugefroren. Unten im Schlamm sitzt ein Frosch. Er ist ganz still und starr. Das nennt man Kältestarre. | Oben auf dem Teich liegt eine Eisschicht. Darunter ist das Wasser nicht gefroren. Am Grund sitzt ein Frosch im Schlamm, ganz still und steif. Sein Körper ist so kalt wie das Wasser, und er braucht kaum Luft und Kraft. So wartet er auf den Frühling. |
| wissen | 196, 6, 92 |  | immer, nur 6–8 | – | Frösche, Kröten und Eidechsen sind wechselwarm: Ihr Körper hat die Temperatur ihrer Umgebung. Im Winter erstarren sie und warten auf die Wärme. |

### Seite 7: Fledermäuse in der Höhle

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-07-start.svg) | ![Ende](winterschlaf/seite-07-ende.svg) |

- **Hintergrund:** Höhle von innen (bg_hoehle_innen), Fledermäuse hängen kopfüber
- **Animation (Start → Ende):** Eine Fledermaus fliegt von links aus dem Höhleneingang nach rechts hinein und hängt sich dann kopfüber an die Decke; die anderen hängen schon.
- **Ton:** Tropfen, ganz leises Zirpen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_hoehle_innen` |  | 0 | – | – |  |  |
| fm1 | `fledermaus_haengend` |  | 1.6 | x112 y93 s1.05 | x112 y93 s1.05 |  |  |
| fm2 | `fledermaus_haengend` |  | 1.6 | x190 y97 s1.1 | x190 y97 s1.1 |  |  |
| fm3 | `fledermaus_haengend` |  | 1.6 | x228 y92 s0.95 | x228 y92 s0.95 |  |  |
| fm4 | `fledermaus_haengend` |  | 1.6 | x266 y95 s1.05 | x266 y95 s1.05 |  |  |
| fm5 | `fledermaus_haengend` |  | 1.6 | x150 y98 s1.15 o0 | x150 y98 s1.15 |  |  |
| fm_flug | `fledermaus_seite` |  | 1.7 | x20 y104 s0.8 | x150 y98 s0.8 o0 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x40 y178 s0.34 | x40 y178 s0.34 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 86, 112, 128 |  | immer | In der dunklen Höhle hängen Fledermäuse kopfüber. Sie haben sich in ihre Flügel gewickelt und schlafen. Pst, nicht wecken! | Im Sommer jagen Fledermäuse nachts Insekten. Im Winter gibt es keine, darum suchen sie eine ruhige, kühle Höhle. Dort hängen sie kopfüber, in ihre Flügel gewickelt, und halten Winterschlaf. {kind.name} flüstert nur, denn wer gestört wird, verbraucht wertvolles Fett. |
| wissen | 220, 112, 72 |  | immer, nur 6–8 | – | Fledermäuse fressen Insekten. Im Winter finden sie keine, darum halten sie Winterschlaf. Man darf sie nicht stören. |

### Seite 8: Hase, Fuchs und Meisen

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-08-start.svg) | ![Ende](winterschlaf/seite-08-ende.svg) |

- **Hintergrund:** Winterwald (bg_winterwald), Futterhäuschen
- **Animation (Start → Ende):** Der Hase wechselt sein Fell von braun zu weiß; der Fuchs trottet im dicken Winterpelz nach links davon (Kopf voran); es schneit leicht.
- **Ton:** Knirschender Schnee, Meisenzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_winterwald` |  | 0 | – | – |  |  |
| futterhaus | `futterhaus` |  | 1.5 | x48 y200 s1.45 | x48 y200 s1.45 |  |  |
| meise1 | `meise` |  | 1.6 | x34 y136 s0.85 | x34 y136 s0.85 |  |  |
| meise2 | `meise` (gespiegelt) | `{"plustern":true}` | 1.6 | x62 y136 s0.85 | x62 y136 s0.85 |  |  |
| hase_sommer | `schneehase` | `{"sommer":true}` | 1.6 | x162 y202 s1.25 | x162 y202 s1.25 o0 |  |  |
| hase_winter | `schneehase` |  | 1.6 | x162 y202 s1.25 o0 | x162 y202 s1.25 |  |  |
| fuchs | `fuchs` (gespiegelt) |  | 1.6 | x345 y203 s0.62 | x262 y203 s0.62 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x106 y206 s0.4 | x106 y206 s0.4 | Avatar · kind |  |
| schnee | `schnee` |  | 3 | x0 y-10 o0.85 | x0 y10 o0.85 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Hase bekommt ein weißes Fell. Im Schnee sieht man ihn kaum. Der Fuchs hat ein dickes Fell. Die Meisen plustern sich auf, damit sie warm bleiben. | Manche Tiere bleiben im Winter wach und passen sich an. Der Schneehase wechselt sein Fell: Im Winter ist es weiß und im Schnee kaum zu sehen. Der Fuchs bekommt einen dichten, warmen Pelz. Die Meisen plustern ihre Federn auf, damit Luft sie warm hält. Am Futterhäuschen finden sie Körner. {kind.name} hilft ihnen dabei. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Manche Tiere passen sich an: Sie bekommen ein dickeres oder weißes Winterfell oder plustern ihr Gefieder auf. Das hält warm und tarnt. |

### Seite 9: Der Frühling kommt

| Startbild | Endbild |
|---|---|
| ![Start](winterschlaf/seite-09-start.svg) | ![Ende](winterschlaf/seite-09-ende.svg) |

- **Hintergrund:** Frühling (bg_fruehling), Teich, Blumen
- **Animation (Start → Ende):** Die Kraniche fliegen von rechts nach links zurück (Kopf voran, nach links gedreht); der Igel läuft nach rechts durchs Gras.
- **Ton:** Vogelgezwitscher, Quaken, Bienensummen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_fruehling` |  | 0 | – | – |  |  |
| murmeltier | `murmeltier` |  | 1.6 | x30 y158 | x30 y158 |  |  |
| frosch | `frosch` |  | 1.6 | x226 y190 s0.9 | x226 y190 s0.9 |  |  |
| igel | `igel` |  | 1.7 | x112 y206 s1.2 | x184 y206 s1.2 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.2 | x68 y204 s0.42 | x68 y204 s0.42 | Avatar · kind |  |
| kranich1 | `kranich` (gespiegelt) | `{"fl":"auf"}` | 1.6 | x345 y102 s0.36 | x160 y102 s0.36 |  |  |
| kranich2 | `kranich` (gespiegelt) | `{"fl":"ab"}` | 1.61 | x381 y87.6 s0.36 | x196 y87.6 s0.36 |  |  |
| kranich3 | `kranich` (gespiegelt) | `{"fl":"mitte"}` | 1.62 | x381 y116.4 s0.36 | x196 y116.4 s0.36 |  |  |
| kranich4 | `kranich` (gespiegelt) | `{"fl":"auf"}` | 1.6300000000000001 | x417 y73.19999999999999 s0.36 | x232 y73.19999999999999 s0.36 |  |  |
| kranich5 | `kranich` (gespiegelt) | `{"fl":"ab"}` | 1.6400000000000001 | x417 y130.8 s0.36 | x232 y130.8 s0.36 |  |  |
| kranich6 | `kranich` (gespiegelt) | `{"fl":"mitte"}` | 1.6500000000000001 | x453 y58.800000000000004 s0.36 | x268 y58.800000000000004 s0.36 |  |  |
| kranich7 | `kranich` (gespiegelt) | `{"fl":"auf"}` | 1.6600000000000001 | x453 y145.2 s0.36 | x268 y145.2 s0.36 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Frühling ist da! Die Sonne wärmt. Der Igel, der Frosch und das Murmeltier wachen auf. Die Kraniche kommen zurück. | Endlich Frühling! Die Sonne wärmt die Erde, und der Schnee schmilzt. Der Igel kriecht aus dem Laub, der Frosch quakt im Teich, und das Murmeltier steckt die Nase aus dem Bau. Hoch oben kehren die Kraniche zurück. Jedes Tier hat auf seine Weise durch den Winter gefunden, und {kind.name} hat viel gelernt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Frühling wird es wärmer, und es gibt wieder Futter. Die Tiere wachen auf oder kehren zurück. |
