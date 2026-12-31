# Geschichte: Regen, Pfützen und ein Regenbogen

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `regen` |
| Anlass | Schlechtes Wetter, Freude an der Natur |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 7 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Plitsch, platsch! |
| Erzählform | Er/Sie-Form im Präsens; Lautmalerei; Schluss mit Regenbogen |
| Musik | Tröpfelnde Klaviertöne, am Ende heller Glockenklang |

### Besetzung

- kind: Pflicht (Avatar B/A)
- kein weiteres Personal; Tiere des Parks (Schnecke, Frosch, Schmetterling)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Lieblingsfarbe: Regenschirm und Gummistiefel

## Seiten

### Seite 1: Graue Wolken

| Startbild | Endbild |
|---|---|
| ![Start](regen/seite-01-start.svg) | ![Ende](regen/seite-01-ende.svg) |

- **Hintergrund:** Park (bg_park), Himmel wird grau
- **Animation (Start → Ende):** Eine dunkle Wolke zieht von rechts herein, das Bild wird grauer.
- **Ton:** Leiser Donner in der Ferne

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| regenwolke | `regenwolke` |  | 3 | x330 y48 | x210 y48 |  |  |
| schleier | `grauschleier` |  | 4 | o0 | – |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x90 y203 s0.46 | x90 y203 s0.46 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Oh! Eine dicke graue Wolke zieht heran. Der erste Tropfen fällt auf {kind.name_gen} Nase. | Eben noch hat die Sonne geschienen. Jetzt schiebt sich eine dicke graue Wolke über den Park. Der erste Tropfen landet genau auf {kind.name_gen} Nase. |

### Seite 2: Es regnet!

| Startbild | Endbild |
|---|---|
| ![Start](regen/seite-02-start.svg) | ![Ende](regen/seite-02-ende.svg) |

- **Hintergrund:** Park (bg_park) im Regen
- **Animation (Start → Ende):** Der Regen setzt ein, das Kind spannt den Schirm auf.
- **Ton:** Prasselnder Regen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| schleier | `grauschleier` |  | 1 | – | – |  |  |
| regenwolke | `regenwolke` |  | 3 | x210 y48 | x210 y48 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x110 y203 s0.46 | x110 y203 s0.46 | Avatar · kind |  |
| schirm | `schirm` |  | 2.2 | x110 y140 s0.9 o0 | x110 y140 s0.9 | Farbe · Regenschirm ({farbe}) |  |
| regen | `regen` |  | 4 | o0 | – |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Plitsch, platsch! Jetzt regnet es richtig. Zum Glück hat {kind.name} einen Schirm dabei. | Plitsch, platsch! Der Regen prasselt auf die Wiese. Zum Glück hat {kind.name} den Schirm mitgenommen – und die Gummistiefel stehen auch schon bereit. |

### Seite 3: Die große Pfütze

| Startbild | Endbild |
|---|---|
| ![Start](regen/seite-03-start.svg) | ![Ende](regen/seite-03-ende.svg) |

- **Hintergrund:** Park (bg_park), Regen lässt nach, große Pfütze
- **Animation (Start → Ende):** Das Kind hüpft in die Pfütze, das Wasser spritzt.
- **Ton:** Platsch!

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| schleier | `grauschleier` |  | 1 | – | – |  |  |
| pfuetze | `pfuetze` |  | 1.5 | x80 y205 s2.2 | x80 y205 s2.2 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x170 y203 s0.46 | x84 y203 s0.46 | Avatar · kind |  |
| stiefel | `gummistiefel` |  | 2.2 | x240 y204 | x240 y204 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Eine riesige Pfütze! {kind.name} nimmt Anlauf und hüpft hinein. Platsch! | Mitten auf dem Weg glitzert eine riesige Pfütze. {kind.name} nimmt Anlauf, springt mit beiden Beinen hinein – und das Wasser spritzt nach allen Seiten! |
| blase | 150, 70, 60, 16 | kind → (92, 130) | ende | Platsch! | Platsch! |

### Seite 4: Die Schnecke

| Startbild | Endbild |
|---|---|
| ![Start](regen/seite-04-start.svg) | ![Ende](regen/seite-04-ende.svg) |

