# Geschichte: Eine Reise durch den Körper

> Automatisch erzeugt aus `prototypes/vorlayout/index.html` (Objekt `STORIES`) mit `node scripts/vorlayout_export.mjs`.
> Nicht von Hand bearbeiten: Änderungen im Vorlayout machen und neu exportieren.
> Bilder: Vorlayout mit Standardwerten (Mia, 5 Jahre, Haustier Bello, Wohnort Kassel). Alle Grafiken sind **Platzhalter** im Stil „Klare Linien“.

## Steckbrief

| Feld | Wert |
|---|---|
| ID | `koerper` |
| Anlass | Lernen: Körper, Organe, Gesundheit |
| Alter | 4–8 Jahre (Textstufen 4–5 und 6–8) |
| Format | A4 quer (297 × 210 mm) |
| Seiten | 9 |
| Textstufen | 4-5, 6-8 |
| Wiedergabe-Modi | wizard, live |
| Refrain | Klein wie ein Reiskorn, auf großer Fahrt – der Körper ist ein Wunderwerk. |
| Erzählform | Er/Sie-Form im Präsens; je Seite eine Kernaussage (Wissenskasten, Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Die Kapsel fährt immer nach rechts. |
| Musik | Sanfte Entdecker-Melodie, später ein ruhiger Herzschlag |

### Besetzung

- kind: Pflicht (Avatar B/A) – sitzt in der Kapsel

### Text-Platzhalter

- `{kind.name}, {kind.er_sie}, {kind.ihn_sie} + Pronomenformen`

### Bild-Platzhalter

- Aussehen des Kindes im Bullauge der Kapsel und in den Außenszenen

## Seiten

### Seite 1: Winzige Kapsel

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-01-start.svg) | ![Ende](koerper/seite-01-ende.svg) |

- **Hintergrund:** bg_zimmer
- **Animation (Start → Ende):** Das Kind schrumpft mit einem Funkeln, läuft nach rechts zur Kapsel und sitzt am Ende im Bullauge; die Kapsel steht auf dem Boden, das große Kind winkt.
- **Ton:** Funkelndes Glöckchen, leises Summen der Kapsel

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_zimmer` |  | 0 | – | – |  |  |
| organe | `koerper_organe` |  | 1 | x268 y204 s0.55 | x268 y204 s0.55 |  |  |
| gross | `grosses_kind` | `{"arms":"wave","expr":"happy"}` | 1.5 | x204 y204 s0.78 | x204 y204 s0.78 |  |  |
| kapsel_leer | `kapsel` | `{"leer":true,"licht":false}` | 2 | x128 y198 s1.2 | x128 y198 s1.2 o0 |  |  |
| kapsel_voll | `kapsel` | `{"licht":false,"expr":"wow"}` | 2 | x128 y198 s1.2 o0 | x128 y198 s1.2 | Avatar · kind (in der Kapsel) |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x50 y206 s0.4 | x137 y176 s0.12 o0 | Avatar · kind |  |
| funkeln1 | `funkeln` |  | 2.4 | x76 y166 s1.2 o0 | x76 y166 s1.2 |  |  |
| funkeln2 | `funkeln` |  | 2.4 | x112 y178 s0.9 o0 | x112 y178 s0.9 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | {kind.name} ist heute Forscher-Kind! Mit einem Funkeln wird {kind.er_sie} klein wie ein Reiskorn und steigt in die Kapsel. Die Reise durch den Körper beginnt! | Heute darf {kind.name} auf eine ganz besondere Reise: Mit einem Funkeln wird {kind.er_sie} klein wie ein Reiskorn! Ein freundliches, großes Kind lässt {kind.ihn_sie} in seinen Körper hinein. In der kleinen Kapsel mit Scheinwerfer und Antrieb geht es los. Klein wie ein Reiskorn, auf großer Fahrt! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Unser Körper besteht aus vielen Teilen, die zusammenarbeiten. Die kleinsten sind so winzig, dass man sie nur mit einem Mikroskop sieht. |

### Seite 2: Zähne und Mund

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-02-start.svg) | ![Ende](koerper/seite-02-ende.svg) |

- **Hintergrund:** bg_mund
- **Animation (Start → Ende):** Die Kapsel fährt von links über die Zunge nach rechts, dem Rachen entgegen; die Schnittzeichnung des Zahns steht rechts.
- **Ton:** Kauen, leises Plätschern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_mund` |  | 0 | – | – |  |  |
| zahn | `zahn` | `{"rahmen":true}` | 1.5 | x256 y176 s0.98 | x256 y176 s0.98 |  |  |
| kapsel | `kapsel` |  | 2.2 | x40 y140 s0.72 | x178 y130 s0.72 | Avatar · kind (in der Kapsel) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Kapsel gleitet in den Mund. Hier kauen die Zähne das Essen klein. Die Zunge schmeckt, ob es süß oder sauer ist. | {kind.name} fährt über die weiche Zunge in den Mund. Die Zähne beißen und kauen das Essen klein. Kinder haben erst 20 Milchzähne, später wachsen die bleibenden Zähne. Die Zunge schmeckt süß, sauer, salzig und bitter. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Erwachsene haben bis zu 32 Zähne. Zahnschmelz ist das Härteste im Körper – trotzdem müssen wir die Zähne putzen. |

