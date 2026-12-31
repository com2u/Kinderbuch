# Geschichte: Wie klingt ein Orchester?

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `orchester` |
| Anlass | Lernen: Orchester, Instrumentenfamilien, Schall, hohe und tiefe Töne |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Alle hören auf den Dirigenten – und dann klingt es! |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | Leises Einstimmen, dann ein kurzes Orchesterstück (vorproduziert) |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname}, {kind.name_gen} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Der Konzertsaal

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-01-start.svg) | ![Ende](orchester/seite-01-ende.svg) |

- **Hintergrund:** bg_konzertsaal
- **Animation (Start → Ende):** {kind.name} geht von links in den Saal (nach rechts) und schaut sich um; zwei Noten steigen auf.
- **Ton:** Stimmengemurmel, leises Einstimmen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_konzertsaal` |  | 0 | – | – |  |  |
| podest | `buehne_podest` |  | 1.3 | x68 y171 s0.5 | x68 y171 s0.5 |  |  |
| stuhl0 | `stuhl_orchester` (gespiegelt) |  | 1.2 | x135 y146 s0.34 | x135 y146 s0.34 |  |  |
| stand0 | `notenstaender` (gespiegelt) |  | 1.25 | x121.995 y146 s0.34 | x121.995 y146 s0.34 |  |  |
| stuhl1 | `stuhl_orchester` (gespiegelt) |  | 1.2 | x175 y146 s0.34 | x175 y146 s0.34 |  |  |
| stand1 | `notenstaender` (gespiegelt) |  | 1.25 | x161.995 y146 s0.34 | x161.995 y146 s0.34 |  |  |
| stuhl2 | `stuhl_orchester` (gespiegelt) |  | 1.2 | x215 y146 s0.34 | x215 y146 s0.34 |  |  |
| stand2 | `notenstaender` (gespiegelt) |  | 1.25 | x201.995 y146 s0.34 | x201.995 y146 s0.34 |  |  |
| stuhl3 | `stuhl_orchester` (gespiegelt) |  | 1.4 | x115 y164 s0.4 | x115 y164 s0.4 |  |  |
| stand3 | `notenstaender` (gespiegelt) |  | 1.45 | x99.7 y164 s0.4 | x99.7 y164 s0.4 |  |  |
| stuhl4 | `stuhl_orchester` (gespiegelt) |  | 1.4 | x155 y164 s0.4 | x155 y164 s0.4 |  |  |
| stand4 | `notenstaender` (gespiegelt) |  | 1.45 | x139.7 y164 s0.4 | x139.7 y164 s0.4 |  |  |
| stuhl5 | `stuhl_orchester` (gespiegelt) |  | 1.4 | x195 y164 s0.4 | x195 y164 s0.4 |  |  |
| stand5 | `notenstaender` (gespiegelt) |  | 1.45 | x179.7 y164 s0.4 | x179.7 y164 s0.4 |  |  |
| stuhl6 | `stuhl_orchester` (gespiegelt) |  | 1.4 | x235 y164 s0.4 | x235 y164 s0.4 |  |  |
| stand6 | `notenstaender` (gespiegelt) |  | 1.45 | x219.7 y164 s0.4 | x219.7 y164 s0.4 |  |  |
| sitze | `publikum_reihe` | `{"leer":true,"n":11}` | 2 | x148 y213 s0.72 | x148 y213 s0.72 |  |  |
| note1 | `note_viertel` | `{"f":"#e63946"}` | 1.9 | x170 y125 s0.7 o0 | x176 y92 s0.7 |  |  |
| note2 | `note_achtel` | `{"f":"#2e86de"}` | 1.9 | x215 y120 s0.7 o0 | x208 y88 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.4 | x-20 y206 s0.4 | x70 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} steht im großen Konzertsaal. Die Bühne ist noch leer. Gleich spielt hier ein Orchester! | {kind.name} darf schon vor dem Konzert in den großen Saal schauen. Auf der Bühne warten Stühle und Notenständer, hinten glänzen die Pfeifen der Orgel. Gleich kommen die Musiker. Ein Orchester ist eine große Gruppe, die zusammen ein Stück spielt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ein Sinfonieorchester hat oft 80 bis 100 Musiker. Sie spielen zusammen ein Stück. |

### Seite 2: Der Dirigent

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-02-start.svg) | ![Ende](orchester/seite-02-ende.svg) |

- **Hintergrund:** bg_konzertsaal
- **Animation (Start → Ende):** Der Dirigent (blickt nach rechts) schwingt den Taktstock; die Musiker rechts (flip, Blick nach links zu ihm) werden sichtbar; eine Note steigt auf.
- **Ton:** Oboe spielt den Ton A, alle stimmen ein

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_konzertsaal` |  | 0 | – | – |  |  |
| podest | `buehne_podest` |  | 1.5 | x66 y170 s0.62 | x66 y170 s0.62 |  |  |
| dirigent | `dirigent` |  | 1.7 | x66 y157 s0.5 | x66 y157 s0.5 |  |  |
| musiker0 | `musiker` (gespiegelt) | `{"inst":"violine","haut":"#e8b98a","haar":"lang","haarfarbe":"#7a4a1f"}` | 1.6 | x170 y172 s0.5 o0 | x170 y172 s0.5 |  |  |
| musiker1 | `musiker` (gespiegelt) | `{"inst":"cello","haut":"#8d5a3a","haar":"kurz","haarfarbe":"#3b2a1e"}` | 1.6 | x240 y172 s0.5 o0 | x240 y172 s0.5 |  |  |
| musiker2 | `musiker` (gespiegelt) | `{"inst":"querfloete","haut":"#f1c9a0","haar":"glatze","haarfarbe":"#222222","kleidung":"bunt","farbe":"#5cb85c"}` | 1.4 | x196 y153 s0.44 o0 | x196 y153 s0.44 |  |  |
| musiker3 | `musiker` (gespiegelt) | `{"inst":"klarinette","haut":"#e0a96d","haar":"locken","haarfarbe":"#5a3a22"}` | 1.4 | x252 y153 s0.44 o0 | x252 y153 s0.44 |  |  |
| musiker4 | `musiker` (gespiegelt) | `{"inst":"trompete","haut":"#c98e5a","haar":"zopf","haarfarbe":"#d4a02a"}` | 1.2 | x222 y138 s0.4 o0 | x222 y138 s0.4 |  |  |
| publikum | `publikum_reihe` | `{"n":11,"arme":"ruhig"}` | 2 | x148 y213 s0.72 | x148 y213 s0.72 |  |  |
| note1 | `note_viertel` | `{"f":"#e63946"}` | 1.9 | x110 y112 s0.7 o0 | x116 y80 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.4 | x30 y208 s0.36 | x30 y208 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Dirigent hebt den Taktstock. Alle Musiker schauen zu ihm. Dann geht es los! | Der Dirigent steht vorn auf dem Podest und trägt einen schwarzen Frack. Mit dem Taktstock zeigt er den Takt. Eine große Bewegung heißt laut, eine kleine heißt leise. Vorher spielt die Oboe den Ton A, und alle stimmen danach ihre Instrumente. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Dirigent spielt selbst nichts. Er zeigt mit Taktstock und Händen, wann es losgeht, wie schnell und wie laut gespielt wird. |

