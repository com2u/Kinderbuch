# Geschichte: Reise zum Mittelpunkt der Erde

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `erdinneres` |
| Anlass | Lernen: Erdschichten, Fossilien, Höhlen, Kristalle, Vulkan, Aufbau der Erde |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Bohr, bohr, bohr – was steckt wohl tief im Boden vor? |
| Erzählform | Er/Sie-Form im Präsens; „Was wäre, wenn …?“-Gedankenspiel; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | tiefes Brummen, Bohrgeräusch, Tropfen, Knistern, am Ende Vogelzwitschern |

### Besetzung

- kind: Pflicht (Avatar B/A), sitzt im Bullauge des Bohrwagens

### Text-Platzhalter

- `{kind.name} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar (im Bullauge)

## Seiten

### Seite 1: Der Bohrwagen startet

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-01-start.svg) | ![Ende](erdinneres/seite-01-ende.svg) |

- **Hintergrund:** bg_erdschichten
- **Animation (Start → Ende):** Der Bohrwagen rollt auf der Wiese nach rechts (Bohrer vorn = rechts, ohne Spiegelung); die Rundumleuchte blinkt, die Sonne steigt langsam nach rechts oben.
- **Ton:** Motorbrummen, Vogelzwitschern, leises Piepen der Leuchte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdschichten` |  | 0 | – | – |  |  |
| sonne | `sonne` |  | 0.5 | x236 y86 s0.8 | x256 y72 s0.8 |  |  |
| wolke | `wolke` |  | 0.6 | x150 y96 s0.55 | x150 y96 s0.55 |  |  |
| baum | `baum` |  | 1 | x270 y120 s0.58 | x270 y120 s0.58 |  |  |
| fels | `felsen` |  | 1 | x214 y121 s0.34 | x214 y121 s0.34 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x44 y121 s0.6 | x116 y121 s0.6 |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"happy"}` | 1.51 | x39.2 y110.2 s0.12 | x111.2 y110.2 s0.12 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x44 y121 s0.6 | x116 y121 s0.6 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} sitzt in einem Bohrwagen mit einem großen Bohrer. Heute geht es in die Erde hinein! Aber das ist nur ein Spiel: So tief kann niemand fahren. | Was wäre, wenn man mitten in die Erde fahren könnte? {kind.name} sitzt in einem Bohrwagen mit Spiralbohrer, Raupenketten und Lampe. Von der Wiese aus geht es heute immer tiefer hinab. Das ist ein Gedankenspiel, denn in Wirklichkeit kann kein Mensch bis zum Mittelpunkt der Erde fahren. Bohr, bohr, bohr – was steckt wohl tief im Boden vor? |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Bis zum Mittelpunkt der Erde sind es etwa 6400 Kilometer – ungefähr so weit wie von Berlin nach New York. |

### Seite 2: Schicht für Schicht

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-02-start.svg) | ![Ende](erdinneres/seite-02-ende.svg) |

- **Hintergrund:** bg_erdschichten
- **Animation (Start → Ende):** Der Bohrwagen bohrt sich schräg nach rechts unten durch Erde, Lehm, Sand und Fels (Nase zeigt in Fahrtrichtung: im Uhrzeigersinn gedreht, ohne Spiegelung).
- **Ton:** Bohren, Knirschen, Steine rieseln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdschichten` |  | 0 | – | – |  |  |
| sonne | `sonne` |  | 0.5 | x258 y80 s0.7 | x258 y80 s0.7 |  |  |
| baum | `baum` |  | 1 | x26 y120 s0.5 | x26 y120 s0.5 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x70 y128 s0.7 r21° | x186 y178 s0.7 r21° |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"happy"}` | 1.51 | x69.29 y114.23 s0.14 r21° | x185.29 y164.23 s0.14 r21° | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x70 y128 s0.7 r21° | x186 y178 s0.7 r21° |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Bohrer dreht sich und schiebt sich in den Boden. Oben ist die Erde weich und dunkel. Weiter unten kommen Sand, Lehm und harter Fels. | Der Bohrer dreht sich und schiebt sich schräg nach unten. Ganz oben liegt dunkle, lockere Erde, in der Pflanzen wachsen. Darunter kommen Lehm und Sand, und noch tiefer liegt harter Fels. Die Schichten liegen übereinander wie bei einer Torte. Bohr, bohr, bohr! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Boden besteht aus Schichten: oben lockere Erde, darunter Sand und Lehm, ganz unten fester Fels. |

### Seite 3: Fossilien im Fels

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-03-start.svg) | ![Ende](erdinneres/seite-03-ende.svg) |

- **Hintergrund:** bg_felswand
- **Animation (Start → Ende):** Der Bohrwagen fährt im waagerechten Gang nach rechts an der Felswand vorbei; der Lichtkegel streift die Fossilien.
- **Ton:** Brummen, leises Klirren, Staunen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_felswand` |  | 0 | – | – |  |  |
| fisch | `fossil_im_fels` | `{"art":"fisch"}` | 1 | x238 y100 s0.9 | x238 y100 s0.9 |  |  |
| ammonit | `fossil_im_fels` | `{"art":"ammonit"}` | 1 | x142 y126 s0.9 | x142 y126 s0.9 |  |  |
| trilobit | `fossil_im_fels` | `{"art":"trilobit"}` | 1 | x78 y140 s0.9 | x78 y140 s0.9 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x28 y196 s0.7 | x118 y196 s0.7 |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"wow"}` | 1.51 | x22.4 y183.4 s0.14 | x112.4 y183.4 s0.14 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x28 y196 s0.7 | x118 y196 s0.7 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Fels stecken Abdrücke von Tieren, die vor langer, langer Zeit gelebt haben: ein Fisch, ein Ammonit und ein Trilobit. Man nennt sie Fossilien. | Plötzlich glitzert etwas im Licht der Lampe: Im Fels stecken Abdrücke von Tieren! Ein Fisch, ein Ammonit mit seiner Spiralschale und ein Trilobit, ein Verwandter der Krebse. Alle drei sind vor sehr langer Zeit gestorben und im Lauf der Zeit zu Stein geworden. Solche Spuren heißen Fossilien. Die ältesten liegen ganz unten. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Fossilien sind versteinerte Spuren von Lebewesen. Je tiefer die Schicht, desto älter sind sie meist. |

### Seite 4: Die Tropfsteinhöhle

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-04-start.svg) | ![Ende](erdinneres/seite-04-ende.svg) |

- **Hintergrund:** bg_tropfsteinhoehle
- **Animation (Start → Ende):** Der Bohrwagen rollt nach rechts in die Höhle; von den Stalaktiten fallen Tropfen nach unten.
- **Ton:** Plopp, plopp, Echo, leises Brummen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_tropfsteinhoehle` |  | 0 | – | – |  |  |
| stalagmit1 | `stalagmit` | `{"h":46}` | 0.8 | x120 y183 | x120 y183 |  |  |
| stalagmit2 | `stalagmit` | `{"h":58}` | 0.8 | x150 y185 | x150 y185 |  |  |
| stalagmit3 | `stalagmit` | `{"h":40}` | 0.8 | x287 y187 | x287 y187 |  |  |
| saeule | `tropfsteinsaeule` | `{"h":196}` | 0.9 | x226 y186 s0.8 | x226 y186 s0.8 |  |  |
| stalaktit0 | `stalaktit` | `{"l":84,"tropfen":false}` | 0.7 | x44 y30 | x44 y30 |  |  |
| stalaktit1 | `stalaktit` | `{"l":70,"tropfen":false}` | 0.7 | x104 y32 | x104 y32 |  |  |
| stalaktit2 | `stalaktit` | `{"l":64}` | 0.7 | x142 y34 | x142 y34 |  |  |
| stalaktit3 | `stalaktit` | `{"n":3,"l":50}` | 0.7 | x266 y36 s1.1 | x266 y36 s1.1 |  |  |
| fledermaus | `hoehlen_fledermaus` |  | 0.9 | x176 y55 s1.3 | x176 y55 s1.3 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x30 y192 s0.68 | x86 y192 s0.68 |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"happy"}` | 1.51 | x24.56 y179.76 s0.136 | x80.56 y179.76 s0.136 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x30 y192 s0.68 | x86 y192 s0.68 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Plopp, plopp! In der Höhle tropft Wasser von der Decke. Von oben hängen Steinzapfen, von unten wachsen welche hoch. Eine Fledermaus schläft kopfüber. | Der Bohrwagen rollt in eine riesige Höhle. Plopp, plopp, plopp – überall tropft Wasser. Von der Decke hängen Zapfen aus Stein: Stalaktiten. Vom Boden wachsen Stalagmiten nach oben. Treffen sich beide, entsteht eine Säule. Stalaktiten hängen, Stalagmiten stehen. Hoch oben schläft eine Fledermaus, den Kopf nach unten. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Tropfsteine wachsen sehr langsam: etwa 1 Zentimeter in 100 Jahren. |

### Seite 5: Kristalle und Edelsteine

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-05-start.svg) | ![Ende](erdinneres/seite-05-ende.svg) |

- **Hintergrund:** bg_kristallhoehle
- **Animation (Start → Ende):** Der Bohrwagen rollt langsam nach rechts; die drei geschliffenen Edelsteine auf dem Felsvorsprung blenden funkelnd ein.
- **Ton:** Glitzern, helles Klingeln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kristallhoehle` |  | 0 | – | – |  |  |
| kristall_klar | `kristall` | `{"gruppe":5,"farbe":"#cfe9f5"}` | 1 | x116 y184 | x116 y184 |  |  |
| druse | `druse` |  | 1.1 | x172 y186 s0.95 | x172 y186 s0.95 |  |  |
| pyrit | `pyrit` |  | 1.2 | x224 y154 s0.6 | x224 y154 s0.6 |  |  |
| gem1 | `edelstein` | `{"farbe":"#e63946"}` | 1.3 | x248 y155 s0.8 o0 | x248 y155 |  |  |
| gem2 | `edelstein` | `{"farbe":"#2e86de"}` | 1.3 | x269 y155 s0.8 o0 | x269 y155 |  |  |
| gem3 | `edelstein` | `{"farbe":"#2fbf71"}` | 1.3 | x290 y155 s0.8 o0 | x290 y155 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x26 y198 s0.7 | x50 y198 s0.7 |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"wow"}` | 1.51 | x20.4 y185.4 s0.14 | x44.4 y185.4 s0.14 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x26 y198 s0.7 | x50 y198 s0.7 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wie das funkelt! Hier wachsen Kristalle in allen Farben. Menschen schleifen manche Steine glatt. Dann sind es Edelsteine. | Die Höhle funkelt in allen Farben. Klare Bergkristalle ragen aus dem Fels, in einer Druse leuchtet lila Amethyst, und goldgelb schimmert Pyrit. Kristalle wachsen sehr langsam, wenn Wasser mit gelösten Mineralien oder heißes Gestein abkühlt. Manche besonders schöne Steine schleifen Menschen mit viel Geduld zu Edelsteinen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Kristalle haben glatte Flächen und gerade Kanten. Pyrit glänzt wie Gold, ist aber nur „Katzengold“. |

### Seite 6: Heiße Quelle und Geysir

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-06-start.svg) | ![Ende](erdinneres/seite-06-ende.svg) |

- **Hintergrund:** bg_geysirfeld
- **Animation (Start → Ende):** Der Bohrwagen fährt in sicherem Abstand nach rechts; Dampf steigt nach oben, das Wasser im Rohr unter dem Geysir drückt nach oben.
- **Ton:** Blubbern, Zischen, Fontäne

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_geysirfeld` |  | 0 | – | – |  |  |
| fels1 | `felsen` |  | 1 | x116 y116 s0.34 | x116 y116 s0.34 |  |  |
| fels2 | `felsen` |  | 1 | x288 y116 s0.3 | x288 y116 s0.3 |  |  |
| quelle | `heisse_quelle` |  | 1.2 | x246 y114 s0.8 | x246 y114 s0.8 |  |  |
| geysir | `geysir` |  | 1.1 | x166 y114 s0.7 | x166 y114 s0.7 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x30 y116 s0.5 | x70 y116 s0.5 |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"wow"}` | 1.51 | x26 y107 s0.1 | x66 y107 s0.1 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x30 y116 s0.5 | x70 y116 s0.5 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 126 |  | immer | Hier unten wird es warm. Eine heiße Quelle blubbert und dampft. Der Geysir spritzt heißes Wasser hoch in die Luft! | Je tiefer {kind.name} kommt, desto wärmer wird es. Unten liegt heißes Gestein, das Wasser in der Erde aufheizt. Eine heiße Quelle dampft ruhig vor sich hin. Beim Geysir staut sich das heiße Wasser, bis der Druck so groß ist, dass eine Fontäne aus Wasser und Dampf in die Höhe schießt. Das Wasser ist viel zu heiß zum Baden! |
| wissen | 200, 12, 88 |  | immer, nur 6–8 | – | Je tiefer man in die Erde kommt, desto heißer wird es. Ein Geysir spritzt heißes Wasser und Dampf nach oben. |

### Seite 7: Der Vulkan von innen

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-07-start.svg) | ![Ende](erdinneres/seite-07-ende.svg) |

- **Hintergrund:** bg_vulkanland
- **Animation (Start → Ende):** Der Bohrwagen hält in sicherem Abstand (fährt nach rechts, ohne Spiegelung); im Vulkan steigen Magma-Blasen im Schlot nach oben, Lava fließt den Hang hinab, Rauch steigt auf.
- **Ton:** Grollen, Blubbern, Zischen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_vulkanland` |  | 0 | – | – |  |  |
| vulkan | `vulkan_schnitt` |  | 1 | x214 y200 s0.72 | x214 y200 s0.72 |  |  |
| fels | `felsen` |  | 1 | x128 y186 s0.3 | x128 y186 s0.3 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x16 y196 s0.62 | x46 y196 s0.62 |  |  |
| w_kind | `kind` | `{"arms":"up","expr":"wow"}` | 1.51 | x11.04 y184.84 s0.124 | x41.04 y184.84 s0.124 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x16 y196 s0.62 | x46 y196 s0.62 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Tief im Berg ist es glühend heiß. Dort sammelt sich flüssiges Gestein: Magma. Es steigt nach oben und kommt aus dem Vulkan heraus. | Wie bei einem aufgeschnittenen Kuchen schaut {kind.name} in den Vulkan hinein. Tief unten sammelt sich geschmolzenes Gestein in der Magmakammer. Das Magma ist leichter als das feste Gestein um es herum und steigt durch den Schlot nach oben. Bricht der Vulkan aus, fließt es als Lava den Berg hinab. Der Bohrwagen hält zum Glück weit weg an. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Unter der Erde heißt das flüssige Gestein Magma, an der Oberfläche heißt es Lava. |

