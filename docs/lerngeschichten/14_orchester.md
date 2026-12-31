# 14 · orchester – „Wie klingt ein Orchester?“

**Alter:** 4–8 Jahre (Textstufen 4–5 und 6–8) · **Format:** A4 quer · **Seiten:** 9 · **Besetzung:** `kind` (Entdecker:in)
**Refrain:** „Alle hören auf den Dirigenten – und dann klingt es!“

## Lernziele
1. Ein Orchester ist eine große Gruppe von Musikern, die gemeinsam ein Stück spielt; ein Dirigent zeigt ihnen, wann und wie sie spielen.
2. Die vier Instrumentenfamilien: Streicher, Holzbläser, Blechbläser, Schlagwerk – und woran man sie erkennt (Saiten, Rohrblatt/Luftstrahl, summende Lippen, Schlagen).
3. Ein Ton entsteht durch **Schwingung** (Saite, Luftsäule, Fell). Schall breitet sich als unsichtbare Welle in der Luft aus und erreicht das Ohr.
4. Hohe Töne = schnelle Schwingung (meist kleine Instrumente); tiefe Töne = langsame Schwingung (meist große Instrumente).
5. Zusammenspiel: Jede Gruppe hat ihre Aufgabe; der Applaus ist der Dank an alle.

## Rahmenhandlung
{kind.name} darf vor dem Konzert in den großen Konzertsaal schauen. Die Bühne ist noch leer – nur Stühle und Notenständer. Dann kommen die Musiker, der Dirigent hebt den Taktstock, und {kind.name} lernt Gruppe für Gruppe kennen, wie ein Orchester klingt: erst die Streicher, dann Holz, Blech, Schlagwerk. Danach schaut {kind.er_sie} dem Schall beim Schwingen zu („Zauberlupe“), vergleicht kleine und große Instrumente und klatscht am Ende mit dem Publikum.

## Gemeinsame Gestaltung
- Bühnenseiten: Dirigent links vorn auf dem Podest (Profil, blickt nach **rechts**, ohne flip); Musiker rechts von ihm schauen zu ihm nach **links → `flip:true`**. Auf den Detailseiten (3–8) schauen die Musiker nach rechts (ohne flip) zu den großen Instrumenten bzw. zum Kind.
- **Maßstab:** Alle Instrumente sind in Zentimeter gezeichnet (1 Einheit = 1 cm, Mensch = 170). Dadurch stimmen die Größenverhältnisse (Piccolo 32 cm, Geige 60 cm, Cello 125 cm, Kontrabass 180 cm, Tuba ≈ 100 cm).
- Kein Text und keine Notenschrift im Bild. Notenständer zeigen nur abstrakte graue Linien. Einzelne Notenzeichen (Viertel-, Achtelnote als Formen) schweben als Zeichen für „Musik“.
- Animation sparsam: Taktstock schwingt, Bogen streicht, Saite schwingt, Schallwellen laufen nach rechts vom Instrument weg.

## Seiten

### o1 · Der Konzertsaal  (`bg_konzertsaal`)
- **Szene:** Großer Saal: roter Vorhang, Orgelpfeifen an der Rückwand, Holzbühne, Publikumssitze vorn. Auf der Bühne zwei Reihen leerer Stühle mit Notenständern. Kind kommt von links herein und schaut sich um (läuft nach **rechts**, ohne flip: `x −20 → 60`).
- **Objekte:** `stuhl_orchester` × 6, `notenstaender` × 5, `note_viertel` (schwebt nach oben), `kind`.
- **Wissenskasten:** Ein Sinfonieorchester hat oft 80 bis 100 Musiker. Sie spielen zusammen ein Stück.
- **Text 4–5:** {kind.name} steht im großen Konzertsaal. Die Bühne ist noch leer. Gleich spielt hier ein Orchester!
- **Text 6–8:** {kind.name} darf schon vor dem Konzert in den großen Saal schauen. Auf der Bühne warten Stühle und Notenständer, hinten glänzen die Pfeifen der Orgel. Gleich kommen die Musiker. Ein Orchester ist eine große Gruppe, die zusammen ein Stück spielt.

