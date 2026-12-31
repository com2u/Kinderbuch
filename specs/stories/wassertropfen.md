# Geschichte: Die Reise eines Wassertropfens

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `wassertropfen` |
| Anlass | Lernen: Wasserkreislauf, Verdunsten, Wolken, Regen und Schnee, Bach und Fluss, Wasserwerk, Meer |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Und weiter geht die Reise! |
| Erzählform | Er/Sie-Form im Präsens; Geografie fest: links Meer, rechts Berge, Wind nach rechts, Wasser fließt bergab nach links; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). |
| Musik | Sanftes Plätschern, Wind, Regentropfen; am Ende eine leise Spieluhr-Melodie |

### Besetzung

- kind: Pflicht (Avatar B/A)
- Tropfi: Wassertropfen als Begleiter (feste Figur, keine Personalisierung)

### Text-Platzhalter

- `{kind.name}, {kind.spitzname} + Pronomenformen`

### Bild-Platzhalter

- Kleidung nach Avatar

## Seiten

### Seite 1: Tropfi im Meer

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-01-start.svg) | ![Ende](wassertropfen/seite-01-ende.svg) |

- **Hintergrund:** bg_meer_sonne
- **Animation (Start → Ende):** Das Boot schaukelt ein Stück nach rechts, Tropfi wippt auf der Welle, ein Fisch schwimmt unter Wasser nach links.
- **Ton:** Wellenrauschen, Möwen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer_sonne` |  | 0 | – | – |  |  |
| fisch | `fisch` (gespiegelt) |  | 1.2 | x268 y198 s0.75 | x214 y198 s0.75 |  |  |
| tropfi | `tropfen` | `{"ausdruck":"happy"}` | 1.6 | x160 y153 s0.9 | x160 y147 s0.9 |  |  |
| boot | `boot` |  | 1.7 | x78 y152 s1.1 | x96 y152 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x78 y146 s0.24 | x96 y146 s0.24 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} segelt über das große Meer. Da winkt ein kleiner Wassertropfen. „Ich bin Tropfi!“, ruft er. „Heute gehe ich auf Reise!“ | {kind.name} segelt an einem sonnigen Morgen über das weite Meer. Plötzlich winkt ein kleiner Wassertropfen aus den Wellen: „Ich bin Tropfi! Heute gehe ich auf eine große Reise. Kommst du mit?“ |
| wissen | 190, 150, 98 |  | immer, nur 6–8 | – | Das Meer ist salzig. Es ist der größte Wasservorrat der Erde. |

### Seite 2: Die Sonne holt Tropfi nach oben

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-02-start.svg) | ![Ende](wassertropfen/seite-02-ende.svg) |

- **Hintergrund:** bg_meer_sonne
- **Animation (Start → Ende):** Dampfschleier steigen aus dem Meer nach oben. Tropfi wird zu blassem Dampf und steigt in den Himmel (y wird kleiner = nach oben). Das Salz bleibt unten.
- **Ton:** Leises Zischen, hohes Glöckchen beim Aufsteigen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer_sonne` |  | 0 | – | – |  |  |
| salz | `salzkoerner` |  | 1.1 | x222 y200 s1.1 | x222 y200 s1.1 |  |  |
| dampf1 | `wasserdampf` | `{"n":2,"h":46}` | 1.5 | x112 y128 o0.2 | x112 y106 |  |  |
| dampf2 | `wasserdampf` | `{"n":3,"h":50}` | 1.5 | x214 y126 o0.2 | x214 y104 |  |  |
| tropfi_wasser | `tropfen` | `{"ausdruck":"happy"}` | 1.6 | x172 y152 s0.9 | x172 y122 s0.9 o0 |  |  |
| tropfi_dampf | `tropfen` | `{"zustand":"dampf","ausdruck":"wow"}` | 1.7 | x172 y142 s0.9 o0 | x172 y76 s0.9 |  |  |
| boot | `boot` |  | 1.7 | x96 y152 s1.1 | x96 y152 s1.1 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x96 y146 s0.24 | x96 y146 s0.24 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Sonne wärmt das Meer. Tropfi wird ganz leicht und steigt nach oben. Und weiter geht die Reise! | Die Sonne scheint und wärmt das Wasser. Tropfi wird leicht wie ein Hauch und steigt als unsichtbarer Dampf in den Himmel. Das nennt man verdunsten. Das Salz bleibt im Meer. Und weiter geht die Reise! |
| wissen | 190, 150, 98 |  | immer, nur 6–8 | – | Wenn die Sonne das Wasser wärmt, verdunstet es und steigt als Wasserdampf auf. Das Salz bleibt zurück. |

