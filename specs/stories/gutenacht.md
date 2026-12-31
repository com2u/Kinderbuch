# Geschichte: Gute Nacht, {wohnort}!

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `gutenacht` |
| Anlass | Einschlafen |
| Alter | 2–8 Jahre (Textstufen 2–3, 4–5, 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 2-3, 4-5, 6-8 |
| Wiedergabe-Modi | abspielen, live |
| Refrain | Gute Nacht, …! (jede Seite sagt einem Ort Gute Nacht) |
| Erzählform | Er/Sie-Form im Präsens; Muster „Wiederholung“: jede Seite endet mit „Gute Nacht, …!“; Textstufe 2–3 nur ein Satz pro Seite |
| Musik | Ruhiges Schlaflied (vorproduziert), wird zum Ende immer leiser |

### Besetzung

- kind: Pflicht (Avatar B/A)
- kuscheltier: Teddy oder Hase, mit eigenem Namen

### Text-Platzhalter

- `{kind.name} + Pronomenformen`
- `{wohnort}: die eigene Stadt im Titel und im Text`
- `{kuscheltier.name}`

### Bild-Platzhalter

- kuscheltier.{art}: Teddy, Hase (erweiterbar)
- 💡 später: Wahrzeichen des Wohnorts als Silhouette im Hintergrund

## Seiten

### Seite 1: Titel

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-01-start.svg) | ![Ende](gutenacht/seite-01-ende.svg) |

- **Hintergrund:** Stadt am Abend (bg_stadt), Häuserreihe mit erleuchteten Fenstern
- **Animation (Start → Ende):** Der Mond geht auf, die Sterne erscheinen.
- **Ton:** Schlaflied-Intro

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stadt` |  | 0 | – | – |  |  |
| sterne | `sterne` |  | 0.5 | o0 | – |  |  |
| mond | `mond` |  | 0.6 | x150 y130 s1.4 | x150 y82 s1.4 |  |  |
| haus1 | `haus` | `{"h":70,"f":"#f4a261","licht":true}` | 1 | x34 y174 | x34 y174 |  |  |
| haus2 | `haus` | `{"h":90,"f":"#e9c46a","licht":true}` | 1 | x90 y174 | x90 y174 |  |  |
| haus3 | `haus` | `{"h":62,"f":"#84a59d","licht":true}` | 1 | x148 y174 | x148 y174 |  |  |
| haus4 | `haus` | `{"h":84,"f":"#f28482","licht":true}` | 1 | x206 y174 | x206 y174 |  |  |
| haus5 | `haus` | `{"h":96,"f":"#a8dadc","licht":true}` | 1 | x262 y174 | x262 y174 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| titelhell | 20, 16, 257 |  | immer | Gute Nacht, {wohnort}! | Gute Nacht, {wohnort}! | Gute Nacht, {wohnort}! |
| untertitelhell | 58, 44, 181 |  | immer | Eine Einschlafgeschichte für {kind.name} | Eine Einschlafgeschichte für {kind.name} | Eine Einschlafgeschichte für {kind.name} |

### Seite 2: Am Fenster

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-02-start.svg) | ![Ende](gutenacht/seite-02-ende.svg) |

- **Hintergrund:** Kinderzimmerwand mit großem Fenster (fensterwand), draußen die Stadt (bg_stadt)
- **Animation (Start → Ende):** Der Mond steigt im Fenster auf.
- **Ton:** Leises Schlaflied

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| stadt | `bg_stadt` |  | 0 | – | – |  |  |
| mond | `mond` |  | 0.6 | x196 y74 s0.8 | x206 y46 s0.8 |  |  |
| haus1 | `haus` | `{"h":80,"f":"#e9c46a","licht":true}` | 1 | x100 y172 s0.9 | x100 y172 s0.9 |  |  |
| haus2 | `haus` | `{"h":96,"f":"#f28482","licht":true}` | 1 | x148 y172 | x148 y172 |  |  |
| haus3 | `haus` | `{"h":70,"f":"#84a59d","licht":true}` | 1 | x198 y172 s0.9 | x198 y172 s0.9 |  |  |
| wand | `fensterwand` |  | 2 | – | – |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 3 | x146 y238 s0.62 | x146 y238 s0.62 | Avatar · kind |  |
| kuscheltier | `kuscheltier` |  | 3.1 | x174 y214 s0.9 | x174 y214 s0.9 | Bild · kuscheltier.{kuscheltier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| erzaehl | 8, 166, 106 |  | immer | Es ist Abend in {wohnort}. | Es ist Abend in {wohnort}. {kind.name} schaut mit {kuscheltier.name} aus dem Fenster. | Es ist Abend in {wohnort}. Im Schlafanzug steht {kind.name} am Fenster, {kuscheltier.name} fest im Arm. Die ganze Stadt macht sich bereit zum Schlafen. |

### Seite 3: Die Bäckerei

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-03-start.svg) | ![Ende](gutenacht/seite-03-ende.svg) |

- **Hintergrund:** Stadt am Abend (bg_stadt)
- **Animation (Start → Ende):** Das Licht in der Bäckerei geht aus (Überblendung hell → dunkel). Der Bäcker winkt und geht nach rechts nach Hause.
- **Ton:** Türglocke, Schlüssel

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stadt` |  | 0 | – | – |  |  |
| mond | `mond` |  | 0.6 | x252 y40 | x252 y40 |  |  |
| haus_l | `haus` | `{"h":84,"f":"#a8dadc","licht":true}` | 1 | x34 y174 | x34 y174 |  |  |
| haus_r | `haus` | `{"h":76,"f":"#e9c46a","licht":true}` | 1 | x268 y174 | x268 y174 |  |  |
| baeckerei_dunkel | `baeckerei` | `{"licht":false}` | 1 | x150 y174 s1.4 | x150 y174 s1.4 |  |  |
| baeckerei_hell | `baeckerei` | `{"licht":true}` | 1.1 | x150 y174 s1.4 | x150 y174 s1.4 o0 |  |  |
| baecker | `baecker` | `{"arms":"wave","expr":"happy"}` | 2 | x190 y200 s0.58 | x236 y200 s0.58 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Gute Nacht, Bäckerei! | In der Bäckerei geht das Licht aus. Der Bäcker winkt und geht nach Hause. Gute Nacht, Bäckerei! | In der Bäckerei geht das Licht aus. Der Bäcker schließt die Tür ab, winkt und geht nach Hause. Morgen ganz früh backt er wieder frische Brötchen. Gute Nacht, Bäckerei! |
| blase | 180, 62, 56, 15 | Bäcker → (196, 96) | start | Schlaft gut! | Schlaft gut! | Schlaft gut! |
| wissen | 200, 12, 88 |  | immer, nur 6–8 | – | – | Bäcker fangen oft schon mitten in der Nacht an zu arbeiten, damit morgens frische Brötchen fertig sind. |

