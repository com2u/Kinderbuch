# 05 · wassertropfen – Die Reise eines Wassertropfens

**Alter:** 4–8 Jahre (Textstufen 4–5 und 6–8) · **Format:** A4 quer · **Seiten:** 9 · **Kernthema:** Wasserkreislauf

## Lernziele
Nach der Geschichte wissen die Kinder:
1. Die Sonne wärmt das Meer; Wasser **verdunstet** und steigt als unsichtbarer **Wasserdampf** nach oben. Das Salz bleibt im Meer zurück.
2. In der Höhe ist es kalt: Der Dampf wird wieder zu winzigen Wassertröpfchen. So entsteht eine **Wolke** (Fachwort: kondensieren, in Stufe 6–8 erklärt).
3. Der **Wind** schiebt die Wolken weiter, auch über Land und Berge.
4. Wenn die Tröpfchen zu schwer werden, fallen sie als **Regen**; wo es sehr kalt ist, als **Schnee**.
5. Schnee schmilzt, Wasser sammelt sich zu **Bach** und **Fluss**; Wasser fließt immer **bergab**.
6. Menschen nutzen Flusswasser/Grundwasser; im **Wasserwerk** wird Trinkwasser sauber gemacht.
7. Der Fluss mündet ins **Meer** – und der **Kreislauf** beginnt von vorn. Das Wasser auf der Erde wird immer wieder benutzt, seit sehr langer Zeit.

## Rahmenhandlung
{kind.name} sitzt im Segelboot im Meer und trifft **Tropfi**, einen freundlichen Wassertropfen (Augen, Lächeln, keine Schrift). Tropfi erzählt, dass es heute auf eine große Reise geht – und {kind.name} darf zuschauen und begleiten (im Boot, an Land, am Ufer). {kind.name} reist nicht als Tropfen; Tropfi ist der Held, {kind.name} Beobachter:in und Entdecker:in.

**Refrain:** „Und weiter geht die Reise!“ (am Ende der Seiten 2–8, im Text; auf Seite 9: „Und die Reise beginnt von vorn!“)

## Richtungsregeln (verbindlich für diese Geschichte)
- **Geografie fest:** links liegt das **Meer**, rechts liegen die **Berge**. Wind und Wolkenzug gehen **nach rechts** (zum Berg).
- **Alles Wasser fließt bergab**: Bach und Fluss fließen vom Berg (rechts oben) nach **links unten** zum Meer → alle Dinge, die mit dem Wasser fahren/treiben (Tropfi, Fisch, Ente, Boot), erhalten **`flip:true`** und bewegen sich mit sinkendem x.
- Verdunstung/Dampf: y sinkt (nach oben). Regen/Schnee: y wächst (nach unten).
- Tropfi schaut immer in Bewegungsrichtung (Symbol nach rechts gezeichnet → nach links mit flip). Beim Aufsteigen und Fallen (senkrecht) bleibt Tropfi unverändert (blickt nach vorn).
- Das Kind ist frontal gezeichnet und steht fest am Ufer/auf dem Boot; es wird nie gespiegelt bewegt.

## Seitenplan
Texte: Er/Sie-Form Präsens; Stufe 4–5 = 2–3 kurze Sätze, Stufe 6–8 = 3–5 Sätze + Wissenskasten.

### 1 · Tropfi im Meer (`w1`)
- **Szene:** Morgen auf dem offenen Meer (`bg_meer_sonne`): große freundliche Sonne mit Strahlen, glitzernde Spur auf dem Wasser. {kind.name} im Segelboot (`boot`, steht, winkt). Tropfi schaukelt auf einer Welle (`tropfen`, Gesicht froh), ein Fisch schwimmt vorbei.
- **Bewegung:** Tropfi wippt leicht (y 146 → 141), Boot schaukelt ein wenig nach rechts (86 → 92; Boot zeigt nach rechts, kein flip), Fisch schwimmt **nach links** (flip, x 250 → 200 – der Fisch schaut nach links, schwimmt nach links).
- **Wissen:** Das Meer ist salzig. Das Wasser im Meer ist der größte Wasservorrat der Erde.
- **Text 4–5:** „{kind.name} segelt über das große Meer. Da winkt ein kleiner Wassertropfen. ‚Ich bin Tropfi!‘, ruft er. ‚Heute gehe ich auf Reise!‘“
- **Text 6–8:** „{kind.name} segelt an einem sonnigen Morgen über das weite Meer. Plötzlich winkt ein kleiner Wassertropfen aus den Wellen: ‚Ich bin Tropfi! Heute gehe ich auf eine große Reise. Kommst du mit?‘“