### o2 · Der Dirigent  (`bg_konzertsaal`)
- **Szene:** Der Dirigent steht links vorn auf dem Podest (Profil nach rechts, Taktstock schwingt). Rechts von ihm sitzen Musiker in zwei Reihen und schauen zu ihm (flip). Publikum sitzt in den Reihen unten, das Kind sitzt dort (steht klein vorn).
- **Animation:** Taktstock schwingt sanft (SMIL, ±8°); Noten steigen auf (nach oben); Musiker blenden ein (Deckkraft 0 → 1).
- **Objekte:** `dirigent`, `buehne_podest`, `musiker` (Geige, Cello, Flöte, Trompete, Pauke – alle `flip:true`), `notenstaender`, `publikum_reihe`, `kind`.
- **Wissenskasten:** Der Dirigent spielt selbst nichts. Er zeigt mit Taktstock und Händen, wann es los geht, wie schnell und wie laut gespielt wird.
- **Text 4–5:** Der Dirigent hebt den Taktstock. Alle Musiker schauen zu ihm. Dann geht es los!
- **Text 6–8:** Der Dirigent steht vorn und trägt einen schwarzen Frack. Mit dem Taktstock zeigt er den Takt. Große Bewegung heißt laut, kleine heißt leise. Vor dem Start spielt die Oboe den Ton A, und alle stimmen ihre Instrumente danach.

### o3 · Die Streicher  (`bg_buehne`)
- **Szene:** Links Kind, in der Mitte Musiker mit Geige, Cello und Kontrabass (nach rechts blickend, Bogen streicht), rechts eine große Geige mit Bogen in Nahsicht.
- **Animation:** Bögen streichen hin und her (SMIL, klein), Noten steigen.
- **Objekte:** `musiker` (violine/cello/kontrabass), `violine` (Nahsicht), `note_achtel`, `kind`.
- **Wissenskasten:** Streicher haben Saiten. Man streicht sie mit dem Bogen oder zupft sie mit den Fingern.
- **Text 4–5:** Die Streicher haben Saiten. Der Bogen streicht über die Saiten, und es klingt. Die Geige ist klein, das Cello ist groß.
- **Text 6–8:** Geige, Bratsche, Cello und Kontrabass heißen Streichinstrumente. Sie haben Saiten, über die ein Bogen mit Haaren streicht. Man kann die Saiten auch zupfen. Die Geige ist am kleinsten, der Kontrabass so groß, dass der Spieler stehen muss.

### o4 · Die Holzbläser  (`bg_buehne`)
- **Szene:** Vier Musiker (Querflöte, Oboe, Klarinette, Fagott) sitzen in einer Reihe; davor stehen die Instrumente groß auf ihren Ständern, dazu eine Nahsicht des Mundstücks mit Rohrblatt.
- **Objekte:** `musiker`, `querfloete`, `oboe`, `klarinette`, `fagott`, `klarinette_mundstueck`, `kind`.
- **Wissenskasten:** Holzbläser blasen Luft durch ein Rohr. Bei Klarinette, Oboe und Fagott schwingt ein dünnes Rohrblatt. Bei der Flöte bricht sich die Luft an einer Kante. Die Flöte ist heute aus Metall, gehört aber zu den Holzbläsern.
- **Text 4–5:** Die Holzbläser pusten in ihre Instrumente. Flöte, Oboe, Klarinette und Fagott klingen alle ganz anders.
- **Text 6–8:** Holzbläser machen Töne mit Luft. Klarinette, Oboe und Fagott haben dafür ein winziges Blättchen aus Schilfrohr, das beim Blasen zittert. Bei der Querflöte streicht die Luft über ein Loch. Mit den Klappen verändern die Spieler den Ton.

### o5 · Die Blechbläser  (`bg_buehne`)
- **Szene:** Musiker mit Trompete, Horn, Posaune und Tuba; davor die vier Instrumente groß, golden mit Glanzlichtern.
- **Objekte:** `musiker`, `trompete`, `horn`, `posaune`, `tuba`, `kind`.
- **Wissenskasten:** Bei Blechbläsern summen die Lippen im Mundstück. Das lange, gebogene Rohr macht den Ton laut und kräftig.
- **Text 4–5:** Trompete, Horn, Posaune und Tuba glänzen golden. Man pustet hinein und lässt die Lippen kribbeln. Das klingt laut und strahlend!
- **Text 6–8:** Blechbläser sind aus Metall. Der Spieler summt mit den Lippen in das Mundstück. Das Rohr ist lang, aber zu Schleifen gebogen. Bei der Trompete ändern drei Ventile den Ton, bei der Posaune der Zug.