### Seite 8: Mantel und Kern

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-08-start.svg) | ![Ende](erdinneres/seite-08-ende.svg) |

- **Hintergrund:** bg_erdkern
- **Animation (Start → Ende):** Die aufgeschnittene Erdkugel wächst sanft ein; der Bohrwagen parkt (keine Fahrt).
- **Ton:** Tiefes Summen, funkelndes Glöckchen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdkern` |  | 0 | – | – |  |  |
| erde | `erdkugel_schnitt` | `{"ausschnitt":"viertel"}` | 1 | x220 y196 s0.94 | x220 y196 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x66 y194 s0.62 | x66 y194 s0.62 |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"happy"}` | 1.51 | x61.04 y182.84 s0.124 | x61.04 y182.84 s0.124 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x66 y194 s0.62 | x66 y194 s0.62 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Erde ist innen wie ein Apfel: Schale, Fruchtfleisch und Kern. Der Kern ist so heiß wie die Oberfläche der Sonne. Dorthin kann niemand fahren. | So sieht die Erde aufgeschnitten aus, ähnlich wie ein Apfel. Ganz außen liegt die Kruste, auf der wir leben: nur etwa 5 bis 70 Kilometer dick. Darunter kommt der dicke, heiße Mantel aus zähem Gestein. Dann folgt der äußere Kern aus flüssigem Eisen und Nickel, und ganz innen ruht der feste innere Kern, etwa 5000 bis 6000 Grad heiß. Das ist so heiß wie die Oberfläche der Sonne! Das tiefste Bohrloch der Welt ist nur etwa 12 Kilometer tief. Bis zum Kern kommt kein Bohrwagen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Erde hat vier Schichten: Kruste, Mantel, äußerer Kern und innerer Kern. Die Kruste ist im Vergleich so dünn wie die Schale eines Apfels. |

