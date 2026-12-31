# Geschichte: Wie funktioniert eine Stadt?

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `stadt` |
| Anlass | Lernen: Stadt, Versorgung, Verkehr |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 11 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Alle arbeiten zusammen. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Einrichtung der Stadt mit Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz) |
| Musik | Lebhafte Stadtmusik, am Ende ruhiger Park |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Willkommen in der Stadt

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-01-start.svg) | ![Ende](stadt/seite-01-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Der Bus fährt durch die Stadt.
- **Ton:** Stadtgeräusche, Hupen, Stimmen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| h1 | `hochhaus` | `{"h":120,"w":36}` | 1 | x196 y178 s1.1 | x196 y178 s1.1 |  |  |
| h2 | `hochhaus` | `{"h":90,"w":30,"f":"#c0846a"}` | 1.1 | x236 y178 s1.1 | x236 y178 s1.1 |  |  |
| h3 | `hochhaus` | `{"h":140,"w":30,"f":"#6f9a8c"}` | 1 | x272 y178 s1.1 | x272 y178 s1.1 |  |  |
| bus | `bus` |  | 1.6 | x-50 y196 s0.9 | x130 y196 s0.9 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das ist die Stadt! Hier wohnen ganz viele Menschen nah beieinander. Alles, was sie brauchen, ist in der Nähe. | Heute besucht {kind.name} die Stadt. Hier wohnen viele tausend Menschen eng zusammen, in Häusern und Hochhäusern. Damit alle Wasser, Strom, Ärzte, Schulen und Busse haben, arbeiten viele Menschen zusammen. {kind.name} schaut hinter die Kulissen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | In einer Stadt leben viele Menschen auf engem Raum. Darum braucht sie viele gemeinsame Einrichtungen. |

### Seite 2: Das Rathaus

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-02-start.svg) | ![Ende](stadt/seite-02-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Der Bürgermeister geht zum Rathaus.
- **Ton:** Glockenschlag

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| rathaus | `rathaus` |  | 1.4 | x186 y184 s1.1 | x186 y184 s1.1 |  |  |
| bm | `beruf` | `{"art":"buergermeister"}` | 1.7 | x300 y206 s0.45 | x268 y206 s0.45 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Rathaus arbeiten die Menschen, die die Stadt leiten. Der Bürgermeister ist der Chef der Stadt. | Das Rathaus ist das Haus der Stadt. Hier arbeiten die Bürgermeisterin und viele andere, die entscheiden, wo eine neue Straße oder ein neuer Spielplatz gebaut wird. Hier bekommt man auch den Ausweis und meldet sich an, wenn man umzieht. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Bürgermeisterin und der Stadtrat entscheiden gemeinsam, was in der Stadt passiert. Gewählt werden sie von den Bürgern. |

### Seite 3: Am Bahnhof

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-03-start.svg) | ![Ende](stadt/seite-03-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Der Zug fährt in den Bahnhof.
- **Ton:** Bahnhofsdurchsage, Zugpfeife

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| bahnhof | `bahnhof` |  | 1.2 | x166 y180 s1.3 | x166 y180 s1.3 |  |  |
| zug | `zug` (gespiegelt) |  | 1.6 | x420 y206 s1.5 | x196 y206 s1.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.3 | x52 y206 s0.3 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Am Bahnhof fahren die Züge ab. Sie bringen Menschen in andere Städte. Das geht viel schneller als zu Fuß. | Am Bahnhof halten die Züge. Viele Menschen kommen hier an oder fahren weiter in andere Städte. {kind.name} wartet am Gleis. Weil viele Menschen im Zug sitzen, fahren weniger Autos, und das ist gut für die Luft. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bahnen bringen viele Menschen auf einmal ans Ziel und verbrauchen weniger Energie als viele Autos. |

### Seite 4: Das Krankenhaus

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-04-start.svg) | ![Ende](stadt/seite-04-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Der Arzt winkt.
- **Ton:** Piepsen, Martinshorn von fern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| kh | `krankenhaus` |  | 1.2 | x196 y182 s1.25 | x196 y182 s1.25 |  |  |
| rw | `krankenwagen` |  | 1.6 | x-50 y204 s0.9 | x122 y204 s0.9 |  |  |
| arzt | `beruf` | `{"art":"arzt"}` | 1.7 | x270 y206 s0.45 | x250 y206 s0.45 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Krankenhaus ist für Menschen, die sehr krank sind. Hier arbeiten Ärzte und Schwestern, auch nachts. | Das Krankenhaus hat rund um die Uhr geöffnet. Wer sich schwer verletzt oder operiert werden muss, wird hier behandelt. Ärzte, Pflegerinnen und Pfleger arbeiten Tag und Nacht, auch am Sonntag. Das rote Kreuz zeigt von Weitem: Hier gibt es Hilfe. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Krankenhaus ist rund um die Uhr jemand da. Auch am Sonntag und mitten in der Nacht. |

### Seite 5: Wasser für jedes Haus

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-05-start.svg) | ![Ende](stadt/seite-05-ende.svg) |

