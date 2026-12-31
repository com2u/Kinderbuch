# 08 · erdinneres – Reise zum Mittelpunkt der Erde

> Lerngeschichte (Nr. 8 von 15, siehe `00_Uebersicht.md`). A4 quer, 9 Seiten, Textstufen 4–5 und 6–8, Besetzung: `kind` (Entdecker:in).
> Vorlayout-Eintrag: `id:'erdinneres'`. Es gelten die gemeinsamen Regeln und die **Richtungsregel** aus `00_Uebersicht.md`.

## Lernziele
Das Kind lernt,
1. dass der Boden aus **Schichten** besteht (Humus, Lehm/Sand, Fels) und die unteren Schichten meist **älter** sind als die oberen,
2. was **Fossilien** sind (Ammonit, Trilobit, Fisch) und dass sie in Gesteinsschichten stecken,
3. wie **Tropfsteine** entstehen (Stalaktiten hängen, Stalagmiten stehen; sie wachsen sehr langsam),
4. dass **Kristalle** gerade Flächen haben, in Höhlen und Drusen wachsen und dass **Edelsteine** geschliffene Kristalle sind (Pyrit ist „Katzengold“),
5. dass es nach unten **heißer** wird und heißes Wasser als **Quelle oder Geysir** nach oben kommt,
6. wie ein **Vulkan** von innen aufgebaut ist (Magmakammer, Schlot, Krater; Magma unter der Erde, Lava oben),
7. den **Aufbau der Erde**: Kruste, Mantel, äußerer Kern, innerer Kern – und dass keine Reise bis dorthin möglich ist.

## Rahmenhandlung
„Was wäre, wenn …?“ Das Kind steigt in einen Bohrwagen und fährt von der Wiese aus immer tiefer in die Erde. Die Geschichte sagt gleich auf Seite 1 und wieder auf Seite 8 freundlich und klar: **Das ist ein Gedankenspiel.** In Wirklichkeit kann niemand bis zum Kern fahren (zu heiß, zu hoher Druck; das tiefste Bohrloch der Welt ist nur etwa 12 km tief, der Erdradius ist etwa 6400 km). Auf dem Rückweg erfahren wir, woher Forscher ihr Wissen haben (Bohrungen, Vulkangestein, Erdbebenwellen).

**Refrain:** „Bohr, bohr, bohr – was steckt wohl tief im Boden vor?“ (Seite 1, 2 und 9 im Text, sonst nur als Feld `refrain`.)
**Musik/Ton:** tiefes Brummen, Bohrgeräusch, Tropfen, Knistern, Blubbern; am Ende Vogelzwitschern.

## Gemeinsame Bildregeln dieser Geschichte
- Der Bohrwagen steht in jedem Bild so, dass der **Bohrer vorn = rechts** ist. Er fährt immer nach rechts (ohne `flip`). Beim Bohren nach unten ist er **im Uhrzeigersinn gedreht** (`r` positiv, Nase zeigt schräg nach rechts unten) und bewegt sich nach rechts unten; beim Aufstieg (Seite 9) **gegen den Uhrzeigersinn** (`r` negativ) nach rechts oben.
- Das Kind sieht man **im Bullauge** des Bohrwagens (Hilfssymbole `bohrwagen_innen` hinter dem Kind, `bohrwagen` mit ausgestanztem Fenster davor; alle drei Objekte bekommen dieselbe Bewegung und Drehung). Nur ein Objekt hat den Platzhalter `Avatar · kind`.
- Hintergründe sind Schnittbilder oder Höhlen – Text steht immer auf ruhigem Hintergrund oben links/rechts (y < 65 mm), wichtige Bildteile liegen darunter.
- Fließrichtungen: Wasser tropft **nach unten**, Dampf steigt **nach oben**, Lava fließt **bergab**, Magma steigt **im Schlot nach oben**.

## Seitenplan

