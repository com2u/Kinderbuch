# Geschichte: Es ist schon spät!

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `zeit` |
| Anlass | Lernen: Zeit, Uhr, Kalender |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 10 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Tick, tack, die Zeit vergeht. |
| Erzählform | Er/Sie-Form im Präsens; je Seite ein Zeitthema mit Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Zahlen auf Uhren sind gezeichnete Ziffernbalken, kein Text. |
| Musik | Ticken, sanfte Spieluhr |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname}, {kind.alter} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Es ist schon spät!

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-01-start.svg) | ![Ende](zeit/seite-01-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Der Wecker wackelt, der Mond leuchtet.
- **Ton:** Ticken, Wecker klingelt leise

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| wecker | `wecker` |  | 1.5 | x190 y176 s1.8 | x190 y176 s1.8 |  |  |
| uhr | `uhr` | `{"h":8,"m":0}` | 1 | x100 y130 s0.9 | x100 y130 s0.9 |  |  |
| mond | `mond` |  | 1 | x250 y60 s0.6 | x250 y60 s0.6 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Oje, es ist schon spät! Die Uhr zeigt, dass es Zeit fürs Bett ist. Zeit ist wichtig, wir können sie nicht sehen, aber an der Uhr ablesen. | Oje, es ist schon spät! Draußen ist es dunkel, und {kind.name} sollte längst im Bett sein. Aber woher weiß man, wie spät es ist? Man schaut auf die Uhr. Heute lernt {kind.name}, wie man die Zeit liest und einteilt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Zeit kann man nicht anfassen, aber man kann sie messen: mit Uhren. |

### Seite 2: Stunden und Minuten

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-02-start.svg) | ![Ende](zeit/seite-02-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Der Minutenzeiger wandert einmal um die Uhr.
- **Ton:** Tick-Tack

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| uhr1 | `uhr` | `{"h":3,"m":0}` | 1.5 | x92 y152 s1.4 | x92 y152 s1.4 |  |  |
| uhr2 | `uhr` | `{"h":3,"m":30}` | 1.5 | x214 y152 s1.4 | x214 y152 s1.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein großer Zeiger und ein kleiner Zeiger. Wenn der große Zeiger einmal rundherum läuft, ist eine Stunde vorbei. | Die Uhr hat zwei Zeiger. Der kurze zeigt die Stunden, der lange die Minuten. Wenn der lange Zeiger einmal ganz herum ist, ist eine Stunde vorbei. Das sind 60 Minuten. Links ist es drei Uhr, rechts ist eine halbe Stunde vergangen: halb vier. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Stunde hat 60 Minuten. Der kurze Zeiger zeigt die Stunden, der lange die Minuten. |

### Seite 3: So liest man die Uhr

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-03-start.svg) | ![Ende](zeit/seite-03-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Die Zeiger drehen sich zur richtigen Zeit.
- **Ton:** Tick-Tack, Glockenschlag

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| u1 | `uhr` | `{"h":9,"m":0}` | 1.5 | x70 y152 s1.3 | x70 y152 s1.3 |  |  |
| u2 | `uhr` | `{"h":6,"m":15}` | 1.5 | x148 y152 s1.3 | x148 y152 s1.3 |  |  |
| u3 | `uhr` | `{"h":12,"m":30}` | 1.5 | x226 y152 s1.3 | x226 y152 s1.3 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der große Zeiger oben: das ist eine volle Stunde. Unten: halb. Rechts: Viertel nach. | Zeigt der lange Zeiger nach oben, ist es eine volle Stunde, hier neun Uhr. Zeigt er nach rechts, ist es Viertel nach, hier Viertel nach sechs. Zeigt er nach unten, ist es halb, hier halb eins. Mit etwas Übung kann {kind.name} das bald alleine. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der lange Zeiger oben heißt: volle Stunde. Rechts heißt Viertel nach, unten halb. |

### Seite 4: Die Uhr mit Zahlen

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-04-start.svg) | ![Ende](zeit/seite-04-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Die Ziffern leuchten auf.
- **Ton:** Piepsen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| digi | `digitaluhr` | `{"h":19,"m":45}` | 1.5 | x222 y152 s1.8 | x222 y152 s1.8 |  |  |
| uhr | `uhr` | `{"h":7,"m":45}` | 1.5 | x96 y152 s1.6 | x96 y152 s1.6 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Manche Uhren haben Zahlen statt Zeigern. Die digitale Uhr zeigt: 19 Uhr 45. Das ist Viertel vor acht am Abend. | Manche Uhren haben keine Zeiger, sondern Zahlen: digitale Uhren. Links zeigt die Zeigeruhr Viertel vor acht, rechts steht in Zahlen 19:45. Das ist dieselbe Zeit! Abends zählt die digitale Uhr einfach weiter: nach zwölf kommt dreizehn, vierzehn und so weiter bis vierundzwanzig. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ein Tag hat 24 Stunden. Die Zeigeruhr zählt zweimal bis zwölf, die digitale Uhr bis 24. |

### Seite 5: Wie lange dauert zwei Minuten?

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-05-start.svg) | ![Ende](zeit/seite-05-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Der Sand rieselt.
- **Ton:** Leises Rieseln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| sand | `sanduhr` | `{"t":0.3}` | 1.5 | x200 y172 s1.8 | x200 y172 s1.8 |  |  |
| sand2 | `sanduhr` | `{"t":0.8}` | 1.5 | x258 y172 s1.8 | x258 y172 s1.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Zähneputzen dauert zwei Minuten. Die Sanduhr hilft dabei. Wenn der Sand unten ist, sind die Zähne sauber. | Wie lange muss man Zähne putzen? Zwei Minuten! Aber wie viel ist das? Eine Sanduhr hilft: Der Sand rieselt langsam von oben nach unten. Ist alles unten, ist die Zeit vorbei. Links ist noch viel oben, rechts fast nichts mehr. Wenn man etwas gerne macht, vergeht die Zeit schneller. Wenn man warten muss, dauert sie länger – obwohl sie gleich lang ist. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Mit einer Sanduhr kann man Zeit sichtbar machen: Der Sand läuft immer gleich schnell. |

### Seite 6: Tag und Nacht

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-06-start.svg) | ![Ende](zeit/seite-06-ende.svg) |

