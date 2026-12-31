# 03 · Im Regenwald (`regenwald`)

Lerngeschichte, 9 Seiten, A4 quer, Textstufen 4–5 und 6–8, Besetzung: `kind` (Entdecker:in).
Konzept vom 30.12.2026 (Vorlayout-Umsetzung: `prototypes/vorlayout/index.html`, Eintrag in `STORIES`).

## Lernziele
- Der Amazonas-Regenwald liegt in Südamerika; er ist der größte Regenwald der Erde, der Amazonas führt sehr viel Wasser.
- Warm, feucht, fast täglich Regen → üppiges Wachstum.
- Der Wald hat vier Stockwerke (Waldboden, Unterholz, Kronendach, Urwaldriesen); im Kronendach leben die meisten Tiere.
- Kreisläufe am Boden: Blattschneiderameisen züchten einen Pilz, Pilze zerlegen altes Laub.
- Tiere des Waldes kennenlernen (Tukan, Ara, Kapuzineraffe, Faultier, Jaguar, Laubfrosch, Flussdelfin, Anakonda).
- Victoria-Seerose: größte Schwimmblätter, tragen leichte Tiere – Menschen gehören nicht darauf.
- Menschen leben im Wald; Kakao wächst am Kakaobaum, daraus entsteht Schokolade.
- Warum der Wald wichtig ist (Sauerstoff, Wasser/Wolken, Artenvielfalt) und wie man ihn schützt.

## Rahmenhandlung und Refrain
{kind.name} reist im kleinen Boot auf den Amazonas, entdeckt Seite für Seite die Stockwerke des Waldes, trifft die Tiere, besucht ein Dorf und pflanzt zum Abschied einen Baum.
**Refrain:** „Pst – der Wald lebt!“ (kommt auf Seite 1 und 9 vor).
Musik/Ton: Regentropfen, Vogelrufe, Zikaden, Wasserplätschern, leises Trommeln.

## Gemeinsame Richtungsregeln dieser Geschichte
Alle Tiere, Boote und Figuren sind nach rechts (+x) gezeichnet. Bewegung nach rechts ohne `flip`, nach links mit `flip:true`.
- Boot (S. 1, 7): fährt von links nach rechts, kein flip, Kind frontal im Boot (Rumpf verdeckt die Beine).
- Ameisenkolonne (S. 4): Blattträgerinnen laufen mit Blatt nach rechts zum Nest (kein flip); die leeren Ameisen laufen zurück zum Baum nach links (flip).
- Ara fliegt (S. 3, 5, 9): von links nach rechts (Kopf vorn, Schwanz hinten).
- Faultier (S. 6): hangelt langsam nach rechts (Blick und Arme nach rechts).
- Flussdelfin (S. 7): schwimmt nach rechts.
- Kind geht (S. 8) nach rechts zum Dorf.

## Seiten

### 1 · Ankunft am großen Fluss (`rw1`)
- Hintergrund `bg_regenwald` (Morgennebel: ferne Hügel, Wald mit Urwaldriesen, breiter brauner Fluss).
- Objekte: `kanu` mit Kind (Layer: Kind hinter dem Rumpf) fährt von x −60 nach x 128 (nach rechts), Kind winkt; zwei `ara_flug` fliegen weit hinten nach rechts; `regenwald_nebel` Schwaden über dem Wasser (Deckkraft 0,8 → 0,35).
- Wissenskasten: Der Amazonas-Regenwald in Südamerika ist der größte Regenwald der Erde. Der Amazonas führt mehr Wasser als jeder andere Fluss.
- Text 4–5: „{kind.name} fährt mit dem Boot über einen riesigen Fluss. Das ist der Amazonas in Südamerika. Ringsum wächst der Regenwald. Pst – der Wald lebt!“
- Text 6–8: „Früh am Morgen gleitet {kind.name} im Boot über den Amazonas. Nebel hängt über dem Wasser, und ringsum ragt der Regenwald auf, so weit man sehen kann. Es duftet nach feuchter Erde, und überall zwitschert, quakt und kreischt es. Pst – der Wald lebt!“

### 2 · Warm und feucht (`rw2`)
- Hintergrund `bg_regenwald` (Stimmung „tag“).
- Objekte: `regenwolke` wächst (s 0,7 → 1,3, Deckkraft 0,3 → 1) über dem Wald; `regen` fällt (y −26 → 0); `blattschirm` (großes Blatt) über dem Kind; `laubfrosch_rot` sitzt auf einem Blatt am Ufer; Kind steht am Ufer, schaut nach oben (wow); `laubfrosch_rot` sitzt auf einer `seerose_riesig`; das Kind steht im Kanu (kein Regenbogen).
- Wissenskasten: Im Regenwald ist es das ganze Jahr über warm und feucht. Es regnet sehr oft und sehr viel – darum wachsen dort so viele Pflanzen.
- Text 4–5: „Im Regenwald ist es immer warm. Fast jeden Tag regnet es! {kind.name} hält ein riesiges Blatt über den Kopf, so bleibt {kind.er_sie} trocken.“
- Text 6–8: „Dicke Wolken schieben sich über die Baumkronen, und schon plätschert der Regen herab. {kind.name} hält ein riesiges Blatt als Regenschirm über den Kopf. Im Regenwald ist es das ganze Jahr warm, und es regnet fast jeden Tag. Weil Wärme und Wasser nie fehlen, wachsen die Pflanzen hier besonders üppig.“

