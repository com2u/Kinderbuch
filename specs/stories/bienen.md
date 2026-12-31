# Geschichte: Das Geheimnis der Bienen

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `bienen` |
| Anlass | Lernen: Bienenvolk, Bestäubung, Schwänzeltanz und Honig |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Summ, summ – gemeinsam schaffen wir’s! |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | Sommerliches Summen, leise Flöte und Zupfgeige; im Stock gedämpfter Brummton; im Winter sanfte Glockentöne |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Ein Sommermorgen am Bienenstock

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-01-start.svg) | ![Ende](bienen/seite-01-ende.svg) |

- **Hintergrund:** Sommerwiese (bg_sommerwiese), Bienenstock rechts
- **Animation (Start → Ende):** Eine große Biene schwebt vor dem Kind. Zwei Bienen fliegen aus dem Flugloch nach rechts oben, eine kommt von rechts oben zurück (nach links, Flügel schlagen).
- **Ton:** Summen, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sommerwiese` |  | 0 | – | – |  |  |
| margerite | `bi_margerite` |  | 1 | x128 y205 | x128 y205 |  |  |
| blume1 | `blume` | `{"f":"#ffd23f","h":30}` | 1 | x20 y206 s1.1 | x20 y206 s1.1 |  |  |
| stock | `bienenstock` |  | 1.4 | x236 y172 s1.15 | x236 y172 s1.15 |  |  |
| bigbiene | `biene` |  | 1.8 | x172 y152 s2.05 | x174 y146 s2.05 |  |  |
| bieneA | `biene` | `{"pollen":0}` | 1.9 | x238 y154 s0.42 r-28° | x292 y96 s0.42 r-28° |  |  |
| bieneB | `biene` (gespiegelt) |  | 1.9 | x296 y64 s0.42 r-26° | x244 y159 s0.42 r-26° |  |  |
| bieneC | `biene` |  | 1.9 | x226 y152 s0.34 r-18° | x288 y122 s0.34 r-18° |  |  |
| lupe | `lupe` (gespiegelt) |  | 2.3 | x101.7 y142.4 s1.8 | x101.7 y142.4 s1.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x52 y204 s0.4 | x52 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Summ, summ! Am Rand der Wiese steht ein Bienenstock. Die Bienen fliegen aus. {kind.name} schaut ganz genau hin: Die Biene hat sechs Beine und vier Flügel. | Es ist Sommer, die Sonne scheint, und am Rand der Wiese steht ein Bienenstock. Es summt und brummt! Die ersten Bienen fliegen aus. {kind.name} nimmt die Lupe und schaut eine Biene genau an: Sie hat einen Kopf, eine Brust und einen Hinterleib, sechs Beine und vier durchsichtige Flügel. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Honigbiene ist ein Insekt: Ihr Körper hat drei Teile, sie hat sechs Beine, zwei Fühler und vier Flügel. |

### Seite 2: Im Stock: die Königin

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-02-start.svg) | ![Ende](bienen/seite-02-ende.svg) |

- **Hintergrund:** Stockinneres (bg_stock_innen, Brutwabe), Glasfenster
- **Animation (Start → Ende):** Die Königin läuft langsam nach rechts über die Wabe, vier Bienen aus dem Hofstaat sind ihr zugewandt.
- **Ton:** dumpfes Brummen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stock_innen` | `{"m":"brut"}` | 0 | – | – |  |  |
| hof1 | `biene_oben` |  | 1.5 | x136 y86 s1.1 r44° | x136 y86 s1.1 r44° |  |  |
| hof2 | `biene_oben` |  | 1.5 | x196 y84 s1.1 r139° | x196 y84 s1.1 r139° |  |  |
| hof3 | `biene_oben` |  | 1.5 | x196 y142 s1.1 r-131° | x196 y142 s1.1 r-131° |  |  |
| hof4 | `biene_oben` |  | 1.5 | x130 y140 s1.1 r-43° | x130 y140 s1.1 r-43° |  |  |
| koenigin | `koenigin_biene` |  | 1.7 | x130 y112 s1.65 | x164 y112 s1.65 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x52 y201 s0.4 | x52 y201 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Stock ist es warm und dunkel. Hier wohnt ein ganzes Bienenvolk. In der Mitte läuft die Königin. Sie legt kleine Eier in die Waben. | Durch ein Glasfenster schaut {kind.name} in den Stock. Hier leben Zehntausende Bienen wie eine riesige Familie. In der Mitte läuft die Königin; ihr Hinterleib ist länger als bei den anderen. Ihre Bienen putzen und füttern sie. In jede Zelle der Wabe legt sie ein winziges Ei, an einem Tag sogar mehr als tausend. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | In jedem Bienenvolk lebt nur eine Königin. Sie legt alle Eier: Aus dem Ei wird eine Larve, dann eine Puppe und dann eine neue Biene. |

