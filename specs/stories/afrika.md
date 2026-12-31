# Geschichte: Eine Safari in Afrika

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `afrika` |
| Anlass | Lernen: Tiere und Landschaft Afrikas |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Leise sein und gut schauen! |
| Erzählform | Er/Sie-Form im Präsens; jede Seite endet mit einer Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz) |
| Musik | Trommeln und Rasseln, Savannen-Geräusche (Grillen, Vögel) |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Ankunft in der Savanne

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-01-start.svg) | ![Ende](afrika/seite-01-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne), Jeep kommt an
- **Animation (Start → Ende):** Der Jeep fährt von links ins Bild und hält an, das Kind winkt.
- **Ton:** Motorbrummen, Grillen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| jeep | `jeep` |  | 1.6 | x-40 y196 s1.2 | x150 y196 s1.2 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x-20 y204 s0.38 | x226 y204 s0.38 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Willkommen in Afrika! Im Jeep geht es in die Savanne. Dort wächst hohes Gras und nur wenige Bäume. | Willkommen in Afrika! Im Jeep fährt {kind.name} in die Savanne. Das ist eine weite Graslandschaft mit nur wenigen Bäumen. Es ist heiß, und weit hinten ragt ein hoher Berg in den Himmel. |
| wissen | 196, 100, 92 |  | immer, nur 6–8 | – | Afrika ist der zweitgrößte Kontinent der Erde. Die Savanne ist eine weite Graslandschaft. |

### Seite 2: Die Elefanten

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-02-start.svg) | ![Ende](afrika/seite-02-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne), Elefantenmutter mit Kalb
- **Animation (Start → Ende):** Die Elefanten stapfen von rechts herein, das Kalb folgt der Mutter.
- **Ton:** Trompeten, dumpfe Schritte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| akazie | `akazie` |  | 1 | x250 y150 | x250 y150 |  |  |
| elefant | `elefant` (gespiegelt) |  | 1.6 | x290 y198 s1.7 | x200 y198 s1.7 |  |  |
| kalb | `elefant` (gespiegelt) |  | 1.7 | x360 y206 s0.8 | x130 y206 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2 | x52 y204 s0.4 | x52 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein Elefant mit seinem Kleinen! Der Rüssel ist Nase und Hand zugleich. Damit duscht er sich sogar. | Eine Elefantenmutter kommt mit ihrem Kalb. {kind.name} staunt. Mit dem Rüssel kann sie riechen, trinken, Gras greifen und sich sogar mit Wasser abduschen. Das Kalb bleibt immer dicht bei ihr. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Elefanten sind die größten Landtiere. Ihr Rüssel ist Nase, Hand und Trinkschlauch in einem. |

### Seite 3: Die Giraffen

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-03-start.svg) | ![Ende](afrika/seite-03-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne), Giraffen fressen von der Akazie
- **Animation (Start → Ende):** Die Giraffe streckt ihren Hals zur Akazie, das Junge steht daneben.
- **Ton:** leises Kauen, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| akazie | `akazie` |  | 1 | x236 y176 s1.5 | x236 y176 s1.5 |  |  |
| giraffe | `giraffe` |  | 1.6 | x150 y200 s1.2 | x176 y200 s1.2 |  |  |
| junges | `giraffe` |  | 1.7 | x112 y206 s0.66 | x112 y206 s0.66 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x48 y204 s0.4 | x48 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Eine Giraffe! Sie ist riesig. Mit ihrem langen Hals kommt sie an die Blätter ganz oben im Baum. | Eine Giraffe streckt ihren langen Hals zur Akazie und knabbert die Blätter ganz oben ab. Dort kommen andere Tiere nicht hin. Das Junge steht dicht neben ihr und schaut zu. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Giraffen haben den längsten Hals aller Tiere. Trotzdem haben sie, wie wir Menschen, nur sieben Halswirbel. |

### Seite 4: Streifen über Streifen

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-04-start.svg) | ![Ende](afrika/seite-04-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne), Zebraherde
- **Animation (Start → Ende):** Die Zebras traben von rechts nach links durchs Bild.
- **Ton:** Hufgetrappel, Wiehern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| zebra1 | `zebra` (gespiegelt) |  | 1.6 | x330 y192 s1.3 | x230 y192 s1.3 |  |  |
| zebra2 | `zebra` (gespiegelt) |  | 1.7 | x370 y200 s1.5 | x170 y200 s1.5 |  |  |
| zebra3 | `zebra` (gespiegelt) |  | 1.8 | x420 y206 s1.1 | x100 y206 s1.1 |  |  |
| kind | `kind` (gespiegelt) | `{"arms":"down","expr":"wow"}` | 2 | x262 y204 s0.38 | x262 y204 s0.38 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Schau, die Zebras! Viele Streifen, aber kein Zebra sieht aus wie das andere. | Eine ganze Zebraherde galoppiert vorbei. Weißt du, was das Besondere ist? Jedes Zebra hat ein anderes Streifenmuster. Es gibt keine zwei, die gleich aussehen. Zusammen in der Herde sind sie sicherer vor Raubtieren. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Das Streifenmuster ist bei jedem Zebra einzigartig – wie bei uns der Fingerabdruck. |

