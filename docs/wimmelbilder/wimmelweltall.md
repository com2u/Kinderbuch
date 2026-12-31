# Wimmelbild „Ein Blick ins Weltall“ (`wimmelweltall`)

## Idee
Ein buntes, belebtes Bild vom Weltraum: tiefblauer Himmel mit Nebeln, Sternfeldern, Milchstraße und einer Spiralgalaxie. Von der Sonne links reihen sich die Planeten nach rechts (Reihenfolge und Farben stimmen, Größen sind kindgerecht nicht maßstäblich). Dazu viel Raumfahrt und Astronomie – Teleskope, Sonden, Fahrzeuge, Sternbilder, Himmelsereignisse. Wenige, kleine Menschen (nur am Fernrohr und beim Zelten).
Bildformat A4 quer (297 × 210 mm), Hintergrund `bg_ws_weltall`, Symbol-Präfix `ws_`. Keine Schrift im Bild.

## Bildaufbau (Zonen)
- **Links Mitte:** Sonne (angeschnitten), gestrichelte Planetenbahnen kreisen um sie.
- **Von links nach rechts:** Merkur, Venus, Erde (mit Mond, Sputnik, Navigationssatellit), Mars (Rover), Asteroidengürtel (senkrechtes Band), Jupiter mit Monden, Saturn mit Ringen, Uranus, Neptun, Pluto mit Charon.
- **Oben:** Großer Wagen, Kassiopeia, Plejaden, Mondphasen-Reihe, Ringnebel, Raumsonde, Weltraumteleskop; oben rechts Spiralgalaxie, Pulsar, rosa Nebel.
- **Mitte unten:** Raumfähre, Rakete beim Start, Raumstation mit Roboterarm, Raumkapsel im Anflug.
- **Links unten (Erde bei Nacht, mit Horizont und Lufthülle):** Sternwarte, Radioteleskop, Fernrohr mit Kindern, Zeltlager mit Lagerfeuer, Picknick, kleine Siedlung, Tiere.
- **Rechts unten (Mondoberfläche mit Kratern):** Landefähre, Flagge, Astronaut, Mondauto, Alien, UFO mit Strahl.
- Tiefe: Nebel und Galaxie ganz hinten (Ebene 1,01), Planeten und Fahrzeuge mittig, Bodenobjekte vorn (Ebene = 1 + y/300).

## Symbole
**Neu (28 + Hintergrund), Größe = viewBox der Umrissbox x y b h:**
`ws_hubble` (Weltraumteleskop, -60 -75 135 150) · `ws_mondlander` (-56 -88 112 101) · `ws_mondauto` (-51 -68 101 80) · `ws_shuttle` (Raumfähre, -65 -69 136 87) · `ws_voyager` (Raumsonde, -86 -69 165 133) · `ws_sonnensegler` (-69 -75 138 106) · `ws_sputnik` (-78 -37 98 75) · `ws_gps` (Navigationssatellit, -84 -52 147 80) · `ws_sojus` (Raumkapsel, -51 -59 114 114) · `ws_astronaut` (Parameter `pose:'steht'`, `leine:[dx,dy]`, -42 -53 82 95) · `ws_sternwarte` (-40 -62 80 73) · `ws_radioteleskop` (-49 -107 108 121) · `ws_refraktor` (Fernrohr, -41 -86 90 99) · `ws_ufo` (Parameter `strahl`, `farbe`, `band`, -40 -34 81 53) · `ws_roboterarm` (-33 -73 139 85) · `ws_meteorit` (-96 -38 126 58) · `ws_mondphasen` (-29 -25 217 53) · `ws_signal` (3 -22 30 43) · `ws_sternbild` (`art`: wagen, orion, kassiopeia, plejaden; -15 -21 118 54) · `ws_nebel` (`art`: rosa, blau, ring; -62 -43 117 86) · `ws_pulsar` (-83 -39 166 78) · `ws_schwarzesloch` (-65 -38 130 75) · `ws_pluto` (-22 -36 45 45) · `ws_charon` (-10 -17 21 21) · `ws_trabant` (`art`: io, europa, titan, ganymed; -20 -32 40 40) · `ws_finsternis` (-42 -42 80 80) · `ws_bahn` (Umlaufbahn, gestrichelt, `rx`, `ry`) · `ws_funkeln` (Funkelstern, `c`) · Hintergrund `bg_ws_weltall` (0 0 297 210).

**Vorhanden und wiederverwendet:** sonne_gross, merkur, venus, erde, ss_mond, mars, jupiter, saturn, uranus, neptun, komet, asteroid (viele Varianten `v`), asteroiden, galaxie, mars_rover, raumstation, satellit, rakete, planet, helm, alien, flagge, sternschnuppe, rauch, kind, elternteil, baum, tanne, tanne_gruppe, haus, windrad, zelt, lagerfeuer, hund, katze, hase, fuchs, eule, fledermaus, picknickdecke, picknickkorb, rucksack, blume, globus, zaun.

Zahlen: 129 Objekte, 74 verschiedene Symbole (28 neue + Hintergrund + 45 vorhandene).

