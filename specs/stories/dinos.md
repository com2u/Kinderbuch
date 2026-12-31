# Geschichte: Zeitreise zu den Dinosauriern

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `dinos` |
| Anlass | Lernen: Dinosaurier, Urzeit, Fossilien, Aussterben |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Vor sehr, sehr langer Zeit … |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Raubtier ruhig und satt, Aussterben sachlich und ohne Schrecken. |
| Musik | Geheimnisvolle Spieluhr, dann tiefe Pauken und Flöten (Urwald), ruhige Streicher beim Asteroiden, fröhliches Zwitschern am Ende |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname}, {kind.alter} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Im Museum

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-01-start.svg) | ![Ende](dinos/seite-01-ende.svg) |

- **Hintergrund:** bg_museum
- **Animation (Start → Ende):** Der Ammonit in der Vitrine beginnt zu leuchten; das Licht wird von Moment zu Moment größer und heller (Kind staunt).
- **Ton:** Leise Museumsschritte, Glöckchen, ein sanftes Summen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_museum` |  | 0 | – | – |  |  |
| skelett | `dino_skelett` |  | 1.2 | x140 y186 s0.8 | x140 y186 s0.8 |  |  |
| licht | `dino_glanz` |  | 1.3 | x262 y146 s0.5 o0 | x262 y146 s1.9 o0.95 |  |  |
| ammonit | `ammonit` |  | 1.5 | x262 y160 s0.72 | x262 y160 s0.72 |  |  |
| vitrine | `dino_sockel` |  | 1.6 | x262 y196 s0.95 | x262 y196 s0.95 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x44 y206 s0.4 | x44 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} ist im Museum. Dort steht ein riesiges Skelett! Plötzlich leuchtet ein kleiner Stein in der Vitrine hell auf. Was passiert da? | {kind.name} steht im Museum vor einem riesigen Skelett. Es gehört einem Dinosaurier, der vor sehr langer Zeit gelebt hat. Da leuchtet in der Vitrine ein Stein mit Spiralmuster auf, ein Ammonit. Das Licht wird heller und heller – und eine Zeitreise beginnt! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Dinosaurier lebten vor vielen Millionen Jahren, lange vor den ersten Menschen – und nicht alle zur selben Zeit. |

### Seite 2: Der Urwald

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-02-start.svg) | ![Ende](dinos/seite-02-ende.svg) |

- **Hintergrund:** bg_urzeit
- **Animation (Start → Ende):** Der Brachiosaurus geht langsam nach rechts auf den hohen Baum zu und erreicht mit dem Kopf die Baumkrone.
- **Ton:** Dschungelgeräusche, tiefes Brummen, Blätterrascheln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_urzeit` |  | 0 | – | – |  |  |
| baum | `dino_baum` |  | 1.3 | x200 y198 s0.85 | x200 y198 s0.85 |  |  |
| palmfarn | `dino_palmfarn` |  | 1.4 | x262 y198 s0.7 | x262 y198 s0.7 |  |  |
| brachio | `brachiosaurus` |  | 1.6 | x98 y192 s0.66 | x128 y192 s0.66 |  |  |
| schachtelhalm | `dino_schachtelhalm` |  | 2 | x236 y207 s0.75 | x236 y207 s0.75 |  |  |
| farn1 | `farn` |  | 2 | x12 y208 s0.8 | x12 y208 s0.8 |  |  |
| farn2 | `farn` | `{"v":1}` | 2 | x70 y209 s0.6 | x70 y209 s0.6 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x36 y206 s0.4 | x36 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wuusch! {kind.name} landet in einem Urwald. Die Farne sind riesig. Ein Brachiosaurus frisst Blätter von einem hohen Baum. | Vor sehr, sehr langer Zeit … Wuusch! {kind.name} landet in einem Urwald voller riesiger Farne. Ein Brachiosaurus streckt seinen langen Hals nach den Blättern an der Baumkrone. Er ist ein Pflanzenfresser und frisst jeden Tag sehr viel. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Brachiosaurus fraß nur Pflanzen. Mit langem Hals und langen Vorderbeinen kam er an Blätter, die für andere Tiere zu hoch hingen. |

### Seite 3: Die Herde mit den drei Hörnern

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-03-start.svg) | ![Ende](dinos/seite-03-ende.svg) |

