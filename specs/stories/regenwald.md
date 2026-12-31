# Geschichte: Im Regenwald

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `regenwald` |
| Anlass | Lernen: Amazonas-Regenwald, Stockwerke, Tiere, Menschen, Schutz |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Pst – der Wald lebt! |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | Regentropfen, Vogelrufe, Zikaden, Wasserplätschern, leises Trommeln |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Ankunft am großen Fluss

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-01-start.svg) | ![Ende](regenwald/seite-01-ende.svg) |

- **Hintergrund:** Regenwald am Fluss im Morgennebel (bg_regenwald, nebel)
- **Animation (Start → Ende):** Das Kanu mit dem Kind gleitet von links nach rechts ins Bild, das Kind winkt; zwei Aras fliegen nach rechts über den Fluss; der Nebel lichtet sich.
- **Ton:** Wasserplätschern, Vogelrufe, Zikaden

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald` | `{"stimmung":"nebel"}` | 0 | – | – |  |  |
| ara1 | `ara_flug` |  | 1 | x30 y150 s0.36 | x214 y116 s0.36 |  |  |
| ara2 | `ara_flug` |  | 1 | x-30 y162 s0.28 | x84 y132 s0.28 |  |  |
| nebel | `regenwald_nebel` |  | 1.2 | x150 y150 s1.1 o0.85 | x150 y150 s1.1 o0.25 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 1.7 | x-60 y192 s0.4 | x130 y192 s0.4 | Avatar · kind |  |
| kanu | `kanu` |  | 1.8 | x-60 y193 s0.9 | x130 y193 s0.9 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} fährt mit dem Boot über einen riesigen Fluss. Das ist der Amazonas in Südamerika. Ringsum wächst der Regenwald. Pst – der Wald lebt! | Früh am Morgen gleitet {kind.name} im Boot über den Amazonas. Nebel hängt über dem Wasser, und ringsum ragt der Regenwald auf, so weit man sehen kann. Es duftet nach feuchter Erde, und überall zwitschert, quakt und kreischt es. Pst – der Wald lebt! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Amazonas-Regenwald in Südamerika ist der größte Regenwald der Erde. Der Amazonas führt mehr Wasser als jeder andere Fluss. |

### Seite 2: Warm und feucht

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-02-start.svg) | ![Ende](regenwald/seite-02-ende.svg) |

- **Hintergrund:** Regenwald am Fluss, Tag (bg_regenwald, tag)
- **Animation (Start → Ende):** Eine dunkle Regenwolke wächst über dem Wald, der Regen fällt von oben nach unten.
- **Ton:** Donnergrollen in der Ferne, Regenprasseln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald` | `{"stimmung":"tag"}` | 0 | – | – |  |  |
| wolke | `regenwolke` |  | 1 | x226 y50 s0.7 o0.2 | x214 y52 s1.45 |  |  |
| seerose | `seerose_riesig` | `{"blume":false}` | 1.4 | x48 y184 s0.75 | x48 y184 s0.75 |  |  |
| frosch | `laubfrosch_rot` |  | 1.5 | x50 y180 s0.7 | x50 y180 s0.7 |  |  |
| kanu | `kanu` |  | 1.8 | x140 y196 s0.9 | x140 y196 s0.9 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 1.7 | x140 y195 s0.4 | x140 y195 s0.4 | Avatar · kind |  |
| blatt | `blattschirm` |  | 2.1 | x157.3 y137 | x157.3 y137 |  |  |
| regen | `regen` |  | 3 | x0 y-30 o0 | x0 y6 o0.9 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Regenwald ist es immer warm. Fast jeden Tag regnet es! {kind.name} hält ein riesiges Blatt über den Kopf. So bleibt {kind.er_sie} trocken. | Dicke Wolken schieben sich über die Baumkronen, und schon plätschert der Regen herab. {kind.name} hält ein riesiges Blatt als Regenschirm über den Kopf. Im Regenwald ist es das ganze Jahr warm, und es regnet fast jeden Tag. Weil Wärme und Wasser nie fehlen, wachsen die Pflanzen hier besonders üppig. |
| wissen | 196, 96, 92 |  | immer, nur 6–8 | – | Im Regenwald ist es das ganze Jahr über warm und feucht. Es regnet sehr oft und sehr viel. Darum wachsen dort so viele Pflanzen. |

### Seite 3: Die Stockwerke des Waldes

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-03-start.svg) | ![Ende](regenwald/seite-03-ende.svg) |