### Seite 4: Der Spielplatz

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-04-start.svg) | ![Ende](gutenacht/seite-04-ende.svg) |

- **Hintergrund:** Park bei Nacht (bg_park, Nachtfarben)
- **Animation (Start → Ende):** Die Schaukel schwingt aus und bleibt hängen. Die Katze rollt sich zusammen (Überblendung wach → schlafend).
- **Ton:** Leises Quietschen der Schaukel, das verstummt

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` | `{"nacht":true}` | 0 | – | – |  |  |
| sterne | `sterne` |  | 0.5 | – | – |  |  |
| mond | `mond` |  | 0.6 | x250 y40 | x250 y40 |  |  |
| schaukel | `schaukelgeruest` |  | 1 | x86 y192 s1.3 | x86 y192 s1.3 |  |  |
| schaukelsitz | `schaukelsitz` |  | 1.1 | x86 y111.4 s1.3 r32° | x86 y111.4 s1.3 |  |  |
| rutsche | `rutsche` |  | 1 | x196 y194 s1.3 | x196 y194 s1.3 |  |  |
| katze_wach | `katze` |  | 2 | x252 y202 | x252 y202 o0 |  |  |
| katze_schlaf | `katze` | `{"schlaf":true}` | 2 | x252 y202 o0 | x252 y202 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Gute Nacht, Schaukel! | Auf dem Spielplatz ist es still. Die Schaukel schwingt noch ein bisschen, dann hält sie an. Gute Nacht, Schaukel! Gute Nacht, Rutsche! | Auf dem Spielplatz ist kein Kind mehr. Die Schaukel schwingt noch ein letztes Mal hin und her, dann bleibt sie still hängen. Eine Katze rollt sich neben der Rutsche zusammen. Gute Nacht, Spielplatz! |

### Seite 5: Der letzte Bus

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-05-start.svg) | ![Ende](gutenacht/seite-05-ende.svg) |

- **Hintergrund:** Stadt am Abend (bg_stadt)
- **Animation (Start → Ende):** Der Bus fährt nach rechts aus dem Bild.
- **Ton:** Brummen, das leiser wird

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stadt` |  | 0 | – | – |  |  |
| mond | `mond` |  | 0.6 | x60 y40 | x60 y40 |  |  |
| haus1 | `haus` | `{"h":80,"f":"#e9c46a","licht":true}` | 1 | x40 y172 | x40 y172 |  |  |
| haus2 | `haus` | `{"h":64,"f":"#84a59d","licht":false}` | 1 | x100 y172 | x100 y172 |  |  |
| haus3 | `haus` | `{"h":92,"f":"#f4a261","licht":true}` | 1 | x160 y172 | x160 y172 |  |  |
| haus4 | `haus` | `{"h":70,"f":"#a8dadc","licht":false}` | 1 | x220 y172 | x220 y172 |  |  |
| haus5 | `haus` | `{"h":86,"f":"#f28482","licht":true}` | 1 | x272 y172 | x272 y172 |  |  |
| bus | `bus` |  | 2 | x110 y194 s1.4 | x370 y194 s1.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Gute Nacht, kleiner Bus! | Der letzte Bus fährt nach Hause ins Depot. Brumm, brumm … Gute Nacht, kleiner Bus! | Der letzte Bus des Tages fährt leise brummend ins Depot. Seine Lichter werden immer kleiner. Gute Nacht, kleiner Bus – morgen früh bringst du wieder alle zur Arbeit und zur Schule. |