### Seite 1 · `e1` „Der Bohrwagen startet“ — Hintergrund `bg_erdschichten`
- **Szene:** Sonnige Wiese, unter der Wiese sieht man wie im Schnitt die Erdschichten (noch ohne Beschriftung). Der Bohrwagen (Maßstab ca. .75) steht auf der Wiese, das Kind schaut winkend aus dem Bullauge.
- **Bewegung:** Bohrwagen rollt auf der Wiese **nach rechts** (x 40 → 112, y gleich, ohne flip, r = 0). Sonne leicht nach rechts oben.
- **Objekte:** `bg_erdschichten`, `sonne`, `wolke`, `baum` (links hinten), `bohrwagen_innen`+`kind`+`bohrwagen`.
- **Wissenskasten:** „Bis zum Mittelpunkt der Erde sind es etwa 6400 Kilometer – ungefähr so weit wie von Berlin nach New York.“
- **Text 4–5:** „{kind.name} sitzt in einem Bohrwagen mit einem großen Bohrer. Heute geht es in die Erde hinein! Aber das ist nur ein Spiel: So tief kann niemand fahren.“
- **Text 6–8:** „Was wäre, wenn man mitten in die Erde fahren könnte? {kind.name} sitzt in einem Bohrwagen mit Spiralbohrer, Raupenketten und Lampe. Von der Wiese aus geht es heute immer tiefer hinab. Das ist ein Gedankenspiel, denn in Wirklichkeit kann kein Mensch bis zum Mittelpunkt der Erde fahren. Bohr, bohr, bohr – was steckt wohl tief im Boden vor?“

### Seite 2 · `e2` „Schicht für Schicht“ — Hintergrund `bg_erdschichten`
- **Szene:** Der Bohrwagen bohrt sich schräg nach unten durch die Schichten: Humus (dunkelbraun), Lehm, Sand, Kies, Fels.
- **Bewegung:** von (x 70, y 150) nach (x 190, y 188), r = +16° (Nase schräg nach rechts unten, Fahrt nach rechts unten → ohne flip). Kleine Brocken `stein` fliegen nach hinten/links-oben weg (keine Animation nötig).
- **Wissenskasten:** „Der Boden besteht aus Schichten: oben lockere Erde, darunter Sand und Lehm, ganz unten fester Fels.“
- **Text 4–5:** „Der Bohrer dreht sich und schiebt sich in den Boden. Oben ist die Erde weich und dunkel. Weiter unten kommen Sand, Lehm und harter Fels.“
- **Text 6–8:** „Der Bohrer dreht sich und schiebt sich schräg nach unten. Ganz oben liegt dunkle, lockere Erde, in der Pflanzen wachsen. Darunter kommen Lehm und Sand, und noch tiefer liegt harter Fels. Die Schichten liegen übereinander wie bei einer Torte. Bohr, bohr, bohr!“

### Seite 3 · `e3` „Fossilien im Fels“ — Hintergrund `bg_felswand`
- **Szene:** Der Bohrwagen fährt in einem waagerechten Gang. In der geschichteten Felswand stecken drei Fossilien: oben der Fisch, in der Mitte der Ammonit, unten der Trilobit (unten = ältester).
- **Bewegung:** Bohrwagen fährt von x −10 nach x 120 (rechts), Fußpunkt auf dem Gangboden y 196, Maßstab .7, ohne flip. Lichtkegel vor dem Bohrer.
- **Objekte:** `fossil_im_fels` (art `fisch` x 232 y 98; art `ammonit` x 140 y 128; art `trilobit` x 60 y 150, s ≈ .85), `lichtkegel`-Effekt als Teil von `bohrwagen`.
- **Wissenskasten:** „Fossilien sind versteinerte Spuren von Lebewesen. Je tiefer die Schicht, desto älter sind sie meist.“
- **Text 4–5:** „Im Fels stecken Abdrücke von Tieren, die vor langer, langer Zeit gelebt haben: ein Fisch, ein Ammonit und ein Trilobit. Man nennt sie Fossilien.“
- **Text 6–8:** „Plötzlich glitzert etwas im Licht der Lampe: Im Fels stecken Abdrücke von Tieren! Ein Fisch, ein Ammonit mit seiner Spiralschale und ein Trilobit, ein Verwandter der Krebse. Alle drei sind schon vor sehr langer Zeit gestorben und im Lauf der Zeit zu Stein geworden. Solche Spuren heißen Fossilien. Die ältesten liegen ganz unten.“

