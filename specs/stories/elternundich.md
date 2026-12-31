# Geschichte: {eltern.wer} und ich

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `elternundich` |
| Anlass | Muttertag, Vatertag, einfach so |
| Alter | 3–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 8 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Nur {eltern.wer} und ich! |
| Erzählform | Er/Sie-Form im Präsens; der Refrain ist wörtliche Rede des Kindes (Sprechblase) auf Seite 5 und 8; viel Nähe und Gefühl, wenig Spannung |
| Musik | Warmes, ruhiges Lied (vorproduziert); Seite 5 verspielt mit Regentropfen-Klängen |

### Besetzung

- kind: Pflicht (Avatar B/A)
- eltern: Mama, Papa oder beide (Avatar) – der Titel passt sich an („Mama und ich“, „Papa und ich“, „Mama und Papa und ich“)
- haustier: optional, Standard Hund

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`
- `{eltern.wer} + Mehrzahl {eltern?lesen|liest} usw.`
- `{haustier.name}`

### Bild-Platzhalter

- avatar.mama / avatar.papa (Bedingung je nach Auswahl)
- Lieblingsfarbe: Kleidung, Regenschirm, Buch
- haustier.{art}
- 💡 später: Aktivitäten-Auswahl (Pfannkuchen, Park, Höhle …) als austauschbare Seiten

## Seiten

### Seite 1: Titel

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-01-start.svg) | ![Ende](elternundich/seite-01-ende.svg) |

- **Hintergrund:** Park am Tag (bg_park) mit Teich und Bäumen
- **Animation (Start → Ende):** Ein Herz wächst über den Köpfen von Kind und Eltern.
- **Ton:** Musik-Intro

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| baum1 | `baum` |  | 1 | x36 y168 s1.25 | x36 y168 s1.25 |  |  |
| baum2 | `baum` |  | 1 | x268 y160 s1.05 | x268 y160 s1.05 |  |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"down","expr":"happy"}` | 2 | x112 y200 s0.62 | x112 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"down","expr":"happy"}` | 2 | x198 y200 s0.62 | x198 y200 s0.62 | Avatar · papa | papa |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2.1 | x155 y202 s0.44 | x155 y202 s0.44 | Avatar · kind |  |
| herz | `herz` |  | 4 | x155 y106 s0.3 o0 | x155 y100 s1.4 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| titel | 28, 16, 241 |  | immer | {eltern.wer} und ich | {eltern.wer} und ich |
| untertitel | 68, 44, 161 |  | immer | Ein Tag nur für uns | Ein Tag nur für uns |

### Seite 2: Guten Morgen

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-02-start.svg) | ![Ende](elternundich/seite-02-ende.svg) |

- **Hintergrund:** Kinderzimmer am Morgen (bg_zimmer), Fenster rechts
- **Animation (Start → Ende):** Mama und/oder Papa kommen von rechts ins Zimmer. Das Kind wird wach (Überblendung verschlafen → Arme hoch), die Sonne steigt.
- **Ton:** Tür, fröhliches „Guten Morgen!“

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` |  | 1 | x262 y118 s0.9 | x262 y118 s0.9 |  |  |
| sonne | `sonne` |  | 1.1 | x252 y106 s0.35 | x268 y86 s0.35 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x262 y118 s0.9 | x262 y118 s0.9 |  |  |
| bett | `bett` |  | 1 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| kind_muede | `kind` | `{"arms":"down","expr":"tired"}` | 2 | x86 y174 s0.42 | x86 y174 s0.42 o0 | Avatar · kind |  |
| kind_wach | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x86 y174 s0.42 o0 | x86 y174 s0.42 |  |  |
| decke | `decke` | `{"f":"$farbe"}` | 3 | x110 y192 s1.15 | x110 y192 s1.15 | Farbe · Bettdecke ({farbe}) |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"wave"}` | 2.5 | x330 y200 s0.62 | x196 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"wave"}` | 2.4 | x360 y200 s0.62 | x236 y200 s0.62 | Avatar · papa | papa |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Heute ist ein besonderer Tag. Heute haben {eltern.wer} und {kind.name} den ganzen Tag nur füreinander Zeit. | Heute ist ein ganz besonderer Tag: Kein Kindergarten, keine Arbeit, keine Termine. Heute haben {eltern.wer} und {kind.name} den ganzen Tag nur füreinander Zeit. |
| blase | 178, 20, 96, 22 | eltern → (205, 86) | ende | Guten Morgen, {kind.spitzname}! Heute ist unser Tag! | Guten Morgen, {kind.spitzname}! Heute ist unser Tag! |

