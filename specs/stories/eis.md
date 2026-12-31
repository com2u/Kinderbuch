# Geschichte: Eine Reise ins ewige Eis

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `eis` |
| Anlass | Lernen: Pole, Eis, Polartag und Polarnacht, Tiere |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 10 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Brrr, ist das kalt! |
| Erzählform | Er/Sie-Form im Präsens; die Reise geht zum Südpol (Antarktis); jede Seite endet mit einer Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz) |
| Musik | Wind und knirschender Schnee, am Ende Glöckchen für die Polarlichter |

### Besetzung

- kind: Pflicht (Avatar B/A)
- Forscher: Nebenfigur

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Ganz unten auf der Erde

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-01-start.svg) | ![Ende](eis/seite-01-ende.svg) |

- **Hintergrund:** Erdkugel (erde), das Kind zeigt auf den Südpol
- **Animation (Start → Ende):** Die Erdkugel dreht sich ein Stück, ein Pfeil zeigt nach unten.
- **Ton:** Windpfeifen, Anfangsmusik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_weltraum` |  | 0 | – | – |  |  |
| erde | `erde` |  | 1 | x200 y112 s2.6 r-12° | x200 y112 s2.6 |  |  |
| pinguin | `pinguin` |  | 2 | x200 y184 s0.7 | x200 y184 s0.7 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x60 y204 s0.42 | x90 y204 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 130 |  | immer | {kind.name} reist ganz weit weg, bis ans untere Ende der Erde. Dort ist es eiskalt, und überall liegt Schnee. | {kind.name} reist heute ans untere Ende der Erde, zum Südpol. Dort gibt es keine Städte und keine Bäume, nur Eis, Schnee und Wind. Brrr, ist das kalt! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Pole sind die kältesten Orte der Erde. Am Südpol wird es bis zu minus 80 Grad kalt. |

### Seite 2: Mit dem Eisbrecher

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-02-start.svg) | ![Ende](eis/seite-02-ende.svg) |

- **Hintergrund:** Polarmeer (bg_eis), Eisbrecher bricht durch das Eis
- **Animation (Start → Ende):** Der Eisbrecher schiebt sich langsam vorwärts, Eisschollen brechen auf.
- **Ton:** Krachendes Eis, Schiffsmotor

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_eis` |  | 0 | – | – |  |  |
| scholle1 | `eisscholle` |  | 1.5 | x60 y138 s1.2 | x44 y142 s1.2 |  |  |
| schiff | `eisbrecher` |  | 1.6 | x80 y134 s1.1 | x150 y134 s1.1 |  |  |
| scholle2 | `eisscholle` |  | 1.7 | x240 y140 | x268 y144 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x60 y112 s0.2 | x130 y112 s0.2 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Meer ist zugefroren. Der Eisbrecher bricht das Eis, damit das Schiff durchkommt. Kracks! | Das Meer vor dem Pol ist zugefroren. Ein starker Eisbrecher schiebt sich langsam durch das Eis. Kracks! Mit seinem harten Bug bricht er das Eis auf, und dahinter kann {kind.name} schon die Küste sehen. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Ein Eisbrecher hat einen besonders dicken Rumpf. Er bricht das Eis, damit auch andere Schiffe fahren können. |

### Seite 3: Eisberge

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-03-start.svg) | ![Ende](eis/seite-03-ende.svg) |

- **Hintergrund:** Polarmeer (bg_eis), großer Eisberg
- **Animation (Start → Ende):** Der Eisberg treibt langsam durchs Bild.
- **Ton:** Knacken und Knarzen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_eis` |  | 0 | – | – |  |  |
| berg | `eisberg` |  | 1.6 | x130 y132 s1.6 | x150 y132 s1.6 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x48 y204 s0.4 | x48 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Ein riesiger Eisberg treibt vorbei! Wir sehen nur die Spitze. Der meiste Teil ist unter Wasser. | Ein riesiger Eisberg treibt langsam vorbei. {kind.name} sieht nur die weiße Spitze. Unter dem Wasser versteckt sich noch viel mehr Eis – darum müssen Schiffe aufpassen! |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Von einem Eisberg sieht man nur die Spitze. Der größte Teil liegt unter dem Wasser. |

### Seite 4: Die Pinguine

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-04-start.svg) | ![Ende](eis/seite-04-ende.svg) |

- **Hintergrund:** Eislandschaft (bg_eis), Pinguinkolonie
- **Animation (Start → Ende):** Ein Pinguin rutscht auf dem Bauch heran, die Küken wackeln.
- **Ton:** Pinguin-Rufe, Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_eis` |  | 0 | – | – |  |  |
| pinguin1 | `pinguin` |  | 1.6 | x120 y190 s1.1 | x120 y190 s1.1 |  |  |
| pinguin2 | `pinguin` (gespiegelt) |  | 1.7 | x178 y196 s1.2 | x178 y196 s1.2 |  |  |
| pinguin3 | `pinguin` |  | 1.5 | x236 y178 s0.9 | x236 y178 s0.9 |  |  |
| kueken1 | `pinguin` | `{"kueken":true}` | 1.8 | x150 y204 s0.9 | x146 y204 s0.9 |  |  |
| kueken2 | `pinguin` | `{"kueken":true}` | 1.8 | x206 y206 s0.8 | x206 y206 s0.8 |  |  |
| pinguin4 | `pinguin` (gespiegelt) |  | 1.4 | x270 y170 s0.7 | x270 y170 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x50 y204 s0.4 | x50 y204 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Pinguine! Sie watscheln und rutschen auf dem Bauch. Fliegen können sie nicht, dafür schwimmen sie toll. | Eine ganze Pinguinkolonie steht dicht beieinander. Pinguine können nicht fliegen, aber im Wasser sind sie schnell wie Torpedos. An Land watscheln sie oder rutschen auf dem Bauch. Die Küken wärmen sich zwischen den Füßen der Eltern. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Pinguine können nicht fliegen, aber sehr gut schwimmen. Sie leben nur auf der Südhalbkugel der Erde. |