### Seite 3: Magen und Darm

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-03-start.svg) | ![Ende](koerper/seite-03-ende.svg) |

- **Hintergrund:** bg_verdauung
- **Animation (Start → Ende):** Die Kapsel rutscht von links durch die Speiseröhre in den Magen und weiter in den Darm nach rechts; bunte Nährstoffe wandern in die Zotten (oben nach oben, unten nach unten) zum Blut.
- **Ton:** Blubbern, Gluckern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_verdauung` |  | 0 | – | – |  |  |
| n1 | `naehrstoff` | `{"f":"#ffd23f"}` | 1.5 | x200 y122 | x200 y100 o0 |  |  |
| n2 | `naehrstoff` | `{"f":"#7ed957"}` | 1.5 | x228 y116 | x228 y94 o0 |  |  |
| n3 | `naehrstoff` | `{"f":"#ff9f1c"}` | 1.5 | x256 y122 | x256 y100 o0 |  |  |
| n4 | `naehrstoff` | `{"f":"#ffd23f"}` | 1.5 | x284 y118 | x284 y96 o0 |  |  |
| n5 | `naehrstoff` | `{"f":"#7ed957"}` | 1.5 | x210 y138 | x210 y158 o0 |  |  |
| n6 | `naehrstoff` | `{"f":"#ff9f1c"}` | 1.5 | x238 y140 | x238 y160 o0 |  |  |
| n7 | `naehrstoff` | `{"f":"#ffd23f"}` | 1.5 | x266 y138 | x266 y158 o0 |  |  |
| kapsel | `kapsel` |  | 2.2 | x36 y128 s0.6 | x222 y137 s0.6 | Avatar · kind (in der Kapsel) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Durch die Speiseröhre rutscht die Kapsel in den Magen. Der Magen knetet das Essen weich. Im Darm geht das Gute ins Blut. | Durch die Speiseröhre rutscht die Kapsel in den Magen. Der Magen ist ein kräftiger Muskelsack: Er knetet das Essen und weicht es mit Magensäure auf. Dann geht es in den Darm. Dort wandern die Nährstoffe, das Gute aus dem Essen, ins Blut. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Im Darm gehen die Nährstoffe ins Blut. So bekommt der ganze Körper Kraft und Energie. |

### Seite 4: Das Herz pumpt

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-04-start.svg) | ![Ende](koerper/seite-04-ende.svg) |

- **Hintergrund:** bg_herz
- **Animation (Start → Ende):** Die Kapsel fährt mit roten Blutzellen von links durch die Herzkammer und die Herzklappe nach rechts; das Herz pulsiert.
- **Ton:** Bum-bum, Bum-bum (Herzschlag)

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_herz` |  | 0 | – | – |  |  |
| z1 | `blutzelle` |  | 1.5 | x20 y84 s0.7 | x150 y84 s0.7 |  |  |
| z2 | `blutzelle` |  | 1.5 | x-10 y136 s0.7 | x120 y136 s0.7 |  |  |
| z3 | `blutzelle` | `{"typ":"weiss"}` | 1.5 | x70 y150 s0.8 | x200 y116 s0.8 |  |  |
| z4 | `blutzelle` |  | 1.5 | x100 y100 s0.6 | x226 y108 s0.6 |  |  |
| z5 | `blutzelle` |  | 1.5 | x150 y150 s0.7 | x236 y122 s0.7 |  |  |
| z6 | `blutzelle` |  | 1.5 | x215 y112 s0.55 | x280 y112 s0.55 |  |  |
| herz | `herz_organ` | `{"rahmen":true}` | 1.6 | x260 y198 s0.72 | x260 y198 s0.72 |  |  |
| kapsel | `kapsel` |  | 2.2 | x40 y124 s0.5 | x240 y122 s0.5 | Avatar · kind (in der Kapsel) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Bum-bum, bum-bum! Das ist das Herz. Es pumpt das Blut durch den ganzen Körper. Die roten Blutkörperchen tragen Sauerstoff. | Bum-bum, bum-bum! {kind.name} spürt, wie das Herz schlägt. Es ist ein starker Muskel und nur so groß wie eine Faust. Die roten Blutkörperchen sind wie kleine Lastwagen und tragen Sauerstoff durch den Körper. Die weiße Zelle hilft, uns gesund zu halten. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Das Herz schlägt Tag und Nacht, ungefähr 100 000 Mal an einem Tag, und pumpt das Blut durch den ganzen Körper. |

