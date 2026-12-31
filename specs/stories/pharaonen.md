# Geschichte: Im Land der Pharaonen

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `pharaonen` |
| Anlass | Lernen: Altes Ägypten – Nil, Pyramiden, Pharao, Schreiber, Mumie |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Der Nil schenkt das Leben. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Seiten 1–8 sind eine Fantasiereise ins alte Ägypten, Seite 9 spielt heute. |
| Musik | Flöte und Handtrommel, Wasserplätschern, leiser Wind |

### Besetzung

- kind: Pflicht (Avatar B/A)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Am Nil

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-01-start.svg) | ![Ende](pharaonen/seite-01-ende.svg) |

- **Hintergrund:** Nil mit Palmen und Pyramiden (bg_nil), Nilboot segelt nach rechts
- **Animation (Start → Ende):** Das Nilboot segelt mit {kind.name} an Bord von links nach rechts (flussaufwärts, der Wind weht von hinten).
- **Ton:** Wasserplätschern, Flöte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_nil` |  | 0 | – | – |  |  |
| boot | `nilboot` |  | 1.4 | x90 y162 s0.74 | x212 y162 s0.74 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x84 y150 s0.3 | x206 y150 s0.3 | Avatar · kind |  |
| schilf1 | `schilf` |  | 2.4 | x14 y203 s0.6 | x14 y203 s0.6 |  |  |
| schilf2 | `schilf` |  | 2.4 | x268 y204 s0.95 | x268 y204 s0.95 |  |  |
| papyrus1 | `papyrus_pflanze` |  | 2.3 | x236 y196 s0.5 | x236 y196 s0.5 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Willkommen in Ägypten! {kind.name} segelt mit einem Boot auf dem Nil. Das ist ein riesiger Fluss mitten im Wüstenland. | Willkommen in Ägypten! {kind.name} segelt in einem Nilboot auf dem Nil. Rechts und links wachsen Schilf und Palmen, ganz hinten stehen die Pyramiden. Der Fluss ist die Lebensader des Landes: Ohne ihn gäbe es hier nur Wüste. Die Ägypter sagen: Der Nil schenkt das Leben. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Nil fließt von Süden nach Norden. Der Wind weht meist aus Norden, so kommen Segelboote flussaufwärts gut voran. |

### Seite 2: Die Überschwemmung

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-02-start.svg) | ![Ende](pharaonen/seite-02-ende.svg) |

- **Hintergrund:** Nil in Flut (bg_nil + nilflut), danach Schlamm
- **Animation (Start → Ende):** Zuerst steht das Land unter Wasser, dann geht die Flut zurück (Wasser blendet aus) und schwarzer Schlamm mit grünen Keimen kommt zum Vorschein. Das Nilpferd schwimmt zurück in den Fluss (nach oben/rechts, Blick nach rechts).
- **Ton:** Wasser gluckst, Frösche

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_nil` |  | 0 | – | – |  |  |
| schlamm1 | `schlammfeld` |  | 1 | x104 y198 s1.15 o0 | x104 y198 s1.15 |  |  |
| schlamm2 | `schlammfeld` |  | 1 | x222 y200 s1.2 o0 | x222 y200 s1.2 |  |  |
| flut | `nilflut` |  | 1.2 | x150 y218 s1.5 o0.95 | x150 y218 s1.5 o0 |  |  |
| huegel1 | `lehmhaus` |  | 1.6 | x44 y204 s0.95 | x44 y204 s0.95 |  |  |
| huegel2 | `lehmhaus` |  | 1.6 | x262 y198 s0.85 | x262 y198 s0.85 |  |  |
| nilpferd | `flusspferd` |  | 1.5 | x204 y188 s0.62 | x222 y154 s0.48 |  |  |
| huegel3 | `lehmhaus` | `{"haus":false}` | 1.9 | x150 y210 s0.6 | x150 y210 s0.6 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2 | x150 y207 s0.34 | x150 y207 s0.34 | Avatar · kind |  |
| schilf1 | `schilf` |  | 2.4 | x96 y166 s0.5 | x96 y166 s0.5 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Jedes Jahr wird der Nil ganz groß. Das Wasser steigt über die Felder. Danach bleibt schwarze Erde liegen, darin wächst alles gut. | Im Sommer steigt der Nil, und das Wasser läuft über die Felder. Die Häuser stehen auf kleinen Hügeln und bleiben trocken. Sogar das Nilpferd schwimmt mitten im Land. Wenn das Wasser zurückgeht, bleibt fruchtbarer schwarzer Schlamm liegen, und die Bauern können säen. {kind.name} staunt. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Nil überschwemmt jedes Jahr das Land und lässt schwarzen Schlamm zurück. Darin wächst das Getreide besonders gut. |