- **Hintergrund:** bg_land
- **Animation (Start → Ende):** Die Sonne wandert, der Mond kommt hervor.
- **Ton:** Vogelgezwitscher, später Grillen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` |  | 0 | – | – |  |  |
| sonne | `sonne` |  | 1 | x60 y110 s0.9 | x130 y96 s0.9 |  |  |
| mond | `mond` |  | 1 | x260 y100 s0.7 o0.3 | x250 y92 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Am Tag scheint die Sonne. In der Nacht kommt der Mond. Dann schlafen wir. | Wenn die Sonne am Himmel steht, ist Tag, und wenn sie weg ist, ist Nacht. Das kommt davon, dass sich die Erde dreht, einmal in 24 Stunden. {kind.name} steht am Morgen auf, ist am Mittag in der Schule oder beim Spielen, am Abend wird es dunkel, und in der Nacht schlafen wir und ruhen uns aus. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Erde dreht sich einmal in 24 Stunden um sich selbst. Das ergibt Tag und Nacht. |

### Seite 7: Die Woche hat sieben Tage

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-07-start.svg) | ![Ende](zeit/seite-07-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Der Kalender blättert, ein Tag leuchtet auf.
- **Ton:** Blättern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| k1 | `kalender` | `{"tag":2,"farbe":"#2e86de"}` | 1.5 | x226 y152 s1.5 | x226 y152 s1.5 |  |  |
| b1 | `ball` |  | 1.6 | x60 y205 s0.7 | x60 y205 s0.7 |  |  |
| b2 | `ball` |  | 1.6 | x240 y205 s0.7 | x240 y205 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag und Sonntag. Sieben Tage – und dann fängt es wieder von vorne an. | Eine Woche hat sieben Tage: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag und Sonntag. Am Wochenende, also Samstag und Sonntag, ist keine Schule. Im Kalender sind sie orange. Danach fängt die nächste Woche wieder mit Montag an. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Woche hat sieben Tage. Samstag und Sonntag nennt man das Wochenende. |

### Seite 8: Monate und Jahreszeiten

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-08-start.svg) | ![Ende](zeit/seite-08-ende.svg) |

- **Hintergrund:** bg_land
- **Animation (Start → Ende):** Die Jahreszeiten wechseln nacheinander.
- **Ton:** Vogel, Wind, Regen, Glöckchen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` |  | 0 | – | – |  |  |
| k1 | `kalender` | `{"farbe":"#5cb85c"}` | 1.5 | x72 y162 s1.1 | x72 y162 s1.1 |  |  |
| k2 | `kalender` | `{"farbe":"#f4b400"}` | 1.5 | x132 y162 s1.1 | x132 y162 s1.1 |  |  |
| k3 | `kalender` | `{"farbe":"#e08a2e"}` | 1.5 | x192 y162 s1.1 | x192 y162 s1.1 |  |  |
| k4 | `kalender` | `{"farbe":"#2e86de"}` | 1.5 | x252 y162 s1.1 | x252 y162 s1.1 |  |  |
| blume | `blume` |  | 1.6 | x72 y196 s1.3 | x72 y196 s1.3 |  |  |
| sonne | `sonne` |  | 1.4 | x132 y84 s0.45 | x132 y84 s0.45 |  |  |
| baum | `baum` |  | 1.6 | x192 y198 s0.5 | x192 y198 s0.5 |  |  |
| schnee | `schnee` |  | 3 | o0.3 | o0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Zwölf Monate gibt es im Jahr. Frühling, Sommer, Herbst und Winter: das sind die vier Jahreszeiten. | Ein Jahr hat zwölf Monate. Je drei Monate gehören zu einer Jahreszeit: Im Frühling blüht die Blume, im Sommer scheint die Sonne heiß, im Herbst fallen die Blätter, im Winter schneit es. Danach beginnt wieder der Frühling. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ein Jahr hat 12 Monate und vier Jahreszeiten: Frühling, Sommer, Herbst, Winter. |