### Seite 3: Wolken entstehen

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-03-start.svg) | ![Ende](wassertropfen/seite-03-ende.svg) |

- **Hintergrund:** bg_wolkenhimmel
- **Animation (Start → Ende):** Tropfi steigt auf (nach oben, y kleiner), wird kalt und wieder zum Tropfen. Viele Tröpfchen sammeln sich, die Wolke wächst.
- **Ton:** Leiser Wind, Glitzern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_wolkenhimmel` |  | 0 | – | – |  |  |
| wolke | `wolke` |  | 1.5 | x205 y100 s0.5 o0.3 | x205 y100 s1.7 |  |  |
| dampf | `wasserdampf` | `{"n":3,"h":34}` | 1.4 | x110 y152 o0.7 | x110 y130 o0.1 |  |  |
| t1 | `tropfen` | `{"gesicht":false}` | 1.7 | x150 y60 s0.26 o0.2 | x190 y88 s0.3 |  |  |
| t2 | `tropfen` | `{"gesicht":false}` | 1.7 | x250 y62 s0.26 o0.2 | x222 y80 s0.3 |  |  |
| t3 | `tropfen` | `{"gesicht":false}` | 1.7 | x285 y110 s0.26 o0.2 | x250 y98 s0.3 |  |  |
| t4 | `tropfen` | `{"gesicht":false}` | 1.7 | x270 y150 s0.26 o0.2 | x236 y112 s0.3 |  |  |
| t5 | `tropfen` | `{"gesicht":false}` | 1.7 | x190 y140 s0.26 o0.2 | x208 y108 s0.3 |  |  |
| t6 | `tropfen` | `{"gesicht":false}` | 1.7 | x130 y96 s0.26 o0.2 | x186 y112 s0.3 |  |  |
| t7 | `tropfen` | `{"gesicht":false}` | 1.7 | x160 y40 s0.26 o0.2 | x214 y90 s0.3 |  |  |
| tropfi_dampf | `tropfen` | `{"zustand":"dampf","ausdruck":"wow"}` | 1.8 | x118 y150 s0.8 | x156 y118 s0.8 o0 |  |  |
| tropfi_kalt | `tropfen` | `{"ausdruck":"kalt"}` | 1.9 | x118 y150 s0.8 o0 | x156 y118 s0.8 |  |  |
| boot | `boot` |  | 1.7 | x62 y196 s0.9 | x62 y196 s0.9 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x62 y190 s0.22 | x62 y190 s0.22 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Oben ist es kalt. Brrr! Tropfi trifft viele andere Tropfen. Zusammen sind sie eine Wolke. Und weiter geht die Reise! | Je höher Tropfi steigt, desto kälter wird es. Der Wasserdampf wird wieder zu winzigen Tröpfchen – das nennt man kondensieren. Tropfi trifft viele andere Tröpfchen. Zusammen bilden sie eine Wolke. Und weiter geht die Reise! |
| wissen | 190, 156, 98 |  | immer, nur 6–8 | – | Oben ist es kalt. Dort wird der Dampf wieder zu winzigen Wassertröpfchen. Viele Tröpfchen zusammen sind eine Wolke. |

### Seite 4: Der Wind trägt die Wolke

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-04-start.svg) | ![Ende](wassertropfen/seite-04-ende.svg) |

- **Hintergrund:** bg_kueste_berge
- **Animation (Start → Ende):** Die Wolke mit Tropfi zieht nach rechts (x wächst) auf die Berge zu, der Wind weht mit ihr nach rechts.
- **Ton:** Wind

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_kueste_berge` |  | 0 | – | – |  |  |
| wolke | `wolke` |  | 1.5 | x64 y100 s1.25 | x178 y100 s1.25 |  |  |
| tropfi | `tropfen` | `{"ausdruck":"happy"}` | 1.6 | x70 y92 s0.55 | x184 y92 s0.55 |  |  |
| wind1 | `wind` |  | 1.6 | x-10 y96 s0.8 | x104 y96 s0.8 |  |  |
| wind2 | `wind` |  | 1.6 | x6 y122 s0.6 | x120 y122 s0.6 |  |  |
| kind | `kind` | `{"arms":"up","expr":"wow"}` | 2.2 | x48 y202 s0.36 | x48 y202 s0.36 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Wind pustet die Wolke weiter. Sie fliegt über das Land, bis zu den hohen Bergen. Und weiter geht die Reise! | Der Wind bläst kräftig und schiebt die Wolke vom Meer weg über das Land. {kind.name} schaut ihr nach. Da vorne ragen die hohen Berge auf, und die Wolke fliegt genau darauf zu. Und weiter geht die Reise! |
| wissen | 190, 152, 98 |  | immer, nur 6–8 | – | Der Wind schiebt die Wolken über das Land. An den Bergen müssen sie höher steigen. |