### Seite 6: Die Eule

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-06-start.svg) | ![Ende](gutenacht/seite-06-ende.svg) |

- **Hintergrund:** Park bei Nacht (bg_park, Nachtfarben), großer Baum
- **Animation (Start → Ende):** Die Eule öffnet die Augen (Überblendung schlafend → wach).
- **Ton:** „Huhu!“
- **Interaktion:** Antippen & Reagieren: Eule antippen → „Huhu!“ und Blinzeln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` | `{"nacht":true}` | 0 | – | – |  |  |
| sterne | `sterne` |  | 0.5 | – | – |  |  |
| mond | `mond` |  | 0.6 | x252 y40 s1.2 | x252 y40 s1.2 |  |  |
| baum | `baum` |  | 1 | x160 y200 s2.2 | x160 y200 s2.2 |  |  |
| eule_schlaf | `eule` |  | 2 | x136 y96 s1.6 | x136 y96 s1.6 o0 |  |  |
| eule_wach | `eule` | `{"wach":true}` | 2 | x136 y96 s1.6 o0 | x136 y96 s1.6 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| erzaehl | 12, 12, 110 |  | immer | Nur die Eule ist noch wach. Huhu! | Alle gehen schlafen. Alle? Nein! Im Baum macht die Eule ihre großen Augen auf. Huhu! | Alle gehen schlafen. Alle? Nein! Hoch oben im Baum öffnet die Eule ihre großen, runden Augen. Für sie fängt der Tag jetzt erst an. Huhu! |
| blase | 190, 98, 40, 15 | Eule → (160, 72) | ende | Huhu! | Huhu! | Huhu! |
| wissen | 200, 130, 88 |  | immer, nur 6–8 | – | – | Eulen können ihren Kopf sehr weit drehen – sogar über die Schulter nach hinten. |

### Seite 7: Licht aus!

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-07-start.svg) | ![Ende](gutenacht/seite-07-ende.svg) |

- **Hintergrund:** Stadt bei Nacht (bg_stadt, Nachtfarben)
- **Animation (Start → Ende):** In allen Häusern gehen die Lichter aus (Überblendung hell → dunkel). Später gestaffelt: eins nach dem anderen.
- **Ton:** Leises „Klick“ pro Haus
- **Interaktion:** Antippen: Fenster antippen → Licht geht aus (im Kindermodus selbst ausschalten)

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_stadt` | `{"nacht":true}` | 0 | – | – |  |  |
| sterne | `sterne` |  | 0.5 | – | – |  |  |
| mond | `mond` |  | 0.6 | x150 y60 s1.4 | x150 y60 s1.4 |  |  |
| haus1_dunkel | `haus` | `{"h":70,"f":"#f4a261","licht":false}` | 1 | x34 y174 | x34 y174 |  |  |
| haus1_hell | `haus` | `{"h":70,"f":"#f4a261","licht":true}` | 1.1 | x34 y174 | x34 y174 o0 |  |  |
| haus2_dunkel | `haus` | `{"h":90,"f":"#e9c46a","licht":false}` | 1 | x90 y174 | x90 y174 |  |  |
| haus2_hell | `haus` | `{"h":90,"f":"#e9c46a","licht":true}` | 1.1 | x90 y174 | x90 y174 o0 |  |  |
| haus3_dunkel | `haus` | `{"h":62,"f":"#84a59d","licht":false}` | 1 | x148 y174 | x148 y174 |  |  |
| haus3_hell | `haus` | `{"h":62,"f":"#84a59d","licht":true}` | 1.1 | x148 y174 | x148 y174 o0 |  |  |
| haus4_dunkel | `haus` | `{"h":84,"f":"#f28482","licht":false}` | 1 | x206 y174 | x206 y174 |  |  |
| haus4_hell | `haus` | `{"h":84,"f":"#f28482","licht":true}` | 1.1 | x206 y174 | x206 y174 o0 |  |  |
| haus5_dunkel | `haus` | `{"h":96,"f":"#a8dadc","licht":false}` | 1 | x262 y174 | x262 y174 |  |  |
| haus5_hell | `haus` | `{"h":96,"f":"#a8dadc","licht":true}` | 1.1 | x262 y174 | x262 y174 o0 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| erzaehl | 12, 12, 120 |  | immer | Gute Nacht, liebe Nachbarn! | In allen Häusern gehen die Lichter aus, eins nach dem anderen. Gute Nacht, liebe Nachbarn! | Überall in {wohnort} gehen die Lichter aus – erst im roten Haus, dann im gelben, dann im blauen. Bald leuchten nur noch der Mond und die Sterne. Gute Nacht, liebe Nachbarn! |