- **Hintergrund:** bg_urzeit (Ebene)
- **Animation (Start → Ende):** Die Triceratops-Herde zieht langsam nach rechts über die Ebene; alle Tiere schauen und laufen in dieselbe Richtung.
- **Ton:** Stapfen, Schnauben, Gras raschelt

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_urzeit` | `{"v":"ebene"}` | 0 | – | – |  |  |
| tri_fern | `triceratops` |  | 1.3 | x224 y152 s0.46 | x238 y152 s0.46 |  |  |
| tri_hinten | `triceratops` |  | 1.4 | x186 y162 s0.56 | x204 y162 s0.56 |  |  |
| tri_baby | `triceratops` |  | 1.7 | x80 y190 s0.34 | x98 y190 s0.34 |  |  |
| tri_gross | `triceratops` |  | 1.6 | x118 y176 s0.72 | x140 y176 s0.72 |  |  |
| farn1 | `farn` |  | 2 | x272 y208 s0.8 | x272 y208 s0.8 |  |  |
| schachtelhalm | `dino_schachtelhalm` |  | 2 | x244 y208 s0.7 | x244 y208 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x38 y206 s0.4 | x38 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Dort zieht eine Herde Triceratops vorbei. Sie haben drei Hörner und ein großes Schild im Nacken. Sie fressen nur Pflanzen. | In einer weiten Ebene zieht eine Herde Triceratops langsam vorbei. Der Name bedeutet „Dreihorngesicht“: zwei lange Hörner über den Augen und ein kurzes auf der Nase. Das große Schild im Nacken schützt den Hals. Mit dem Schnabel rupfen sie Pflanzen ab. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Triceratops hatte drei Hörner und ein Knochenschild im Nacken. Er fraß Pflanzen und lebte vermutlich in Gruppen. |

### Seite 4: Der Tyrannosaurus

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-04-start.svg) | ![Ende](dinos/seite-04-ende.svg) |

- **Hintergrund:** bg_urzeit
- **Animation (Start → Ende):** Der Tyrannosaurus stapft langsam nach rechts davon (Kopf vorn, Schwanz hinten); das Kind schaut aus dem Versteck hinter dem Felsen.
- **Ton:** Ferne tiefe Schritte, Vogelrufe verstummen kurz

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_urzeit` |  | 0 | – | – |  |  |
| trex | `trex` |  | 1.5 | x150 y178 s0.64 | x178 y178 s0.64 |  |  |
| farn_hinten | `farn` |  | 1.9 | x226 y196 s0.7 | x226 y196 s0.7 |  |  |
| felsen | `felsen` |  | 2.5 | x42 y209 s1.2 | x42 y209 s1.2 |  |  |
| farn_links | `farn` |  | 2.6 | x84 y210 s0.8 | x84 y210 s0.8 |  |  |
| farn_vorn | `farn` | `{"v":1}` | 2.6 | x258 y210 s0.9 | x258 y210 s0.9 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2.2 | x44 y214 s0.4 | x44 y214 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Pst! {kind.name} versteckt sich hinter einem Felsen. Da stapft der Tyrannosaurus vorbei! Er hat winzige Arme und große Zähne. Er ist satt und geht weiter. | Pst! {kind.name} versteckt sich hinter einem Felsen und lugt vorsichtig hervor. Da stapft der Tyrannosaurus rex vorbei. Er läuft auf zwei kräftigen Beinen, und der lange Schwanz hält ihn im Gleichgewicht. Heute ist er satt und trottet gemächlich davon. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Tyrannosaurus war ein Fleischfresser. Er lief auf zwei Beinen und hatte kräftige Zähne, aber nur winzige Arme mit zwei Fingern. |

### Seite 5: Das Nest

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-05-start.svg) | ![Ende](dinos/seite-05-ende.svg) |