### o6 · Das Schlagwerk  (`bg_buehne`)
- **Szene:** Pauken, große Trommel, Becken, Triangel, Xylofon; ein Schlagzeuger (Musiker) an den Pauken. Der Kopf der Pauke vibriert (Schallwellen).
- **Objekte:** `pauke`, `grosse_trommel`, `becken`, `triangel`, `xylofon`, `musiker` (pauke), `kind`.
- **Wissenskasten:** Beim Schlagwerk schlägt man auf Fell, Holz oder Metall. Alles, was man schlägt, schwingt und klingt.
- **Text 4–5:** Das Schlagwerk macht Bumm, Ting und Tschin! Man schlägt mit Stöcken auf Pauken, Trommeln und Becken.
- **Text 6–8:** Zum Schlagwerk gehören Pauken, die große Trommel, Becken, Triangel und das Xylofon. Der Spieler schlägt auf Fell, Holz oder Metall. Das Xylofon hat Holzstäbe: lange Stäbe klingen tief, kurze hoch. Nach dem Schlag klingt das Instrument noch ein bisschen nach.

### o7 · Der Schall schwingt  (`bg_buehne`)
- **Szene:** Eine Geige mit Bogen in Nahsicht, daneben die „Zauberlupe“ mit der schwingenden Saite (Doppelkontur). Schallwellen laufen von der Geige nach **rechts** zum Kind, das sich die Hand ans Ohr hält.
- **Animation:** Saite schwingt (SMIL), drei Wellenbögen wandern nach rechts (start links → end rechts, `s` wächst, `o` blendet aus).
- **Objekte:** `violine`, `saite_schwingend`, `schallwellen` × 3, `kind`.
- **Wissenskasten:** Ein Ton ist eine Schwingung. Die Saite wackelt hin und her und schiebt die Luft an. So wandert der Schall als Welle bis zu unserem Ohr.
- **Text 4–5:** Wenn die Saite klingt, wackelt sie ganz schnell hin und her. Man sieht es kaum. Die Luft trägt den Klang bis zu {kind.name_gen} Ohr.
- **Text 6–8:** Wie kommt der Klang zum Ohr? Wenn der Bogen streicht, schwingt die Saite hin und her. Sie schubst die Luft an, und die Luft schubst weiter: Eine unsichtbare Welle wandert durch den Saal bis ins Ohr. Das nennt man Schall.

### o8 · Hohe und tiefe Töne  (`bg_buehne`)
- **Szene:** Vier Instrumente im gleichen Maßstab von klein nach groß: Piccolo, Geige, Tuba, Kontrabass (links nach rechts, jedes auf eigenem Platz am Boden). Darüber Wellenkarten: eng und schnell (hoch) bzw. weit und langsam (tief).
- **Animation:** Wellen laufen nach rechts, die hohe schnell, die tiefe langsam.
- **Objekte:** `piccolo`, `violine`, `tuba`, `kontrabass`, `wellen_hoch_tief` (hoch/tief), `kind`.
- **Wissenskasten:** Schwingt etwas schnell, klingt der Ton hoch. Schwingt es langsam, klingt er tief. Kleine Instrumente klingen meist hoch, große tief.
- **Text 4–5:** Kleine Instrumente klingen hoch und fein. Große Instrumente klingen tief und brummig.
- **Text 6–8:** Der Piccolo ist eine winzige Flöte und piepst hoch. Die große Tuba und der Kontrabass brummen tief. Bei hohen Tönen schwingt es sehr schnell, bei tiefen Tönen langsam. Kurze Saiten und kurze Rohre schwingen schneller als lange.

