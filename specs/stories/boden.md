# Geschichte: Unter unseren Füßen

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `boden` |
| Anlass | Lernen: Boden, Regenwurm, Wurzeln, Maulwurf, Ameisen, Pilze, Keimen, Kompost |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Unter unseren Füßen wuselt es! |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Das Kind wird mit der Lupe winzig und erkundet den Boden im Querschnitt; die Tiere sind dann im Verhältnis riesig. |
| Musik | Leise, neugierige Zupfmusik, tiefe Erdklänge, Vogelgezwitscher oben |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Die Lupe wird zum Tor

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-01-start.svg) | ![Ende](boden/seite-01-ende.svg) |

- **Hintergrund:** bg_garten
- **Animation (Start → Ende):** Das Kind geht nach rechts auf die Lupe zu und wird dabei winzig; die Lupe wächst zum großen Tor, Glitzer erscheint. Die Ameise läuft nach rechts.
- **Ton:** Vogelgezwitscher, Glitzerklang, leises Wuuusch

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_garten` |  | 0 | – | – |  |  |
| huegel | `maulwurfshuegel` |  | 1 | x250 y156 s0.9 | x250 y156 s0.9 |  |  |
| blume1 | `blume` | `{"f":"#f78fb3"}` | 1 | x30 y176 s0.9 | x30 y176 s0.9 |  |  |
| blume2 | `blume` | `{"f":"#ffd23f","mitte":"#ff9f1c"}` | 1 | x278 y196 s1.1 | x278 y196 s1.1 |  |  |
| ameise | `ameise` |  | 1.5 | x96 y192 s0.8 | x122 y192 s0.8 |  |  |
| lupe | `lupe` |  | 1.8 | x116 y194 s1.5 | x205 y194 s3.3 |  |  |
| glitzer | `bo_glitzer` |  | 2.4 | x200 y140 o0 | x198 y132 s2.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x56 y200 s0.4 | x168 y204 s0.15 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Garten findet {kind.name} eine Lupe. Sie funkelt! Die Lupe wird zum Tor, und {kind.name} wird winzig klein. | Im Garten findet {kind.name} eine alte Lupe im Gras. Plötzlich funkelt das Glas und wird größer und größer – wie ein Tor! {kind.Er_sie} geht darauf zu und wird dabei winzig klein. Jetzt kann {kind.name} entdecken, was unter unseren Füßen wuselt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | In einer Handvoll gesunder Gartenerde leben unzählige winzige Lebewesen – viel mehr, als man zählen kann. |

### Seite 2: Der Regenwurm

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-02-start.svg) | ![Ende](boden/seite-02-ende.svg) |

- **Hintergrund:** bg_erdquerschnitt
- **Animation (Start → Ende):** Der Regenwurm kriecht im Gang nach rechts, vorn ist der Kopf. Ein Laubblatt wird zum Wurmloch gezogen.
- **Ton:** Leises Rascheln in der Erde

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdquerschnitt` | `{"gaenge":[{"d":"M-10 98 H262","w":11},{"d":"M246 98 V58","w":6}]}` | 0 | – | – |  |  |
| laub | `bo_laub` |  | 1 | x214 y60 s1.3 | x240 y60 s1.3 |  |  |
| wurm | `regenwurm` |  | 1.6 | x88 y104.6 s1.7 | x178 y104.6 s1.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x50 y202 s0.4 | x50 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} landet in einer Erdhöhle. Da kriecht ein Regenwurm vorbei! Er hat keine Beine und frisst Blätter. Das macht die Erde locker. | {kind.name} landet in einer kleinen Erdhöhle. Durch den Gang kriecht ein Regenwurm – ganz ohne Beine! Er zieht Blätter in die Erde und frisst sie. Der helle, dicke Ring heißt Gürtel (Clitellum). Augen hat er keine, Licht und Wärme spürt er mit der Haut. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Regenwürmer fressen Pflanzenreste. Ihre Gänge lockern die Erde, und was sie ausscheiden, düngt sie. |

### Seite 3: Wurzeln

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-03-start.svg) | ![Ende](boden/seite-03-ende.svg) |

