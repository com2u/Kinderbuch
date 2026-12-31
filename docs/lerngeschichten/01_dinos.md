# 01 · dinos – Zeitreise zu den Dinosauriern (9 Seiten)

**Lernziele:** Dinosaurier lebten vor vielen Millionen Jahren (nicht alle zur selben Zeit); es gab Pflanzen- und Fleischfresser; Dinos legten Eier; nicht jedes Urzeittier war ein Dinosaurier (Flugsaurier, Meeresreptilien); ein Asteroid und seine Folgen; Fossilien und Paläontologie; Vögel stammen von Dinosauriern ab.

**Rahmenhandlung:** {kind.name} steht im Museum vor einem Dino-Skelett. Ein leuchtender Ammonit startet eine Zeitreise. Station für Station lernt {kind.er_sie} Urzeittiere kennen, erlebt das Ende der Dinos, sieht in der Gegenwart eine Ausgrabung und entdeckt im Park, dass die Dinos als Vögel weiterleben.
**Refrain:** „Vor sehr, sehr langer Zeit …“ (Seite 2 und Seite 9).
**Erzählform:** Er/Sie-Form im Präsens, Besetzung nur `kind`. Raubtier ruhig und satt, Aussterben sachlich.
**Sachhinweis zur Zeitreise:** Die Tiere der Reise lebten in Wirklichkeit zu verschiedenen Zeiten (Brachiosaurus etwa 150, Maiasaura etwa 76, Tyrannosaurus und Triceratops etwa 68–66 Millionen Jahre her); die Zeitreise „mischt“ sie. Das steht im Wissenskasten von Seite 1 („nicht alle zur selben Zeit“).

## Seiten

| Nr | ID | Titel | Hintergrund | Kernaussage (Wissenskasten) |
|---|---|---|---|---|
| 1 | d1 | Im Museum | `bg_museum` | Dinosaurier lebten vor vielen Millionen Jahren, lange vor den Menschen, nicht alle zur selben Zeit |
| 2 | d2 | Der Urwald | `bg_urzeit` (wald) | Brachiosaurus: Pflanzenfresser, langer Hals und lange Vorderbeine |
| 3 | d3 | Die Herde mit den drei Hörnern | `bg_urzeit` (ebene) | Triceratops: drei Hörner, Nackenschild, Pflanzenfresser, vermutlich in Gruppen |
| 4 | d4 | Der Tyrannosaurus | `bg_urzeit` (wald) | Fleischfresser, zwei Beine, winzige Arme mit zwei Fingern, kräftige Zähne |
| 5 | d5 | Das Nest | `bg_urzeit` (fluss) | Dinos legten Eier; Maiasaura-Nester mit Eiern und Jungen, Name „gute Mutter-Echse“ |
| 6 | d6 | Nicht jeder ist ein Dinosaurier | `bg_urzeit_kueste` | Flugsaurier und Meeresreptilien waren keine Dinosaurier; Dinos liefen an Land, Beine gerade unter dem Körper |
| 7 | d7 | Ein Feuerball am Himmel | `bg_urzeit` (abend, ebene) | Vor etwa 66 Mio. Jahren Asteroid; danach starben die meisten Dinosaurier aus |
| 8 | d8 | Fossilien | `bg_grabung` | Fossilien = Reste/Abdrücke aus der Urzeit im Gestein; Paläontologin |
| 9 | d9 | Die Dinos leben weiter | `bg_park` | Vögel stammen von Dinosauriern ab; Vögel sind die letzten lebenden Dinosaurier |

## Seiten im Einzelnen (Objekte, Platz, Bewegung)
Koordinaten: Fußpunkt in mm auf 297 × 210, `s` = Maßstab. Alle Tiere sind nach rechts gezeichnet; Bewegung nach rechts = ohne `flip`, nach links = `flip:true`. Erzähltext oben links (bis etwa y 72), Wissenskasten oben rechts (bis etwa y 50): dort steht kein wichtiges Bildelement.

1. **Im Museum.** `dino_skelett` (140,186,.8) Mitte, `dino_sockel` (262,196,.95) mit `ammonit` (262,160,.72); `dino_glanz` dahinter wächst von s .5/o 0 auf s 1.9/o .95 (der Ammonit leuchtet auf); `kind` links (44,206,.4), Arme hoch, staunt. Keine Wanderung.
2. **Urwald.** `bg_urzeit`; `brachiosaurus` geht **nach rechts** (x 98 → 128, y 192, s .66, ohne flip) auf `dino_baum` (200,198,.85) zu; der Kopf erreicht die Baumkrone. Vorn `farn`, `dino_schachtelhalm`, `dino_palmfarn`; Kind ganz links (36,206).
3. **Herde.** `bg_urzeit` (ebene); vier `triceratops` (groß, mittel, fern, Jungtier klein) ziehen alle **nach rechts** (ca. +14–22 mm), Kind links winkt.
4. **Tyrannosaurus.** `trex` (150 → 178, y 178, s .64) geht **nach rechts davon** (Kopf vorn), das Kind versteckt sich links hinter `felsen` (42,209,1.2) und Farnen (nur Kopf sichtbar); Abstand groß, T-Rex wirkt satt.
5. **Nest.** `bg_urzeit` (fluss); `dino_nest` (102,198,1.1); `dino_baby` mit Schale erscheint (o 0 → 1) und wächst (s .8 → 1.25) daneben; `maiasaura` rechts **mit flip** (schaut nach links zum Nest), Kind links.
6. **Küste.** `bg_urzeit_kueste`; `pteranodon` fliegt **nach rechts** über das Meer (zwei Größen), `plesiosaurus` schwimmt **nach rechts**; `triceratops` am Strand geht **nach links** (flip) auf das Kind zu; Kind staunt.
7. **Asteroid.** `bg_urzeit` (abend); `asteroid` zieht von oben rechts **nach links unten** (x 190 → 150, y 30 → 80, s .4 → .68; der Schweif zeigt im Symbol nach rechts oben, also hinter die Flugrichtung); `dino_asche` blendet sich ein (Himmel wird dunkel), `brachiosaurus` und `triceratops` stehen klein im Mittelgrund, Kind zeigt zum Himmel.
8. **Fossilien.** `bg_grabung`; `dino_grabung` (Triceratops-Skelett): erst überwiegend mit Erde bedeckt (`frei:.3`), blendet sich in die freigelegte Fassung (`frei:1`) über; `palaeontologin` kniet links davon und pinselt (Pinsel berührt das Skelett); davor `dino_fussabdruck`, `ammonit`, `dino_knochen` als Fossilien; Kind winkt.
9. **Vögel.** `bg_park`; `huhn` läuft **nach links** (flip) auf das Kind zu, `kueken` folgt (flip); rechts im Leuchten (`dino_glanz`) steht der `dino_urvogel` auf einem `felsen` (blendet sich ein).