### Seite 3: Die Streicher

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-03-start.svg) | ![Ende](orchester/seite-03-ende.svg) |

- **Hintergrund:** bg_buehne
- **Animation (Start → Ende):** Die Bögen streichen hin und her; Noten steigen auf. Die Musiker blicken nach rechts.
- **Ton:** Geigen, Celli, Kontrabass

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_buehne` |  | 0 | – | – |  |  |
| violine | `violine` |  | 1.6 | x76 y206 s1.7 | x76 y206 s1.7 |  |  |
| musiker5 | `musiker` | `{"inst":"violine","haut":"#e8b98a","haar":"dutt","haarfarbe":"#222222"}` | 1.2 | x138 y170 s0.44 | x138 y170 s0.44 |  |  |
| musiker6 | `musiker` | `{"inst":"cello","haut":"#8d5a3a","haar":"lang","haarfarbe":"#7a4a1f","kleidung":"bunt","farbe":"#5cb85c"}` | 1.6 | x176 y205 s0.5 | x176 y205 s0.5 |  |  |
| musiker7 | `musiker` | `{"inst":"kontrabass","haut":"#f1c9a0","haar":"kurz","haarfarbe":"#3b2a1e"}` | 1.6 | x242 y205 s0.46 | x242 y205 s0.46 |  |  |
| note1 | `note_achtel` | `{"f":"#e63946","paar":true}` | 1.9 | x150 y100 s0.8 o0 | x156 y70 s0.8 |  |  |
| note2 | `note_viertel` | `{"f":"#2e86de"}` | 1.9 | x205 y96 s0.8 o0 | x200 y66 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.4 | x22 y206 s0.4 | x22 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Streicher haben Saiten. Der Bogen streicht über die Saiten, und es klingt. Die Geige ist klein, das Cello ist groß. | Geige, Cello und Kontrabass gehören zu den Streichinstrumenten. Sie haben Saiten, über die ein Bogen mit Haaren streicht. Man kann die Saiten auch zupfen. Die Geige ist am kleinsten, der Kontrabass so groß, dass der Spieler steht. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Streicher haben Saiten. Man streicht sie mit dem Bogen oder zupft sie mit den Fingern. |

### Seite 4: Die Holzbläser

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-04-start.svg) | ![Ende](orchester/seite-04-ende.svg) |

- **Hintergrund:** bg_buehne
- **Animation (Start → Ende):** Das Rohrblatt am Mundstück zittert; die Flötenspielerin spielt, eine Note steigt auf.
- **Ton:** Flöte, Oboe, Klarinette, Fagott

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_buehne` |  | 0 | – | – |  |  |
| floete | `querfloete` |  | 1.6 | x76 y208 s1.3 | x76 y208 s1.3 |  |  |
| oboe | `oboe` |  | 1.6 | x128 y208 s1.5 | x128 y208 s1.5 |  |  |
| klar | `klarinette` |  | 1.6 | x166 y208 s1.5 | x166 y208 s1.5 |  |  |
| fagott | `fagott` |  | 1.6 | x222 y208 | x222 y208 |  |  |
| mund | `klarinette_mundstueck` |  | 1.5 | x266 y140 s0.6 | x266 y140 s0.6 |  |  |
| musiker8 | `musiker` | `{"inst":"querfloete","haut":"#e0a96d","haar":"glatze","haarfarbe":"#222222"}` | 1.7 | x262 y206 s0.42 | x262 y206 s0.42 |  |  |
| note1 | `note_viertel` | `{"f":"#9b5de5"}` | 1.9 | x262 y120 s0.7 o0 | x268 y86 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.4 | x26 y206 s0.4 | x26 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Holzbläser pusten in ihre Instrumente. Flöte, Oboe, Klarinette und Fagott klingen alle ganz anders. | Holzbläser machen Töne mit Luft. Klarinette, Oboe und Fagott haben dafür ein winziges Blättchen aus Schilfrohr, das beim Blasen zittert. Bei der Querflöte streicht die Luft über ein Loch. Mit den Klappen verändern die Spieler den Ton. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bei Klarinette, Oboe und Fagott schwingt ein dünnes Rohrblatt. Die Querflöte ist aus Metall und gehört trotzdem zu den Holzbläsern. |