### Seite 3: Die Arbeiterinnen

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-03-start.svg) | ![Ende](bienen/seite-03-ende.svg) |

- **Hintergrund:** Stockinneres (bg_stock_innen, Brutwabe), geschäftiges Treiben
- **Animation (Start → Ende):** Zwei Arbeiterinnen laufen über die Wabe (eine nach rechts, eine nach links), die anderen putzen, füttern und bauen; die Drohne sitzt träge am Rand.
- **Ton:** Summen, Knistern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stock_innen` | `{"m":"brut"}` | 0 | – | – |  |  |
| putzen | `biene_oben` |  | 1.5 | x222 y100 s1.1 r-30° | x222 y100 s1.1 r-30° |  |  |
| fuettern | `biene_oben` |  | 1.5 | x168 y140 s1.1 r160° | x168 y140 s1.1 r160° |  |  |
| bau1 | `biene_oben` |  | 1.5 | x238 y168 s1.1 r100° | x238 y168 s1.1 r100° |  |  |
| bau2 | `biene_oben` |  | 1.5 | x256 y172 s1.1 r84° | x256 y172 s1.1 r84° |  |  |
| lauf1 | `biene_oben` |  | 1.6 | x64 y96 s1.1 | x116 y96 s1.1 |  |  |
| lauf2 | `biene_oben` |  | 1.6 | x272 y118 s1.1 r180° | x222 y122 s1.1 r180° |  |  |
| drohne | `drohne` |  | 1.6 | x130 y172 s1.15 r-12° | x130 y172 s1.15 r-12° |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2.2 | x44 y201 s0.4 | x44 y201 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Fast alle Bienen sind Arbeiterinnen. Sie putzen, füttern die Kleinen und bauen die Waben aus Wachs. Alle helfen mit! | Fast alle Bienen im Stock sind Arbeiterinnen. Junge Bienen putzen die Zellen und füttern die Larven. Dann bauen sie neue Waben aus Wachs und bewachen den Eingang. Erst die älteren Bienen fliegen hinaus und sammeln. Die wenigen dicken Drohnen sind Männchen; im Sommer arbeiten sie nicht mit. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Arbeiterinnen sind Weibchen. Mit dem Alter bekommen sie neue Aufgaben: putzen, füttern, bauen, bewachen, sammeln. |

### Seite 4: Nektar sammeln

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-04-start.svg) | ![Ende](bienen/seite-04-ende.svg) |

- **Hintergrund:** Sommerwiese (bg_sommerwiese), große Margerite
- **Animation (Start → Ende):** Eine Biene fliegt von links nach rechts zur Blume und sinkt dabei etwas; eine zweite sitzt auf der Margerite und saugt Nektar; eine dritte fliegt beladen nach links, Richtung Stock.
- **Ton:** Summen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sommerwiese` |  | 0 | – | – |  |  |
| blume1 | `blume` | `{"f":"#f78fb3","h":34}` | 1 | x132 y208 s1.5 | x132 y208 s1.5 |  |  |
| blume2 | `blume` | `{"f":"#ffd23f","h":30}` | 1 | x282 y206 s1.3 | x282 y206 s1.3 |  |  |
| margerite2 | `bi_margerite` |  | 1 | x244 y202 s1.5 | x244 y202 s1.5 |  |  |
| margerite | `bi_margerite` |  | 1.3 | x190 y206 s2.3 | x190 y206 s2.3 |  |  |
| sitzt | `biene` | `{"pose":"sitzt","pollen":1}` | 1.8 | x190 y131 s1.25 | x190 y131 s1.25 |  |  |
| anflug | `biene` |  | 1.9 | x24 y92 s0.62 r14° | x122 y128 s0.62 r14° |  |  |
| heimflug | `biene` (gespiegelt) | `{"pollen":1}` | 1.9 | x300 y84 s0.6 r10° | x232 y62 s0.6 r10° |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x52 y204 s0.4 | x52 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Jetzt fliegt eine Sammelbiene los! Sie landet auf einer Blüte und saugt süßen Nektar. An ihren Beinen klebt gelber Blütenstaub. | Eine Sammelbiene fliegt von Blume zu Blume. Mit ihrem langen Saugrüssel trinkt sie den süßen Nektar und trägt ihn in der Honigblase. Dabei bleibt gelber Blütenstaub, der Pollen, an ihrem Pelz hängen. Sie bürstet ihn ab und packt ihn in die Pollenhöschen an den Hinterbeinen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Nektar ist der süße Saft der Blüten, Pollen der gelbe Blütenstaub. Beides ist Nahrung für das Bienenvolk. |

