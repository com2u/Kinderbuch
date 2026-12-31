# Geschichte: Vom Korn zum Brot

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `brot` |
| Anlass | Lernen: Getreide, Ernte, Mühle, Hefe, Backofen |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Aus einem Korn wird Brot. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Keine Schrift im Bild: Säcke und Schilder tragen nur Bildzeichen. |
| Musik | Sanfte Landmusik, Mühlenklappern, Ofenknistern |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Ein Korn in der Erde

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-01-start.svg) | ![Ende](brot/seite-01-ende.svg) |

- **Hintergrund:** bg_acker
- **Animation (Start → Ende):** Der Traktor fährt auf dem Acker nach rechts. Das Korn fällt nach unten in die Erde; Wurzel und Keim erscheinen.
- **Ton:** Traktorbrummen, Wind, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_acker` |  | 0 | – | – |  |  |
| traktor | `traktor` |  | 1 | x30 y130 s0.45 | x130 y130 s0.45 |  |  |
| korn | `korn` |  | 1.4 | x178 y84 s1.15 | x178 y157 s1.15 |  |  |
| keim1 | `brot_keimling` | `{"t":0.5}` | 1.4 | x222 y150 s1.1 o0 | x222 y150 s1.1 |  |  |
| keim2 | `brot_keimling` | `{"t":0.95}` | 1.4 | x262 y150 s1.1 o0 | x262 y150 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Es ist Herbst. Der Bauer sät Weizenkörner auf den Acker. Ein Korn fällt in die weiche, dunkle Erde und wartet. | Es ist Herbst. Auf dem Acker fährt der Bauer mit dem Traktor und sät Weizenkörner in die Erde. {kind.name} schaut in die Erde hinein: Dort liegt ein Korn, feucht und geschützt. Bald beginnt es zu keimen. Erst wächst eine Wurzel nach unten, dann schiebt sich ein grüner Keim nach oben. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ein Korn ist ein Same. Aus ihm wächst eine neue Pflanze. Weizen, den man im Herbst sät, heißt Winterweizen. |

### Seite 2: Das Feld wächst

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-02-start.svg) | ![Ende](brot/seite-02-ende.svg) |

- **Hintergrund:** bg_feld
- **Animation (Start → Ende):** Das Feld und die Pflanze färben sich von Grün zu Goldgelb (Frühling → Sommer).
- **Ton:** Regen, Vögel, Sommerwind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_feld` | `{"reif":0.1}` | 0 | – | – |  |  |
| hintergrund2 | `bg_feld` | `{"reif":1}` | 0.05 | o0 | – |  |  |
| feld1 | `kornfeld` | `{"reif":0.1,"w":340}` | 1.2 | x148 y198 | x148 y198 |  |  |
| feld2 | `kornfeld` | `{"reif":1,"w":340}` | 1.25 | x148 y198 o0 | x148 y198 |  |  |
| halm1 | `weizen` | `{"reif":0.1,"n":3}` | 1.6 | x222 y204 s1.1 | x222 y204 s1.1 o0 |  |  |
| halm2 | `weizen` | `{"reif":1,"n":3}` | 1.65 | x222 y204 s1.1 o0 | x222 y204 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Frühling wächst ein grüner Halm. Sonne und Regen helfen ihm. Im Sommer wird alles goldgelb. | Der Winter ist vorbei. Die Sonne wärmt, der Regen gießt, und aus dem Keim wächst ein langer Halm. Oben sitzt die Ähre mit vielen Körnern. Die feinen Borsten an der Ähre heißen Grannen. Im Sommer färbt sich das ganze Feld von Grün zu Goldgelb: Das Getreide ist reif. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Weizenähre trägt etwa 30 bis 50 Körner. Wenn sie reif sind, ist das Feld goldgelb. |

### Seite 3: Ernte mit dem Mähdrescher

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-03-start.svg) | ![Ende](brot/seite-03-ende.svg) |