- **Hintergrund:** bg_urzeit (Flussufer)
- **Animation (Start → Ende):** Das Dino-Baby schlüpft: es erscheint und wächst aus der Schale; die Mutter schaut zum Nest (flip: Blick nach links).
- **Ton:** Leises Knacken, Piepsen, sanfte Flöte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_urzeit` | `{"v":"fluss"}` | 0 | – | – |  |  |
| nest | `dino_nest` |  | 1.5 | x102 y198 s1.1 | x102 y198 s1.1 |  |  |
| baby | `dino_baby` | `{"schale":1}` | 1.7 | x158 y204 s0.8 o0 | x158 y204 s1.25 |  |  |
| mutter | `maiasaura` (gespiegelt) |  | 1.4 | x232 y200 s0.62 | x232 y200 s0.62 |  |  |
| farn | `farn` |  | 2 | x288 y210 s0.8 | x288 y210 s0.8 |  |  |
| schachtelhalm | `dino_schachtelhalm` |  | 2 | x200 y209 s0.6 | x200 y209 s0.6 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2.2 | x40 y206 s0.4 | x40 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein Nest aus Erde! Darin liegen viele Eier. Ein Ei knackt – und ein Dino-Baby schlüpft. Die Mama schaut zu. | Am Flussufer hat eine Maiasaura ein Nest aus Erde gebaut. Darin liegen viele Eier. Eins davon knackt – und ein kleines Dino-Baby schlüpft! Die Mutter schaut zu, {kind.name} bleibt ganz still und freut sich. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Dinosaurier legten Eier. Von der Maiasaura fand man Nester mit Eiern und Jungen. Ihr Name heißt „gute Mutter-Echse“. |

### Seite 6: Nicht jeder ist ein Dinosaurier

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-06-start.svg) | ![Ende](dinos/seite-06-ende.svg) |

- **Hintergrund:** bg_urzeit_kueste
- **Animation (Start → Ende):** Der Flugsaurier fliegt über das Meer nach rechts (Schnabel vorn); der Plesiosaurus schwimmt nach rechts; der Triceratops geht am Strand nach links auf das Kind zu (flip).
- **Ton:** Meeresrauschen, Möwen-ähnliche Rufe, Plätschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_urzeit_kueste` |  | 0 | – | – |  |  |
| plesio | `plesiosaurus` |  | 1.2 | x112 y152 s0.6 | x152 y152 s0.6 |  |  |
| ptera_fern | `pteranodon` |  | 1.3 | x54 y114 s0.32 | x84 y108 s0.32 |  |  |
| ptera | `pteranodon` |  | 1.4 | x176 y118 s0.46 | x238 y106 s0.46 |  |  |
| tri | `triceratops` (gespiegelt) |  | 1.8 | x252 y204 s0.4 | x224 y204 s0.4 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x60 y208 s0.4 | x60 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Am Meer entdeckt {kind.name} einen Flugsaurier und ein Meerestier mit langem Hals. Beide sind keine Dinosaurier! | Am Strand schaut {kind.name} nach oben: Ein Pteranodon segelt über das Meer. Er hat Flügel aus Haut und einen Schnabel ohne Zähne. Im Wasser schwimmt ein Plesiosaurus, ein Meeresreptil mit Flossen. Beide lebten zur Zeit der Dinos, waren aber keine. Der Triceratops am Strand schon. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Flugsaurier und Meeresreptilien waren keine Dinosaurier. Dinosaurier liefen an Land, ihre Beine standen gerade unter dem Körper. |

### Seite 7: Ein Feuerball am Himmel

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-07-start.svg) | ![Ende](dinos/seite-07-ende.svg) |