- **Hintergrund:** Park (bg_park), Schnecke am Wegrand
- **Animation (Start → Ende):** Die Schnecke kriecht langsam durchs Bild.
- **Ton:** Sanftes Quietschen, Regenrauschen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| schleier | `grauschleier` |  | 1 | – | – |  |  |
| schnecke | `schnecke` |  | 2 | x40 y200 s1.3 | x130 y200 s1.3 |  |  |
| kind | `kind` (gespiegelt) | `{"arms":"down","expr":"wow"}` | 2.1 | x210 y203 s0.46 | x210 y203 s0.46 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Eine Schnecke kriecht ganz langsam über den Weg. Sie mag den Regen sehr. | Am Wegrand kriecht eine Schnecke vorbei. Sie hat es gar nicht eilig. Bei Regen kommt sie hervor, denn dann ist es schön feucht. |
| wissen | 192, 62, 96 |  | immer, nur 6–8 | – | Schnecken tragen ihr Haus auf dem Rücken. Es wächst mit und ist so etwas wie ihr Panzer. |

### Seite 5: Der Frosch

| Startbild | Endbild |
|---|---|
| ![Start](regen/seite-05-start.svg) | ![Ende](regen/seite-05-ende.svg) |

- **Hintergrund:** Park (bg_park), Frosch hüpft zur Pfütze
- **Animation (Start → Ende):** Der Frosch hüpft von rechts in die Pfütze.
- **Ton:** Quak, plopp

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| pfuetze | `pfuetze` |  | 1.5 | x100 y206 s1.8 | x100 y206 s1.8 |  |  |
| frosch | `frosch` |  | 2 | x240 y200 s1.3 | x150 y200 s1.3 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.1 | x40 y203 s0.44 | x40 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Quak! Ein Frosch hüpft heran. Er liebt Pfützen genauso wie {kind.name}. | Quak! Von rechts hüpft ein kleiner grüner Frosch heran und springt mit einem Plopp in die Pfütze. Er liebt Regen genauso sehr wie {kind.name}. |
| wissen | 192, 62, 96 |  | immer, nur 6–8 | – | Frösche atmen auch über ihre Haut. Darum muss sie immer ein bisschen feucht bleiben. |

### Seite 6: Die Sonne kommt

| Startbild | Endbild |
|---|---|
| ![Start](regen/seite-06-start.svg) | ![Ende](regen/seite-06-ende.svg) |

- **Hintergrund:** Park (bg_park), Wolken ziehen ab
- **Animation (Start → Ende):** Die Wolke zieht ab, die Sonne kommt hervor.
- **Ton:** Letzte Tropfen, Vogelgezwitscher

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| schleier | `grauschleier` |  | 1 | – | o0 |  |  |
| regenwolke | `regenwolke` |  | 3 | x130 y48 | x-120 y48 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x120 y203 s0.46 | x120 y203 s0.46 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Regen hört auf. Die Wolke zieht weiter, und die Sonne kommt hervor. | Allmählich werden die Tropfen weniger. Die Wolke zieht weiter, und die Sonne schaut wieder hervor. Alles glitzert und funkelt. |

### Seite 7: Ein Regenbogen!

| Startbild | Endbild |
|---|---|
| ![Start](regen/seite-07-start.svg) | ![Ende](regen/seite-07-ende.svg) |

- **Hintergrund:** Park (bg_park) mit Regenbogen
- **Animation (Start → Ende):** Der Regenbogen erscheint langsam, ein Schmetterling flattert vorbei.
- **Ton:** Glockenklang

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| regenbogen | `regenbogen` |  | 1 | x148 y190 s1.1 o0 | x148 y190 s1.1 |  |  |
| schmetterling | `schmetterling` |  | 3 | x240 y120 s0.8 | x170 y100 s0.8 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x110 y203 s0.46 | x110 y203 s0.46 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | Und da! Ein Regenbogen in allen Farben. Was für ein schöner Tag! | Und plötzlich leuchtet über dem Park ein Regenbogen in allen Farben. {kind.name} staunt. Ohne Regen hätte es ihn nie gegeben – das war also ein richtig guter Regentag. |
| wissen | 196, 62, 92 |  | immer, nur 6–8 | – | Ein Regenbogen entsteht, wenn Sonnenlicht in Regentropfen in seine Farben zerlegt wird. |