### Seite 3: Pfannkuchen

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-03-start.svg) | ![Ende](elternundich/seite-03-ende.svg) |

- **Hintergrund:** Küche (bg_kueche), Tisch als Arbeitsfläche
- **Animation (Start → Ende):** Ein Pfannkuchen fliegt aus der Pfanne hoch und dreht sich dabei einmal um.
- **Ton:** Brutzeln, „Hui!“

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueche` |  | 0 | – | – |  |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"up","expr":"happy"}` | 1.5 | x128 y200 s0.62 | x128 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"wave","expr":"happy"}` | 1.5 | x176 y200 s0.62 | x176 y200 s0.62 | Avatar · papa | papa |
| tisch | `tisch` |  | 2 | x150 y198 s1.1 | x150 y198 s1.1 |  |  |
| pfanne | `pfanne` |  | 3 | x118 y154 s1.3 | x118 y154 s1.3 |  |  |
| pfannkuchen | `pfannkuchen` |  | 3.1 | x118 y150 s1.3 | x122 y96 s1.3 r180° |  |  |
| teller | `pfannkuchenteller` |  | 3 | x186 y154 s1.2 | x186 y154 s1.2 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 3 | x50 y202 s0.44 | x50 y202 s0.44 | Avatar · kind |  |
| haustier | `haustier` |  | 3 | x262 y205 s0.9 | x262 y205 s0.9 | Bild · haustier.{tier} |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Zuerst backen sie Pfannkuchen. {eltern.wer} {eltern?lassen\|lässt} einen Pfannkuchen hoch in die Luft fliegen. Hui! | Zum Frühstück backen sie Pfannkuchen. {kind.name} rührt den Teig, und {eltern.wer} {eltern?wenden\|wendet} den Pfannkuchen mit Schwung in der Luft. Ob er wohl wieder in der Pfanne landet? |
| blase | 10, 78, 62, 16 | kind → (50, 116) | ende | Hui, der fliegt! | Hui, der fliegt! |
| wissen | 200, 14, 88 |  | immer, nur 6–8 | – | Pfannkuchen haben viele Namen: In Berlin sagt man Eierkuchen, in Österreich Palatschinken. |

### Seite 4: Im Park

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-04-start.svg) | ![Ende](elternundich/seite-04-ende.svg) |

- **Hintergrund:** Park am Tag (bg_park) mit Teich
- **Animation (Start → Ende):** Zwei Enten paddeln heran, die dritte schwimmt am Rand.
- **Ton:** „Quak, quak!“, Vogelgezwitscher
- **Interaktion:** Suchen & Antippen: „Finde 3 Enten“ (Symbol Ente × 3)

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| baum | `baum` |  | 1 | x36 y152 s1.15 | x36 y152 s1.15 |  |  |
| ente1 | `ente` |  | 1.5 | x250 y178 s1.3 | x196 y176 s1.3 |  |  |
| ente2 | `ente` |  | 1.5 | x262 y186 s1.2 | x220 y184 s1.2 |  |  |
| ente3 | `ente` |  | 1.5 | x150 y172 | x150 y172 |  |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"down"}` | 2 | x100 y200 s0.62 | x100 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"down"}` | 2 | x128 y200 s0.62 | x128 y200 s0.62 | Avatar · papa | papa |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.1 | x66 y203 s0.44 | x66 y203 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Im Park beobachten sie die Enten. Quak, quak! Eine, zwei, drei Enten paddeln heran. | Danach geht es in den Park. Am Teich warten schon die Enten. {kind.name} zählt: eine, zwei, drei! Quak, quak – sie paddeln ganz nah heran, als wollten sie Hallo sagen. |
| wissen | 200, 14, 88 |  | immer, nur 6–8 | – | Enten haben wasserdichte Federn. Sie fetten sie mit einem Öl aus einer Drüse am Schwanz ein. |

### Seite 5: Plitsch, platsch!

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-05-start.svg) | ![Ende](elternundich/seite-05-ende.svg) |

- **Hintergrund:** Park (bg_park), der Himmel wird grau
- **Animation (Start → Ende):** Eine Regenwolke zieht auf, es wird grauer, Regen fällt. Das Kind springt in die Pfütze, das Wasser spritzt.
- **Ton:** Regen, „Plitsch, platsch!“, Lachen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| grauschleier | `grauschleier` |  | 0.5 | o0 | – |  |  |
| regenwolke | `regenwolke` |  | 0.6 | x150 y-30 | x150 y40 |  |  |
| regen | `regen` |  | 3.5 | o0 | – |  |  |
| pfuetze | `pfuetze` |  | 1.5 | x120 y200 s1.5 | x120 y200 s1.5 |  |  |
| spritzer | `pfuetze` | `{"spritzer":true}` | 3 | x120 y200 s1.5 o0 | x120 y200 s1.5 |  |  |
| kind | `kind` | `{"arms":"up","expr":"happy"}` | 2 | x120 y201 s0.44 | x120 y184 s0.44 | Avatar · kind |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"wave"}` | 2 | x200 y200 s0.62 | x200 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"wave"}` | 2 | x240 y200 s0.62 | x240 y200 s0.62 | Avatar · papa | papa |
| schirm | `schirm` |  | 3 | x218 y96 s1.2 | x218 y96 s1.2 | Farbe · Regenschirm ({farbe}) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Oh, es regnet! Aber das macht nichts. Plitsch, platsch – {kind.name} springt mitten in die Pfütze! | Plötzlich ziehen dunkle Wolken auf, und es fängt an zu regnen. Aber das macht gar nichts! {kind.name} springt mit beiden Füßen in die größte Pfütze. Plitsch, platsch! Und {eltern.wer} {eltern?springen\|springt} gleich hinterher. |
| blase | 10, 84, 88, 16 | kind (Refrain) → (112, 124) | ende | Nur {eltern.wer} und ich! | Nur {eltern.wer} und ich! |

### Seite 6: Die Deckenhöhle

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-06-start.svg) | ![Ende](elternundich/seite-06-ende.svg) |

- **Hintergrund:** Wohnzimmer (bg_wohnzimmer)
- **Animation (Start → Ende):** Es wird dunkel (Filter blendet ein), die Lichterkette und die Taschenlampe leuchten auf.
- **Ton:** Kichern, Flüstern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wohnzimmer` |  | 0 | – | – |  |  |
| hoehle | `hoehle` |  | 2 | x140 y200 s1.6 | x140 y200 s1.6 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.5 | x140 y206 s0.34 | x140 y206 s0.34 | Avatar · kind |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"down","expr":"happy"}` | 2.5 | x236 y200 s0.62 | x236 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"down","expr":"happy"}` | 2.4 | x268 y200 s0.62 | x268 y200 s0.62 | Avatar · papa | papa |
| haustier | `haustier` | `{"schlaf":true}` | 2.5 | x56 y204 s0.9 | x56 y204 s0.9 | Bild · haustier.{tier} |  |
| nacht | `nachtfilter` |  | 3.5 | o0 | o0.9 |  |  |
| lichterkette | `lichterkette` |  | 3.6 | x140 y200 s1.6 o0.3 | x140 y200 s1.6 |  |  |
| lichtkegel | `lichtkegel` |  | 3.6 | x156 y176 o0 | x156 y176 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 160 |  | immer | Am Nachmittag bauen sie eine Höhle aus Decken und Kissen. Drinnen ist es gemütlich und ein bisschen geheimnisvoll. | Am Nachmittag bauen {eltern.wer} und {kind.name} die größte Deckenhöhle der Welt. Drinnen leuchtet die Taschenlampe, und sie erzählen sich Geheimnisse, die niemand sonst erfahren darf. |

