# Geschichte: Leben auf der Ritterburg

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `burg` |
| Anlass | Lernen: Teile der Burg, Alltag und Berufe, vom Pagen zum Ritter, Turnier |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Fest steht die Burg auf dem Berg. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | Ruhige Flöten und Laute, am Turnier Trommeln, am Abend leise Harfe. |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Die Burg auf dem Berg

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-01-start.svg) | ![Ende](burg/seite-01-ende.svg) |

- **Hintergrund:** bg_burgland
- **Animation (Start → Ende):** Ein Ritter reitet auf dem Weg nach rechts, auf die Burg zu (ohne flip, Kopf voran). Das Kind winkt.
- **Ton:** Hufschläge, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_burgland` |  | 0 | – | – |  |  |
| burg | `burg` |  | 1 | x208 y186 s0.55 | x208 y186 s0.55 |  |  |
| reiter | `reiter` | `{"pose":"schritt","lanze":"tragen","wimpel":"#e63946"}` | 1.5 | x-8 y190 s0.26 | x120 y182 s0.26 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x262 y207 s0.42 | x262 y207 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Hoch auf dem Berg steht eine alte Burg. Ein Ritter reitet auf sie zu. „Komm mit!“, ruft er {kind.name} zu. Fest steht die Burg auf dem Berg. | Hoch oben auf einem Berg steht eine alte Burg. Ein Ritter reitet den Weg hinauf und winkt {kind.name} zu: „Komm mit, ich zeige dir mein Zuhause!“ Fest steht die Burg auf dem Berg. |
| wissen | 196, 8, 92 |  | immer, nur 6–8 | – | Vor etwa 1000 Jahren bauten Menschen die ersten Burgen. Sie schützten das Land und die Leute, die dort wohnten. |

### Seite 2: Zugbrücke und Tor

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-02-start.svg) | ![Ende](burg/seite-02-ende.svg) |

- **Hintergrund:** bg_torhaus
- **Animation (Start → Ende):** Die Zugbrücke senkt sich (Überblendung hoch → unten), das Fallgitter hebt sich nach oben. Der Wächter schaut vom Turm.
- **Ton:** Rasselnde Ketten, dumpfes Poltern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_torhaus` |  | 0 | – | – |  |  |
| tunnel | `torhaus_tunnel` |  | 1.3 | x215 y140 s0.72 | x215 y140 s0.72 |  |  |
| gitter | `fallgitter` |  | 1.4 | x215 y140 s0.72 | x215 y104 s0.72 |  |  |
| waechter | `burgvolk` | `{"art":"waechter","arms":"down"}` | 1.45 | x215 y70 s0.27 | x215 y70 s0.27 |  |  |
| torhaus | `torhaus` |  | 1.5 | x215 y140 s0.72 | x215 y140 s0.72 |  |  |
| bruecke_auf | `zugbruecke` | `{"auf":true}` | 1.6 | x215 y140 s0.72 | x215 y140 s0.72 o0 |  |  |
| bruecke_ab | `zugbruecke` | `{"auf":false}` | 1.6 | x215 y140 s0.72 o0 | x215 y140 s0.72 |  |  |
| ritter | `burgvolk` | `{"art":"ritter","arms":"wave"}` | 2 | x140 y204 s0.5 | x140 y204 s0.5 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x84 y207 s0.42 | x84 y207 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 135 |  | immer | Um die Burg liegt ein Graben mit Wasser. Der Ritter ruft: „Brücke runter!“ Die Ketten rasseln. Das Tor öffnet sich. | Rund um die Burg liegt ein tiefer Graben mit Wasser. Der Ritter ruft dem Wächter zu. Die Ketten rasseln, die Zugbrücke senkt sich, und das schwere Gitter am Tor wird nach oben gezogen. So kommt kein Fremder ungefragt hinein. |
| wissen | 12, 84, 110 |  | immer, nur 6–8 | – | Die Zugbrücke und das Fallgitter schützten das Tor. Nachts war die Brücke oben. |