### Seite 9: Zurück an die Oberfläche

| Startbild | Endbild |
|---|---|
| ![Start](erdinneres/seite-09-start.svg) | ![Ende](erdinneres/seite-09-ende.svg) |

- **Hintergrund:** bg_erdschichten
- **Animation (Start → Ende):** Der Bohrwagen bohrt sich schräg nach rechts oben durch die Schichten zurück zur Wiese (Nase nach oben: gegen den Uhrzeigersinn gedreht, ohne Spiegelung) und richtet sich am Ende waagerecht aus.
- **Ton:** Bohren, Brummen, am Ende Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdschichten` |  | 0 | – | – |  |  |
| sonne | `sonne` |  | 0.5 | x122 y92 s0.6 | x122 y92 s0.6 |  |  |
| baum | `baum` |  | 1 | x30 y120 s0.6 | x30 y120 s0.6 |  |  |
| w_innen | `bohrwagen_innen` |  | 1.5 | x62 y188 s0.7 r-26° | x206 y123 s0.7 |  |  |
| w_kind | `kind` | `{"arms":"wave","expr":"happy"}` | 1.51 | x51.44 y179.13 s0.14 r-26° | x200.4 y110.4 s0.14 | Avatar · kind |  |
| w_wagen | `bohrwagen` |  | 1.52 | x62 y188 s0.7 r-26° | x206 y123 s0.7 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Bohrwagen fährt zurück nach oben. Da ist die Wiese und die Sonne! {kind.name} hat heute viel gesehen. Unter unseren Füßen steckt eine ganze Welt. Bohr, bohr, bohr – das war toll! | Der Bohrwagen kehrt um und bohrt sich nach oben, vorbei an Fels, Höhlen und Quellen. Endlich scheint wieder die Sonne! {kind.name} weiß jetzt: Unter der Wiese steckt eine ganze Welt. Bis zum Mittelpunkt der Erde kann niemand fahren, aber Forscher können vieles herausfinden. Bohr, bohr, bohr – was steckt wohl tief im Boden vor? Jetzt weißt du es! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Forscher wissen vom Erdinneren durch Bohrungen, durch Vulkangestein und durch Erdbebenwellen, die durch die ganze Erde laufen. |