## Mini-Geschichten (Zu erzählen)
1. **Die Raumsonde funkt nach Hause:** Die Raumsonde dreht ihre Schüssel zur Erde, die Funkbögen laufen quer durchs Bild – ihr Bild braucht Stunden bis zur Erde.
2. **Der Astronaut repariert das Teleskop:** Mit Sicherungsleine schwebt er am Weltraumteleskop und greift nach dem Sonnenflügel.
3. **Der Komet kommt der Sonne nah:** Sein Schweif zeigt immer von der Sonne weg (hier nach rechts oben), obwohl der Komet nach links unten fliegt.
4. **Die Rakete startet:** Flamme, Rauchwolken am Boden, ein Kind am Fernrohr jubelt, die Eltern schauen zu.
5. **Die Raumkapsel dockt an:** Die Kapsel fliegt mit der Nase voraus auf den Andockstutzen der Raumstation zu; der Roboterarm greift derweil eine Kiste.
6. **Das UFO besucht die Saturnringe:** Ein freundliches Alien schaut aus der Kuppel und staunt über die Ringe.
7. **Der Satellit umkreist die Erde:** Sputnik, Navigationssatellit und Mond ziehen auf gestrichelten Bahnen um die Erde.
8. **Der Rover fährt auf dem Mars:** Er steht oben auf dem roten Planeten und schaut sich um.
9. **Der Meteorit fliegt zur Erde:** Er glüht und zieht einen Feuerschweif hinter sich her.
10. **Erstkontakt auf dem Mond:** Das Alien winkt dem Astronauten zu; daneben fährt das Mondauto zur Landefähre.
11. **Das UFO sammelt einen Mondstein ein:** Im Lichtstrahl schwebt ein kleiner Stein nach oben.
12. **Der Fuchs und der Hase:** Auf der Wiese beobachtet der Fuchs den Hasen (beide schauen zueinander).
13. **Zeltlager unter Sternen:** Kind, Hund, Katze und Lagerfeuer am Zelt; die Eule schaut vom Baum zu.
14. **Wem gehört der Helm?** Ein Astronautenhelm treibt allein neben der Rakete.
15. **Die Sternwarte öffnet ihre Kuppel:** Das Fernrohr schaut in den Himmel Richtung Sternbild Orion.

## Das kann man hier lernen
- Die Planeten in Reihenfolge: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.
- Die Sonne ist ein Stern und der Mittelpunkt unseres Sonnensystems.
- Merkur ist der kleinste Planet und der Sonne am nächsten; Venus ist von dicken Wolken umhüllt.
- Mars ist rot (rostiger Staub); dort fahren Rover.
- Zwischen Mars und Jupiter liegt der Asteroidengürtel mit vielen Gesteinsbrocken.
- Jupiter ist der größte Planet (Roter Fleck, Monde Io, Europa, Ganymed); Saturn hat auffällige Ringe, Titan ist sein großer Mond; Uranus liegt gekippt und hat dünne Ringe; Neptun ist tiefblau.
- Pluto ist ein Zwergplanet mit herzförmiger heller Fläche; Charon ist sein großer Mond.
- Ein Komet hat einen Schweif, der immer von der Sonne weg zeigt.
- Die Mondphasen: Neumond, zunehmender Mond, Vollmond, abnehmender Mond.
- Eine Sonnenfinsternis entsteht, wenn der Mond vor die Sonne tritt.
- Der Erste Satellit hieß Sputnik; heute helfen Satelliten bei Navigation und Wetter.
- Das Weltraumteleskop schaut ohne störende Luft weit ins All; Astronauten haben es draußen repariert.
- Raumsonden wie Voyager funken mit einer großen Schüssel zur Erde.
- Die Mondlandefähre hat goldene Folie und vier Beine; das Mondauto hat Drahtgeflecht-Räder.
- Die Raumfähre landete wie ein Flugzeug; Kapseln bringen Astronauten zur Raumstation.
- Radioteleskope fangen Funkwellen aus dem All auf; Sternwarten haben eine drehbare Kuppel.
- Sternbilder: Großer Wagen, Orion, Kassiopeia (W-Form); die Plejaden sind ein Sternhaufen.
- Ein Nebel ist eine riesige Gaswolke; Pulsare blinken wie Leuchttürme; ein Schwarzes Loch zieht alles an.
- Sonnensegler werden vom Licht der Sonne angeschoben.

## Offene Mängel
- Die Größen der Himmelskörper sind absichtlich nicht maßstäblich; Pluto steht aus Platzgründen unter Neptun.
- Die Raumsonde ist gedreht (Schüssel zur Erde) und wirkt dadurch etwas ungewohnt; Roboterarm und Astronauten sind winzig und für Details Zoom nötig.
- Der Asteroidengürtel berührt den Bug der Raumfähre und die Funkbögen leicht.
- `ws_pulsar` und `ws_signal` sind eher schematisch gezeichnet.
- Die Erdhorizont- und Mondfläche sind im Hintergrund fest eingebaut; Bodenobjekte sind darauf abgestimmt (nicht verschiebbar ohne Ebenenanpassung).