### Seite 4 · `e4` „Die Tropfsteinhöhle“ — Hintergrund `bg_tropfsteinhoehle`
- **Szene:** Der Bohrwagen rollt in eine große, feuchte Höhle. Von der Decke hängen Stalaktiten (mit fallenden Tropfen), vom Boden wachsen Stalagmiten, eine Tropfsteinsäule verbindet Decke und Boden. Eine Fledermaus hängt kopfüber und schläft.
- **Bewegung:** Bohrwagen von x 20 nach x 120 (rechts, ohne flip), Fußpunkt y 192, s .68. Tropfen fallen **nach unten** (Animation in `stalaktit`).
- **Objekte:** `stalaktit` (3 Gruppen an der Decke, Ursprung = Ansatz an der Decke), `stalagmit` (2–3 am Boden), `tropfsteinsaeule`, `hoehlen_fledermaus` (hängend, Ursprung = Füße an der Decke).
- **Wissenskasten:** „Tropfsteine wachsen sehr langsam: etwa 1 Zentimeter in 100 Jahren.“
- **Text 4–5:** „Plopp, plopp! In der Höhle tropft Wasser von der Decke. Von oben hängen Steinzapfen, von unten wachsen welche hoch. Eine Fledermaus schläft kopfüber.“
- **Text 6–8:** „Der Bohrwagen rollt in eine riesige Höhle. Plopp, plopp, plopp – überall tropft Wasser. Von der Decke hängen Zapfen aus Stein: Stalaktiten. Vom Boden wachsen Stalagmiten nach oben. Treffen sich beide, entsteht eine Säule. Stalaktiten hängen, Stalagmiten stehen. Hoch oben schläft eine Fledermaus, den Kopf nach unten.“

### Seite 5 · `e5` „Kristalle und Edelsteine“ — Hintergrund `bg_kristallhoehle`
- **Szene:** Die Höhle glitzert. Bergkristalle wachsen aus der Wand, eine aufgeschnittene Amethyst-Druse und goldene Pyrit-Würfel liegen im Fels. Rechts auf einem Felsvorsprung liegen drei geschliffene Edelsteine (rot, blau, grün).
- **Bewegung:** Bohrwagen steht links, fährt langsam von x 24 nach x 70 (rechts). Edelsteine blenden ein (`o` 0 → 1, bleiben am Platz, aber kleine Skalierung 0,9 → 1).
- **Objekte:** `kristall` (Gruppen 1/3/5, Farbe klar/lila/rosa), `druse`, `pyrit`, `edelstein` (3 Farben).
- **Wissenskasten:** „Kristalle haben glatte Flächen und gerade Kanten. Pyrit glänzt wie Gold, ist aber nur „Katzengold“.“
- **Text 4–5:** „Wie das funkelt! Hier wachsen Kristalle in allen Farben. Menschen schleifen manche Steine glatt. Dann sind es Edelsteine.“
- **Text 6–8:** „Die Höhle funkelt in allen Farben. Klare Bergkristalle ragen aus der Wand, in einer Druse leuchtet lila Amethyst, und goldgelb schimmert Pyrit. Kristalle wachsen sehr langsam, wenn Wasser mit gelösten Mineralien oder heißes Gestein abkühlt. Manche besonders schöne Steine schleifen Menschen mit viel Geduld zu Edelsteinen.“

### Seite 6 · `e6` „Heiße Quelle und Geysir“ — Hintergrund `bg_geysirfeld`
- **Szene:** Schnittbild: oben ein dampfendes Feld mit heißer Quelle und Geysir, darunter sieht man im Schnitt Wasseradern und glühend heißes Gestein. Der Bohrwagen steht links in sicherem Abstand.
- **Bewegung:** Bohrwagen fährt von x 20 nach x 70 (rechts). Dampf steigt **nach oben** (Animation in `heisse_quelle`).
- **Objekte:** `geysir` (vorhanden), `heisse_quelle`, `felsen`.
- **Wissenskasten:** „Je tiefer man in die Erde kommt, desto heißer wird es. Ein Geysir spritzt heißes Wasser und Dampf nach oben.“
- **Text 4–5:** „Hier unten wird es warm. Eine heiße Quelle blubbert und dampft. Der Geysir spritzt heißes Wasser hoch in die Luft!“
- **Text 6–8:** „Je tiefer {kind.name} kommt, desto wärmer wird es. Unten liegt heißes Gestein, das Wasser in der Erde aufheizt. Eine heiße Quelle dampft ruhig vor sich hin. Beim Geysir staut sich das heiße Wasser, bis der Druck so groß ist, dass eine Fontäne aus Wasser und Dampf in die Höhe schießt. Das Wasser ist viel zu heiß zum Baden!“