### Seite 7: Vorlesen

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-07-start.svg) | ![Ende](elternundich/seite-07-ende.svg) |

- **Hintergrund:** Kinderzimmer am Abend (bg_zimmer + Nachtfilter)
- **Animation (Start → Ende):** Der Mond geht auf, das Zimmer wird dunkler. Am Ende erscheinen die beiden Sprechblasen.
- **Ton:** Leise Musik, Umblättern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| fenster | `fenster` | `{"nacht":true}` | 1 | x262 y118 s0.9 | x262 y118 s0.9 |  |  |
| fensterkreuz | `fensterkreuz` |  | 1.2 | x262 y118 s0.9 | x262 y118 s0.9 |  |  |
| bett | `bett` |  | 1 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| kind | `kind` | `{"arms":"down","expr":"happy"}` | 2 | x86 y174 s0.42 | x86 y174 s0.42 | Avatar · kind |  |
| decke | `decke` | `{"f":"$farbe"}` | 3 | x110 y192 s1.15 | x110 y192 s1.15 |  |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"down","expr":"happy"}` | 2 | x186 y200 s0.62 | x186 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"down","expr":"happy"}` | 2 | x220 y200 s0.62 | x220 y200 s0.62 | Avatar · papa | papa |
| buch | `buch` |  | 3 | x172 y150 s1.3 | x172 y150 s1.3 |  |  |
| nacht | `nachtfilter` |  | 3.5 | o0.3 | o0.85 |  |  |
| mond | `mond` |  | 3.6 | x252 y106 s0.5 | x270 y84 s0.5 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Am Abend {eltern?lesen\|liest} {eltern.wer} noch eine Geschichte vor. {kind.name} kuschelt sich ganz tief in die Decke. | Am Abend {eltern?lesen\|liest} {eltern.wer} noch eine Geschichte vor, und {kind.name} kuschelt sich tief in die Decke. Draußen geht der Mond auf. Es war ein Tag voller kleiner Abenteuer. |
| blase | 178, 22, 92, 20 | eltern → (196, 92) | ende | Ich hab dich lieb, {kind.spitzname}. | Ich hab dich lieb, {kind.spitzname}. |
| blase | 10, 80, 58, 15 | kind → (80, 120) | ende | Ich dich auch! | Ich dich auch! |