### Seite 5: Die Lunge atmet

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-05-start.svg) | ![Ende](koerper/seite-05-ende.svg) |

- **Hintergrund:** bg_lunge
- **Animation (Start → Ende):** Die Kapsel fährt von links durch den Luftweg bis in das große Lungenbläschen (nach rechts). Sauerstoff (blau) geht zur Bläschenwand, Kohlendioxid (grau) kommt von der Wand zurück; die Lunge unten links atmet.
- **Ton:** Ein-aus-Atmen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_lunge` |  | 0 | – | – |  |  |
| lunge | `lunge` | `{"rahmen":true}` | 1.6 | x42 y205 s0.52 | x42 y205 s0.52 |  |  |
| o1 | `luftteilchen` |  | 1.8 | x196 y100 s0.8 | x232 y156 s0.8 o0.9 |  |  |
| o2 | `luftteilchen` |  | 1.8 | x178 y124 s0.8 | x222 y176 s0.8 o0.9 |  |  |
| o3 | `luftteilchen` |  | 1.8 | x214 y112 s0.8 | x262 y150 s0.8 o0.9 |  |  |
| c1 | `luftteilchen` | `{"art":"kohlendioxid"}` | 1.8 | x254 y140 s0.8 o0.9 | x196 y96 s0.8 |  |  |
| c2 | `luftteilchen` | `{"art":"kohlendioxid"}` | 1.8 | x236 y168 s0.8 o0.9 | x176 y120 s0.8 |  |  |
| kapsel | `kapsel` |  | 2.2 | x40 y134 s0.58 | x170 y134 s0.58 | Avatar · kind (in der Kapsel) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Kapsel fährt in die Lunge. Wir atmen Luft ein. Der Sauerstoff geht ins Blut. Beim Ausatmen geht das Kohlendioxid hinaus. | Ein, aus, ein, aus: {kind.name} fährt durch einen Ast der Lunge, der sich verzweigt wie ein umgedrehter Baum. Am Ende sitzen kleine Bläschen wie Weintrauben. Beim Einatmen geht Sauerstoff (blau) ins Blut, beim Ausatmen verlässt Kohlendioxid (grau) den Körper. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Wir haben zwei Lungenflügel. Sie nehmen Sauerstoff aus der Luft auf und geben Kohlendioxid wieder ab. |

### Seite 6: Das Gehirn

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-06-start.svg) | ![Ende](koerper/seite-06-ende.svg) |

- **Hintergrund:** bg_gehirn
- **Animation (Start → Ende):** Die Kapsel fährt zwischen den Nervenzellen nach rechts; Blitze laufen auf dem Nervenkabel unten nach rechts.
- **Ton:** Funkelndes Knistern

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_gehirn` |  | 0 | – | – |  |  |
| gehirn | `gehirn` | `{"rahmen":true}` | 1.6 | x252 y116 s0.58 | x252 y116 s0.58 |  |  |
| b1 | `nerven_blitz` |  | 1.8 | x-10 y172 s0.7 | x140 y174 s0.7 |  |  |
| b2 | `nerven_blitz` |  | 1.8 | x90 y176 s0.7 | x240 y170 s0.7 |  |  |
| b3 | `nerven_blitz` |  | 1.8 | x160 y176 s0.7 | x300 y170 s0.7 |  |  |
| kapsel | `kapsel` |  | 2.2 | x40 y112 s0.6 | x190 y122 s0.6 | Avatar · kind (in der Kapsel) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Jetzt funkelt es überall! Im Gehirn flitzen Blitze durch die Nerven. Das Gehirn ist die Schaltzentrale. Es steuert alles. | Im Gehirn funkelt und blitzt es überall. Es ist die Schaltzentrale des Körpers: Hier denkt, fühlt und lernt {kind.name}. Nervenzellen schicken sich Signale zu, so wie Nachrichten durch ein Kabel. So weiß der Körper, was er tun soll. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Das Gehirn hat viele Milliarden Nervenzellen. Nerven leiten Signale sehr schnell durch den ganzen Körper. |