### Seite 5: Die Forschungsstation

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-05-start.svg) | ![Ende](eis/seite-05-ende.svg) |

- **Hintergrund:** Eislandschaft (bg_eis), Station mit Forscher
- **Animation (Start → Ende):** Der Forscher winkt, Rauch steigt aus dem Schornstein.
- **Ton:** Funkgeräusch, Schnee knirscht

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_eis` |  | 0 | – | – |  |  |
| station | `forschungsstation` |  | 1.5 | x206 y170 s1.3 | x206 y170 s1.3 |  |  |
| forscher | `forscher` | `{"arms":"wave","expr":"happy"}` | 2 | x130 y200 s0.4 | x130 y200 s0.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x30 y204 s0.4 | x76 y204 s0.4 | Avatar · kind |  |
| schnee | `schnee` |  | 4 | o0.2 | o0.8 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Hier wohnen nur ein paar Forscher, und das nur für kurze Zeit. Sie messen das Wetter und beobachten die Tiere. | In der Forschungsstation wohnen ein paar Forscher. Sie messen das Wetter, beobachten die Tiere und bohren tief ins Eis. Nur wenige Menschen leben hier, und auch nur für einige Monate. Dann lösen sie andere ab. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Am Südpol leben keine Menschen dauerhaft. Es gibt nur Forscher, die für einige Monate bleiben. |

### Seite 6: Die Sonne geht nicht unter

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-06-start.svg) | ![Ende](eis/seite-06-ende.svg) |

- **Hintergrund:** Eislandschaft (bg_eis), Sonne zieht flache Bahn
- **Animation (Start → Ende):** Die Sonne wandert flach am Horizont entlang und geht nicht unter.
- **Ton:** Ruhiger Wind, tickende Uhr

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_eis` |  | 0 | – | – |  |  |
| sonne1 | `sonne` |  | 0.4 | x30 y96 s0.6 o0.5 | x60 y76 s0.7 o0.5 |  |  |
| sonne2 | `sonne` |  | 0.4 | x110 y70 s0.7 o0.7 | x170 y66 s0.7 o0.7 |  |  |
| sonne3 | `sonne` |  | 0.4 | x230 y78 s0.7 o0.7 | x270 y96 s0.6 o0.5 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x112 y204 s0.42 | x112 y204 s0.42 | Avatar · kind |  |
| forscher | `forscher` | `{"arms":"down","expr":"happy"}` | 2 | x162 y204 s0.42 | x162 y204 s0.42 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Es ist mitten in der Nacht, aber die Sonne scheint noch. Im Sommer geht sie am Pol gar nicht unter! | Es ist Mitternacht, und die Sonne scheint noch immer. Sie wandert nur im Kreis am Himmel entlang und geht nicht unter. {kind.name} wundert sich. Im Sommer ist es am Pol monatelang hell, im Winter monatelang dunkel. |
| wissen | 196, 110, 92 |  | immer, nur 6–8 | – | Am Pol dauert ein Tag im Sommer ein halbes Jahr. Im Winter gibt es dafür ein halbes Jahr lang Nacht. |

### Seite 7: Polarlichter

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-07-start.svg) | ![Ende](eis/seite-07-ende.svg) |