- **Hintergrund:** bg_untergrund
- **Animation (Start → Ende):** Wasser fließt durch die Rohre.
- **Ton:** Leises Gluckern, Plätschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_untergrund` |  | 0 | – | – |  |  |
| turm | `windrad` | `{"dreht":true}` | 1.4 | x176 y60 s0.62 | x176 y60 s0.62 |  |  |
| haus | `haus` | `{"h":46,"licht":true}` | 1.4 | x262 y60 s0.85 | x262 y60 s0.85 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x218 y64 s0.28 | x218 y64 s0.28 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Unter der Straße liegen Rohre. Pumpen schicken das saubere Wasser durch die Rohre bis in alle Häuser. Sie laufen mit Strom, zum Beispiel vom Windrad. | Unter der Straße liegen viele Rohre. Im Wasserwerk wird das Wasser sauber gemacht, und Pumpen drücken es durch die blauen Rohre zu jedem Haus, bis in die Küche und ins Bad. Die Pumpen brauchen Strom, den heute oft Windräder liefern. Wenn {kind.name} den Hahn aufdreht, kommt das Wasser also von weit her. |
| wissen | 196, 168, 92 |  | immer, nur 6–8 | – | Das Wasser kommt aus dem Wasserwerk durch Rohre unter der Straße in jedes Haus. |

### Seite 6: Wohin fließt das Abwasser?

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-06-start.svg) | ![Ende](stadt/seite-06-ende.svg) |

- **Hintergrund:** bg_untergrund
- **Animation (Start → Ende):** Das Abwasser fließt nach links.
- **Ton:** Gluckern in der Röhre

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_untergrund` |  | 0 | – | – |  |  |
| haus | `haus` | `{"h":46,"licht":true}` | 1.4 | x262 y60 s0.85 | x262 y60 s0.85 |  |  |
| tropfen | `blasen` | `{"n":6}` | 1.6 | x230 y150 s1.2 | x90 y132 s1.2 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x218 y64 s0.28 | x218 y64 s0.28 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Gebrauchtes Wasser läuft durch dicke Rohre unter der Straße ins Klärwerk. Dort wird es wieder sauber. | Wenn wir Wasser benutzen, wird es schmutzig. Es fließt durch das große braune Rohr, den Kanal, bis zum Klärwerk am Stadtrand. Dort wird es sauber gemacht, bevor es zurück in den Fluss darf. So bleiben Flüsse und Seen sauber. |
| wissen | 196, 168, 92 |  | immer, nur 6–8 | – | Schmutzwasser fließt im Kanal ins Klärwerk und wird dort gereinigt. Nur Wasser darf in den Abfluss, nichts anderes. |