### Seite 7: Knochen und Muskeln

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-07-start.svg) | ![Ende](koerper/seite-07-ende.svg) |

- **Hintergrund:** bg_muskel
- **Animation (Start → Ende):** Die Kapsel fährt zwischen den Muskelfasern nach rechts; der Arm im Rundbild beugt sich (Überblendung von gestreckt zu gebeugt).
- **Ton:** Leises Knacken, Muskel-Spannen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_muskel` |  | 0 | – | – |  |  |
| skelett | `skelett` |  | 1.4 | x262 y208 s0.72 | x262 y208 s0.72 |  |  |
| arm_gestreckt | `muskel_arm` | `{"rahmen":true}` | 1.6 | x244 y106 s0.6 | x244 y106 s0.6 o0 |  |  |
| arm_gebeugt | `muskel_arm` | `{"rahmen":true,"gebeugt":true}` | 1.6 | x244 y106 s0.6 o0 | x244 y106 s0.6 |  |  |
| kapsel | `kapsel` |  | 2.2 | x40 y132 s0.55 | x176 y132 s0.55 | Avatar · kind (in der Kapsel) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Muskeln und Knochen halten uns in Form. Die Knochen sind das Gerüst. Ein Muskel zieht am Knochen, und schon beugt sich der Arm. | Das Skelett ist das Gerüst des Körpers: Die Knochen stützen und schützen. An den Gelenken, zum Beispiel am Ellbogen, kann man sie bewegen. Dazu zieht ein Muskel am Knochen. Er kann nur ziehen, nicht schieben. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Erwachsene haben 206 Knochen, Kinder noch mehr, denn einige wachsen erst später zusammen. Der Körper hat mehr als 600 Muskeln. |

### Seite 8: Haut und Sinne

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-08-start.svg) | ![Ende](koerper/seite-08-ende.svg) |

- **Hintergrund:** bg_sinne
- **Animation (Start → Ende):** Die Kapsel fährt in der Haut nach rechts; die fünf Sinneszeichen erscheinen und wachsen leicht.
- **Ton:** Sanfte Glöckchen

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_sinne` |  | 0 | – | – |  |  |
| auge | `auge_gross` |  | 1.5 | x40 y117 s0.68 o0.4 | x40 y117 s0.78 |  |  |
| ohr | `ohr_gross` |  | 1.5 | x95 y117 s0.68 o0.4 | x95 y117 s0.78 |  |  |
| nase | `nase_gross` |  | 1.5 | x150 y117 s0.68 o0.4 | x150 y117 s0.78 |  |  |
| zunge | `zunge_gross` |  | 1.5 | x205 y117 s0.68 o0.4 | x205 y117 s0.78 |  |  |
| hand | `hand_gross` |  | 1.5 | x260 y117 s0.68 o0.4 | x260 y117 s0.78 |  |  |
| kapsel | `kapsel` | `{"expr":"wow"}` | 2.2 | x40 y183 s0.55 | x176 y183 s0.55 | Avatar · kind (in der Kapsel) |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Mit den Sinnen entdecken wir die Welt: sehen, hören, riechen, schmecken, fühlen. Die Haut spürt Wärme und Kälte. | Die Kapsel fährt nun durch die Haut. {kind.name} entdeckt die fünf Sinne: Mit den Augen sehen wir, mit den Ohren hören wir, mit der Nase riechen wir und mit der Zunge schmecken wir. Mit der Haut fühlen wir, ob etwas warm, kalt, weich oder piksig ist. |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Die Haut ist das größte Organ des Körpers. Sie schützt uns und fühlt, was uns berührt. |