### 3 · Die Stockwerke des Waldes (`rw3`)
- Hintergrund `bg_regenwald_innen` (Querschnitt: Urwaldriesen ragen heraus, Kronendach, Unterholz, dunkler Waldboden; Lichtstrahlen; rechts vier farbige Balken als Stufenanzeige, keine Schrift).
- Objekte: `ara_flug` über dem Kronendach (fliegt nach rechts), `kapuzineraffe` im Kronendach, `laubfrosch_rot` im Unterholz, `blattschneiderameise_kolonne` am Boden (klein), Kind am Waldboden (staunt, Arme nach oben); Lichtstrahlen erscheinen (Deckkraft 0 → 1).
- Wissenskasten: Der Regenwald hat vier Stockwerke: Waldboden, Unterholz, Kronendach und die Urwaldriesen. Im Kronendach leben die meisten Tiere.
- Text 4–5: „Der Wald hat Stockwerke wie ein Haus. Unten ist es dunkel. Oben im Kronendach scheint die Sonne. Dort wohnen die meisten Tiere.“
- Text 6–8: „Der Regenwald ist wie ein Haus mit Stockwerken. Ganz unten, am Waldboden, ist es dämmrig und still. Darüber wachsen im Unterholz Büsche und Farne. Das Kronendach ist ein dichtes grünes Dach aus Blättern, dort ist es hell, und dort leben die meisten Tiere. Nur wenige Urwaldriesen ragen noch darüber hinaus.“

### 4 · Am Waldboden (`rw4`)
- Hintergrund `bg_regenwald_boden` (dämmriges Grün, Laub, Lichtflecken, Farne, Brettwurzeln).
- Objekte: `blattschneiderameise_kolonne` (Blattträgerinnen laufen nach rechts), eine zweite Kolonne ohne Blätter läuft zurück nach links (flip), `regenwald_nest` (Nest-Hügel rechts, Ziel), `regenwald_pilz` in Gruppen, `regenwald_stamm` mit Brettwurzeln vorn links, Kind kniet/steht klein und staunt (`lupe` in der Hand wäre nicht nötig).
- Wissenskasten: Blattschneiderameisen fressen die Blätter nicht selbst. Sie züchten damit einen Pilz als Futter. Pilze am Boden machen aus altem Laub wieder Nahrung für Pflanzen.
- Text 4–5: „Am Boden ist es dunkel und feucht. Blattschneiderameisen tragen Blattstücke nach Hause. Zwischen den Wurzeln wachsen Pilze.“
- Text 6–8: „Am Waldboden entdeckt {kind.name} eine lange Ameisenstraße. Die Blattschneiderameisen tragen Stücke von Blättern wie kleine grüne Segel zu ihrem Nest. Dort wächst ein Pilz auf den zerkauten Blättern – er ist ihr Futter. Auch die Pilze zwischen den Wurzeln haben eine Aufgabe: Sie zersetzen altes Laub und Holz.“

### 5 · Im Kronendach (`rw5`)
- Hintergrund `bg_regenwald_krone` (Variante a: Blätterdach, Äste, Lianen, Sonnenlicht).
- Objekte: `regenwald_ast` (dicker Ast), `tukan` links auf dem Ast, `kapuzineraffe` rechts sitzend mit Frucht, `ara_flug` fliegt nach rechts und landet (blendet am Ende in `ara` auf dem Ast ein), `orchidee` auf dem Ast, `liane`n hängen, `kind` am unteren Rand (Beobachterposition auf einer Plattform/Hängebrücke wäre zu aufwendig: Kind steht auf dem Ast in Bildmitte unten? Nein – Kind steht auf dem unteren Ast links, klein).
- Wissenskasten: Im Kronendach leben die meisten Tiere des Regenwaldes. Manche verlassen die Baumkronen fast nie.
- Text 4–5: „Hoch oben ist es hell und bunt. Der Tukan hat einen riesigen Schnabel. Der Ara hat lange Schwanzfedern. Ein Äffchen frisst eine Frucht.“
- Text 6–8: „Im Kronendach ist es hell und laut. Der Tukan pflückt mit seinem riesigen bunten Schnabel Früchte. Ein roter Ara landet auf dem Ast, seine langen Schwanzfedern helfen ihm beim Fliegen. Ein Kapuzineraffe frisst Früchte und Insekten. Und auf den Ästen blühen Orchideen, die ihr Wasser aus der feuchten Luft holen.“

