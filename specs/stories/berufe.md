# Geschichte: Wer macht was?

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `berufe` |
| Anlass | Lernen: Berufe kennenlernen |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Und was möchtest du werden? |
| Erzählform | Er/Sie-Form im Präsens; je Seite ein Beruf mit Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz) |
| Musik | Heitere Marschmusik, je Beruf typische Geräusche |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Was möchtest du werden?

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-01-start.svg) | ![Ende](berufe/seite-01-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Die Berufe treten nacheinander ins Bild.
- **Ton:** Stimmengewirr, Fanfare

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| a | `beruf` | `{"art":"arzt"}` | 1.6 | x110 y200 s0.42 | x116 y200 s0.42 |  |  |
| b | `beruf` | `{"art":"feuerwehr"}` | 1.6 | x160 y204 s0.46 | x160 y204 s0.46 |  |  |
| c | `beruf` | `{"art":"lehrer"}` | 1.6 | x210 y202 s0.44 | x210 y202 s0.44 |  |  |
| d | `beruf` | `{"art":"busfahrer"}` | 1.6 | x254 y200 s0.42 | x254 y200 s0.42 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} schaut sich um. So viele Menschen, und alle haben eine Arbeit. Heute lernen wir einige Berufe kennen! | {kind.name} schaut sich um: Ärztin, Feuerwehrmann, Lehrerin, Busfahrer – jeder macht etwas anderes. Heute besucht {kind.name} acht Berufe und fragt, was sie tun und wozu wir sie brauchen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Jeder Beruf hilft allen anderen. Wenn jeder seine Arbeit macht, funktioniert unsere Stadt. |

### Seite 2: Die Architektin baut Pläne

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-02-start.svg) | ![Ende](berufe/seite-02-ende.svg) |

- **Hintergrund:** bg_baustelle
- **Animation (Start → Ende):** Der Kran dreht sich, der Architekt zeigt auf den Plan.
- **Ton:** Baulärm, Kranmotor

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_baustelle` |  | 0 | – | – |  |  |
| arch | `beruf` | `{"art":"architekt"}` | 1.6 | x96 y204 s0.5 | x110 y204 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Architekt plant Häuser. Zuerst zeichnet er alles auf Papier. Danach bauen viele Helfer das Haus. | Der Architekt ist der Baumeister auf dem Papier. Er zeichnet Pläne, wie ein Haus aussehen soll, wo die Türen und Fenster sind und wie hoch es wird. Dann bauen Maurer, Dachdecker und Kranführer nach seinem Plan das Haus. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bevor ein Haus gebaut wird, zeichnet ein Architekt einen genauen Plan. |

### Seite 3: Feuerwehr: Hilfe im Notfall

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-03-start.svg) | ![Ende](berufe/seite-03-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Das Feuerwehrauto fährt herein, der Feuerwehrmann läuft hinterher.
- **Ton:** Sirene, Tatütata

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| wagen | `feuerwehrauto` |  | 1.5 | x-60 y196 s1.3 | x196 y196 s1.3 |  |  |
| fw | `beruf` | `{"art":"feuerwehr"}` | 1.7 | x300 y204 s0.5 | x130 y204 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Tatütata! Die Feuerwehr kommt. Sie löscht Feuer und hilft Menschen, die in Not sind. Die Nummer für den Notruf ist 112. | Tatütata! Das Feuerwehrauto kommt mit Blaulicht. Feuerwehrleute löschen Brände, aber sie retten auch Tiere und Menschen in Not, zum Beispiel nach einem Unfall. Im Notfall rufst du die 112 an. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Notrufnummer 112 gilt in ganz Europa. Dort hilft dir die Feuerwehr jederzeit. |

### Seite 4: Die Müllabfuhr

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-04-start.svg) | ![Ende](berufe/seite-04-ende.svg) |

- **Hintergrund:** bg_park
- **Animation (Start → Ende):** Der Müllwagen fährt vor, der Müllmann leert die Tonne.
- **Ton:** Brummender Motor, Tonnenrumpeln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| wagen | `muellwagen` |  | 1.5 | x20 y196 s1.2 | x190 y196 s1.2 |  |  |
| tonne | `muelltonne` |  | 1.6 | x262 y204 s1.8 | x262 y204 s1.8 |  |  |
| tonne2 | `muelltonne` | `{"f":"#f4c430"}` | 1.6 | x240 y204 s1.8 | x240 y204 s1.8 |  |  |
| mm | `beruf` | `{"art":"muell"}` | 1.7 | x210 y204 s0.5 | x228 y204 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Müllmann leert die Tonnen. Ohne ihn würde der Müll auf der Straße liegen. Danke, Müllabfuhr! | Früh am Morgen leeren die Männer und Frauen der Müllabfuhr die Tonnen und fahren den Müll weg. Damit nichts verloren geht, trennt man den Müll: Papier, Plastik, Bio und Rest. Vieles davon wird zu Neuem. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Mülltrennung hilft der Umwelt: Aus altem Papier und Plastik wird neues Material. |

### Seite 5: Die Hausfrau und der Haushalt

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-05-start.svg) | ![Ende](berufe/seite-05-ende.svg) |

- **Hintergrund:** bg_kueche
- **Animation (Start → Ende):** Die Hausfrau geht zum Herd und rührt im Topf.
- **Ton:** Töpfeklappern, Radio

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueche` |  | 0 | – | – |  |  |
| regal | `kuechenregal` |  | 1.2 | x150 y104 s1.4 | x150 y104 s1.4 |  |  |
| waschmaschine | `waschmaschine` |  | 1.3 | x112 y190 s1.4 | x112 y190 s1.4 |  |  |
| kuehlschrank | `kuehlschrank` |  | 1.4 | x272 y196 s1.35 | x272 y196 s1.35 |  |  |
| herd | `herd` |  | 1.5 | x224 y198 s1.5 | x224 y198 s1.5 |  |  |
| korb | `waeschekorb` |  | 1.7 | x150 y206 s1.1 | x150 y206 s1.1 |  |  |
| hf | `beruf` | `{"art":"hausfrau"}` | 1.8 | x196 y206 s0.5 | x186 y206 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Zu Hause arbeiten auch Menschen: Sie kochen, waschen und räumen auf. Das ist viel Arbeit, und die ist wichtig! | Auch zu Hause wird gearbeitet. Wer den Haushalt macht, kocht, wäscht, putzt, kauft ein und kümmert sich um die Kinder. Das ist ein richtiger Beruf, auch wenn es kein Geld dafür gibt, und es können Mama, Papa oder andere Familienmitglieder machen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Haushalt und Familie sind echte Arbeit. Alle in der Familie können mithelfen. |