- **Hintergrund:** Polarnacht (bg_polarnacht) mit Lichterspiel
- **Animation (Start → Ende):** Grüne Lichter tanzen über den Himmel.
- **Ton:** Zarte Glockentöne

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_polarnacht` |  | 0 | – | – |  |  |
| station | `forschungsstation` |  | 1.5 | x226 y176 s1.1 | x226 y176 s1.1 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x90 y204 s0.42 | x90 y204 s0.42 | Avatar · kind |  |
| forscher | `forscher` | `{"arms":"wave","expr":"happy"}` | 2 | x140 y204 s0.42 | x140 y204 s0.42 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Nachts leuchtet der Himmel grün und lila. Das sind Polarlichter. Sie tanzen wie ein Vorhang. | Im Winter, wenn es dunkel ist, passiert etwas Magisches: Grüne und lila Lichter tanzen wie Vorhänge über den Himmel. Das sind Polarlichter. {kind.name} steht mit offenem Mund da und staunt. |
| wissen | 196, 112, 92 |  | immer, nur 6–8 | – | Polarlichter entstehen, wenn winzige Teilchen von der Sonne weit oben auf die Luft der Erde treffen. |

### Seite 8: Die Robbe

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-08-start.svg) | ![Ende](eis/seite-08-ende.svg) |

- **Hintergrund:** Eislandschaft (bg_eis), Robbe auf einer Scholle
- **Animation (Start → Ende):** Die Robbe räkelt sich, ein Pinguin watschelt vorbei.
- **Ton:** Robbengrunzen, leises Plätschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_eis` |  | 0 | – | – |  |  |
| scholle | `eisscholle` | `{"w":46}` | 1.4 | x200 y150 s1.3 | x200 y150 s1.3 |  |  |
| robbe | `robbe` |  | 1.6 | x196 y150 s1.2 | x200 y148 s1.2 |  |  |
| pinguin | `pinguin` |  | 1.7 | x20 y204 s0.9 | x90 y204 s0.9 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2 | x130 y204 s0.42 | x130 y204 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Eine Robbe sonnt sich auf dem Eis. Unter ihrer Haut hat sie eine dicke Fettschicht. Die hält sie schön warm. | Eine Robbe räkelt sich auf einer Eisscholle. Obwohl es eiskalt ist, friert sie nicht. Unter ihrer Haut hat sie eine dicke Speckschicht wie eine warme Jacke. Mit der taucht sie auch ins eisige Wasser. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Eine dicke Fettschicht schützt Robben und Pinguine vor der Kälte. |

### Seite 9: Auf der anderen Seite

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-09-start.svg) | ![Ende](eis/seite-09-ende.svg) |

- **Hintergrund:** Erdkugel (erde) mit Eisbär oben und Pinguin unten
- **Animation (Start → Ende):** Der Eisbär schaut oben von der Erde, der Pinguin unten.
- **Ton:** Leise Musik, Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_weltraum` |  | 0 | – | – |  |  |
| erde | `erde` |  | 1 | x150 y112 s2.6 | x150 y112 s2.6 |  |  |
| eisbaer | `eisbaer` (gespiegelt) |  | 2 | x150 y46 s0.7 | x150 y46 s0.7 |  |  |
| pinguin | `pinguin` |  | 2 | x150 y196 s0.8 | x150 y196 s0.8 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x60 y204 s0.42 | x60 y204 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 196, 70, 92 |  | immer | Und Eisbären? Die wohnen ganz oben auf der Erde, am Nordpol. Pinguine und Eisbären begegnen sich nie. | Und die Eisbären? Die wohnen am Nordpol, ganz oben auf der Erde, also auf der anderen Seite. Pinguine wohnen unten am Südpol. Obwohl man sie oft zusammen malt, begegnen sich die beiden nie. |
| wissen | 196, 150, 92 |  | immer, nur 6–8 | – | Eisbären leben am Nordpol (Arktis), Pinguine am Südpol (Antarktis). Zusammen trifft man sie nie. |

### Seite 10: Das Eis schmilzt

| Startbild | Endbild |
|---|---|
| ![Start](eis/seite-10-start.svg) | ![Ende](eis/seite-10-ende.svg) |

- **Hintergrund:** Polarmeer (bg_eis), kleine Scholle mit Pinguin, Sonne
- **Animation (Start → Ende):** Die Scholle wird kleiner, der Pinguin wartet geduldig.
- **Ton:** Tropfen, sanfte Musik

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_eis` |  | 0 | – | – |  |  |
| scholle | `eisscholle` |  | 1.4 | x170 y150 s2.2 | x170 y150 s1.2 |  |  |
| pinguin | `pinguin` |  | 1.6 | x170 y148 s0.8 | x170 y148 s0.8 |  |  |
| kind | `kind` | `{"arms":"down","expr":"tired"}` | 2 | x70 y204 s0.42 | x70 y204 s0.42 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das Eis wird weniger, weil die Erde wärmer wird. Jeder kann helfen: Licht ausmachen und Strom sparen. | Das Eis wird weniger, weil die Erde immer wärmer wird. Die Eisschollen schmelzen und werden kleiner. {kind.name} nimmt sich vor, zu Hause Strom zu sparen und das Licht auszumachen. Auch kleine Dinge helfen. |
| wissen | 196, 20, 92 |  | immer, nur 6–8 | – | Wenn die Erde wärmer wird, schmilzt das Eis an den Polen. Energie sparen schützt das Eis. |