- **Hintergrund:** bg_erdquerschnitt
- **Animation (Start → Ende):** Die Wurzeln wachsen nach unten und breiten sich aus (Pflanzen wachsen von der Erdoberfläche aus).
- **Ton:** Leises Knistern, Wassertropfen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdquerschnitt` | `{"surf":92,"y1":-10,"y2":-16}` | 0 | – | – |  |  |
| gras | `wurzeln_gras` | `{"art":"gras"}` | 1 | x160 y92 s0.6 | x160 y92 s0.85 |  |  |
| loewenzahn | `wurzeln_gras` | `{"art":"loewenzahn"}` | 1 | x244 y92 s0.55 | x244 y92 s0.7 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x50 y202 s0.4 | x50 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Über {kind.name} wachsen Gras und Löwenzahn. Ihre Wurzeln halten sie fest. Mit den Wurzeln trinken sie auch Wasser, wie mit vielen Strohhalmen. | Über {kind.name} wachsen Gras und Löwenzahn. Ihre Wurzeln halten sie im Boden fest, damit der Wind sie nicht umwirft. Mit feinen Wurzelhaaren saugen sie Wasser und Nährstoffe auf. Der Löwenzahn hat eine dicke Hauptwurzel mit Seitenwurzeln, das Gras ein dichtes Büschel feiner Fasern. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Wurzeln halten die Pflanze fest, nehmen Wasser und Nährstoffe auf und speichern manchmal Vorrat. |

### Seite 4: Der Maulwurf

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-04-start.svg) | ![Ende](boden/seite-04-ende.svg) |

- **Hintergrund:** bg_erdquerschnitt
- **Animation (Start → Ende):** Der Maulwurf gräbt sich im Gang nach rechts, der Regenwurm kriecht ebenfalls nach rechts vor ihm her. Oben liegt der Maulwurfshügel.
- **Ton:** Scharren und Graben

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdquerschnitt` | `{"gaenge":[{"d":"M-10 100 H252","w":26},{"d":"M252 100 V50","w":12},{"d":"M190 152 H214","w":11}]}` | 0 | – | – |  |  |
| huegel | `maulwurfshuegel` |  | 1 | x252 y62 | x252 y62 |  |  |
| larve | `kaefer_larve` |  | 1.2 | x204 y158 s0.9 | x204 y158 s0.9 |  |  |
| wurm | `regenwurm` |  | 1.4 | x176 y116 s0.9 | x222 y116 s0.9 |  |  |
| maulwurf | `maulwurf` | `{"pose":"graben"}` | 1.6 | x62 y116 s1.2 | x140 y116 s1.2 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x50 y202 s0.4 | x50 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Es rumpelt! Ein Maulwurf gräbt einen Gang. Mit den breiten Pfoten schaufelt er die Erde weg. Oben entsteht ein Erdhügel. | Es rumpelt: Ein Maulwurf gräbt einen Gang! Seine Vorderpfoten sind wie kleine Schaufeln, sein Samtfell lässt ihn im engen Gang vor und zurück gleiten. Gut sehen kann er nicht, aber Nase und Tasthaare finden Würmer und Larven. Die Erde schiebt er nach oben: Das ist der Maulwurfshügel. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Maulwurf lebt allein unter der Erde und frisst Würmer, Larven und Insekten. Bei uns steht er unter Schutz. |

### Seite 5: Die Ameisenstadt

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-05-start.svg) | ![Ende](boden/seite-05-ende.svg) |