### 2 · Die Sonne holt Tropfi nach oben (`w2`)
- **Szene:** gleiche Meeresbucht, die Sonne scheint kräftig. Aus dem Wasser steigen helle, durchsichtige **Dampfschleier** (`wasserdampf`) auf. Tropfi verwandelt sich: blauer Tropfen blendet aus, ein blasser Dampf-Tropfi blendet ein und steigt (wow-Gesicht). Am Meeresboden/auf der Wasseroberfläche bleiben **Salzkörner** (`salzkoerner`) zurück.
- **Bewegung:** Dampf steigt: y 120 → 96 und wird deutlicher (o .2 → .85). Tropfi (Wasser) y 142 → 112 (blendet aus), Tropfi (Dampf) y 128 → 70 (blendet ein). Alles **aufwärts**.
- **Wissen:** Wenn die Sonne das Wasser wärmt, verdunstet es: Es wird zu unsichtbarem Wasserdampf und steigt auf. Das Salz bleibt im Meer.
- **Text 4–5:** „Die Sonne wärmt das Meer. Tropfi wird ganz leicht und steigt nach oben. Und weiter geht die Reise!“
- **Text 6–8:** „Die Sonne scheint und wärmt das Wasser. Tropfi wird leicht wie ein Hauch und steigt als unsichtbarer Dampf in den Himmel. Das nennt man verdunsten. Das Salz bleibt unten im Meer. Und weiter geht die Reise!“

### 3 · Wolken entstehen (`w3`)
- **Szene:** hoher Himmel (`bg_wolkenhimmel`), unten ein Streifen Meer mit Boot und {kind.name}, das hinaufschaut. Es wird kalt: Tropfi zittert (Gesicht „kalt“), wird wieder blau; viele kleine Tröpfchen (`tropfen` ohne Gesicht) sammeln sich und bilden eine **Wolke**.
- **Bewegung:** Wolke wächst (s .5 → 1.6, o .3 → 1); Tröpfchen steigen und rücken zur Wolke; Tropfi (Dampf) blendet aus, Tropfi (Wasser) ein; alles aufwärts.
- **Wissen:** Oben ist es kalt. Dort wird der Wasserdampf wieder zu winzigen Wassertröpfchen. Viele Tröpfchen zusammen sind eine Wolke.
- **Text 4–5:** „Oben ist es kalt. Brrr! Tropfi trifft viele andere Tropfen. Zusammen sind sie eine Wolke. Und weiter geht die Reise!“
- **Text 6–8:** „Je höher Tropfi steigt, desto kälter wird es. Der Wasserdampf wird wieder zu winzigen Tröpfchen – das nennt man kondensieren. Tropfi trifft Millionen andere Tröpfchen. Zusammen bilden sie eine Wolke. Und weiter geht die Reise!“

### 4 · Der Wind trägt die Wolke (`w4`)
- **Szene:** Küste mit Strand und Wiese (`bg_kueste_berge`): links die Bucht (Meer), rechts hohe Berge mit Schneegipfel. Die Wolke mit Tropfi obendrauf zieht **nach rechts** zum Berg; Windlinien (`wind`) wehen hinter ihr her. {kind.name} steht auf der Wiese, zeigt nach oben.
- **Bewegung:** Wolke x 60 → 170 (nach rechts, kein flip), Wind x 28 → 138 (Wind weht nach rechts, kein flip), Tropfi auf der Wolke mit derselben Bewegung (kein flip, Blick nach rechts).
- **Wissen:** Der Wind schiebt die Wolken über das Land. Wenn eine Wolke an einen Berg stößt, muss sie höher steigen.
- **Text 4–5:** „Der Wind pustet die Wolke weiter. Sie fliegt über das Land, bis zu den hohen Bergen. Und weiter geht die Reise!“
- **Text 6–8:** „Der Wind bläst kräftig und schiebt die Wolke vom Meer weg über das Land. {kind.name} schaut ihr nach. Da vorne ragen die hohen Berge auf, die Wolke fliegt genau darauf zu. Und weiter geht die Reise!“