- **Hintergrund:** Querschnitt durch den Wald (bg_regenwald_innen)
- **Animation (Start → Ende):** Ein Ara fliegt von links nach rechts über das Kronendach; die Ameisen am Boden laufen ein Stück nach rechts.
- **Ton:** Vogelrufe von oben, am Boden fast still

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald_innen` |  | 0 | – | – |  |  |
| ara | `ara_flug` |  | 1 | x50 y60 s0.4 | x168 y44 s0.4 |  |  |
| affe | `kapuzineraffe` |  | 1.2 | x112 y70 s0.55 | x112 y70 s0.55 |  |  |
| ast | `regenwald_ast` | `{"l":80}` | 1.3 | x252 y146 s0.9 | x252 y146 s0.9 |  |  |
| frosch | `laubfrosch_rot` |  | 1.4 | x256 y143 s0.65 | x256 y143 s0.65 |  |  |
| ameisen | `blattschneiderameise_kolonne` | `{"n":3}` | 1.6 | x236 y199 s0.5 | x266 y199 s0.5 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x194 y205 s0.4 | x194 y205 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 20, 150, 140 |  | immer | Der Wald hat Stockwerke wie ein Haus. Unten ist es dunkel. Oben im Kronendach scheint die Sonne. Dort wohnen die meisten Tiere. | Der Regenwald ist wie ein Haus mit Stockwerken. Ganz unten, am Waldboden, ist es dämmrig und still. Darüber wachsen im Unterholz Büsche und Farne. Das Kronendach ist ein dichtes grünes Dach aus Blättern. Dort ist es hell, und dort leben die meisten Tiere. Nur wenige Urwaldriesen ragen noch darüber hinaus. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Regenwald hat vier Stockwerke: Waldboden, Unterholz, Kronendach und die Urwaldriesen. Im Kronendach leben die meisten Tiere. |

### Seite 4: Am Waldboden

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-04-start.svg) | ![Ende](regenwald/seite-04-ende.svg) |

- **Hintergrund:** Dämmriger Waldboden (bg_regenwald_boden)
- **Animation (Start → Ende):** Die Blattschneiderameisen laufen mit ihren Blättern von links nach rechts zum Nest; leere Ameisen laufen vom Nest nach links zurück zum Baum.
- **Ton:** leises Tropfen, Zikaden

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald_boden` |  | 0 | – | – |  |  |
| stamm | `regenwald_stamm` |  | 1 | x22 y176 s0.8 | x22 y176 s0.8 |  |  |
| farn1 | `regenwald_farn` |  | 1.1 | x112 y140 | x112 y140 |  |  |
| farn2 | `regenwald_farn` |  | 1.1 | x206 y136 s0.9 | x206 y136 s0.9 |  |  |
| pilze1 | `regenwald_pilz` |  | 1.4 | x70 y166 s0.85 | x70 y166 s0.85 |  |  |
| pilze2 | `regenwald_pilz` |  | 1.4 | x275 y150 s0.7 | x275 y150 s0.7 |  |  |
| nest | `regenwald_nest` |  | 1.5 | x254 y188 | x254 y188 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 1.6 | x168 y170 s0.38 | x168 y170 s0.38 | Avatar · kind |  |
| ameisen | `blattschneiderameise_kolonne` | `{"n":6}` | 1.8 | x-60 y190 s0.95 | x116 y190 s0.95 |  |  |
| rueck | `blattschneiderameise_kolonne` (gespiegelt) | `{"n":3,"blatt":false}` | 1.9 | x240 y203 s0.85 | x96 y203 s0.85 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Am Boden ist es dunkel und feucht. Blattschneiderameisen tragen Blattstücke nach Hause. Zwischen den Wurzeln wachsen Pilze. | Am Waldboden entdeckt {kind.name} eine lange Ameisenstraße. Die Blattschneiderameisen tragen Stücke von Blättern wie kleine grüne Segel zu ihrem Nest. Dort wächst ein Pilz auf den zerkauten Blättern. Er ist ihr Futter. Auch die Pilze zwischen den Wurzeln haben eine Aufgabe: Sie zersetzen altes Laub und Holz. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Blattschneiderameisen fressen die Blätter nicht, sondern züchten darauf einen Pilz als Nahrung. Pilze am Boden machen aus altem Laub wieder Nahrung für Pflanzen. |

### Seite 5: Im Kronendach

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-05-start.svg) | ![Ende](regenwald/seite-05-ende.svg) |