### Seite 6: Im Laden

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-06-start.svg) | ![Ende](berufe/seite-06-ende.svg) |

- **Hintergrund:** bg_laden
- **Animation (Start → Ende):** Der Verkäufer winkt und zeigt auf ein Regal.
- **Ton:** Kassenpiepen, Ladenglocke

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_laden` |  | 0 | – | – |  |  |
| vk | `beruf` | `{"art":"verkaeufer"}` | 1.6 | x176 y204 s0.5 | x150 y204 s0.5 |  |  |
| kasse | `kasse` |  | 1.8 | x150 y206 s1.1 | x150 y206 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Laden arbeitet die Verkäuferin. Sie sortiert die Waren ein und hilft uns beim Einkaufen. Wir bezahlen an der Kasse. | Im Laden arbeitet der Verkäufer. Er räumt die Regale ein, berät die Kunden und kassiert. {kind.name} möchte etwas kaufen und fragt nach dem Preis. Mit Geld bezahlt man die Dinge, die jemand hergestellt hat. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Wenn wir etwas kaufen, bezahlen wir mit Geld. So bekommen auch die Menschen Lohn, die es hergestellt haben. |

### Seite 7: In der Schule

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-07-start.svg) | ![Ende](berufe/seite-07-ende.svg) |

- **Hintergrund:** bg_klasse
- **Animation (Start → Ende):** Die Lehrerin zeigt auf die Tafel.
- **Ton:** Kreide quietscht, Schulglocke

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_klasse` |  | 0 | – | – |  |  |
| tafel | `tafel` |  | 1 | x96 y132 s1.2 | x96 y132 s1.2 |  |  |
| bank | `schulbank` |  | 1.5 | x230 y196 s1.5 | x230 y196 s1.5 |  |  |
| lehr | `beruf` | `{"art":"lehrer"}` | 1.6 | x190 y206 s0.5 | x166 y206 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Lehrerin bringt uns Lesen, Schreiben und Rechnen bei. Man lernt jeden Tag etwas Neues! | In der Schule erklärt die Lehrerin an der Tafel, wie man liest, schreibt und rechnet. Aber auch, wie die Welt funktioniert. {kind.name} meldet sich und stellt Fragen. Fragen sind in der Schule immer erlaubt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Lehrer helfen uns beim Lernen. Wer fragt, lernt am meisten. |

### Seite 8: Beim Arzt

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-08-start.svg) | ![Ende](berufe/seite-08-ende.svg) |

- **Hintergrund:** bg_praxis
- **Animation (Start → Ende):** Der Arzt hört das Herz ab.
- **Ton:** Leises Piepen, ruhige Musik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_praxis` |  | 0 | – | – |  |  |
| liege | `liege` |  | 1.5 | x132 y204 s1.3 | x132 y204 s1.3 |  |  |
| skelett | `skelett` |  | 1.4 | x278 y204 s1.1 | x278 y204 s1.1 |  |  |
| arzt | `beruf` | `{"art":"arzt"}` | 1.7 | x230 y206 s0.5 | x204 y206 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Ärztin hilft, wenn wir krank sind. Sie hört uns mit dem Stethoskop ab. Das kitzelt nur ein bisschen! | Wenn {kind.name} krank ist, geht es zum Arzt. Er hört mit dem Stethoskop, ob das Herz schön klopft, schaut in den Hals und gibt, wenn nötig, Medizin. Meistens sagt er: „Du wirst bald wieder gesund.“ |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ärztinnen und Ärzte helfen uns, gesund zu werden und gesund zu bleiben. |

### Seite 9: Der Busfahrer bringt uns hin

| Startbild | Endbild |
|---|---|
| ![Start](berufe/seite-09-start.svg) | ![Ende](berufe/seite-09-ende.svg) |

- **Hintergrund:** bg_platz
- **Animation (Start → Ende):** Der Bus fährt ein, der Busfahrer begrüßt die Fahrgäste.
- **Ton:** Busmotor, Türzischen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_platz` |  | 0 | – | – |  |  |
| bus | `bus` |  | 1.5 | x-60 y196 s1.5 | x180 y196 s1.5 |  |  |
| bf | `beruf` | `{"art":"busfahrer"}` | 1.7 | x300 y204 s0.5 | x250 y204 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Busfahrer bringt viele Menschen sicher ans Ziel. Er fährt jeden Tag dieselbe Strecke. | Zum Schluss steigt {kind.name} in den Bus. Der Busfahrer fährt jeden Tag dieselbe Strecke und bringt viele Menschen zur Arbeit, zur Schule oder zum Einkaufen. Er achtet gut auf alle, die einsteigen. Und {kind.name}? Überlegt schon, was später mal sein Beruf wird. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ohne Busse und Bahnen kämen viele Menschen nicht zur Arbeit. Und jeder Beruf wird gebraucht. |