### Seite 3: Im Burghof

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-03-start.svg) | ![Ende](burg/seite-03-ende.svg) |

- **Hintergrund:** bg_burghof
- **Animation (Start → Ende):** Das Kind geht von links nach rechts in den Hof, die Hühner laufen nach rechts. Die Magd holt Wasser.
- **Ton:** Gackern, Hufgetrappel, Stimmengewirr

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_burghof` |  | 0 | – | – |  |  |
| pferd | `pferd` | `{"pose":"steh","decke":{"muster":"streifen","c1":"#c1272d","c2":"#f4efe0"}}` | 1.2 | x56 y150 s0.28 | x56 y150 s0.28 |  |  |
| brunnen | `burgbrunnen` |  | 1.5 | x140 y182 s0.85 | x140 y182 s0.85 |  |  |
| magd | `burgvolk` | `{"art":"magd","arms":"down"}` | 1.6 | x182 y192 s0.46 | x182 y192 s0.46 |  |  |
| burgherrin | `burgvolk` | `{"art":"burgherrin","arms":"wave"}` | 1.6 | x238 y190 s0.5 | x238 y190 s0.5 |  |  |
| fass | `fass` |  | 1.6 | x272 y200 s0.6 | x272 y200 s0.6 |  |  |
| huhn1 | `huhn` |  | 1.8 | x20 y202 s0.55 | x84 y202 s0.55 |  |  |
| huhn2 | `huhn` |  | 1.8 | x-12 y198 s0.45 | x52 y198 s0.45 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x-10 y207 s0.42 | x96 y207 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 135 |  | immer | Im Burghof ist viel los! Hühner gackern, ein Pferd schaut aus dem Stall. Die Magd holt Wasser aus dem Brunnen. | Im Burghof ist viel los. Hühner picken zwischen den Steinen, ein Pferd schaut aus dem Stall, und die Magd holt Wasser aus dem Brunnen. Hier wohnen und arbeiten viele Menschen. Der hohe Turm in der Mitte ist der Bergfried. |
| wissen | 196, 6, 92 |  | immer, nur 6–8 | – | Der Bergfried war ein Wach- und Zufluchtsturm. Von oben sah man weit ins Land. |

### Seite 4: Die Schmiede

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-04-start.svg) | ![Ende](burg/seite-04-ende.svg) |

- **Hintergrund:** bg_schmiede
- **Animation (Start → Ende):** Der Schmied hält mit der Zange das glühende Eisen und hämmert darauf (Hammer hebt und senkt sich), Funken sprühen.
- **Ton:** Klang, Klang! Zischen im Wasser

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_schmiede` |  | 0 | – | – |  |  |
| schwert_wand | `schwert` | `{"scheide":true}` | 1 | x170 y116 s0.3 | x170 y116 s0.3 |  |  |
| esse | `schmiede_esse` |  | 1.2 | x236 y150 s0.72 | x236 y150 s0.72 |  |  |
| bottich | `wasserbottich` |  | 1.4 | x186 y206 s0.62 | x186 y206 s0.62 |  |  |
| schmied | `burgvolk` | `{"art":"schmied","arms":"down"}` | 1.6 | x118 y200 s0.5 | x118 y200 s0.5 |  |  |
| amboss | `schmied_amboss` | `{"funken":true}` | 1.8 | x118 y208 s0.6 | x118 y208 s0.6 |  |  |
| zange | `zange` | `{"glut":true}` | 1.9 | x109 y182 s0.42 | x109 y182 s0.42 |  |  |
| hammer | `hammer` |  | 1.9 | x127 y182 s0.42 r-30° | x127 y182 s0.42 r-85° |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x44 y207 s0.42 | x44 y207 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 135 |  | immer | In der Schmiede glüht das Feuer. Der Schmied hämmert heißes Eisen. Klang, klang! So entstehen Hufeisen und Schwerter. | In der Schmiede glüht das Feuer. Das Eisen wird heiß, weich und rot, und der Schmied formt es mit dem Hammer. Klang, klang! So entstehen Hufeisen, Werkzeug und Schwerter. |
| wissen | 152, 12, 74 |  | immer, nur 6–8 | – | Heißes Eisen wird weich. Kalt ist es hart und stark. |