### Seite 7 · `e7` „Der Vulkan von innen“ — Hintergrund `bg_vulkanland`
- **Szene:** Ein aufgeschnittener Vulkan wie eine Torte: Magmakammer unten, Schlot, Krater oben, Lava fließt an der Außenseite **bergab**. Der Bohrwagen steht am Rand auf einer Wiese in sicherem Abstand, das Kind staunt (`expr:'wow'` ist am Kind im Bullauge nicht zu sehen, deshalb `arms:'up'`).
- **Bewegung:** Bohrwagen von x 18 nach x 50 (rechts). Lava-Brocken am Krater steigen auf (Animation in `vulkan_schnitt`, Aufwärtsrichtung), Rauch steigt nach oben.
- **Wissenskasten:** „Unter der Erde heißt das flüssige Gestein Magma, an der Oberfläche heißt es Lava.“
- **Text 4–5:** „Tief im Berg ist es glühend heiß. Dort sammelt sich flüssiges Gestein: Magma. Es steigt nach oben und kommt aus dem Vulkan heraus.“
- **Text 6–8:** „Wie bei einem aufgeschnittenen Kuchen schaut {kind.name} in den Vulkan hinein. Tief unten sammelt sich geschmolzenes Gestein in der Magmakammer. Das Magma ist leichter als das feste Gestein um es herum und steigt durch den Schlot nach oben. Bricht der Vulkan aus, fließt es als Lava den Berg hinab. Der Bohrwagen hält zum Glück weit weg an.“

### Seite 8 · `e8` „Mantel und Kern“ — Hintergrund `bg_erdkern`
- **Szene:** Eine große Erdkugel mit herausgeschnittenem Viertel zeigt die Schichten (wie ein Apfel). Der Bohrwagen steht parkend links unten, das Kind schaut aus dem Bullauge.
- **Bewegung:** Die Erdkugel dreht sich nicht; sie wächst sanft ein (`s` 1.0 → 1.1). Bohrwagen steht (keine Bewegung).
- **Objekte:** `erdkugel_schnitt` (p `ausschnitt` = `viertel`), `bohrwagen`, `funkeln`-artige Sterne als Hintergrunddeko.
- **Wissenskasten:** „Die Erde hat vier Schichten: Kruste, Mantel, äußerer Kern und innerer Kern. Die Kruste ist im Vergleich so dünn wie die Schale eines Apfels.“
- **Text 4–5:** „Die Erde ist innen wie ein Apfel: Schale, Fruchtfleisch und Kern. Der Kern ist so heiß wie die Oberfläche der Sonne. Dorthin kann niemand fahren.“
- **Text 6–8:** „So sieht die Erde aufgeschnitten aus, ähnlich wie ein Apfel. Ganz außen liegt die Kruste, auf der wir leben: nur etwa 5 bis 70 Kilometer dick. Darunter kommt der dicke, heiße Mantel aus zähem Gestein. Dann folgt der äußere Kern aus flüssigem Eisen und Nickel, und ganz innen ruht der feste innere Kern, etwa 5000 bis 6000 Grad heiß. Das ist so heiß wie die Oberfläche der Sonne! Das tiefste Bohrloch der Welt ist nur etwa 12 Kilometer tief. Bis zum Kern kommt kein Bohrwagen.“