### 5 · Regen und Schnee (`w5`)
- **Szene:** Großer Berg (`bg_berg_regen`) mit grauem Himmel. Die dunkle Regenwolke hängt am Berg. Links (unten) fällt **Regen** (`regenschauer`), rechts oben fällt **Schnee** (`schneetreiben`). Tropfi fällt als Regentropfen nach unten; {kind.name} steht mit Schirm auf der Wiese. Eine Schneeflocke (`schneeflocke` mit Gesicht) landet oben auf dem Schnee.
- **Bewegung:** Tropfi y 70 → 150 (nach unten), Schneeflocke y 52 → 86 (nach unten, leicht nach rechts wegen Wind), Wolke bleibt (x 118 → 124).
- **Wissen:** Wenn die Tröpfchen in der Wolke zu schwer werden, fallen sie als Regen. Im kalten Gebirge gefrieren sie zu Schneeflocken. Jede Schneeflocke hat sechs Arme.
- **Text 4–5:** „Die Wolke ist voll. Es regnet! Tropfi plumpst nach unten. Oben auf dem Berg ist es kalt, dort schneit es. Und weiter geht die Reise!“
- **Text 6–8:** „Am Berg wird die Wolke immer schwerer. Dann fallen die Tropfen als Regen herunter, auch Tropfi. Ganz oben ist es so kalt, dass es schneit. Und weiter geht die Reise!“

### 6 · Der Bach (`w6`)
- **Szene:** Bergwiese (`bg_bergbach`): oben rechts liegt ein Schneefeld, das in der Sonne schmilzt. Ein Bach läuft in Kurven **nach links unten** ins Tal, Kiesel liegen im Bachbett, Wasserfall-Stufen. Tropfi (zuerst als Eiskristall-Tropfen, dann Wasser) schwimmt im Bach. {kind.name} steht am Ufer und winkt.
- **Bewegung:** Tropfi (Eis) schmilzt am Schneefeld (blendet aus), Tropfi (Wasser) fließt von (246,70) nach (150,172) – **bergab nach links, flip:true**. Auch ein Blatt treibt nach links (flip).
- **Wissen:** Wasser fließt immer bergab. Schnee schmilzt und das Wasser läuft als Bach ins Tal.
- **Text 4–5:** „Die Sonne schmilzt den Schnee. Tropfi rutscht in einen Bach und flitzt bergab. Wasser fließt immer nach unten. Und weiter geht die Reise!“
- **Text 6–8:** „Im Frühling schmilzt der Schnee und das Wasser sammelt sich zu einem Bach. Tropfi sprudelt über Steine und Stufen bergab, denn Wasser fließt immer den Weg nach unten. Und weiter geht die Reise!“

### 7 · Der Fluss und die Stadt (`w7`)
- **Szene:** breiter Fluss (`bg_fluss`), der von rechts (Berge) nach links fließt. Am linken Ufer eine Stadt mit Häusern und Wasserturm, daneben das **Wasserwerk** (`wasserwerk`) mit Becken, Rohren und Gebäude. Tropfi, ein Fisch und eine Ente treiben/schwimmen flussabwärts (nach links, flip). {kind.name} steht am rechten Ufer.
- **Bewegung:** Tropfi x 262 → 160, Fisch x 232 → 170, Ente x 208 → 150, alle flip:true.
- **Wissen:** Viele Bäche werden zu einem Fluss. Im Wasserwerk wird Wasser sauber gemacht, damit wir es trinken können. Manche Wasserwerke holen es aus dem Fluss, viele aus dem Grundwasser.
- **Text 4–5:** „Viele Bäche fließen zusammen. Das ist ein Fluss! Er ist breit und ruhig. In der Stadt wird Wasser sauber gemacht. Und weiter geht die Reise!“
- **Text 6–8:** „Der Bach fließt mit vielen anderen Bächen zusammen und wird zu einem breiten Fluss. Fische schwimmen mit Tropfi, eine Ente paddelt vorbei. Neben der Stadt steht ein Wasserwerk: Dort wird Wasser gereinigt, damit es als Trinkwasser aus dem Hahn kommt. Und weiter geht die Reise!“