### 6 · Das Faultier und der Jaguar (`rw6`)
- Hintergrund `bg_regenwald_krone` (Variante b, schattiger).
- Objekte: `faultier_haengt` hangelt langsam nach rechts an einem oberen Ast; `jaguar` liegt satt und schläfrig auf einem dicken Ast (rechts unten), `regenwald_ast`, Kind links auf einem Hügel/Ufer? → Kind steht unten links am Fuß eines Stamms mit Abstand (Kind hat Abstand, Jaguar ruht).
- Wissenskasten: Faultiere bewegen sich langsam, um Kraft zu sparen. Der Jaguar ist die größte Raubkatze Amerikas; sein Fell hat Rosetten-Flecken.
- Text 4–5: „Das Faultier hängt am Ast und ist ganz langsam. Auf dem dicken Ast ruht ein Jaguar. Er ist satt und müde.“
- Text 6–8: „Ganz langsam hangelt sich das Faultier am Ast entlang. Es hat viel Zeit, denn seine Blätter-Nahrung gibt nur wenig Kraft. Auf einem dicken Ast ruht ein Jaguar. Er ist die größte Raubkatze Amerikas und kann sogar gut schwimmen. Heute ist er satt und döst. {kind.name} bleibt leise in sicherer Entfernung.“

### 7 · Auf dem Fluss (`rw7`)
- Hintergrund `bg_regenwald` (Stimmung „tag“, Blick vom Wasser).
- Objekte: `seerose_riesig` (Gruppe, mit Blüte) mit `laubfrosch_rot` darauf; `kanu` mit Kind gleitet langsam nach rechts; `flussdelfin` schwimmt nach rechts hinter dem Boot; `anakonda` ruhend weit hinten auf einem Treibholzstamm am Ufer (klein).
- Wissenskasten: Die Victoria-Seerose hat die größten Schwimmblätter der Welt. Rippen auf der Unterseite machen sie stabil – leichte Tiere können darauf sitzen.
- Text 4–5: „Auf dem Fluss schwimmen riesige Seerosen-Blätter. Ein Frosch mit roten Augen sitzt darauf. Und da: ein rosa Delfin!“
- Text 6–8: „Auf dem Wasser schwimmen riesige Seerosenblätter mit hochgebogenem Rand. Ein Laubfrosch mit roten Augen sitzt darauf, denn die Blätter tragen leichte Tiere. {kind.name} bleibt im Boot, für Menschen sind sie nicht gemacht. Plötzlich taucht ein rosa Flussdelfin auf! Weit hinten ruht eine Anakonda auf einem Baumstamm. Sie schläft.“

### 8 · Menschen im Wald und der Kakao (`rw8`)
- Hintergrund `bg_regenwald_ufer` (Lichtung am Flussufer).
- Objekte: `dorfhuette` (Rundhütte mit Palmdach) rechts, `kakaobaum` mit Früchten am Stamm, `regenwald_dorfbewohner` (Frau mit Korb voll `kakao`-Früchten, zweite Person winkt), `kanu` am Ufer festgemacht (links), Kind geht nach rechts zum Dorf, `schokolade` am Ende klein am Boden vor der Hütte? Nein – Schokolade erscheint nur im Text; Bild: Kakaofrucht in der Hand.
- Wissenskasten: Der Kakaobaum stammt aus den Regenwäldern Südamerikas. Aus den Bohnen in seinen Früchten macht man Schokolade.
- Text 4–5: „Im Regenwald wohnen auch Menschen. Am Kakaobaum wachsen dicke Früchte. Aus Kakao wird Schokolade!“
- Text 6–8: „Am Flussufer liegt ein Dorf. Schon seit sehr langer Zeit leben Menschen im Regenwald. Sie fahren mit dem Boot, fischen und ernten Früchte. {kind.name} darf einen Kakaobaum ansehen: Die gelben Früchte wachsen direkt am Stamm. In ihnen stecken die Kakaobohnen, aus denen Schokolade gemacht wird.“