### Seite 5: Bestäubung: aus Blüte wird Apfel

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-05-start.svg) | ![Ende](bienen/seite-05-ende.svg) |

- **Hintergrund:** Sommerwiese (bg_sommerwiese), Apfelbaum
- **Animation (Start → Ende):** Zwei Bienen fliegen von links nach rechts zu den Blüten. Der Baum blendet von Blüten zu Äpfeln über, am Ende liegen zwei Äpfel bei dem Kind.
- **Ton:** Summen, später Blätterrauschen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sommerwiese` |  | 0 | – | – |  |  |
| baumbluete | `bluetenbaum` | `{"frucht":0}` | 1.2 | x236 y176 s1.02 | x236 y176 s1.02 o0 |  |  |
| baumfrucht | `bluetenbaum` | `{"frucht":1}` | 1.25 | x236 y176 s1.02 o0 | x236 y176 s1.02 |  |  |
| zweig | `apfelbluete` | `{"pollen":1}` | 1.6 | x30 y204 s2.4 | x30 y204 s2.4 |  |  |
| biene1 | `biene` | `{"pollen":1}` | 1.9 | x14 y84 s0.6 r8° | x100 y104 s0.6 r8° |  |  |
| biene2 | `biene` | `{"pollen":1}` | 1.9 | x120 y60 s0.6 r12° | x196 y92 s0.6 r12° |  |  |
| apfel1 | `apfel` |  | 2 | x184 y206 s1.05 o0 | x184 y206 s1.05 |  |  |
| apfel2 | `apfel` | `{"f":"#f2c94c"}` | 2 | x200 y208 s0.95 o0 | x200 y208 s0.95 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x150 y204 s0.4 | x150 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Biene fliegt von Blüte zu Blüte. Dabei trägt sie Blütenstaub weiter. So wird aus der Blüte später ein Apfel! | Auf dem Apfelbaum blühen viele weiße Blüten. Die Biene krabbelt hinein, und Pollen bleibt an ihrem Pelz kleben. Bei der nächsten Blüte streift sie ihn wieder ab. Das nennt man Bestäuben. Erst aus einer bestäubten Blüte wächst ein Apfel. Im Herbst hängt der Baum voller Früchte. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bienen bestäuben viele Blüten. Ohne sie gäbe es viel weniger Äpfel, Kirschen und Beeren. |

### Seite 6: Der Schwänzeltanz

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-06-start.svg) | ![Ende](bienen/seite-06-ende.svg) |

- **Hintergrund:** Stockinneres (bg_stock_innen, Tanzfläche), Flugkarte
- **Animation (Start → Ende):** Die Tänzerin läuft die Acht (Kopf immer in Laufrichtung) und wackelt auf dem geraden Stück; die Zuschauerinnen sind ihr zugewandt.
- **Ton:** Summen, Zittern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stock_innen` | `{"m":"tanz"}` | 0 | – | – |  |  |
| tanz | `schwaenzeltanz` |  | 1.5 | x150 y126 s1.35 | x150 y126 s1.35 |  |  |
| zu1 | `biene_oben` |  | 1.6 | x106 y96 s0.95 r35° | x106 y96 s0.95 r35° |  |  |
| zu2 | `biene_oben` |  | 1.6 | x196 y104 s0.95 r149° | x196 y104 s0.95 r149° |  |  |
| zu3 | `biene_oben` |  | 1.6 | x104 y158 s0.95 r-36° | x104 y158 s0.95 r-36° |  |  |
| zu4 | `biene_oben` |  | 1.6 | x196 y156 s0.95 r-144° | x196 y156 s0.95 r-144° |  |  |
| karte | `flugkarte` |  | 1.7 | x243 y116 s0.9 | x243 y116 s0.9 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x40 y201 s0.4 | x40 y201 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Die Sammlerin hat eine tolle Wiese gefunden! Im Stock tanzt sie. Ihr Tanz zeigt den anderen den Weg zu den Blumen. | Zurück im Stock tanzt die Sammlerin auf der Wabe: einen Kreis, dann geradeaus, dabei wackelt sie mit dem Hinterleib. Das ist der Schwänzeltanz. Die anderen Bienen laufen hinterher und spüren, wohin sie tanzt. Der Winkel verrät die Richtung zur Sonne, die Länge des Wackellaufs die Entfernung. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Beim Schwänzeltanz zeigt der Winkel zur Senkrechten die Richtung zur Sonne. Je länger der Wackellauf, desto weiter die Blumen. |