### 8 · Die Mündung (`w8`)
- **Szene:** Der Fluss wird breiter (`bg_muendung`) und fließt links ins Meer. Flaches Land, Schilf, Möwen. Ein Segelboot fährt vom Fluss aufs Meer. Tropfi treibt nach links, dem Meer entgegen. {kind.name} steht am Ufer rechts.
- **Bewegung:** Tropfi x 250 → 90 (flip), Segelboot x 220 → 130 (flip, fährt nach links aufs Meer), Möwen fliegen nach links (flip, x 250 → 120).
- **Wissen:** Am Ende fließt jeder Fluss ins Meer. Dort mischt sich das Süßwasser mit dem Salzwasser.
- **Text 4–5:** „Der Fluss wird immer breiter. Da ist das Meer! Tropfi fließt hinein. Und weiter geht die Reise!“
- **Text 6–8:** „Der Fluss wird breiter und langsamer. Vor Tropfi liegt das Meer. Dort, wo der Fluss ins Meer fließt, nennt man das Mündung. Hier mischt sich das Süßwasser mit dem salzigen Meerwasser.“

### 9 · Der Kreislauf (`w9`)
- **Szene:** wieder das Meer mit der Sonne (`bg_meer_sonne`). Tropfi und {kind.name} im Boot. Rechts oben erscheint eine runde Tafel (`wasserkreislauf`) mit dem Kreis: Meer → Wolke → Regen am Berg → Fluss → Meer (Pfeile im Uhrzeigersinn).
- **Bewegung:** Tafel blendet ein (o 0 → 1, s .7 → 1), Tropfi hüpft (y 148 → 142).
- **Wissen:** Das ist der Wasserkreislauf. Das Wasser auf der Erde wird immer wieder benutzt – schon seit sehr, sehr langer Zeit. Das Wasser aus deinem Glas war vielleicht schon einmal Meer, Wolke oder Schnee.
- **Text 4–5:** „Tropfi ist wieder im Meer. Die Reise ist zu Ende – und beginnt gleich von vorn! Das Wasser reist immer im Kreis.“
- **Text 6–8:** „Tropfi ist wieder im Meer, da, wo die Reise angefangen hat. Gleich holt die Sonne ihn wieder nach oben. Das Wasser reist im Kreis: vom Meer in die Wolke, als Regen auf die Berge, durch Bach und Fluss zurück ins Meer. Und die Reise beginnt von vorn!“