### Seite 5: Regen und Schnee

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-05-start.svg) | ![Ende](wassertropfen/seite-05-ende.svg) |

- **Hintergrund:** bg_berg_regen
- **Animation (Start → Ende):** Tropfi fällt als Regentropfen nach unten (y wächst), eine Schneeflocke schwebt oben am Berg nach unten und leicht nach rechts (Wind).
- **Ton:** Regenprasseln

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_berg_regen` |  | 0 | – | – |  |  |
| regen | `regenschauer` | `{"w":104,"h":112}` | 1.4 | x150 y204 | x156 y208 |  |  |
| schnee | `schneetreiben` | `{"w":54,"h":36}` | 1.4 | x222 y136 | x228 y140 |  |  |
| wolke | `regenwolke` |  | 1.5 | x168 y74 | x174 y74 |  |  |
| tropfi | `tropfen` | `{"ausdruck":"wow"}` | 1.7 | x114 y104 s0.72 | x114 y176 s0.72 |  |  |
| flocke | `schneeflocke` | `{"gesicht":true}` | 1.7 | x230 y112 s0.8 | x238 y150 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x152 y202 s0.4 | x152 y202 s0.4 | Avatar · kind |  |
| schirm | `schirm` |  | 2.4 | x171 y156 s0.85 | x171 y156 s0.85 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 112 |  | immer | Die Wolke ist voll. Es regnet! Tropfi plumpst nach unten. Ganz oben ist es kalt, dort schneit es. Und weiter geht die Reise! | Am Berg wird die Wolke immer schwerer. Dann fallen die Tropfen als Regen herunter, auch Tropfi. Ganz oben ist es so kalt, dass es schneit. Und weiter geht die Reise! |
| wissen | 12, 150, 86 |  | immer, nur 6–8 | – | Im Gebirge fällt oft Schnee. Jede Schneeflocke hat sechs Arme. |

### Seite 6: Der Bach

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-06-start.svg) | ![Ende](wassertropfen/seite-06-ende.svg) |

- **Hintergrund:** bg_bergbach
- **Animation (Start → Ende):** Tropfi schmilzt vom Schneefeld los und fließt im Bach bergab nach links unten (flip, x sinkt, y wächst).
- **Ton:** Plätschern, Vogelzwitschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_bergbach` |  | 0 | – | – |  |  |
| tropfi_eis | `tropfen` | `{"zustand":"eis","ausdruck":"muede"}` | 1.6 | x236 y84 s0.7 | x246.8 y72.5 s0.7 o0 |  |  |
| tropfi | `tropfen` (gespiegelt) | `{"ausdruck":"happy"}` | 1.7 | x246.8 y72.5 s0.7 o0 | x161.4 y173 s0.7 |  |  |
| kiesel1 | `kiesel` |  | 1.8 | x196 y200 s0.7 | x196 y200 s0.7 |  |  |
| blume | `alpenrose` |  | 1.8 | x92 y196 s0.7 | x92 y196 s0.7 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x232 y202 s0.4 | x232 y202 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Sonne schmilzt den Schnee. Tropfi rutscht in einen Bach und flitzt bergab. Wasser fließt immer nach unten. Und weiter geht die Reise! | Im Frühling schmilzt der Schnee, und das Wasser sammelt sich zu einem Bach. Tropfi sprudelt über Steine und kleine Stufen bergab, denn Wasser fließt immer den Weg nach unten. Und weiter geht die Reise! |
| wissen | 12, 150, 92 |  | immer, nur 6–8 | – | Wasser fließt immer bergab. Schmelzwasser vom Schnee wird zum Bach. |

### Seite 7: Der Fluss und die Stadt

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-07-start.svg) | ![Ende](wassertropfen/seite-07-ende.svg) |