- **Hintergrund:** bg_feld
- **Animation (Start → Ende):** Der Mähdrescher fährt nach rechts. Vor ihm steht das Getreide, hinter ihm bleiben Stoppeln.
- **Ton:** Motorbrummen, Rauschen der Haspel

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_feld` | `{"reif":1}` | 0 | – | – |  |  |
| ballen | `strohballen` | `{"n":2}` | 1.3 | x44 y180 s0.8 | x44 y180 s0.8 |  |  |
| stoppeln | `stoppelfeld` | `{"w":420,"anker":"rechts"}` | 1.2 | x177 y198 | x245 y198 |  |  |
| feld | `kornfeld` | `{"reif":1,"w":420,"anker":"links"}` | 1.25 | x177 y198 | x245 y198 |  |  |
| drescher | `maehdrescher` |  | 1.8 | x88 y192 s0.9 | x156 y192 s0.9 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x282 y206 s0.4 | x282 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Jetzt ist Erntezeit! Der Mähdrescher fährt über das Feld. Er schneidet die Halme ab und holt die Körner heraus. | Jetzt ist Erntezeit! Der große Mähdrescher fährt Bahn für Bahn über das Feld. Vorne dreht sich die Haspel und schiebt die Halme zum Messer. Im Inneren werden die Körner aus den Ähren geschüttelt und sammeln sich im Korntank. Hinter dem Mähdrescher bleiben Stoppeln und Stroh zurück. Später presst eine Maschine das Stroh zu Ballen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Mähdrescher mäht und drischt in einem Arbeitsgang. Dreschen heißt: die Körner aus den Ähren lösen. |

### Seite 4: In der Mühle

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-04-start.svg) | ![Ende](brot/seite-04-ende.svg) |

- **Hintergrund:** bg_muehle
- **Animation (Start → Ende):** Körner rieseln durch die Mühle, der Mühlstein dreht sich, Mehl rieselt in den Sack.
- **Ton:** Mahlen, Klappern, Rieseln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_muehle` |  | 0 | – | – |  |  |
| stein | `muehlstein` |  | 1.4 | x106 y196 s0.85 | x106 y196 s0.85 |  |  |
| muehle | `muehle_innen` |  | 1.5 | x178 y190 s0.9 | x178 y190 s0.9 |  |  |
| sack | `mehlsack` | `{"offen":true}` | 1.7 | x236 y190 s0.95 | x236 y190 s0.95 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x44 y206 s0.4 | x44 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Körner kommen in die Mühle. Zwei schwere Steine mahlen sie zu Mehl. Das feine Mehl rieselt in einen Sack. | Der Bauer bringt die Körner zur Mühle. Aus dem Trichter rutschen sie zwischen zwei schwere Mühlsteine. Der obere Stein dreht sich und zerreibt die Körner zu feinem Mehl. Es rieselt durch die Rutsche in den Sack, und Mehlstaub tanzt in der Luft. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Früher trieben Wind oder Wasser die Mühlen an, heute meist Strom. Links siehst du einen Mühlstein von oben. |

### Seite 5: Mehl wird Teig

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-05-start.svg) | ![Ende](brot/seite-05-ende.svg) |