### Seite 7: Honig machen

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-07-start.svg) | ![Ende](bienen/seite-07-ende.svg) |

- **Hintergrund:** Stockinneres (bg_stock_innen, Honigwabe)
- **Animation (Start → Ende):** Zwei Bienen geben sich Nektar von Mund zu Mund weiter, drei Bienen fächeln mit schwirrenden Flügeln.
- **Ton:** Fächeln, Brummen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stock_innen` | `{"m":"honig"}` | 0 | – | – |  |  |
| geber | `biene_oben` |  | 1.5 | x96 y96 s1.15 | x96 y96 s1.15 |  |  |
| nehmer | `biene_oben` |  | 1.5 | x150 y96 s1.15 r180° | x150 y96 s1.15 r180° |  |  |
| faecher1 | `biene_oben` | `{"flatter":1}` | 1.5 | x104 y138 s1.1 r180° | x104 y138 s1.1 r180° |  |  |
| faecher2 | `biene_oben` | `{"flatter":1}` | 1.5 | x146 y154 s1.1 r180° | x146 y154 s1.1 r180° |  |  |
| faecher3 | `biene_oben` | `{"flatter":1}` | 1.5 | x170 y122 s1.1 r180° | x170 y122 s1.1 r180° |  |  |
| wabe | `wabe` | `{"fuell":"honig"}` | 1.8 | x238 y193 s1.55 | x238 y193 s1.55 |  |  |
| glas | `honigglas` |  | 1.9 | x104 y200 s0.9 | x104 y200 s0.9 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x40 y201 s0.4 | x40 y201 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Stock gibt jede Biene den Nektar weiter. Mit den Flügeln fächeln sie warme Luft darüber. So wird der Nektar zu dickem, süßem Honig. | Die Sammlerin gibt den Nektar an Stockbienen weiter. Sie tragen ihn im Mund hin und her und verteilen ihn in die Zellen. Viele Bienen fächeln mit den Flügeln warme Luft darüber, bis das Wasser verdunstet. Der Nektar wird dick und süß. Zum Schluss verschließen die Bienen die Zelle mit einem Deckel aus Wachs. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Aus Nektar wird Honig: Das Wasser verdunstet, und die Zelle wird mit Wachs verschlossen. Honig ist der Wintervorrat der Bienen. |

### Seite 8: Der Imker

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-08-start.svg) | ![Ende](bienen/seite-08-ende.svg) |

- **Hintergrund:** Sommerwiese (bg_sommerwiese), Bienenstock, Imker, Schleuder
- **Animation (Start → Ende):** Rauch steigt aus dem Smoker nach oben, ein paar Bienen umkreisen den Stock (eine fliegt nach rechts, eine nach links).
- **Ton:** Summen, leises Knistern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sommerwiese` |  | 0 | – | – |  |  |
| stock | `bienenstock` |  | 1.3 | x62 y170 s1.15 | x62 y170 s1.15 |  |  |
| smoker | `smoker` |  | 1.5 | x112 y190 s1.1 | x112 y190 s1.1 |  |  |
| rauch1 | `rauch` |  | 1.6 | x122 y164 s0.8 o0.95 | x128 y118 s1.3 o0 |  |  |
| rauch2 | `rauch` |  | 1.6 | x122 y150 s0.7 o0.7 | x132 y104 s1.2 o0 |  |  |
| imker | `imker` (gespiegelt) | `{"haelt":"wabe","arms":"down"}` | 1.7 | x174 y202 s0.8 | x174 y202 s0.8 |  |  |
| schleuder | `honigschleuder` | `{"kurbel":1}` | 1.4 | x268 y182 s0.95 | x268 y182 s0.95 |  |  |
| glas | `honigglas` |  | 1.9 | x236 y204 s0.85 | x236 y204 s0.85 |  |  |
| kind | `kind` (gespiegelt) | `{"arms":"down","expr":"happy"}` | 2.2 | x212 y206 s0.4 | x212 y206 s0.4 | Avatar · kind |  |
| hut | `imkerhut` |  | 2.4 | x212 y149.3 s0.4 | x212 y149.3 s0.4 |  |  |
| bieneA | `biene` |  | 1.9 | x82 y160 s0.4 r-40° | x118 y122 s0.4 r-40° |  |  |
| bieneB | `biene` (gespiegelt) |  | 1.9 | x122 y112 s0.4 r-30° | x90 y156 s0.4 r-30° |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 128 |  | immer | Der Imker kümmert sich um die Bienen. Er trägt einen Hut mit Schleier. Der Rauch macht die Bienen ruhig. {kind.name} darf mit Schleier zuschauen! | Zu Besuch kommt der Imker. Er trägt einen Hut mit Schleier und bläst ein bisschen Rauch aus dem Smoker in den Stock. Der Rauch macht die Bienen ruhig. Dann nimmt er eine volle Honigwabe heraus. In der Schleuder dreht sich die Wabe so schnell, dass der Honig herausspritzt und in Gläser läuft. Die Waben bleiben ganz, die Bienen können sie wieder füllen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Imker pflegen die Bienenvölker. Sie ernten nur einen Teil des Honigs und lassen den Bienen genug für den Winter. |