### Seite 3: Der Bau der Pyramide

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-03-start.svg) | ![Ende](pharaonen/seite-03-ende.svg) |

- **Hintergrund:** Sandwüste (bg_gizeh_sand), Pyramide im Bau mit Rampe
- **Animation (Start → Ende):** Die Bauleute ziehen den Holzschlitten mit dem Steinblock nach rechts (Zugrichtung = Bewegungsrichtung); der Helfer vorn gießt Wasser auf den Sand.
- **Ton:** Rufen, Seile knarren, Gesang im Takt

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_gizeh_sand` |  | 0 | – | – |  |  |
| bau | `pyramidenbau_szene` |  | 1 | x206 y150 s0.76 | x206 y150 s0.76 |  |  |
| zug | `schlittenzug` |  | 1.8 | x112 y200 s0.4 | x176 y200 s0.4 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"wow"}` | 2 | x24 y178 s0.3 | x24 y178 s0.3 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Wie baut man eine Pyramide? Viele Bauleute ziehen einen schweren Stein auf einem Schlitten. Vorn gießt ein Helfer Wasser auf den Sand, dann gleitet der Schlitten besser. | Vor etwa 4500 Jahren bauen Tausende Bauleute die großen Pyramiden. Ein Steinblock wiegt oft so viel wie ein Auto oder mehr. Mit Seilen ziehen die Männer ihn auf einem Holzschlitten voran. Vorn gießt ein Helfer Wasser auf den Sand, denn auf nassem Sand gleiten die Kufen viel leichter. Über die lange Rampe kommen die Blöcke Stufe für Stufe nach oben. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Bauleute waren keine Gefangenen. Sie bekamen Arbeit, Essen und ein Dach über dem Kopf. |

### Seite 4: Die Pyramide von innen

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-04-start.svg) | ![Ende](pharaonen/seite-04-ende.svg) |

- **Hintergrund:** Grabkammer (bg_grabkammer) mit Sarkophag, Krügen und Goldmaske
- **Animation (Start → Ende):** {kind.name} geht mit der Taschenlampe vom Gang (links) nach rechts in die Kammer hinein.
- **Ton:** Schritte hallen, leises Tropfen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_grabkammer` |  | 0 | – | – |  |  |
| schnitt | `pyramide_schnitt` | `{"rahmen":true}` | 1 | x243 y106 s0.4 | x243 y106 s0.4 |  |  |
| krug1 | `krug` |  | 1.2 | x50 y174 s0.62 | x50 y174 s0.62 |  |  |
| krug2 | `krug` | `{"f":"#b86a3c"}` | 1.2 | x70 y172 s0.48 | x70 y172 s0.48 |  |  |
| sarkophag | `sarkophag` |  | 1.5 | x158 y196 s0.95 | x158 y196 s0.95 |  |  |
| maske | `goldmaske` |  | 1.5 | x262 y198 s0.7 | x262 y198 s0.7 |  |  |
| licht | `lichtkegel` |  | 2.1 | x34 y172 s0.42 | x96 y172 s0.42 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x24 y206 s0.36 | x86 y206 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} geht in die Pyramide hinein. Ein enger Gang führt zur Grabkammer. Dort steht ein großer Steinsarg. Daneben stehen Krüge und eine goldene Maske. | Ein enger Gang führt {kind.name} tief in die Pyramide hinein, bis zur Grabkammer. Es ist still und kühl. Dort steht der Sarkophag, ein schwerer Sarg aus Stein. Die Ägypter glauben, dass das Leben nach dem Tod weitergeht. Darum gibt man dem Pharao Krüge mit Vorräten und Schmuck mit, zum Beispiel eine goldene Maske. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Pyramide ist ein riesiges Grab für einen Pharao. Die Ägypter glaubten an ein Leben nach dem Tod und gaben ihm viele Dinge mit. |

### Seite 5: Der Pharao

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-05-start.svg) | ![Ende](pharaonen/seite-05-ende.svg) |

- **Hintergrund:** Säulenhalle (bg_tempel), Pharao mit Doppelkrone
- **Animation (Start → Ende):** {kind.name} geht von links auf den Pharao zu (nach rechts) und grüßt.
- **Ton:** Trommel, feierliche Flöte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_tempel` |  | 0 | – | – |  |  |
| katzenstatue | `aegyptische_katze` |  | 1.4 | x262 y200 s0.72 | x262 y200 s0.72 |  |  |
| pharao | `pharao` |  | 1.6 | x196 y204 s0.6 | x196 y204 s0.6 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x-14 y206 s0.38 | x112 y206 s0.38 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das ist der Pharao, der König von Ägypten. Er trägt eine Krone aus zwei Teilen und viel goldenen Schmuck. | In der Säulenhalle trifft {kind.name} den Pharao, den König von Ägypten. Auf dem Kopf trägt er die Doppelkrone: Die weiße gehört zum Süden des Landes, die rote zum Norden. In den Händen hält er Krummstab und Wedel. Sie zeigen: Er sorgt für sein Volk. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Der Pharao war der König von Ägypten. Die Doppelkrone zeigt, dass er über den Süden und den Norden herrscht. |