### Seite 9 · `e9` „Zurück an die Oberfläche“ — Hintergrund `bg_erdschichten`
- **Szene:** Der Bohrwagen bohrt sich schräg **nach oben** durch die Schichten zurück zur Wiese; oben scheint die Sonne.
- **Bewegung:** von (x 60, y 190, r −24°) nach (x 218, y 124, r 0°): nach rechts oben, Nase schaut in Fahrtrichtung → ohne flip, `r` negativ (gegen den Uhrzeigersinn). Sonne geht nicht unter.
- **Wissenskasten:** „Forscher wissen vom Erdinneren durch Bohrungen, durch Vulkangestein und durch Erdbebenwellen, die durch die ganze Erde laufen.“
- **Text 4–5:** „Der Bohrwagen fährt zurück nach oben. Da ist die Wiese und die Sonne! {kind.name} hat heute viel gesehen. Unter unseren Füßen steckt eine ganze Welt. Bohr, bohr, bohr – das war toll!“
- **Text 6–8:** „Der Bohrwagen kehrt um und bohrt sich nach oben, vorbei an Fels, Höhlen und Quellen. Endlich scheint wieder die Sonne! {kind.name} weiß jetzt: Unter der Wiese steckt eine ganze Welt. Bis zum Mittelpunkt der Erde kann niemand fahren, aber Forscher können vieles herausfinden. Bohr, bohr, bohr – was steckt wohl tief im Boden vor? Jetzt weißt du es!“

## Grafikliste

### Neue Symbole
| Symbol | Beschreibung (echte Merkmale) | Blick/Richtung |
|---|---|---|
| `bohrwagen` | Robuste orangefarbene Kabine mit rundem Bullauge (ausgestanzt, damit man das Kind dahinter sieht, Stahlrahmen mit Schrauben), Nieten, Panzerplatten; darunter breite dunkle Raupenketten mit Laufrädern und Kettenglied-Muster; vorn eine kräftige Halterung und der **große Spiralbohrer** (Kegel mit schraubenförmigen Stahlwindungen, Spitze rechts); Scheinwerfer oben vorn mit Lichtkegel; Rundumleuchte gelb (blinkt), Lüftungsrohr hinten | Bohrer vorn = rechts |
| `bohrwagen_innen` | Hintergrundscheibe für das Bullauge (warm beleuchtetes Wageninnere mit Armaturen), liegt hinter dem Kind | – |
| `bg_erdschichten` | Schnittbild: Himmel mit Wolke, Wiese oben, darunter Humus, Lehm, Sand, Kies, Fels, Tiefenfels in leicht welligen Bändern mit Körnung, Steinen, Wurzeln, Würmern | – |
| `bg_felswand` | Geschichtete Felswand in Bändern (Ocker, Grau, Rot, Sand), Gangboden unten, Lichtschimmer | – |
| `bg_tropfsteinhoehle` | Höhle mit Gewölbe, ferne Tropfsteine als Dunstsilhouetten, Boden mit Pfützen, warmes Licht von links | – |
| `bg_kristallhoehle` | Violett-blaue Höhle, viele kleine Wandkristalle (Hintergrund), Felsvorsprung rechts für die Edelsteine, weicher Glanz | – |
| `bg_geysirfeld` | Oben dampfende Landschaft mit Hügeln und gelb-weißer Mineralkruste, unten Schnitt durch die Erde mit Wasseradern (blau), Dampfblasen und glühendem Gestein | – |
| `bg_vulkanland` | Himmel mit warmem Dunst, ferne Berge, grüne Wiese, Rauchfahne | – |
| `bg_erdkern` | Dunkler blau-violetter Raum mit weichem warmem Leuchten in der Mitte, kleine Sternchen | – |
| `stalaktit` | Tropfsteinzapfen von der Decke (Ursprung = Ansatz an der Decke, wächst nach unten); Parameter `n` (1–3 Zapfen), `tropfen`; fallender Tropfen als Animation (nach **unten**) | hängt |
| `stalagmit` | Stehender, oben abgerundeter Tropfstein, Fuß breit | steht |
| `tropfsteinsaeule` | Stalaktit und Stalagmit sind zur Säule verwachsen; Parameter `h` | steht |
| `kristall` | **Besitzer: erdinneres.** Sechskantige Säulen mit Spitze (drei sichtbare Flächen in drei Helligkeiten, Facetten an der Spitze), auf grauem Muttergestein; Parameter `farbe` (klar/lila/rosa/…), `gruppe` (1, 3 oder 5 Kristalle in verschiedenen Winkeln) | – |
| `druse` | Aufgeschnittene Geode: raue braungraue Schale, heller Achatring, innen Reihen violetter Amethystspitzen nach innen, Glanzpunkte | – |
| `pyrit` | Kleine Gruppe goldgelber Würfel (Vorderfläche, Oberseite, Seitenfläche, feine Riefung), metallischer Glanz, auf Gestein | – |
| `edelstein` | Geschliffener Stein (Seitenansicht: Tafel, Krone mit Facetten, Pavillon), Glanzlicht, kleine Funkelsterne; Parameter `farbe` | – |
| `fossil_im_fels` | Gesteinsplatte mit versteinertem Ammonit (Spirale mit Rippen), Trilobit (dreiteiliger Körper, Kopfschild mit Augen, Schwanzschild) oder Fischskelett (Gräten, Schädel, Schwanzflosse, Flossen); Parameter `art` | Fisch/Trilobit/Ammonit nach rechts |
| `hoehlen_fledermaus` | Schlafende Fledermaus, kopfüber hängend, Flügel um den Körper gefaltet, Ohren, geschlossene Augen (Ursprung = Füße an der Decke) | hängt |
| `heisse_quelle` | Rundes, türkisfarbenes Wasserbecken mit gelb-orangem Mineralrand und weißen Sinterterrassen, Blasen, Dampfschwaden steigen **nach oben** (Animation) | – |
| `vulkan_schnitt` | **Besitzer: erdinneres.** Erdblock mit aufgeschnittenem Vulkan: Aschen-/Lavaschichten im Kegel, Schlot, Magmakammer, Krater mit Rauch, Lavastrom bergab; Parameter `ausbruch`; Blasen im Schlot steigen auf | – |
| `erdkugel_schnitt` | Kugel mit Ausschnitt (Parameter `ausschnitt`: `viertel`/`ganz`), Schichten in Farben ohne Schrift: Kruste (braun), Mantel (rotorange), äußerer Kern (orange-gelb), innerer Kern (hellgelb); Außenhaut blau mit grünen Landflächen | – |
| `grubenlampe` | Hängende Laterne mit Haken (Ursprung = Aufhängepunkt), Gitter, warmes Licht | hängt |