### o9 · Applaus  (`bg_konzertsaal`)
- **Szene:** Das Konzert ist vorbei. Der Dirigent (frontal) verbeugt sich, die Musiker stehen/sitzen und klatschen mit, das Publikum im Vordergrund klatscht (Hände hoch). Das Kind klatscht mit. Klatschende Hände als Bildzeichen oben rechts.
- **Animation:** Hände und Noten steigen auf; Hände-Zeichen pulsiert.
- **Objekte:** `dirigent` (Ansicht vorn), `musiker` (Ansicht vorn, klatschend), `publikum_reihe`, `applaus`, `note_viertel`, `kind`.
- **Wissenskasten:** Applaus ist der Dank an alle: Musiker, Dirigent und die vielen Stunden Üben.
- **Text 4–5:** Das Konzert ist zu Ende. Alle klatschen laut! {kind.name} klatscht mit. Bravo, Orchester!
- **Text 6–8:** Das Konzert ist aus. Der Dirigent verbeugt sich, und das Publikum klatscht. Auch das Klatschen ist Schall: Viele Hände schlagen aufeinander. {kind.name} hat heute gelernt, wie ein Orchester klingt. Bravo!

## Grafikliste (neu)
Alle Maße in Zentimeter-Einheiten, Fußpunkt unten Mitte, Blick/Ausrichtung nach rechts.

| Symbol | Echte Merkmale |
|---|---|
| `bg_konzertsaal` | Roter Vorhang mit Fransen, Orgelpfeifen an der Rückwand, Holzbühne, Publikumssitze unten, Wandleuchten |
| `bg_buehne` | Ruhiger Bühnen-Hintergrund für Detailseiten: Holzboden, Vorhang seitlich, Pfeifen, Scheinwerferlicht |
| `buehne_podest` | Dirigentenpodest mit Teppich, Geländer hinten |
| `dirigent` | Frack mit Schößen, weißes Hemd, Fliege, Taktstock (animiert), Ansicht seite/vorn |
| `musiker` | Sitzende Figur, Parameter Instrument, Haut, Haare, Kleidung (schwarz oder bunt), Stuhl; Ansicht seite/vorn |
| `stuhl_orchester`, `notenstaender` | Holzstuhl mit gerader Lehne; Notenständer mit Dreibein, abstrakte Linien |
| `violine` | Korpus mit Taille, F-Löcher, Steg, Saitenhalter, Kinnhalter, Hals, Schnecke, 4 Wirbel, Bogen mit Haar und Frosch |
| `cello`, `kontrabass` | Größere Form mit Stachel; Kontrabass mit abfallenden Schultern, Wirbelkasten |
| `querfloete`, `piccolo` | Silbern, Klappen, Mundloch; Piccolo nur halb so lang |
| `oboe`, `klarinette`, `fagott` | Dunkles Holz mit Klappen; Oboe mit Doppelrohr, Klarinette mit Becher und Mundstück, Fagott doppelt gefaltet mit S-Röhrchen |
| `klarinette_mundstueck` | Vergrößerung: Mundstück mit Blatt und Blattschraube, schwingt |
| `trompete`, `horn`, `posaune`, `tuba` | Messing, drei Ventile; Horn kreisrund gewunden; Posaune mit Zug; Tuba mit hohem Becher |
| `pauke`, `grosse_trommel`, `becken`, `triangel`, `xylofon` | Kupferkessel + Stimmschrauben; Rahmen + Schlägel; Messingscheiben mit Lederschlaufen; Dreieck an Schnur; abgestufte Holzstäbe mit Resonanzröhren |
| `saite_schwingend`, `schallwellen`, `wellen_hoch_tief` | Saite mit Doppelkontur (animiert); farbige Wellenbögen nach rechts; Wellenkarten hoch/tief |
| `note_viertel`, `note_achtel`, `applaus`, `publikum_reihe` | Notenzeichen als Formen; klatschende Hände mit Schwung; Publikum von hinten |

Wiederverwendet: `kind`, `harfe` (nur bei Bedarf), `tisch`. Hinweis: Ein Symbol `geige` ist bereits vorhanden (nicht überschrieben); die neue Geige heißt deshalb `violine`.

## Sachprüfung
- Querflöte = Holzbläser (Bauart, früher aus Holz, Anblasen ohne Blech) ✔. Klarinette einfaches Rohrblatt, Oboe/Fagott Doppelrohrblatt ✔.
- Blechbläser: Töne durch schwingende Lippen ✔. Röhrenlängen nicht genannt.
- Oboe gibt den Stimmton A ✔ (üblich).
- Hohe Töne = hohe Frequenz ✔; „meist“ klein = hoch, weil nicht ausnahmslos (Triangel klein und hoch, Becken groß aber hoch; deshalb „meist“).
- Schall im luftleeren Raum nicht: nicht erwähnt.