### Seite 6: Der Schreiber

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-06-start.svg) | ![Ende](pharaonen/seite-06-ende.svg) |

- **Hintergrund:** Nilufer (bg_nil) mit Papyruspflanzen
- **Animation (Start → Ende):** {kind.name} geht von links zum Schreiber und schaut zu (nach rechts).
- **Ton:** Pinselstriche, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_nil` |  | 0 | – | – |  |  |
| papyrus1 | `papyrus_pflanze` |  | 1.6 | x226 y178 s0.8 | x226 y178 s0.8 |  |  |
| papyrus2 | `papyrus_pflanze` |  | 1.5 | x252 y174 s0.64 | x252 y174 s0.64 |  |  |
| papyrus3 | `papyrus_pflanze` |  | 1.7 | x276 y182 s0.74 | x276 y182 s0.74 |  |  |
| schreiber | `schreiber` |  | 1.8 | x150 y200 s0.66 | x150 y200 s0.66 |  |  |
| rolle | `papyrusrolle` |  | 1.9 | x196 y204 s0.7 | x196 y204 s0.7 |  |  |
| tinte | `krug` |  | 1.9 | x104 y203 s0.38 | x104 y203 s0.38 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x20 y206 s0.36 | x68 y206 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Hier arbeitet ein Schreiber. Sein Papier heißt Papyrus. Das stammt von einer Pflanze am Nil. | Ein Schreiber hält alles fest, was im Land wichtig ist, zum Beispiel wie viel Getreide geerntet wurde. Sein Papier heißt Papyrus. Man schneidet die Stängel der Pflanze in Streifen, legt sie kreuzweise übereinander und presst sie. Getrocknet halten sie zusammen wie Papier. Geschrieben wird mit Pinsel und Tinte, in Bildzeichen, den Hieroglyphen. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Papyrus ist das Papier der alten Ägypter. Es wird aus der Papyruspflanze gemacht. Unser Wort „Papier“ kommt daher. |

### Seite 7: Der Tempel

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-07-start.svg) | ![Ende](pharaonen/seite-07-ende.svg) |

- **Hintergrund:** Tempel mit Säulen in der Wüste (bg_gizeh_sand + saeulen_tempel)
- **Animation (Start → Ende):** {kind.name} geht von links zur Tempeltreppe (nach rechts).
- **Ton:** Glocken, Weihrauch knistert, Flöte

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_gizeh_sand` |  | 0 | – | – |  |  |
| tempel | `saeulen_tempel` |  | 1 | x180 y168 s0.64 | x180 y168 s0.64 |  |  |
| statue | `aegyptische_katze` |  | 1.5 | x48 y200 s0.86 | x48 y200 s0.86 |  |  |
| katze | `katze` |  | 1.6 | x98 y206 s0.62 | x98 y206 s0.62 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x128 y207 s0.36 | x214 y207 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das ist ein Tempel mit riesigen Säulen. Hier ehren die Ägypter ihre Götter. Auch Katzen sind heilig. | Im Tempel ehren die Ägypter ihre Götter. Die Säulen sehen aus wie dicke Pflanzenbündel und sind bunt bemalt. Eine Göttin hat einen Katzenkopf, und auch echte Katzen sind heilig. Sie fangen Mäuse und schützen so die Getreidevorräte. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Ägypter glaubten an viele Götter. Katzen galten als heilige Tiere, darum gibt es viele Katzenstatuen. |