### Seite 9: Silvester und Neujahr

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-09-start.svg) | ![Ende](zeit/seite-09-ende.svg) |

- **Hintergrund:** bg_silvester
- **Animation (Start → Ende):** Die Raketen steigen auf und platzen zu buntem Feuerwerk, der Sektkorken knallt, im Glas steigen Perlen auf, Konfetti schwebt.
- **Ton:** Feuerwerk, Korkenknall, Glocke schlägt zwölf

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_silvester` |  | 0 | – | – |  |  |
| mond | `sv_mond` |  | 1 | x172 y42 s1.05 | x172 y42 s1.05 |  |  |
| erde | `sv_zeitzonen` |  | 1.1 | x252 y150 s0.7 | x252 y150 s0.7 |  |  |
| rak1 | `sv_rakete` | `{"h":70,"r":22,"f":"#ffd23f","g":"#ff5d8f","b":-2.3,"dauer":3.6}` | 1.2 | x86 y168 | x86 y168 |  |  |
| rak2 | `sv_rakete` | `{"h":76,"r":22,"f":"#5cd6ff","g":"#ffffff","art":"ring","b":-1.5,"dauer":4.2}` | 1.2 | x120 y168 | x120 y168 |  |  |
| rak3 | `sv_rakete` | `{"h":74,"r":24,"f":"#ff9f1c","g":"#9b5de5","art":"weide","b":-2.9,"dauer":3.9}` | 1.2 | x186 y168 | x186 y168 |  |  |
| fw1 | `sv_feuerwerk` | `{"r":14,"f":"#7bed9f","g":"#ffffff","b":-1.1,"dauer":3.2}` | 1.2 | x36 y104 | x36 y104 |  |  |
| fw2 | `sv_feuerwerk` | `{"r":13,"f":"#ff6b6b","g":"#ffd23f","art":"ring","b":-0.4,"dauer":2.8}` | 1.2 | x238 y72 | x238 y72 |  |  |
| tisch | `sv_stehtisch` |  | 1.5 | x152 y198 s1.5 | x152 y198 s1.5 |  |  |
| flasche | `sv_sektflasche` |  | 1.6 | x140 y144 s0.72 | x140 y144 s0.72 |  |  |
| glas1 | `sv_sektglas` | `{"voll":0.75}` | 1.6 | x160 y144 s0.9 | x160 y144 s0.9 |  |  |
| glas2 | `sv_sektglas` | `{"voll":0.6,"b":1.1}` | 1.6 | x170 y145 s0.9 | x170 y145 s0.9 |  |  |
| freund1 | `freund` | `{"v":1,"arms":"up","expr":"happy"}` | 2.1 | x104 y206 s0.4 | x104 y206 s0.4 | Avatar · freund1 |  |
| freund2 | `freund` | `{"v":2,"arms":"wave","expr":"wow"}` | 2.1 | x204 y206 s0.4 | x204 y206 s0.4 | Avatar · freund2 |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |
| konfetti | `sv_konfetti` | `{"w":250,"hoch":110,"n":44}` | 3 | x148 y176 | x148 y176 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Heute ist Silvester! Um Mitternacht steigen Raketen in den Nachthimmel, und alle rufen: „Frohes neues Jahr!“ Auf der anderen Seite der Erde ist jetzt noch Tag. | Heute ist Silvester, der letzte Abend im Jahr. Um Mitternacht beginnt das neue Jahr: {kind.name} und die Freunde stoßen an – die Großen mit Sekt, die Kinder mit Traubensaft –, und Raketen leuchten am dunklen Himmel. Neujahr kommt aber nicht überall gleichzeitig: Die Erde dreht sich, und wo bei uns Nacht ist, ist anderswo noch Tag. Frohes neues Jahr! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Wenn bei uns Mittag ist, beginnt in Neuseeland schon das neue Jahr. Die Erde hat viele Zeitzonen. |

### Seite 10: Wie alt bist du?

| Startbild | Endbild |
|---|---|
| ![Start](zeit/seite-10-start.svg) | ![Ende](zeit/seite-10-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Der Kalendertag blinkt, die Ballons schaukeln.
- **Ton:** Geburtstagslied, dann leises Gute-Nacht-Lied

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| kuchen | `kuchen` |  | 1.5 | x150 y190 s1.8 | x150 y190 s1.8 |  |  |
| k | `kalender` | `{"tag":14,"farbe":"#e63946"}` | 1 | x230 y120 s1.3 | x230 y120 s1.3 |  |  |
| b1 | `ballon` |  | 1 | x74 y114 | x74 y114 |  |  |
| b2 | `ballon` |  | 1 | x110 y120 s0.9 | x110 y120 s0.9 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x52 y206 s0.4 | x52 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein Jahr ist vorbei: Heute ist Geburtstag! Wieder ein Jahr älter. Und nun ab ins Bett – morgen ist ein neuer Tag. | Wenn der Tag im Kalender kommt, an dem {kind.name} geboren wurde, ist Geburtstag: ein Jahr ist vergangen, und man ist ein Jahr älter. {kind.name} wird bald {kind.alter}. Jetzt aber schnell ins Bett. Morgen ist ein neuer Tag, und Zeit ist kostbar. Gute Nacht! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Ein Jahr hat 365 Tage. Mit jedem Geburtstag ist man ein Jahr älter. |