### Seite 5: Die Blechbläser

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-05-start.svg) | ![Ende](orchester/seite-05-ende.svg) |

- **Hintergrund:** bg_buehne
- **Animation (Start → Ende):** Die Posaunistin spielt (Blick nach rechts), eine Note steigt auf.
- **Ton:** Trompete, Horn, Posaune, Tuba

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_buehne` |  | 0 | – | – |  |  |
| trompete | `trompete` |  | 1.6 | x76 y206 s1.5 | x76 y206 s1.5 |  |  |
| horn | `horn` |  | 1.6 | x160 y206 s1.4 | x160 y206 s1.4 |  |  |
| tuba | `tuba` |  | 1.6 | x256 y206 s1.1 | x256 y206 s1.1 |  |  |
| musiker9 | `musiker` | `{"inst":"posaune","haut":"#c98e5a","haar":"dutt","haarfarbe":"#5a3a22"}` | 1.2 | x178 y158 s0.4 | x178 y158 s0.4 |  |  |
| note1 | `note_achtel` | `{"f":"#ff8c00"}` | 1.9 | x215 y112 s0.7 o0 | x222 y80 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.4 | x18 y206 s0.36 | x18 y206 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Trompete, Horn, Posaune und Tuba glänzen golden. Man pustet hinein und lässt die Lippen kribbeln. Das klingt laut und strahlend! | Blechbläser sind aus Metall. Der Spieler summt mit den Lippen in das Mundstück. Das Rohr ist sehr lang, aber zu Schleifen gebogen. Bei der Trompete ändern drei Ventile den Ton, bei der Posaune der Zug. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bei Blechbläsern summen die Lippen im Mundstück. Das lange, gebogene Rohr macht den Ton laut und kräftig. |

### Seite 6: Das Schlagwerk

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-06-start.svg) | ![Ende](orchester/seite-06-ende.svg) |

- **Hintergrund:** bg_buehne
- **Animation (Start → Ende):** Der Paukenspieler schlägt abwechselnd mit beiden Schlägeln; Schallwellen und eine Note steigen auf.
- **Ton:** Pauken, Becken, Triangel, Xylofon

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_buehne` |  | 0 | – | – |  |  |
| musiker10 | `musiker` | `{"inst":"pauke","haut":"#e8b98a","haar":"zopf","haarfarbe":"#d4a02a","kleidung":"bunt","farbe":"#5cb85c"}` | 1.7 | x58 y206 s0.72 | x58 y206 s0.72 |  |  |
| trommel | `grosse_trommel` |  | 1.6 | x160 y206 s0.7 | x160 y206 s0.7 |  |  |
| becken | `becken` |  | 1.6 | x222 y206 s0.75 | x222 y206 s0.75 |  |  |
| triangel | `triangel` |  | 1.6 | x262 y206 s0.75 | x262 y206 s0.75 |  |  |
| xylofon | `xylofon` |  | 1.4 | x244 y126 s0.42 | x244 y126 s0.42 |  |  |
| wellen | `schallwellen` | `{"n":2}` | 1.8 | x240 y132 s0.3 o0 | x250 y132 s0.7 o0.9 |  |  |
| note1 | `note_viertel` | `{"f":"#e63946"}` | 1.9 | x100 y112 s0.7 o0 | x106 y80 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.4 | x14 y206 s0.34 | x14 y206 s0.34 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Schlagwerk macht Bumm, Ting und Tschin! Man schlägt mit Stöcken auf Pauken, Trommeln und Becken. | Zum Schlagwerk gehören Pauken, die große Trommel, Becken, Triangel und das Xylofon. Der Spieler schlägt auf Fell, Holz oder Metall. Das Xylofon hat Holzstäbe: lange Stäbe klingen tief, kurze hoch. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Beim Schlagwerk schlägt man auf Fell, Holz oder Metall. Alles, was man schlägt, schwingt und klingt. |