- **Hintergrund:** bg_erdquerschnitt
- **Animation (Start → Ende):** Zwei Ameisen laufen nach rechts zum Haufen und eine nach links vom Haufen weg beziehungsweise zu ihm; alle schauen in Laufrichtung.
- **Ton:** Leises Wuseln, Trippeln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdquerschnitt` | `{"surf":72}` | 0 | – | – |  |  |
| bau | `ameisenbau` |  | 1 | x206 y72 s0.95 | x206 y72 s0.95 |  |  |
| a1 | `ameise` |  | 1.5 | x20 y72 s0.9 | x112 y72 s0.9 |  |  |
| a2 | `ameise` |  | 1.5 | x60 y72 s0.9 | x140 y72 s0.9 |  |  |
| a3 | `ameise` (gespiegelt) |  | 1.5 | x292 y72 s0.9 | x264 y72 s0.9 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x50 y202 s0.4 | x50 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Eine Ameisenstadt! In den Gängen wuseln viele Ameisen. Ganz unten legt die Königin Eier. Die anderen Ameisen pflegen die Kinder. | Was für eine Stadt! Im Bau der Ameisen gibt es Gänge und viele Kammern. Ganz unten sitzt die Königin und legt Eier. Daraus werden Larven, Puppen und neue Ameisen. Die Arbeiterinnen pflegen die Brut und bauen den Haufen aus Nadeln und Erde. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ameisen sind Insekten mit sechs Beinen. In einem Volk hat jede ihre Aufgabe: Die Königin legt Eier, die Arbeiterinnen erledigen den Rest. |

### Seite 6: Pilze und ihr Netz

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-06-start.svg) | ![Ende](boden/seite-06-ende.svg) |

- **Hintergrund:** bg_erdquerschnitt
- **Animation (Start → Ende):** Die weißen Pilzfäden breiten sich unter den Pilzen aus (blenden ein); die Pilze wachsen ein Stück.
- **Ton:** Leises Knacken im Wald

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdquerschnitt` | `{"v":"wald","surf":118,"kammer":false,"y1":-14,"y2":-48}` | 0 | – | – |  |  |
| myzel | `myzel_netz` | `{"stiele":[-42,0,40],"baum":-88}` | 0.6 | x182 y118 s0.5 o0 | x182 y118 s0.85 |  |  |
| tanne | `tanne` | `{"h":75}` | 0.8 | x94 y118 s0.9 | x94 y118 s0.9 |  |  |
| pilz1 | `pilz` | `{"art":"fliegenpilz"}` | 1.2 | x140 y118 s0.7 | x140 y118 s1.05 |  |  |
| pilz2 | `pilz` | `{"art":"steinpilz"}` | 1.2 | x182 y118 s0.7 | x182 y118 |  |  |
| pilz3 | `pilz` | `{"art":"pfifferling"}` | 1.2 | x222 y118 s0.7 | x222 y118 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x268 y120 s0.4 | x268 y120 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Im Wald stehen Pilze. Aber was man sieht, ist nur ein kleiner Teil! Unter der Erde hat der Pilz ein riesiges Netz aus weißen Fäden. Wilde Pilze isst man nie einfach so! | Auf dem Waldboden stehen Pilze. Doch was man sieht, ist nur der Fruchtkörper – wie der Apfel am Baum. Der eigentliche Pilz sind die weißen Fäden unter der Erde, das Myzel. Es hilft den Bäumen, Wasser zu finden. Manche Pilze sind giftig, wie der rote Fliegenpilz! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Wilde Pilze darf man nur essen, wenn ein Kenner sie geprüft hat. Im Zweifel: stehen lassen! |

### Seite 7: Ein Samen keimt

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-07-start.svg) | ![Ende](boden/seite-07-ende.svg) |

- **Hintergrund:** bg_erdquerschnitt
- **Animation (Start → Ende):** Zeitraffer: Links keimt der Samen, in der Mitte und rechts wachsen die Keimlinge – Wurzel nach unten, Spross nach oben.
- **Ton:** Sanfter Ton, Wachsen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdquerschnitt` | `{"v":"beet","surf":90,"y1":-6,"y2":-12}` | 0 | – | – |  |  |
| k1 | `keimling` | `{"stufe":1}` | 1 | x130 y90 s1.05 | x130 y90 s1.05 |  |  |
| k2 | `keimling` | `{"stufe":2}` | 1 | x190 y90 s0.6 o0 | x190 y90 s1.05 |  |  |
| k3 | `keimling` | `{"stufe":3}` | 1 | x252 y90 s0.6 o0 | x252 y90 s1.05 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2.2 | x50 y202 s0.4 | x50 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Aus einem Samen wird eine Pflanze! Erst wächst die Wurzel nach unten. Dann wächst der Spross nach oben zum Licht. | In der feuchten, warmen Erde passiert ein kleines Wunder: Ein Samenkorn quillt auf und platzt. Zuerst wächst die Keimwurzel nach unten, dann schiebt sich der Spross nach oben, dem Licht entgegen. An der Luft entfalten sich die ersten Blätter. Hier sieht man es im Zeitraffer in drei Schritten. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Zum Keimen braucht ein Samen Wasser und Wärme. Die Wurzel wächst nach unten, der Spross nach oben. |

### Seite 8: Kartoffeln und Möhren

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-08-start.svg) | ![Ende](boden/seite-08-ende.svg) |

- **Hintergrund:** bg_erdquerschnitt
- **Animation (Start → Ende):** Die Pflanzen wachsen: Kartoffeln und Möhren werden dicker.
- **Ton:** Sanftes Wachsen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_erdquerschnitt` | `{"v":"beet","surf":92,"y1":-6,"y2":-12}` | 0 | – | – |  |  |
| kartoffel | `kartoffel` |  | 1 | x172 y92 s0.75 | x172 y92 |  |  |
| karotte1 | `karotte` |  | 1 | x252 y92 s0.65 | x252 y92 s0.9 |  |  |
| karotte2 | `karotte` |  | 1 | x282 y92 s0.6 | x282 y92 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x50 y202 s0.4 | x50 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Manche Pflanzen verstecken ihr Essen unter der Erde! Kartoffeln und Möhren wachsen im Dunkeln. | Unter der Erde wachsen leckere Sachen! Die Kartoffelpflanze bildet unter der Erde dicke Knollen, in denen sie Vorrat speichert. Oben blüht sie weiß. Die Möhre ist eine Wurzel; sie speichert Zucker für das nächste Jahr. Wenn wir ernten, essen wir den Vorrat der Pflanze. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Kartoffel ist eine Knolle, die Möhre eine Wurzel. In beiden speichert die Pflanze Vorrat. |