## Grafikliste (neue Symbole, alle nach rechts gezeichnet)
| Symbol | Besitzer | Merkmale |
|---|---|---|
| `tropfen` (Tropfi) | wassertropfen | Klassische Tropfenform (Spitze oben, runder Bauch), hellblau, Glanzlicht, Schattenseite. Parameter: `gesicht` (true/false), `ausdruck` (`happy`, `wow`, `kalt`, `muede`), `zustand` (`wasser` blau, `dampf` blass-durchscheinend mit Schleierrand, `eis` mit Kristallflächen). Ohne Gesicht = Einzeltröpfchen. Größe über `s`. |
| `schneeflocke` | wassertropfen | Sechsarmiger Kristall mit Seitenästchen, weiß-hellblau; Parameter `gesicht`. |
| `wasserdampf` | wassertropfen | Mehrere aufsteigende, wellige, durchscheinende Schleier; Parameter `n`, `h`. Aufsteigend nach oben. |
| `salzkoerner` | wassertropfen | Kleine weiße Würfel (Salzkristalle) in einem Häufchen. |
| `kiesel` | wassertropfen | Gruppe glatter, runder Steine in Grau-, Braun- und Beigetönen mit Glanz. |
| `fluss` | wassertropfen | Flussabschnitt waagerecht: Parameter `l` (Länge), `w` (Breite), `ufer`; Wasser mit Strömungsstreifen (Spitze in Fließrichtung = rechts), Schaum am Rand, Uferstreifen. Für Fließrichtung nach links in Hintergründen gespiegelt. |
| `wasserwerk` | wassertropfen | Hauptgebäude mit Satteldach und kleinem Turm, zwei runde Becken (Klärbecken) mit blauer Oberfläche, Rohre, Einlaufrohr zum Fluss, Schornstein-ähnlicher Filterturm. |
| `regenschauer` | wassertropfen | Begrenzter Regenbereich (Parameter `w`,`h`), schräg nach rechts unten fallende Striche. |
| `schneetreiben` | wassertropfen | Begrenzter Schneefall (Parameter `w`,`h`). |
| `wasserkreislauf` | wassertropfen | Runde Tafel mit Kreis aus vier Bildchen (Meer+Sonne, Wolke, Berg mit Regen, Fluss) und vier Pfeilen im Uhrzeigersinn. |
| `bg_meer_sonne` | wassertropfen | Meer, große Sonne mit Strahlen, Glitzerspur. |
| `bg_wolkenhimmel` | wassertropfen | Hoher Himmel, unten Meeresstreifen. |
| `bg_kueste_berge` | wassertropfen | Links Meeresbucht, Mitte Hügel, rechts hohe Berge. |
| `bg_berg_regen` | wassertropfen | Großer Berg mit Schneekappe, Wald, grauer Himmel. |
| `bg_bergbach` | wassertropfen | Bergwiese, Schneefeld oben rechts, Bach schräg nach links unten. |
| `bg_fluss` | wassertropfen | Fluss von rechts nach links, links Stadt am Ufer, rechts Hügel. |
| `bg_muendung` | wassertropfen | Fluss wird nach links breiter, mündet ins Meer, Schilf. |

**Wiederverwendet:** `kind`, `boot`, `fisch`, `ente`, `moewen`, `wolke`, `regenwolke`, `wind`, `schirm`, `haus`, `wasserturm`, `tanne`, `baum`.

## Sachprüfung / offene Punkte
- Verdunstung: Dampf ist unsichtbar → in der Grafik als blasse Schleier zur Veranschaulichung. Im Text „unsichtbar“.
- Salz bleibt beim Verdunsten zurück: richtig (Meersalz bleibt im Wasser).
- Schneeflocken haben sechs Arme: richtig.
- Wasserwerke: Quellen sind Grundwasser, Quellwasser, Flusswasser/Seewasser – daher „manche … viele …“.
- „Seit sehr langer Zeit“ statt Zahlenangabe; keine Behauptung über Dinosaurier.
- Kreislauf-Pfeile im Uhrzeigersinn: Meer (links unten) → Wolke (oben) → Berg/Regen (rechts) → Fluss (unten) → Meer.

## Umsetzungsstand (30.12.2026)
- Alle 9 Seiten und alle neuen Symbole sind im Arbeits-Vorlayout umgesetzt und im Start- und Endbild geprüft (Stufe 4–5 und 6–8). Genaue Positionen und Bewegungen stehen in der Story-Datei (`wassertropfen.story.js`); sie weichen in Details von den Entwurfswerten oben ab (z. B. Tropfi bei Seite 2 auf x 172, Kind auf Seite 7/8 rechts außen).
- Zusätzlich verwendet: `alpenrose` (Seite 6). Wie geplant fließen Tropfi, Fisch, Ente, Boot und Möwen auf den Seiten 6–8 nach links (flip, x sinkt); Dampf und Tropfi steigen auf Seite 2/3 (y sinkt); Regen und Schnee fallen auf Seite 5 (y wächst).
- Bekannte Mängel: Dampfschleier sind absichtlich sehr blass; der Fluss (`fluss`) zeigt die Fließrichtung nur über Tropfi/Fisch/Ente (keine Pfeile).