### Seite 7: Strom und Telefon für alle

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-07-start.svg) | ![Ende](stadt/seite-07-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Die Leitungen schwingen leicht im Wind.
- **Ton:** Brummen der Leitungen, Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| kw | `kraftwerk` |  | 1.2 | x104 y184 | x104 y184 |  |  |
| mast1 | `strommast` |  | 1.3 | x196 y182 s1.2 | x196 y182 s1.2 |  |  |
| mast2 | `strommast` |  | 1.3 | x250 y182 s1.2 | x250 y182 s1.2 |  |  |
| l1 | `leitung` | `{"l":54,"durchhang":6}` | 1.4 | x196 y76 | x196 y76 |  |  |
| l2 | `leitung` | `{"l":54,"durchhang":6}` | 1.4 | x196 y92 | x196 y92 |  |  |
| haus | `haus` | `{"h":46,"licht":true}` | 1.4 | x284 y182 s0.75 | x284 y182 s0.75 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Windräder und Solarzellen machen Strom. Der kommt durch Leitungen in jedes Haus. So gehen Licht und Telefon. | Strom wird zum Beispiel von Windrädern und Solarzellen erzeugt, und über Masten und Leitungen läuft er in die Stadt. In jedem Haus kommt er an der Steckdose heraus. Telefon und Internet kommen durch Kabel – dünne in der Erde oder in der Luft – zu jedem Haus. Ohne Strom gehen Licht, Kühlschrank und Computer nicht. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Strom und Telefon kommen durch Kabel zu jedem Haus. Sparen wir Strom, schützen wir die Umwelt. |

### Seite 8: Die Müllabfuhr kommt

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-08-start.svg) | ![Ende](stadt/seite-08-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Der Müllwagen fährt vorbei.
- **Ton:** Motor, Tonnenscheppern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| wagen | `muellwagen` |  | 1.5 | x-50 y196 s1.2 | x170 y196 s1.2 |  |  |
| t1 | `muelltonne` |  | 1.4 | x240 y204 s1.8 | x240 y204 s1.8 |  |  |
| t2 | `muelltonne` | `{"f":"#f4c430"}` | 1.4 | x262 y204 s1.8 | x262 y204 s1.8 |  |  |
| t3 | `muelltonne` | `{"f":"#6e6e76"}` | 1.4 | x284 y204 s1.8 | x284 y204 s1.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Jede Woche fährt die Müllabfuhr durch die Straßen und leert die Tonnen. Altes Papier und Flaschen werden wiederverwertet. | Damit die Stadt sauber bleibt, fährt die Müllabfuhr jede Woche durch die Straßen und leert die Tonnen. Es gibt verschiedene Tonnen: blau für Papier, gelb für Verpackungen, grau für Restmüll. Aus altem Papier und Plastik wird Neues gemacht. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Mülltrennung spart Rohstoffe: Aus altem Papier, Glas und Plastik kann man Neues machen. |

### Seite 9: Verkehr in der Stadt

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-09-start.svg) | ![Ende](stadt/seite-09-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Die Ampel schaltet, die Autos fahren los.
- **Ton:** Hupen, Ampelknacken

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| ampel | `ampel` | `{"wechsel":true}` | 1.3 | x150 y190 s1.6 | x150 y190 s1.6 |  |  |
| auto | `auto` |  | 1.5 | x-40 y200 s1.05 | x106 y200 s1.05 |  |  |
| bus | `bus` (gespiegelt) |  | 1.4 | x420 y198 s1.25 | x250 y198 s1.25 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Rot heißt stehen, Grün heißt gehen. Die Ampel regelt, wer wann fahren darf. So passiert nichts. | In der Stadt fahren Autos, Busse, Straßenbahnen und Radfahrer. Damit es keinen Unfall gibt, gibt es Regeln und Ampeln. Rot heißt: stehen bleiben. Grün heißt: gehen oder fahren. Busse fahren nach Fahrplan, und mit einem Bus kommen viele Menschen auf einmal ans Ziel. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Verkehrsregeln und Ampeln schützen alle. Bei Rot bleiben wir stehen, bei Grün dürfen wir gehen. |

### Seite 10: Der Flughafen

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-10-start.svg) | ![Ende](stadt/seite-10-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Das Flugzeug hebt ab.
- **Ton:** Düsenlärm, Durchsage

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| tower | `tower` |  | 1.2 | x236 y180 s1.3 | x236 y180 s1.3 |  |  |
| flug | `flugzeug` |  | 1.5 | x-30 y90 | x210 y60 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Am Flughafen starten Flugzeuge. Sie bringen Menschen und Koffer in andere Länder. Der Tower passt auf, dass nichts passiert. | Am Rand der Stadt liegt der Flughafen. Von hier fliegen Flugzeuge in andere Länder und bringen Menschen und Koffer ans Ziel. Der hohe Tower ist der Kontrollturm. Dort sprechen die Fluglotsen mit den Piloten und sagen ihnen, wann sie starten und landen dürfen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Tower ist das Auge des Flughafens: Die Fluglotsen sorgen dafür, dass alle Flugzeuge sicher fliegen. |

### Seite 11: Der Park gehört uns allen

| Startbild | Endbild |
|---|---|
| ![Start](stadt/seite-11-start.svg) | ![Ende](stadt/seite-11-ende.svg) |

- **Hintergrund:** bg_park
- **Animation (Start → Ende):** Der Ball rollt über die Wiese.
- **Ton:** Vogelgezwitscher, spielende Kinder

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| blume | `blume` |  | 1.6 | x96 y200 s1.3 | x96 y200 s1.3 |  |  |
| ball | `ball` |  | 1.6 | x130 y206 | x210 y196 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Zum Schluss geht es in den Park. Hier können alle spielen, ausruhen und Blumen riechen. Der Park gehört allen. | Zum Schluss geht {kind.name} in den Park. Hier können alle spielen, picknicken und sich ausruhen. Der Park gehört der ganzen Stadt, und alle sollen sich wohlfühlen. Darum sind alle verantwortlich, dass er sauber und schön bleibt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Stadt funktioniert, weil viele Menschen zusammenarbeiten und aufeinander achten. |