- **Hintergrund:** bg_backstube
- **Animation (Start → Ende):** Mehl, Wasser, Salz und Hefe wandern nach rechts in die Schüssel; dort liegt danach der Teig.
- **Ton:** Rühren, Kneten

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_backstube` |  | 0 | – | – |  |  |
| schuessel | `teig_schuessel` | `{"t":-1}` | 1.4 | x214 y154 s1.5 | x214 y154 s1.5 |  |  |
| teig | `teig_schuessel` | `{"t":0}` | 1.45 | x214 y154 s1.5 o0 | x214 y154 s1.5 |  |  |
| mehl | `mehlschuessel` |  | 1.5 | x92 y154 s1.2 | x206 y150 s0.7 o0 |  |  |
| wasser | `wasserkrug` |  | 1.5 | x124 y154 s1.2 | x210 y150 s0.7 o0 |  |  |
| salz | `salzschale` |  | 1.5 | x150 y154 s1.2 | x212 y150 s0.7 o0 |  |  |
| hefe | `hefewuerfel` |  | 1.5 | x174 y154 s1.2 | x214 y150 s0.7 o0 |  |  |
| baecker | `baecker` | `{"arms":"wave"}` | 1.9 | x264 y206 s0.55 | x264 y206 s0.55 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Bäcker braucht nur vier Dinge: Mehl, Wasser, Salz und Hefe. Er mischt alles und knetet es kräftig durch. | In der Backstube wartet der Bäcker schon. Er gibt Mehl, Wasser, Salz und ein Stück Hefe in die Schüssel. Dann mischt er alles und knetet es lange durch. Beim Kneten entsteht ein weicher, dehnbarer Teig. {kind.name} darf ihn auch einmal anfassen: Er fühlt sich warm und glatt an. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Brotteig besteht aus Mehl, Wasser, Salz und Hefe. Beim Kneten wird der Teig elastisch. |

### Seite 6: Hefe macht den Teig groß

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-06-start.svg) | ![Ende](brot/seite-06-ende.svg) |

- **Hintergrund:** bg_backstube
- **Animation (Start → Ende):** Der Teig in der Glasschüssel geht auf: Er steigt über das rote Gummiband und wird hochgewölbt, mit vielen Bläschen. In der Lupe steigen Gasbläschen auf.
- **Ton:** Leises Blubbern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_backstube` |  | 0 | – | – |  |  |
| teig1 | `teig_schuessel` | `{"t":0}` | 1.4 | x150 y154 s1.7 | x150 y154 s1.7 |  |  |
| teig2 | `teig_schuessel` | `{"t":1}` | 1.45 | x150 y154 s1.7 o0 | x150 y154 s1.7 |  |  |
| lupe | `hefe_zellen` |  | 1.5 | x248 y156 s1.05 | x248 y156 s1.05 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Teig darf ausruhen. In der Hefe leben winzige Lebewesen. Sie machen Gas, und der Teig geht auf. | Jetzt muss der Teig ruhen und warm bleiben. Nach einer Weile ist er viel größer geworden, sogar über das rote Gummiband hinaus! Schuld ist die Hefe. Unter der Lupe sieht man, dass sie aus winzigen Lebewesen besteht. Sie fressen den Zucker im Mehl und machen dabei Gas. Das Gas bildet Bläschen und hebt den Teig hoch. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Hefe sind winzige Lebewesen. Ihr Gas macht Bläschen im Teig, und der Teig geht auf. |

### Seite 7: Im Backofen

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-07-start.svg) | ![Ende](brot/seite-07-ende.svg) |