- **Hintergrund:** Mitten im Blätterdach (bg_regenwald_krone, a)
- **Animation (Start → Ende):** Ein Ara fliegt von links nach rechts heran und landet auf dem Ast.
- **Ton:** Papageien-Kreischen, Zwitschern, Rascheln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald_krone` | `{"v":"a"}` | 0 | – | – |  |  |
| tukan | `tukan` |  | 1.2 | x150 y134 s0.62 | x150 y134 s0.62 |  |  |
| ast | `regenwald_ast` | `{"l":250}` | 1.4 | x150 y178 | x150 y178 |  |  |
| orchidee | `orchidee` |  | 1.5 | x106 y174 s0.9 | x106 y174 s0.9 |  |  |
| affe | `kapuzineraffe` |  | 1.6 | x206 y174 s0.85 | x206 y174 s0.85 |  |  |
| ara_flug | `ara_flug` |  | 1.7 | x-44 y100 s0.5 | x46 y150 s0.5 o0 |  |  |
| ara | `ara` | `{"ast":false}` | 1.7 | x52 y174 s0.62 o0 | x52 y174 s0.62 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x262 y176 s0.4 | x262 y176 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Hoch oben ist es hell und bunt. Der Tukan hat einen riesigen Schnabel. Der Ara hat lange Schwanzfedern. Ein Äffchen frisst eine Frucht. | Im Kronendach ist es hell und laut. Der Tukan pflückt mit seinem riesigen bunten Schnabel Früchte. Ein roter Ara landet auf dem Ast. Seine langen Schwanzfedern helfen ihm beim Fliegen. Ein Kapuzineraffe frisst Früchte und Insekten. Und auf den Ästen blühen Orchideen, die ihr Wasser aus der feuchten Luft holen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Kronendach leben die meisten Tiere des Regenwaldes. Manche verlassen die Baumkronen fast nie. |

### Seite 6: Das Faultier und der Jaguar

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-06-start.svg) | ![Ende](regenwald/seite-06-ende.svg) |

- **Hintergrund:** Schattiges Blätterdach (bg_regenwald_krone, b)
- **Animation (Start → Ende):** Das Faultier hangelt ganz langsam an einem Ast nach rechts; der Jaguar liegt ruhig auf einem dicken Ast.
- **Ton:** leises Blätterrauschen, ferne Vogelrufe

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald_krone` | `{"v":"b"}` | 0 | – | – |  |  |
| ast_oben | `regenwald_ast` | `{"l":230}` | 1.3 | x150 y92 s0.9 | x150 y92 s0.9 |  |  |
| faultier | `faultier_haengt` |  | 1.4 | x88 y95 s0.8 | x132 y95 s0.8 |  |  |
| ast_jaguar | `regenwald_ast` | `{"l":200}` | 1.3 | x200 y176 s1.15 | x200 y176 s1.15 |  |  |
| jaguar | `jaguar` |  | 1.5 | x206 y172 s0.82 | x206 y172 s0.82 |  |  |
| ast_kind | `regenwald_ast` | `{"l":100}` | 1.3 | x50 y196 | x50 y196 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x44 y193 s0.38 | x44 y193 s0.38 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Faultier hängt am Ast und ist ganz langsam. Auf dem dicken Ast ruht ein Jaguar. Er ist satt und müde. | Ganz langsam hangelt sich das Faultier am Ast entlang. Es hat viel Zeit, denn seine Blätter-Nahrung gibt nur wenig Kraft. Auf einem dicken Ast ruht ein Jaguar. Er ist die größte Raubkatze Amerikas und kann sogar gut schwimmen. Heute ist er satt und döst. {kind.name} bleibt leise in sicherer Entfernung. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Faultiere bewegen sich langsam, um Kraft zu sparen. Der Jaguar ist die größte Raubkatze Amerikas und hat ein Fell mit Rosetten-Flecken. |

### Seite 7: Auf dem Fluss

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-07-start.svg) | ![Ende](regenwald/seite-07-ende.svg) |