## Texte
Siehe Story-Objekt (`prototypes/vorlayout/index.html`, `id:'dinos'`). Stufe 4–5: zwei bis drei kurze Sätze; Stufe 6–8: drei bis fünf Sätze plus Wissenskasten.

## Grafikliste (neue Symbole, alle nach rechts gezeichnet)
| Symbol | Echte Merkmale / Umsetzung |
|---|---|
| `brachiosaurus` | steil aufgerichteter, sehr langer Hals; Vorderbeine länger als Hinterbeine (Schulter höher als Hüfte); Nasenhöcker auf dem Kopf; kleine Zähne; blaugraue Haut, Flecken, helle Unterseite |
| `triceratops` | großer Nackenschild mit Zacken (Epoccipitalia), zwei lange Stirnhörner, kurzes Nasenhorn, Papageienschnabel, gedrungener Körper, kurzer Schwanz |
| `trex` | riesiger Kopf mit Zähnen, kräftige Hinterbeine (dreizehig, Krallen), Körper waagerecht, langer Schwanz zum Ausbalancieren, winzige zweifingrige Arme, freundliches Auge |
| `maiasaura` | Entenschnabel, kleiner Stirnkamm, dicker Hals, steifer Schwanz, Hufzehen |
| `dino_ei`, `dino_nest`, `dino_baby` | gesprenkeltes Ei (mit/ohne Riss); Erdnest mit Rand, Eiern, Zweigen und Blättern; Baby mit großem Kopf und Eierschale (`p.schale`) |
| `pteranodon` | Hautflügel mit Fingerstrahl, langer zahnloser Schnabel, langer Kamm nach hinten, kurzer Rumpf, kein Schwanz; Flügel nach oben (Aufschlag) |
| `plesiosaurus` | kleiner Kopf, sehr langer Hals, breiter Körper, vier Flossen, Schwanz; Wasseroberfläche eingezeichnet |
| `asteroid` | rissiger Felsbrocken mit Glut, Feuerschweif (Schweif hinten, nach rechts oben); `dino_asche` Staub/Ascheschleier |
| `ammonit` | planspirale Schale mit Rippen und Nähten; `dino_sockel` Vitrine; `dino_glanz` Leuchten |
| `dino_skelett` | Tyrannosaurus-Skelett: Schädel mit Zähnen, Wirbel, Rippen, Becken, Hinterbeine, Arme, Stangen und Sockel |
| `farn`, `dino_schachtelhalm`, `dino_palmfarn`, `dino_baum` | Farnwedel mit Fiedern; gegliederte Halme mit Quirlen; Stamm mit Rautenmuster und Wedelkrone; hoher Nadelbaum mit Stockwerken |
| `dino_fussabdruck`, `dino_knochen` | dreizehiger Abdruck in Steinplatte; Knochen mit Gelenkknubbeln |
| `dino_grabung`, `palaeontologin`, `dino_urvogel` | Grube mit Triceratops-Skelett (`p.frei` 0–1); knieende Forscherin mit Hut und Pinsel, Schaufel liegt daneben; Urvogel mit Federn, Krallen, Zähnen |
| Hintergründe | `bg_museum`, `bg_urzeit` (`p.v` wald/ebene/fluss, `p.zeit` abend), `bg_urzeit_kueste`, `bg_grabung` |
Wiederverwendet: `kind`, `felsen`, `huhn`, `kueken`, `bg_park`. `farn` gehört dieser Geschichte (Besitzer: dinos).

## Sachprüfung / offene Punkte
- Der T-Rex-Fuß ist ein vereinfachter Dreizeher; Farben der Tiere sind frei gewählt (nur Schätzungen, Zeichenstil).
- Pteranodon ist in Aufschlag-Pose gezeichnet; Körper nicht maßstäblich zum Triceratops am Strand (Perspektive).
- „Triceratops vermutlich in Gruppen“ bewusst weich formuliert (Herdenverhalten ist nicht gesichert). Maiasaura-Fürsorge als „Nester mit Eiern und Jungen gefunden“ formuliert.
- Zahlen: 66 Millionen Jahre (gesichert), alle weiteren nur als „vor vielen Millionen Jahren“.