### Seite 7: Der Schall schwingt

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-07-start.svg) | ![Ende](orchester/seite-07-ende.svg) |

- **Hintergrund:** bg_buehne
- **Animation (Start → Ende):** Die Saite in der Zauberlupe schwingt; Schallwellenbögen wandern von der Geige nach rechts zum Kind.
- **Ton:** Ein langer Geigenton

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_buehne` |  | 0 | – | – |  |  |
| violine | `violine` |  | 1.6 | x52 y206 s1.7 | x52 y206 s1.7 |  |  |
| lupe | `saite_schwingend` |  | 1.7 | x160 y206 s1.5 | x160 y206 s1.5 |  |  |
| w1 | `schallwellen` | `{}` | 1.8 | x218 y140 s0.5 o0.9 | x244 y140 s1.3 o0 |  |  |
| w2 | `schallwellen` | `{}` | 1.8 | x222 y140 s0.4 o0 | x250 y140 s1.2 o0.9 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.4 | x272 y206 s0.5 | x272 y206 s0.5 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wenn die Saite klingt, wackelt sie ganz schnell hin und her. Man sieht es kaum. Die Luft trägt den Klang bis zu {kind.name_gen} Ohr. | Wie kommt der Klang zum Ohr? Wenn der Bogen streicht, schwingt die Saite hin und her. Sie schubst die Luft an, und die Luft schubst weiter: Eine unsichtbare Welle wandert durch den Saal bis ins Ohr. Das nennt man Schall. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ein Ton ist eine Schwingung. Die Saite wackelt hin und her und schiebt die Luft an. So wandert der Schall als Welle bis zum Ohr. |

### Seite 8: Hohe und tiefe Töne

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-08-start.svg) | ![Ende](orchester/seite-08-ende.svg) |

- **Hintergrund:** bg_buehne
- **Animation (Start → Ende):** Die Wellen laufen nach rechts: links schnell und eng (hoch), rechts langsam und weit (tief).
- **Ton:** Piccolo hoch, Tuba tief

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_buehne` |  | 0 | – | – |  |  |
| piccolo | `piccolo` |  | 1.6 | x56 y204 s0.75 | x56 y204 s0.75 |  |  |
| violine | `violine` |  | 1.6 | x98 y204 s0.75 | x98 y204 s0.75 |  |  |
| tuba | `tuba` |  | 1.6 | x172 y204 s0.75 | x172 y204 s0.75 |  |  |
| bass | `kontrabass` |  | 1.6 | x246 y204 s0.75 | x246 y204 s0.75 |  |  |
| hoch | `wellen_hoch_tief` | `{"ton":"hoch"}` | 1.7 | x78 y126 s0.85 | x78 y126 s0.85 |  |  |
| tief | `wellen_hoch_tief` | `{"ton":"tief"}` | 1.7 | x200 y118 s0.85 | x200 y118 s0.85 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.4 | x18 y206 s0.36 | x18 y206 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Kleine Instrumente klingen hoch und fein. Große Instrumente klingen tief und brummig. | Der Piccolo ist eine winzige Flöte und piepst hoch. Die große Tuba und der Kontrabass brummen tief. Bei hohen Tönen schwingt es sehr schnell, bei tiefen Tönen langsam. Kurze Saiten und kurze Rohre schwingen meist schneller als lange. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Schwingt etwas schnell, klingt der Ton hoch. Schwingt es langsam, klingt er tief. Kleine Instrumente klingen meist hoch, große tief. |