- **Hintergrund:** bg_backstube
- **Animation (Start → Ende):** Der Bäcker schiebt die Teiglinge mit dem Brotschieber nach rechts in den heißen Ofen. Das Feuer flackert, Rauch steigt auf.
- **Ton:** Knistern des Feuers

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_backstube` | `{"tresen":false,"regal":false}` | 0 | – | – |  |  |
| ofen | `backofen` |  | 1.3 | x219 y207 s0.67 | x219 y207 s0.67 |  |  |
| baecker | `baecker` | `{"arms":"down"}` | 1.5 | x100 y200 s0.66 | x100 y200 s0.66 |  |  |
| schieber | `brotschieber` | `{"laibe":2,"g":0}` | 1.8 | x154 y154 s0.85 | x196 y154 s0.85 |  |  |
| korb | `brotkorb` |  | 1.6 | x272 y206 s0.72 | x272 y206 s0.72 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x28 y206 s0.4 | x28 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Bäcker formt die Brote. Dann schiebt er sie in den heißen Ofen. Dort backen sie und bekommen eine braune Kruste. | Der Bäcker formt Laibe und schiebt sie mit einem langen Brotschieber in den heißen Ofen. Im Ofen wird der Teig fest. Außen färbt er sich braun und wird knusprig: Das ist die Kruste. Im Korb liegen schon fertige Brote. Es duftet herrlich! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im sehr heißen Ofen (über 200 Grad) wird der Teig fest. Außen entsteht die braune Kruste. |

### Seite 8: Die Bäckerei am Morgen

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-08-start.svg) | ![Ende](brot/seite-08-ende.svg) |

- **Hintergrund:** bg_morgenstrasse
- **Animation (Start → Ende):** Die Sonne geht auf. {kind} geht nach rechts zur Bäckerei.
- **Ton:** Vogelzwitschern, Türglocke

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_morgenstrasse` |  | 0 | – | – |  |  |
| sonne | `sonne` |  | 0.5 | x222 y98 s0.55 o0.6 | x222 y78 s0.55 |  |  |
| laden | `baeckerei` | `{"licht":true}` | 1.3 | x132 y174 s1.1 | x132 y174 s1.1 |  |  |
| korb | `brotkorb` |  | 1.6 | x222 y182 s0.85 | x222 y182 s0.85 |  |  |
| baecker | `baecker` | `{"arms":"wave"}` | 1.5 | x192 y180 s0.46 | x192 y180 s0.46 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x20 y204 s0.4 | x90 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Früh am Morgen steht {kind.name} vor der Bäckerei. Es duftet nach frischem Brot. Der Bäcker hat schon lange gearbeitet. | Es ist früh am Morgen, und die Sonne geht gerade auf. In der Bäckerei brennt schon Licht. Der Bäcker ist oft schon mitten in der Nacht aufgestanden, damit alles frisch ist, wenn die ersten Kunden kommen. {kind.name} geht zur Bäckerei, denn es duftet nach warmen Brötchen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bäcker fangen oft mitten in der Nacht an zu arbeiten. So ist das Brot frisch, wenn du aufwachst. |

### Seite 9: Brot am Frühstückstisch

| Startbild | Endbild |
|---|---|
| ![Start](brot/seite-09-start.svg) | ![Ende](brot/seite-09-ende.svg) |

- **Hintergrund:** bg_kueche
- **Animation (Start → Ende):** Frisches Brot dampft auf dem Tisch.
- **Ton:** Frühstücksgeklapper

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueche` |  | 0 | – | – |  |  |
| tisch | `tisch` |  | 1.2 | x156 y198 s2 | x156 y198 s2 |  |  |
| strauss | `weizenstrauss` |  | 1.4 | x62 y119 s0.6 | x62 y119 s0.6 |  |  |
| zopf | `zopf` |  | 1.5 | x100 y119 s0.95 | x100 y119 s0.95 |  |  |
| laib | `brotlaib` |  | 1.5 | x150 y119 | x150 y119 |  |  |
| dampf | `dampf` |  | 1.6 | x150 y100 | x150 y100 |  |  |
| scheibe | `brotscheibe` |  | 1.5 | x188 y121 s0.8 | x188 y121 s0.8 |  |  |
| broetchen1 | `broetchen` |  | 1.5 | x213 y121 s1.1 | x213 y121 s1.1 |  |  |
| broetchen2 | `broetchen` |  | 1.5 | x230 y122 s1.1 | x230 y122 s1.1 |  |  |
| brezel | `brezel` |  | 1.5 | x262 y122 s0.28 | x262 y122 s0.28 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Am Frühstückstisch gibt es Brot, Brötchen, Zopf und Brezel. Alles stammt von einem Korn! Ein paar Körner kommen wieder in die Erde. | Nun ist das Brot fertig und steht auf dem Frühstückstisch: ein Laib, Brötchen, ein Zopf und eine Brezel. {kind.name} nimmt eine Scheibe. In der Krume sieht man viele kleine Löcher. Das sind die Bläschen der Hefe! Und im Glas stehen Ähren vom Feld. Aus ihren Körnern wächst im nächsten Jahr wieder neues Getreide. So geht der Kreislauf immer weiter. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Brot gibt es in vielen Sorten. Die Löcher in der Krume sind die Bläschen der Hefe. |