### Seite 5: Das Löwenrudel

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-05-start.svg) | ![Ende](afrika/seite-05-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne), Löwen im Schatten der Akazie
- **Animation (Start → Ende):** Die Löwen ruhen im Schatten, die kleinen Löwen tapsen herum.
- **Ton:** tiefes Brüllen in der Ferne, Fliegen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| akazie | `akazie` |  | 1 | x206 y162 s1.7 | x206 y162 s1.7 |  |  |
| loewe | `loewe` |  | 1.6 | x158 y194 s1.25 | x158 y194 s1.25 |  |  |
| loewin | `loewe` (gespiegelt) | `{"maehne":false}` | 1.7 | x272 y204 | x272 y204 |  |  |
| junges | `loewe` (gespiegelt) | `{"maehne":false}` | 1.8 | x140 y206 s0.6 | x122 y206 s0.6 |  |  |
| jeep | `jeep` |  | 1.5 | x46 y194 s0.8 | x46 y194 s0.8 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x78 y200 s0.36 | x78 y200 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Löwen! Sie ruhen im Schatten. {kind.name} bleibt ganz leise im Jeep. | Im Schatten der Akazie ruht ein Löwenrudel. {kind.name} beobachtet es leise vom Jeep aus. Die Löwen dösen fast den ganzen Tag, aber am Abend werden sie wach. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Löwen leben als Familie im Rudel. Meistens jagen die Löwinnen, und der Löwe beschützt das Revier. |

### Seite 6: Das Nashorn

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-06-start.svg) | ![Ende](afrika/seite-06-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne), Nashorn, Jeep hält Abstand
- **Animation (Start → Ende):** Das Nashorn trottet gemächlich durchs Bild.
- **Ton:** Schnauben, Stapfen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| nashorn | `nashorn` (gespiegelt) |  | 1.6 | x250 y198 s1.6 | x190 y198 s1.6 |  |  |
| jeep | `jeep` |  | 1.5 | x46 y196 s0.8 | x46 y196 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x92 y202 s0.36 | x92 y202 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein Nashorn! Es hat ein dickes Fell und ein Horn auf der Nase. Es sieht nicht gut, aber es riecht und hört sehr gut. | Ein Nashorn trottet durchs Gras. Es hat ein dickes Fell und zwei Hörner auf der Nase. Es sieht nicht besonders gut, aber es hört und riecht dafür umso besser. Deshalb bleibt {kind.name} ganz still. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Nashörner sind selten und werden beschützt. Ihr Horn besteht aus demselben Stoff wie unsere Fingernägel. |

### Seite 7: Am Wasserloch

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-07-start.svg) | ![Ende](afrika/seite-07-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne), Wasserloch mit vielen Tieren
- **Animation (Start → Ende):** Tiere kommen zum Wasserloch und trinken friedlich nebeneinander.
- **Ton:** Plätschern, leise Tiergeräusche

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| wasser | `wasserloch` |  | 1 | x160 y188 s2 | x160 y188 s2 |  |  |
| flusspferd | `flusspferd` |  | 1.5 | x164 y190 s0.9 | x164 y190 s0.9 |  |  |
| elefant | `elefant` |  | 1.4 | x244 y180 s0.9 | x244 y180 s0.9 |  |  |
| giraffe | `giraffe` |  | 1.4 | x70 y178 | x70 y178 |  |  |
| zebra | `zebra` |  | 1.6 | x20 y206 s0.9 | x112 y206 s0.9 |  |  |
| kind | `kind` (gespiegelt) | `{"arms":"wave","expr":"happy"}` | 2 | x276 y204 s0.34 | x276 y204 s0.34 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Am Wasserloch trinken alle Tiere zusammen. Hier gibt es keinen Streit. Wasser ist kostbar. | Es ist heiß und trocken. Am Wasserloch treffen sich viele Tiere zum Trinken: Elefant, Giraffe, Zebra und Flusspferd. Hier gibt es keinen Streit, denn das Wasser ist für alle da. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | In der Savanne gibt es monatelang kaum Regen. Wasserlöcher sind lebenswichtig für alle Tiere. |

### Seite 8: Abend in der Savanne

| Startbild | Endbild |
|---|---|
| ![Start](afrika/seite-08-start.svg) | ![Ende](afrika/seite-08-ende.svg) |

- **Hintergrund:** Savanne (bg_savanne) im Abendlicht, Jeep fährt heim
- **Animation (Start → Ende):** Der Jeep fährt dem Sonnenuntergang entgegen, Tiere stehen als Silhouetten am Horizont.
- **Ton:** Grillen, ruhige Musik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_savanne` |  | 0 | – | – |  |  |
| abend | `abendlicht` |  | 0.5 | – | – |  |  |
| giraffe | `giraffe` |  | 1 | x226 y150 s0.7 | x226 y150 s0.7 |  |  |
| elefant | `elefant` |  | 1 | x262 y156 s0.5 | x262 y156 s0.5 |  |  |
| jeep | `jeep` |  | 1.6 | x60 y200 s1.2 | x132 y200 s1.2 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x60 y200 s0.36 | x132 y200 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Die Sonne geht unter. Was für ein Tag! In Afrika leben Tiere frei, und wir müssen sie schützen. | Die Sonne wird rot und sinkt hinter die Berge. {kind.name} fährt zurück zur Lodge und hat so viel gesehen, wie noch nie. Die Tiere leben hier frei, und deshalb gibt es große Nationalparks, die sie beschützen. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Nationalparks schützen die wilden Tiere und ihr Zuhause. Ranger passen dort auf sie auf. |