### Seite 9: Applaus

| Startbild | Endbild |
|---|---|
| ![Start](orchester/seite-09-start.svg) | ![Ende](orchester/seite-09-ende.svg) |

- **Hintergrund:** bg_konzertsaal
- **Animation (Start → Ende):** Der Dirigent verbeugt sich, Musiker und Publikum klatschen (Hände bewegen sich), das Hände-Zeichen klatscht, Noten steigen auf.
- **Ton:** Applaus, Bravorufe

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_konzertsaal` |  | 0 | – | – |  |  |
| podest | `buehne_podest` |  | 1.5 | x148 y172 s0.55 | x148 y172 s0.55 |  |  |
| dirigent | `dirigent` | `{"ansicht":"vorn"}` | 1.7 | x148 y162 s0.46 | x148 y162 s0.46 |  |  |
| musiker11 | `musiker` | `{"ansicht":"vorn","arme":"klatschen","haut":"#e8b98a","haar":"kurz","haarfarbe":"#3b2a1e"}` | 1.4 | x84 y168 s0.36 | x84 y168 s0.36 |  |  |
| musiker12 | `musiker` | `{"ansicht":"vorn","arme":"hoch","haut":"#f1c9a0","haar":"lang","haarfarbe":"#7a4a1f","kleidung":"bunt","farbe":"#e08a2b"}` | 1.4 | x112 y168 s0.36 | x112 y168 s0.36 |  |  |
| musiker13 | `musiker` | `{"ansicht":"vorn","arme":"klatschen","haut":"#c98e5a","haar":"dutt","haarfarbe":"#222222"}` | 1.4 | x184 y168 s0.36 | x184 y168 s0.36 |  |  |
| musiker14 | `musiker` | `{"ansicht":"vorn","arme":"hoch","haut":"#8d5a3a","haar":"zopf","haarfarbe":"#d4a02a","kleidung":"bunt","farbe":"#9b5de5"}` | 1.4 | x212 y168 s0.36 | x212 y168 s0.36 |  |  |
| musiker15 | `musiker` | `{"ansicht":"vorn","arme":"hoch","haut":"#e0a96d","haar":"locken","haarfarbe":"#5a3a22"}` | 1.2 | x96 y148 s0.32 | x96 y148 s0.32 |  |  |
| musiker16 | `musiker` | `{"ansicht":"vorn","arme":"klatschen","haut":"#e8b98a","haar":"glatze","haarfarbe":"#222222","kleidung":"bunt","farbe":"#e08a2b"}` | 1.2 | x124 y148 s0.32 | x124 y148 s0.32 |  |  |
| musiker17 | `musiker` | `{"ansicht":"vorn","arme":"hoch","haut":"#f1c9a0","haar":"kurz","haarfarbe":"#3b2a1e"}` | 1.2 | x172 y148 s0.32 | x172 y148 s0.32 |  |  |
| musiker18 | `musiker` | `{"ansicht":"vorn","arme":"klatschen","haut":"#c98e5a","haar":"lang","haarfarbe":"#7a4a1f","kleidung":"bunt","farbe":"#9b5de5"}` | 1.2 | x200 y148 s0.32 | x200 y148 s0.32 |  |  |
| musiker19 | `musiker` | `{"ansicht":"vorn","arme":"hoch","haut":"#8d5a3a","haar":"dutt","haarfarbe":"#222222"}` | 1.2 | x228 y148 s0.32 | x228 y148 s0.32 |  |  |
| publikum | `publikum_reihe` | `{"n":11,"arme":"klatschen"}` | 2 | x148 y213 s0.72 | x148 y213 s0.72 |  |  |
| applaus | `applaus` |  | 1.9 | x254 y100 s0.9 | x254 y100 s0.9 |  |  |
| note1 | `note_viertel` | `{"f":"#e63946"}` | 1.9 | x60 y130 s0.7 o0 | x56 y96 s0.7 |  |  |
| note2 | `note_achtel` | `{"f":"#5cb85c","paar":true}` | 1.9 | x238 y134 s0.7 o0 | x232 y104 s0.7 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.4 | x148 y213 s0.34 | x148 y213 s0.34 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Konzert ist zu Ende. Alle klatschen laut! {kind.name} klatscht mit. Bravo, Orchester! | Das Konzert ist aus. Der Dirigent verbeugt sich, und das Publikum klatscht. Auch das Klatschen ist Schall: Viele Hände schlagen aufeinander. {kind.name} hat heute gelernt, wie ein Orchester klingt. Bravo! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Applaus ist der Dank an alle: Musiker, Dirigent und die vielen Stunden Üben. |