### Seite 9: Aussteigen und gesund bleiben

| Startbild | Endbild |
|---|---|
| ![Start](koerper/seite-09-start.svg) | ![Ende](koerper/seite-09-ende.svg) |

- **Hintergrund:** bg_park
- **Animation (Start → Ende):** Das Kind steigt aus der Kapsel (Überblendung), wird wieder groß und geht nach rechts; der Ball rollt nach rechts zum großen Kind.
- **Ton:** Funkeln, fröhliche Vögel

**Objekte** (Ebene: kleiner = weiter hinten; Koordinaten in mm auf A4 quer, Ursprung oben links; Objekt-Ursprung = Fußpunkt)

| ID | Katalog-Element | Parameter | Ebene | Start | Ende | Platzhalter | Bedingung |
|---|---|---|---|---|---|---|---|
| hintergrund | `bg_park` |  | 0 | – | – |  |  |
| decke | `picknickdecke` |  | 1 | x172 y150 s0.62 | x172 y150 s0.62 |  |  |
| apfel | `apfel` |  | 1.2 | x160 y148 s0.62 | x160 y148 s0.62 |  |  |
| buerste | `zahnbuerste` |  | 1.2 | x188 y148 s0.6 | x188 y148 s0.6 |  |  |
| gross | `grosses_kind` | `{"arms":"up","expr":"happy"}` | 1.5 | x246 y204 s0.8 | x246 y204 s0.8 |  |  |
| ball | `ball` |  | 1.8 | x140 y203 s0.55 | x196 y203 s0.55 |  |  |
| kapsel_voll | `kapsel` | `{"licht":false}` | 2 | x48 y200 | x48 y200 o0 | Avatar · kind (in der Kapsel) |  |
| kapsel_leer | `kapsel` | `{"leer":true,"licht":false}` | 2 | x48 y200 o0 | x48 y200 |  |  |
| kind | `kind` | `{"arms":"wave","expr":"happy"}` | 2.2 | x56 y200 s0.16 o0 | x116 y204 s0.4 | Avatar · kind |  |
| funkeln | `funkeln` |  | 2.4 | x70 y150 s1.1 | x70 y150 s1.1 o0 |  |  |

**Texte**

| Typ | Position (x, y, Breite[, Höhe]) | Sprecher / Zeiger | Sichtbar | Text 4–5 | Text 6–8 |
|---|---|---|---|---|---|
| erzaehl | 12, 12, 140 |  | immer | Die Reise ist zu Ende! {kind.name} wird wieder groß und winkt. Dem Körper tut gut: Bewegung, Schlaf, Obst und Zähneputzen. | Die Reise ist zu Ende. Mit einem Funkeln steigt {kind.name} aus und ist wieder so groß wie vorher. Der Körper ist ein echtes Wunderwerk, und man kann ihm Gutes tun: viel bewegen, genug schlafen, Obst und Gemüse essen und die Zähne putzen. Klein wie ein Reiskorn, auf großer Fahrt! |
| wissen | 196, 12, 92 |  | immer, nur 6–8 | – | Schulkinder brauchen etwa 9 bis 11 Stunden Schlaf. Bewegung, Obst, Gemüse und Zähneputzen halten den Körper gesund. |