- **Hintergrund:** Regenwald am Fluss, Tag (bg_regenwald, tag)
- **Animation (Start → Ende):** Das Kanu gleitet langsam nach rechts; der rosa Flussdelfin schwimmt von links nach rechts durchs Bild.
- **Ton:** Wasserplätschern, Froschquaken

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald` | `{"stimmung":"tag"}` | 0 | – | – |  |  |
| anakonda | `anakonda` |  | 1 | x272 y141 s0.42 | x272 y141 s0.42 |  |  |
| seerose3 | `seerose_riesig` | `{"blume":false}` | 1.1 | x176 y156 s0.5 | x176 y156 s0.5 |  |  |
| delfin | `flussdelfin` |  | 1.3 | x-14 y158 s0.7 | x50 y156 s0.7 |  |  |
| seerose1 | `seerose_riesig` |  | 1.5 | x238 y178 s1.05 | x238 y178 s1.05 |  |  |
| frosch | `laubfrosch_rot` |  | 1.6 | x254 y171 s0.8 | x254 y171 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 1.7 | x116 y195 s0.4 | x140 y195 s0.4 | Avatar · kind |  |
| kanu | `kanu` |  | 1.8 | x116 y196 s0.9 | x140 y196 s0.9 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Auf dem Fluss schwimmen riesige Seerosen-Blätter. Ein Frosch mit roten Augen sitzt darauf. Und da: ein rosa Delfin! | Auf dem Wasser schwimmen riesige Seerosenblätter mit hochgebogenem Rand. Ein Laubfrosch mit roten Augen sitzt darauf, denn die Blätter tragen leichte Tiere. {kind.name} bleibt im Boot, für Menschen sind sie nicht gemacht. Plötzlich taucht ein rosa Flussdelfin auf! Weit hinten ruht eine Anakonda auf einem Baumstamm. Sie schläft. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Victoria-Seerose hat die größten Schwimmblätter der Welt. Rippen auf der Unterseite machen sie stabil, darum tragen sie leichte Tiere. |

### Seite 8: Menschen im Wald und der Kakao

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-08-start.svg) | ![Ende](regenwald/seite-08-ende.svg) |

- **Hintergrund:** Lichtung am Flussufer (bg_regenwald_ufer)
- **Animation (Start → Ende):** Das Kind geht von links nach rechts zum Dorf; der Dorfbewohner winkt.
- **Ton:** Stimmen, Hühner, Trommeln, Wasserplätschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald_ufer` |  | 0 | – | – |  |  |
| kanu | `kanu` |  | 1 | x30 y152 s0.5 | x30 y152 s0.5 |  |  |
| baum | `kakaobaum` |  | 1.3 | x150 y172 s0.72 | x150 y172 s0.72 |  |  |
| huette | `dorfhuette` |  | 1.4 | x252 y176 s0.8 | x252 y176 s0.8 |  |  |
| kakao | `kakao` |  | 1.7 | x140 y201 s0.7 | x140 y201 s0.7 |  |  |
| frau | `regenwald_dorfbewohner` | `{"art":"frau","arms":"down"}` | 1.8 | x188 y200 s0.5 | x188 y200 s0.5 |  |  |
| mann | `regenwald_dorfbewohner` | `{"art":"mann","arms":"wave"}` | 1.6 | x226 y194 s0.5 | x226 y194 s0.5 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2 | x60 y202 s0.4 | x92 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 125 |  | immer | Im Regenwald wohnen auch Menschen. Am Kakaobaum wachsen dicke Früchte. Aus Kakao wird Schokolade! | Am Flussufer liegt ein Dorf. Schon seit sehr langer Zeit leben Menschen im Regenwald. Sie fahren mit dem Boot, fischen und ernten Früchte. {kind.name} darf einen Kakaobaum ansehen: Die gelben Früchte wachsen direkt am Stamm. In ihnen stecken die Kakaobohnen, aus denen Schokolade gemacht wird. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Kakaobaum stammt aus den Regenwäldern Südamerikas. Aus den Bohnen in seinen Früchten macht man Schokolade. |

### Seite 9: Der Wald muss bleiben

| Startbild | Endbild |
|---|---|
| ![Start](regenwald/seite-09-start.svg) | ![Ende](regenwald/seite-09-ende.svg) |

- **Hintergrund:** Lichtung am Fluss (bg_regenwald_ufer), Wolken über dem Wald
- **Animation (Start → Ende):** Das Kind pflanzt einen kleinen Baum, er wächst; Aras fliegen nach rechts; Wolken steigen über dem Wald auf.
- **Ton:** Vogelrufe, leises Trommeln, Wind in den Blättern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_regenwald_ufer` |  | 0 | – | – |  |  |
| wolke1 | `wolke` |  | 0.8 | x96 y96 s0.35 o0 | x104 y56 s0.7 |  |  |
| wolke2 | `wolke` |  | 0.8 | x230 y92 s0.3 o0 | x236 y58 s0.6 |  |  |
| ara1 | `ara_flug` |  | 1 | x20 y112 s0.36 | x176 y96 s0.36 |  |  |
| ara2 | `ara_flug` |  | 1 | x-36 y126 s0.3 | x112 y116 s0.3 |  |  |
| setzling | `regenwald_setzling` |  | 1.5 | x178 y196 s0.18 | x178 y196 s0.62 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x120 y200 s0.42 | x120 y200 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Regenwald macht frische Luft und viele Wolken. Sehr viele Tiere wohnen dort. Darum pflanzt {kind.name} einen kleinen Baum. Pst – der Wald lebt! | Zum Abschied pflanzt {kind.name} einen kleinen Baum. Die Bäume des Waldes geben Sauerstoff ab, und aus dem Wasser, das sie verdunsten, werden neue Wolken. In diesem Wald leben unglaublich viele Tiere und Pflanzen. Werden zu viele Bäume gefällt, verlieren sie ihr Zuhause. Darum ist es wichtig, den Regenwald zu schützen. Pst – der Wald lebt! |
| wissen | 196, 96, 92 |  | immer, nur 6–8 | – | Regenwälder sind die Heimat sehr vieler Tier- und Pflanzenarten. Sie geben Sauerstoff ab und beeinflussen das Wetter. Wir helfen, wenn wir Papier sparen und Holz aus geschützten Wäldern wählen. |