### Seite 8: Gute Nacht

| Startbild | Endbild |
|---|---|
| ![Start](gutenacht/seite-08-start.svg) | ![Ende](gutenacht/seite-08-ende.svg) |

- **Hintergrund:** Kinderzimmer bei Nacht (bg_zimmer + Nachtfilter)
- **Animation (Start → Ende):** Der Mond steigt im Fenster, das Zimmer wird dunkel.
- **Ton:** Schlaflied klingt aus

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` | `{"nacht":true}` | 1 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x228 y118 s1.1 | x228 y118 s1.1 |  |  |
| bett | `bett` |  | 1 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| kind | `kind` | `{"arms":"down","expr":"tired"}` | 2 | x86 y174 s0.42 | x86 y174 s0.42 | Avatar · kind |  |
| kuscheltier | `kuscheltier` |  | 3.1 | x114 y160 s0.6 | x114 y160 s0.6 | Bild · kuscheltier.{kuscheltier} |  |
| decke | `decke` | `{"f":"$farbe"}` | 3 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| nacht | `nachtfilter` |  | 3.5 | o0.4 | – |  |  |
| mond | `mond` |  | 3.6 | x214 y106 s0.6 | x236 y80 s0.6 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 2–3 | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Gute Nacht, {kuscheltier.name}. Gute Nacht, {kind.name}. | {kind.name} kuschelt sich mit {kuscheltier.name} ins Bett. Die ganze Stadt schläft. Gute Nacht, {kuscheltier.name}. Gute Nacht, {kind.name}. | {kind.name} kuschelt sich mit {kuscheltier.name} unter die Decke. Draußen schläft die ganze Stadt, nur der Mond hält Wache. Gute Nacht, {kuscheltier.name}. Gute Nacht, {kind.name}. Träum etwas Schönes! |