### Seite 8: Mumie und Wandbilder

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-08-start.svg) | ![Ende](pharaonen/seite-08-ende.svg) |

- **Hintergrund:** Grab (bg_grabkammer) mit Wandbild und Mumie
- **Animation (Start → Ende):** {kind.name} tritt von links näher an das Wandbild heran (nach rechts).
- **Ton:** Stille, ein leiser Windhauch

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_grabkammer` |  | 0 | – | – |  |  |
| wandbild | `wandbild_aegypten` |  | 1 | x128 y146 s0.78 | x128 y146 s0.78 |  |  |
| krug1 | `krug` |  | 1.3 | x44 y204 s0.7 | x44 y204 s0.7 |  |  |
| krug2 | `krug` | `{"f":"#b86a3c"}` | 1.3 | x64 y200 s0.5 | x64 y200 s0.5 |  |  |
| mumie | `mumie` |  | 1.5 | x228 y202 s0.54 | x228 y202 s0.54 |  |  |
| kind | `kind` | `{"arms":"down","expr":"wow"}` | 2 | x96 y207 s0.36 | x130 y207 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Das ist eine Mumie. Ihr Körper wurde in Leinenbinden gewickelt. So hält er sehr lange. Die Wände sind bunt bemalt. | Die Ägypter wollten den Körper nach dem Tod bewahren. Er wurde getrocknet und mit vielen Leinenbinden umwickelt. So entstand die Mumie. Die Wände des Grabes sind bunt bemalt: Menschen bringen Gaben, Fische schwimmen im Fluss. Alle Figuren zeigen den Kopf von der Seite, nur das Auge schaut nach vorn. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Eine Mumie ist ein getrockneter Körper in Leinenbinden. So blieb er sehr lange erhalten. |

### Seite 9: Heute: Forscher und Sphinx

| Startbild | Endbild |
|---|---|
| ![Start](pharaonen/seite-09-start.svg) | ![Ende](pharaonen/seite-09-ende.svg) |

- **Hintergrund:** Wüste bei den Pyramiden (bg_gizeh_sand), Sphinx, Archäologin
- **Animation (Start → Ende):** {kind.name} geht von links zur Archäologin (nach rechts); hinten wandert ein Kamel nach rechts (Blick nach rechts).
- **Ton:** Wind, Kamelglocke, leises Pinseln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_gizeh_sand` |  | 0 | – | – |  |  |
| pyramiden | `pyramiden` |  | 1 | x222 y134 s0.92 | x222 y134 s0.92 |  |  |
| kamel | `kamel` |  | 1.2 | x-30 y150 s0.36 | x200 y150 s0.36 |  |  |
| sphinx | `sphinx` |  | 1.5 | x106 y176 s0.92 | x106 y176 s0.92 |  |  |
| krug | `krug` |  | 1.8 | x268 y204 s0.5 | x268 y204 s0.5 |  |  |
| sand | `lehmhaus` | `{"haus":false}` | 1.85 | x268 y206 s0.34 | x268 y206 s0.34 |  |  |
| forscherin | `archaeologin` |  | 1.9 | x226 y204 s0.68 | x226 y204 s0.68 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2 | x60 y207 s0.36 | x158 y207 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Heute stehen die Pyramiden und die Sphinx immer noch da! Eine Forscherin pinselt vorsichtig Sand von einem alten Krug. | Viele tausend Jahre später stehen die Pyramiden und die Sphinx immer noch. Die Sphinx hat einen Löwenkörper und einen Menschenkopf. {kind.name} trifft eine Archäologin. Mit einem Pinsel entfernt sie vorsichtig den Sand von einem alten Krug, damit nichts kaputtgeht. Ihre Funde kommen ins Museum, damit alle sie sehen können. Der Nil schenkt das Leben, damals wie heute. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Sphinx ist über 70 Meter lang. Archäologen graben mit Pinseln und Geduld und erfahren so, wie die Menschen früher gelebt haben. |