### Wiederverwendet
`sonne`, `wolke`, `baum`, `geysir`, `felsen`, `stein`/Pilze nur wenn nötig, `kind`.

## Sachprüfung (Stand 30.12.2026)
- Erdradius ≈ 6371 km (≈ 6400): Strecke Berlin–New York ≈ 6400 km (rund 6380) – „ungefähr“ ist korrekt.
- Kruste: ozeanisch ≈ 5–10 km, kontinental bis ≈ 70 km → „etwa 5 bis 70 km“.
- Innerer Kern: fest, Eisen-Nickel, ≈ 5000–6000 °C (Angaben schwanken); Sonnenoberfläche ≈ 5500 °C → „so heiß wie die Oberfläche der Sonne“ ist üblich und korrekt.
- Äußerer Kern: flüssig (Eisen, Nickel). Mantel: festes, aber zähes Gestein (nicht flüssig!) – Text sagt „zäh“.
- Kola-Bohrung ≈ 12,26 km (tiefstes Bohrloch).
- Tropfsteine ≈ 1 cm in 100 Jahren: gängiger Richtwert, regional stark schwankend → „etwa“.
- Trilobiten sind Gliederfüßer (entfernt mit Krebsen und Spinnen verwandt) → „Verwandter der Krebse“ ist vereinfacht, aber vertretbar; Ammoniten sind Kopffüßer (mit Tintenfischen verwandt). Reihenfolge Trilobit (älter) < Ammonit < Fisch (jünger) im Bild passt zur Erdgeschichte; als Regel steht nur „meist älter“.
- Pyrit = „Katzengold“ (auch „Narrengold“).
- Magma (unter der Erde) – Lava (an der Oberfläche).
- Fledermäuse hängen kopfüber; in Höhlen Winterschlaf möglich → ruhig schlafend dargestellt.

## Offene Punkte
- Der Bohrwagen mit Bullauge-Kind besteht aus drei Ebenen (innen, Kind, Wagen); ein späterer Editor sollte sie koppeln.
- `kristall` und `vulkan_schnitt` sind für spätere Geschichten freigegeben (Besitzer erdinneres), ebenso `edelstein`, `druse`, `pyrit`.