### Seite 9: Der Kompost – die Erde gibt zurück

| Startbild | Endbild |
|---|---|
| ![Start](boden/seite-09-start.svg) | ![Ende](boden/seite-09-ende.svg) |

- **Hintergrund:** bg_garten
- **Animation (Start → Ende):** Das Kind kommt aus dem Tor nach rechts und wird wieder groß; die Lupe schrumpft zurück. Küchenabfälle fallen nach unten in den Komposthaufen; die Blumen im Beet wachsen.
- **Ton:** Glitzerklang, Vogelgezwitscher, Plumps

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_garten` |  | 0 | – | – |  |  |
| lupe | `lupe` |  | 1.8 | x30 y192 s3 | x22 y196 s1.2 |  |  |
| kompost | `komposthaufen` |  | 1 | x172 y198 s1.2 | x172 y198 s1.2 |  |  |
| schaufel | `gartenerde_schaufel` |  | 1 | x250 y202 s1.1 | x250 y202 s1.1 |  |  |
| blume1 | `blume` | `{"f":"#f78fb3"}` | 1 | x276 y198 s0.4 | x276 y198 s1.2 |  |  |
| blume2 | `blume` | `{"f":"#ffd23f","mitte":"#ff9f1c"}` | 1 | x290 y192 s0.4 | x290 y192 s1.1 |  |  |
| apfel | `bo_abfall` | `{"art":"apfelrest"}` | 1.8 | x160 y72 s1.3 r-20° | x160 y122 s1.3 r30° |  |  |
| banane | `bo_abfall` | `{"art":"bananenschale"}` | 1.8 | x182 y68 s1.3 r10° | x182 y118 s1.3 r-20° |  |  |
| ei | `bo_abfall` | `{"art":"eierschale"}` | 1.8 | x204 y74 s1.3 | x204 y120 s1.3 r15° |  |  |
| pfeil | `bo_kreispfeil` |  | 1.9 | x232 y128 s0.8 | x232 y128 s0.8 |  |  |
| glitzer | `bo_glitzer` |  | 2.4 | x62 y196 s1.2 | x78 y150 s1.8 o0 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x64 y204 s0.14 | x80 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Tor leuchtet, und {kind.name} ist wieder groß! Im Komposthaufen machen Würmer aus Küchenabfällen neue Erde. Daraus wachsen neue Pflanzen. Unter unseren Füßen wuselt es! | Das Tor leuchtet – und {kind.name} ist wieder groß! Im Komposthaufen machen Regenwürmer und viele winzige Lebewesen aus Obstresten und Eierschalen neue, dunkle Erde. Die kommt ins Beet, und neue Pflanzen wachsen. So schließt sich der Kreis. Unter unseren Füßen wuselt es! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Kompost wird aus Pflanzenresten neue Erde – ein Kreislauf, bei dem nichts verloren geht. |