- **Hintergrund:** bg_fluss
- **Animation (Start → Ende):** Tropfi, ein Fisch und eine Ente treiben auf dem Fluss nach links (flussabwärts, flip, x sinkt).
- **Ton:** Ruhiges Fließen, Entengeschnatter

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_fluss` |  | 0 | – | – |  |  |
| fisch | `fisch` (gespiegelt) |  | 1.4 | x170 y188 s0.6 | x120 y188 s0.6 |  |  |
| ente | `ente` (gespiegelt) |  | 1.5 | x244 y158 s0.8 | x190 y158 s0.8 |  |  |
| tropfi | `tropfen` (gespiegelt) | `{"ausdruck":"happy"}` | 1.6 | x224 y178 s0.8 | x150 y180 s0.8 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x283 y206 s0.4 | x283 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Viele Bäche fließen zusammen. Das ist ein Fluss! In der Stadt wird Wasser sauber gemacht. Und weiter geht die Reise! | Der Bach fließt mit vielen anderen Bächen zusammen und wird zu einem breiten Fluss. Fische und Enten sind schon da. Neben der Stadt steht ein Wasserwerk: Dort wird Wasser sauber gemacht, damit es als Trinkwasser aus dem Hahn kommt. Und weiter geht die Reise! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Wasserwerk wird Wasser gereinigt. Es kommt aus dem Grundwasser, aus Quellen oder aus Flüssen. |

### Seite 8: Die Mündung

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-08-start.svg) | ![Ende](wassertropfen/seite-08-ende.svg) |

- **Hintergrund:** bg_muendung
- **Animation (Start → Ende):** Der Fluss fließt nach links ins Meer: Tropfi, ein Segelboot und Möwen bewegen sich nach links (flip).
- **Ton:** Möwen, Wellen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_muendung` |  | 0 | – | – |  |  |
| boot | `boot` (gespiegelt) |  | 1.5 | x186 y164 s0.55 | x128 y146 s0.55 |  |  |
| tropfi | `tropfen` (gespiegelt) | `{"ausdruck":"happy"}` | 1.6 | x234 y160 s0.8 | x70 y168 s0.8 |  |  |
| moewen | `moewen` (gespiegelt) |  | 1.7 | x250 y90 s1.1 | x120 y84 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x285 y206 s0.4 | x285 y206 s0.4 | Avatar · kind |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Der Fluss wird immer breiter. Da ist das Meer! Tropfi fließt hinein. Und weiter geht die Reise! | Der Fluss wird breiter und langsamer. Vor Tropfi liegt das Meer. Die Stelle, an der ein Fluss ins Meer fließt, heißt Mündung. Dort mischt sich das Flusswasser mit dem salzigen Meerwasser. |
| wissen | 196, 58, 92 |  | immer, nur 6–8 | – | Jeder Fluss fließt am Ende ins Meer oder in einen See. |

### Seite 9: Der Kreislauf

| Startbild | Endbild |
|---|---|
| ![Start](wassertropfen/seite-09-start.svg) | ![Ende](wassertropfen/seite-09-ende.svg) |

- **Hintergrund:** bg_meer_sonne
- **Animation (Start → Ende):** Tropfi ist wieder im Meer und hüpft. Die Kreislauf-Tafel blendet ein: Pfeile im Uhrzeigersinn (Meer, Wolke, Berg mit Regen, Fluss).
- **Ton:** Spieluhr-Melodie

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_meer_sonne` |  | 0 | – | – |  |  |
| tropfi | `tropfen` | `{"ausdruck":"happy"}` | 1.6 | x132 y154 | x132 y146 |  |  |
| boot | `boot` |  | 1.7 | x62 y152 s1.1 | x62 y152 s1.1 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x62 y146 s0.24 | x62 y146 s0.24 | Avatar · kind |  |
| tafel | `wasserkreislauf` |  | 1.8 | x224 y152 s0.7 o0 | x224 y152 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 136 |  | immer | Tropfi ist wieder im Meer. Die Reise ist zu Ende – und beginnt gleich von vorn! Das Wasser reist immer im Kreis. | Tropfi ist wieder im Meer, da, wo die Reise angefangen hat. Gleich holt die Sonne ihn wieder nach oben. Das Wasser reist im Kreis: vom Meer in die Wolke, als Regen auf die Berge, durch Bach und Fluss zurück ins Meer. Und die Reise beginnt von vorn! |
| wissen | 12, 160, 104 |  | immer, nur 6–8 | – | Das Wasser auf der Erde wird immer wieder benutzt, schon sehr lange. Dein Trinkwasser war vielleicht schon einmal Meer, Wolke oder Schnee. |