### Seite 5: Rittersaal und Festmahl

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-05-start.svg) | ![Ende](burg/seite-05-ende.svg) |

- **Hintergrund:** bg_rittersaal
- **Animation (Start → Ende):** Das Feuer im Kamin flackert, die Fackeln leuchten, die Gäste an der Tafel winken.
- **Ton:** Knistern, Lachen, Laute

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_rittersaal` |  | 0 | – | – |  |  |
| fackel1 | `fackel` |  | 1 | x120 y116 s0.45 | x120 y116 s0.45 |  |  |
| fackel2 | `fackel` |  | 1 | x172 y116 s0.45 | x172 y116 s0.45 |  |  |
| kamin | `kamin` |  | 1.2 | x264 y130 s0.85 | x264 y130 s0.85 |  |  |
| gast1 | `burgvolk` | `{"art":"ritter","arms":"wave"}` | 1.4 | x100 y170 s0.5 | x100 y170 s0.5 |  |  |
| gast2 | `burgvolk` | `{"art":"burgherrin","arms":"down"}` | 1.4 | x152 y170 s0.5 | x152 y170 s0.5 |  |  |
| gast3 | `burgvolk` | `{"art":"knappe","arms":"wave","traegt":"nichts"}` | 1.4 | x204 y170 s0.5 | x204 y170 s0.5 |  |  |
| tafel | `rittertafel` |  | 1.6 | x156 y192 s0.85 | x156 y192 s0.85 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x30 y207 s0.42 | x30 y207 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Im großen Saal gibt es ein Festessen. Fackeln und ein Feuer machen es hell und warm. Alle essen mit den Fingern. | Im Rittersaal wird gefeiert. Fackeln und das Feuer im Kamin machen es hell und warm. Auf der langen Tafel stehen Braten, Brot und Krüge. Gegessen wird mit Messer und Fingern, denn Gabeln gibt es noch nicht. |
| wissen | 190, 12, 96 |  | immer, nur 6–8 | – | Im Mittelalter aß man mit Messer, Löffel und Fingern. Gabeln kamen erst viel später. |

### Seite 6: Vom Pagen zum Ritter

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-06-start.svg) | ![Ende](burg/seite-06-ende.svg) |

- **Hintergrund:** bg_burghof
- **Animation (Start → Ende):** Page, Knappe und Ritter erscheinen nacheinander von links nach rechts (Einblenden), die Pfeile zeigen nach rechts. Das Kind übt mit dem Holzschwert.
- **Ton:** Holz klappert, Aufmunterung

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_burghof` |  | 0 | – | – |  |  |
| puppe | `strohpuppe` |  | 1.5 | x262 y194 s0.6 | x262 y194 s0.6 |  |  |
| page | `burgvolk` | `{"art":"page","arms":"down","traegt":"krug"}` | 1.6 | x92 y198 s0.5 | x92 y198 s0.5 |  |  |
| pfeil1 | `pfeil_weiter` |  | 1.7 | x122 y154 s0.7 o0 | x122 y154 s0.7 |  |  |
| knappe | `burgvolk` | `{"art":"knappe","arms":"down","traegt":"holzschwert"}` | 1.6 | x150 y198 s0.5 o0 | x150 y198 s0.5 |  |  |
| pfeil2 | `pfeil_weiter` |  | 1.7 | x180 y154 s0.7 o0 | x180 y154 s0.7 |  |  |
| ritter | `burgvolk` | `{"art":"ritter","arms":"down"}` | 1.6 | x210 y198 s0.5 o0 | x210 y198 s0.5 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.2 | x40 y207 s0.42 | x40 y207 s0.42 | Avatar · kind |  |
| holzschwert | `schwert` | `{"holz":true}` | 2.3 | x58 y152 s0.26 | x58 y152 s0.26 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 135 |  | immer | Wer Ritter werden will, muss üben. Erst ist man Page, dann Knappe. Und {kind.name} übt schon mit dem Holzschwert! | Ritter wird man nicht über Nacht. Mit etwa sieben Jahren kommt ein Junge als Page auf eine Burg. Als Knappe lernt er später reiten und kämpfen. Mit etwa 21 wird er zum Ritter. {kind.name} übt schon einmal mit dem Holzschwert. |
| wissen | 196, 6, 92 |  | immer, nur 6–8 | – | Page, Knappe, Ritter: Das Lernen dauerte viele Jahre. |