### 9 · Der Wald muss bleiben (`rw9`)
- Hintergrund `bg_regenwald` (Stimmung „abend“ klar, Wolken über dem Wald).
- Objekte: `regenwald_setzling` wächst (s 0,35 → 1) neben dem Kind, Kind mit erhobenen Armen, `ara_flug` zieht nach rechts, `wolke` steigt am Wald auf (y nach oben), `tukan` auf Ast, `kanu`.
- Wissenskasten: Regenwälder sind die Heimat sehr vieler Tier- und Pflanzenarten, sie geben Sauerstoff ab und beeinflussen das Wetter. Wir helfen, wenn wir Papier sparen und Holz aus geschützten Wäldern wählen.
- Text 4–5: „Der Regenwald macht frische Luft und viele Wolken. Sehr viele Tiere wohnen dort. Darum pflanzt {kind.name} einen kleinen Baum. Pst – der Wald lebt!“
- Text 6–8: „Zum Abschied pflanzt {kind.name} einen kleinen Baum. Die Bäume des Waldes geben Sauerstoff ab, und aus dem Wasser, das sie verdunsten, werden neue Wolken. In diesem Wald leben unglaublich viele Tiere und Pflanzen. Werden zu viele Bäume gefällt, verlieren sie ihr Zuhause. Darum ist es wichtig, den Regenwald zu schützen. Pst – der Wald lebt!“

## Grafikliste – NEU (alle nach rechts gezeichnet, Stil Klare Linien)
| Symbol | Merkmale |
|---|---|
| `bg_regenwald` (p.stimmung `nebel`/`tag`/`abend`) | blasser Himmel, ferne blaugrüne Hügel mit Nebel, Wald mit Urwaldriesen, breiter lehmbrauner Fluss, Uferpflanzen, Spiegelung |
| `bg_regenwald_innen` | Querschnitt der Stockwerke, Lichtstrahlen, Stufenbalken rechts |
| `bg_regenwald_boden` | dunkles Grün, Laub, Lichtflecken, Farne |
| `bg_regenwald_krone` (p.v `a`/`b`) | Blätter, Äste, Lianen, Lichtflecken |
| `bg_regenwald_ufer` | Lichtung am Fluss, Lehmufer, Palmen |
| `kanu` | Einbaum: schlanker, an beiden Enden hochgezogener Rumpf, Holzmaserung, Paddel liegt drin |
| `ara_flug`, `ara` | Hellroter Ara: rote Federn, gelb-blauer Flügel, nackte helle Gesichtshaut, kräftiger heller Oberschnabel, sehr lange Schwanzfedern |
| `jaguar` | gelbbraun mit Rosetten, helle Brust und Bauch, rundlicher Kopf, kurze kräftige Beine, langer Schwanz; Pose „liegt“ auf Ast |
| `kapuzineraffe` | dunkelbraune Kappe, helles Gesicht, langer eingerollter Greifschwanz |
| `laubfrosch_rot` | leuchtend grün, rote Augen mit schlitzartiger Pupille, orange Füße, blaue Flanken, gelbe Streifen |
| `blattschneiderameise_kolonne` | Reihe von Ameisen mit grünen Blattstücken |
| `seerose_riesig` | Rund, aufgebogener Rand, Rippen, Blüte |
| `kakaobaum`, `kakao` | Früchte am Stamm; offene Frucht mit Bohnen |
| `orchidee`, `liane`, `regenwald_pilz`, `regenwald_ast`, `regenwald_stamm`, `regenwald_nest`, `regenwald_setzling`, `blattschirm`, `regenwald_nebel` | siehe Zeichnung |
| `dorfhuette`, `regenwald_dorfbewohner` | Rundhütte mit kegelförmigem Palmdach; Menschen in Alltagskleidung |
| `faultier_haengt`, `flussdelfin`, `anakonda` | Faultier von der Seite beim Hangeln; rosa Flussdelfin mit langer Schnauze; ruhende Schlange |

**Wiederverwendet:** `tukan`, `papagei` (nicht nötig), `regenwolke`, `regen`, `wolke`, `sonne`, `schokolade`, `palme`, `urwaldbaum` (Hintergrundfüller).

## Sachprüfung / offene Punkte
- Der Rotaugenlaubfrosch lebt in Mittelamerika (nicht im Amazonasbecken); der Text nennt deshalb nur „Laubfrosch mit roten Augen“ und ordnet ihn nicht dem Amazonas zu.
- Victoria-Seerosen tragen bei gleichmäßiger Verteilung ein Kleinkind; im Text bleibt das Kind im Boot („für Menschen nicht gemacht“).
- Anakonda, Jaguar: nur ruhend, klein bzw. mit Abstand.
- Zahlen nur als „größter“, „mehr als jeder andere Fluss“ (Wasserfracht).

## Umsetzungsstand (Nachtrag)
Umgesetzt wie oben, mit Abweichungen: S. 2 ohne Regenbogen, Kind im Kanu mit `blattschirm`; S. 3 Text unten links, Frosch auf kurzem Ast; S. 5 Ara landet links, Kind rechts außen; S. 6 Kind auf eigenem Ast; S. 8 Kind geht nach rechts, Kanu festgemacht links. Zusätzliche Symbole: `faultier_haengt`, `flussdelfin`, `blattschirm`, `regenwald_nebel`, `regenwald_farn`, `bg_regenwald_boden`, `bg_regenwald_ufer`.