- **Hintergrund:** bg_urzeit (Abend)
- **Animation (Start → Ende):** Der Asteroid zieht als Feuerball von oben rechts nach unten links (Schweif hinten, oben rechts); der Himmel wird zum Ende hin von Staub und Asche dunkler.
- **Ton:** Leises Zischen, dunkler Streicherton, dann Stille

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_urzeit` | `{"zeit":"abend","v":"ebene"}` | 0 | – | – |  |  |
| asteroid | `dino_asteroid` |  | 1.95 | x190 y30 s0.4 | x150 y80 s0.68 |  |  |
| brachio | `brachiosaurus` |  | 1.5 | x150 y196 s0.4 | x150 y196 s0.4 |  |  |
| tri | `triceratops` |  | 1.5 | x224 y198 s0.42 | x224 y198 s0.42 |  |  |
| asche | `dino_asche` |  | 1.9 | x0 y0 o0 | x0 y0 o0.9 |  |  |
| farn | `farn` |  | 2 | x278 y210 s0.8 | x278 y210 s0.8 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x62 y206 s0.4 | x62 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Was ist das? Ein heller Feuerball zieht über den Himmel! Es ist ein Asteroid. Danach wird es lange dunkel und kalt. | Ein heller Streifen zieht über den Himmel: ein Asteroid, ein riesiger Brocken aus dem Weltall. Vor etwa 66 Millionen Jahren schlägt so einer auf der Erde ein. Staub verdunkelt die Sonne, es wird kalt, und viele Pflanzen sterben. Die meisten Dinosaurier sterben nach und nach aus. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Vor etwa 66 Millionen Jahren stürzte ein Asteroid auf die Erde. Danach starben die meisten Dinosaurier aus. |

### Seite 8: Fossilien

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-08-start.svg) | ![Ende](dinos/seite-08-ende.svg) |

- **Hintergrund:** bg_grabung
- **Animation (Start → Ende):** Die Forscherin legt mit dem Pinsel das Skelett frei: die Erde über den Knochen verschwindet, das Skelett wird sichtbar.
- **Ton:** Leises Pinseln, Vogelzwitschern, Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_grabung` |  | 0 | – | – |  |  |
| grube_zu | `dino_grabung` | `{"frei":0.3}` | 1.4 | x188 y184 s0.92 | x188 y184 s0.92 o0 |  |  |
| grube_frei | `dino_grabung` | `{"frei":1}` | 1.45 | x188 y184 s0.92 o0 | x188 y184 s0.92 |  |  |
| forscherin | `palaeontologin` |  | 1.6 | x116 y198 s0.72 | x116 y198 s0.72 |  |  |
| fussabdruck | `dino_fussabdruck` |  | 1.8 | x196 y207 s0.6 | x196 y207 s0.6 |  |  |
| ammonit | `ammonit` |  | 1.8 | x232 y207 s0.7 | x232 y207 s0.7 |  |  |
| knochen | `dino_knochen` |  | 1.8 | x268 y207 s0.7 | x268 y207 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x34 y208 s0.4 | x34 y208 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Zurück in der Gegenwart! Eine Forscherin gräbt mit Pinsel und Schaufel ein Skelett aus. Steinharte Knochen heißen Fossilien. | Zurück in der Gegenwart! In einem trockenen Tal gräbt eine Forscherin mit Pinsel und kleiner Schaufel ein Skelett aus dem Gestein. Sie ist Paläontologin. Knochen, Fußabdrücke und Muscheln, die über sehr lange Zeit zu Stein geworden sind, heißen Fossilien. So wissen wir, wie die Dinos aussahen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Fossilien sind Reste oder Abdrücke von Lebewesen aus der Urzeit, die im Gestein erhalten blieben. |

### Seite 9: Die Dinos leben weiter

| Startbild | Endbild |
|---|---|
| ![Start](dinos/seite-09-start.svg) | ![Ende](dinos/seite-09-ende.svg) |

- **Hintergrund:** bg_park
- **Animation (Start → Ende):** Das Huhn läuft nach links auf das Kind zu (flip); in einem sanften Leuchten erscheint der Urvogel, ein gefiederter Dino-Vorfahr der Vögel.
- **Ton:** Vogelgezwitscher, leises Gackern, sanfte Spieluhr

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| leuchten | `dino_glanz` |  | 1.2 | x252 y146 s0.4 o0 | x252 y146 s1.05 o0.9 |  |  |
| fels | `felsen` |  | 1.3 | x258 y208 s0.85 | x258 y208 s0.85 |  |  |
| urvogel | `dino_urvogel` |  | 1.5 | x252 y180 s0.8 o0 | x252 y180 s0.95 |  |  |
| huhn | `huhn` (gespiegelt) |  | 1.8 | x176 y207 s0.9 | x130 y207 s0.9 |  |  |
| kueken | `kueken` (gespiegelt) |  | 1.8 | x210 y209 s0.8 | x170 y209 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x70 y206 s0.4 | x70 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wieder im Park! Ein Huhn pickt Körner. Vögel sind die Nachfahren der Dinosaurier. Die Dinos leben ein Stück weiter! | Wieder im Park füttert {kind.name} ein Huhn und ein Küken. Da fällt {kind.ihm_ihr} etwas ein: Ganz verschwunden sind die Dinos nicht! Kleine Dinos mit Federn wurden vor langer Zeit zu den ersten Vögeln. Vor sehr, sehr langer Zeit lebten die Dinos – und heute zwitschern ihre Nachfahren im Park. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Vögel stammen von Dinosauriern ab. Manche Dinos hatten schon Federn. Man kann sagen: Vögel sind die letzten lebenden Dinosaurier. |