### Seite 7: Das Turnier

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-07-start.svg) | ![Ende](burg/seite-07-ende.svg) |

- **Hintergrund:** bg_turnierplatz
- **Animation (Start → Ende):** Zwei Ritter reiten aufeinander zu, getrennt durch die Schranke: der vordere von links nach rechts (ohne flip), der hintere von rechts nach links (flip). Kopf und Lanze zeigen in Fahrtrichtung.
- **Ton:** Trompeten, Hufdonner, Jubel

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_turnierplatz` |  | 0 | – | – |  |  |
| kette1 | `wimpelkette` |  | 1 | x83 y92 s0.9 | x83 y92 s0.9 |  |  |
| kette2 | `wimpelkette` |  | 1 | x207 y92 s0.9 | x207 y92 s0.9 |  |  |
| tribuene | `tribuene` |  | 1.2 | x218 y152 s0.56 | x218 y152 s0.56 |  |  |
| ritter_hinten | `reiter` (gespiegelt) | `{"pose":"galopp","lanze":"angriff","rock":"#2e86de","rock2":"#f4efe0","helm":"normann","decke":{"muster":"kreuz","c1":"#2e86de","c2":"#f4efe0"},"farbe":"schimmel"}` | 1.4 | x340 y182 s0.25 | x198 y182 s0.25 |  |  |
| schranke | `schranke` |  | 1.6 | x148 y184 s0.72 | x148 y184 s0.72 |  |  |
| ritter_vorn | `reiter` | `{"pose":"galopp","lanze":"angriff","rock":"#c1272d","rock2":"#e6b422","helm":"topf","decke":{"muster":"raute","c1":"#c1272d","c2":"#e6b422"},"farbe":"braun"}` | 1.8 | x-50 y206 s0.28 | x104 y206 s0.28 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x262 y207 s0.42 | x262 y207 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 135 |  | immer | Heute ist Turnier! Zwei Ritter reiten aufeinander zu. Alle jubeln. Die Lanzen sind stumpf, so passiert nichts. | Heute ist Turnier! Zwei Ritter reiten auf Pferden aufeinander zu, und alle jubeln. Die Lanzen sind stumpf, und eine Schranke trennt die Reiter. Jeder Ritter hat Farben und ein Zeichen auf Schild und Decke, an dem man ihn erkennt. |
| wissen | 196, 6, 92 |  | immer, nur 6–8 | – | Beim Turnier ging es um Geschick und Mut. Die Ritter trugen Helm, Schild und Rüstung. |

### Seite 8: Burgküche und Vorratskeller

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-08-start.svg) | ![Ende](burg/seite-08-ende.svg) |

- **Hintergrund:** bg_burgkueche
- **Animation (Start → Ende):** Der Koch dreht den Bratspieß, Dampf steigt aus dem Kessel. Das Kind schaut in den Keller.
- **Ton:** Brutzeln, Klappern von Töpfen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_burgkueche` |  | 0 | – | – |  |  |
| keller | `kellerblick` |  | 1.1 | x256 y150 s0.85 | x256 y150 s0.85 |  |  |
| herd | `kessel_herd` |  | 1.4 | x78 y194 s0.9 | x78 y194 s0.9 |  |  |
| koch | `burgvolk` | `{"art":"koch","arms":"wave"}` | 1.6 | x140 y200 s0.5 | x140 y200 s0.5 |  |  |
| spiess | `bratspiess` |  | 1.5 | x196 y196 s0.8 | x196 y196 s0.8 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x270 y208 s0.42 | x270 y208 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 135 |  | immer | In der Küche brutzelt der Braten. Der Koch rührt im Kessel. Im kühlen Keller liegen Käse, Schinken und Fässer. | In der Burgküche brutzelt der Braten am Spieß, und der Koch rührt im großen Kessel. Einen Kühlschrank gibt es nicht. Darum liegen Käse, Schinken und Fässer im kühlen Keller. Fleisch wird mit Salz und Rauch haltbar gemacht. |
| wissen | 200, 6, 90 |  | immer, nur 6–8 | – | Salz, Rauch und Kälte hielten Essen frisch. So reichte es durch den Winter. |