### Seite 9: Der Winter im Stock

| Startbild | Endbild |
|---|---|
| ![Start](bienen/seite-09-start.svg) | ![Ende](bienen/seite-09-ende.svg) |

- **Hintergrund:** Winterwiese (bg_sommerwiese winter), Stock mit Schnee, Blick in den Stock
- **Animation (Start → Ende):** Es schneit (Flocken fallen nach unten); in der Wintertraube zittern die Bienen leicht.
- **Ton:** sanfte Glocken, Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sommerwiese` | `{"winter":1}` | 0 | – | – |  |  |
| stock | `bienenstock` | `{"schnee":1}` | 1.3 | x74 y176 s1.3 | x74 y176 s1.3 |  |  |
| traube | `wintertraube` |  | 1.6 | x226 y122 s1.22 | x226 y122 s1.22 |  |  |
| schnee | `schnee` |  | 3 | x0 y-12 | x0 y8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x140 y206 s0.4 | x140 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Es schneit! Draußen gibt es keine Blumen. Die Bienen bleiben im Stock und sitzen ganz eng. In der Mitte ist die Königin. Im Frühling fliegen alle wieder aus. | Im Winter ist die Wiese weiß, und es gibt keinen Nektar. Die Bienen bleiben im Stock und sitzen in einer dichten Kugel, der Wintertraube, um ihre Königin. Sie zittern mit den Flugmuskeln und machen sich so warm. Die Bienen außen und innen wechseln sich ab. Vom Honig bekommen sie Kraft. Drohnen gibt es im Winter nicht mehr. Wenn die ersten Blumen blühen, fliegen die Bienen wieder aus. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bienen halten keinen Winterschlaf. Sie wärmen sich in der Wintertraube gegenseitig und leben vom Honig. |