### Seite 8: Die Sternschnuppe

| Startbild | Endbild |
|---|---|
| ![Start](elternundich/seite-08-start.svg) | ![Ende](elternundich/seite-08-ende.svg) |

- **Hintergrund:** Hügel bei Nacht (bg_land, Nachtfarben), Sterne, Mond
- **Animation (Start → Ende):** Eine Sternschnuppe saust von links oben nach rechts.
- **Ton:** Funkel-Klang, Schlussakkord

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_land` | `{"nacht":true}` | 0 | – | – |  |  |
| sterne | `sterne` |  | 0.5 | – | – |  |  |
| mond | `mond` |  | 0.6 | x252 y40 s1.2 | x252 y40 s1.2 |  |  |
| sternschnuppe | `sternschnuppe` |  | 0.7 | x70 y30 o0 | x200 y72 |  |  |
| mama | `elternteil` | `{"rolle":"mama","arms":"down","expr":"happy"}` | 2 | x100 y200 s0.62 | x100 y200 s0.62 | Avatar · mama | mama |
| papa | `elternteil` | `{"rolle":"papa","arms":"down","expr":"happy"}` | 2 | x176 y200 s0.62 | x176 y200 s0.62 | Avatar · papa | papa |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.1 | x138 y202 s0.44 | x138 y202 s0.44 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 150 |  | immer | Da! Eine Sternschnuppe! {kind.name} wünscht sich ganz viele solche Tage. | Zum Schluss schauen sie noch einmal in den Himmel. Da saust eine Sternschnuppe vorbei! {kind.name} schließt die Augen und wünscht sich ganz viele solche Tage. |
| blase | 112, 54, 76, 16 | kind (Refrain) → (136, 116) | ende | Nur {eltern.wer} und ich! | Nur {eltern.wer} und ich! |