### Seite 9: Falkner, Wächter und gute Nacht

| Startbild | Endbild |
|---|---|
| ![Start](burg/seite-09-start.svg) | ![Ende](burg/seite-09-ende.svg) |

- **Hintergrund:** bg_wehrgang
- **Animation (Start → Ende):** Der Falke fliegt von der Hand des Falkners nach rechts und oben (Kopf voran, ohne flip). Der Abend wird dunkel, der Nachtwächter erscheint mit Laterne, das Kind wird müde.
- **Ton:** Flügelschlag, Abendglocke, leises Eulenrufen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wehrgang` |  | 0 | – | – |  |  |
| falkner | `burgvolk` | `{"art":"falkner","arms":"wave"}` | 1.6 | x96 y205 s0.55 | x96 y205 s0.55 |  |  |
| falke_sitzt | `falke` | `{"pose":"sitzt"}` | 1.7 | x119 y112 s0.8 | x119 y112 s0.8 o0 |  |  |
| falke_fliegt | `falke` | `{"pose":"fliegt"}` | 1.7 | x119 y106 s0.8 o0 | x255 y92 s0.75 |  |  |
| waechter | `burgvolk` | `{"art":"waechter","arms":"down","laterne":true}` | 3.7 | x236 y205 s0.5 o0 | x236 y205 s0.5 |  |  |
| nachtfilter | `nachtfilter` |  | 3.5 | o0 | – |  |  |
| mond | `mond` |  | 3.6 | x196 y62 s0.5 o0 | x196 y62 s0.5 |  |  |
| sterne | `sterne` |  | 3.6 | o0 | – |  |  |
| kind_wach | `kind` | `{"arms":"wave","expr":"happy"}` | 4 | x40 y207 s0.42 | x40 y207 s0.42 o0 | Avatar · kind |  |
| kind_muede | `kind` | `{"arms":"down","expr":"tired"}` | 4 | x40 y207 s0.42 o0 | x40 y207 s0.42 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Auf der Mauer lässt der Falkner seinen Falken fliegen. Am Abend geht der Wächter mit der Laterne herum. Gute Nacht, Burg! Fest steht die Burg auf dem Berg. | Oben auf der Mauer lässt der Falkner seinen Falken fliegen. Der Handschuh schützt ihn vor den scharfen Krallen. Am Abend geht der Nachtwächter mit der Laterne herum und passt auf. {kind.name} gähnt. Gute Nacht, Burg! Fest steht die Burg auf dem Berg. |
| wissen | 196, 6, 92 |  | immer, nur 6–8 | – | Wächter hielten Tag und Nacht Ausschau. Der Falkner jagte mit Greifvögeln. |
