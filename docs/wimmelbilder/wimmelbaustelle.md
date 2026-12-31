# Wimmelbild „Auf der großen Baustelle“ (`wimmelbaustelle`)

**Idee:** Eine große Baustelle am Stadtrand. Das Bild zeigt, **wie gebaut wird**: von links nach rechts und von hinten nach vorn lassen sich die Bauphasen ablesen (Aushub → Fundament → Rohbau → Dach → Straße). Es besteht fast nur aus Maschinen, Geräten und Material, Menschen gibt es nur sechs, klein und mit Helm.

- Hintergrund: `bg_bs_baustelle` (Himmel mit Sonne und Wolken, Stadtsilhouette mit Kirchturm und Fernsehturm, grüner Hügel, Baugrube mit Rampe, Straßenbett mit frischem Asphalt und Schotter, Pfützen).
- Lieferung: `bild.json` mit 121 Objekten, 77 verschiedenen Symbolen (davon 63 neu: 62 `bs_…` plus der Hintergrund; 14 vorhandene).
- Symbole werden mit dem Präfix `bs_` geführt. Es gibt insgesamt 64 neue Symbole plus den Hintergrund. `bs_dachstuhl` und `bs_schuttrutsche` sind gezeichnet, stehen aber nicht im Bild (frei für andere Bilder/Editor).

## Bildaufbau (Zonen)
| Zone | Ort (x/y in mm) | Inhalt | Bauphase |
|---|---|---|---|
| A Baugrube | links, 4–128 / 126–170 | Kettenbagger, Minibagger, Rüttelplatte, Presslufthammer, Fundamentplatte mit Eisen, Bewehrungskorb und -matte, kleiner Mischer, Schubkarre mit Sand, Leiter, Pfütze mit Frosch | 1 Aushub, 2 Fundament |
| B Rampe | 130–175 / 150–172 | Kipper wird vom Bagger beladen, Erdhaufen, Radlader, Raupe, Kieshaufen | 1 Aushub |
| C Rohbau | Mitte, 127–205 / 40–150 | Hochhaus-Rohbau (unten fertig mit Fenstern, dann Mauerwerk, oben nur Stützen und Decken, Eisen ragen heraus), Rohrgerüst mit Brettern und Leiter, Bauaufzug, Treppenhauskern | 3 Rohbau |
| D Turmkran + Haus | rechts, 207–290 / 20–160 | Turmdrehkran hebt Balken, Haus mit Mauern und Dachstuhl, Dachziegel, Fensterpaket, Mauer im Bau | 4 Dach |
| E Lager | rechts, 175–297 / 156–180 | Ziegelstapel, Gabelstapler, Teleskoplader, Bauwagen, Dixi, Kabeltrommeln, Betonrohre, Pausenbank mit Hund | Versorgung |
| F Straße | vorn rechts, 146–297 / 178–207 | Walze, Asphaltfertiger, Kipper mit Asphalt, Pylonen, Absperrband | 5 Straße |
| G Vorn links | 0–150 / 175–209 | Autokran senkt Betonrohr in die Grube, Betonmischer füllt die Betonpumpe, Pumpenmast reicht zum Rohbau, Werkzeuge am Boden | Versorgung |
| H Himmel | oben | Sonne, Wolken, Kirchturm, Fernsehturm, Flugzeug, Drachen, Möwen | – |

## Symbole
**Neu gezeichnet (Präfix `bs_`, 64 + Hintergrund):** Fahrzeuge: `kettenbagger`, `minibagger`, `radlader`, `raupe`, `kipper` (Parameter `kipp`, `last`), `betonmischer`, `autokran` (`last`: fenster/rohr), `betonpumpe` (Mast `l`, `v`), `walze`, `fertiger`, `stapler` (`last`: palette/ziegel/saecke), `teleskoplader` (`last`). Bauwerke und Großes: `turmkran` (`last`: balken/kuebel/palette), `rohbau`, `rohbauhaus`, `fundament`, `geruest`, `bauaufzug`, `container` (auch Bauwagen), `mauer`, `dachstuhl`. Material: `ziegelpalette`, `dachziegel`, `fensterpaket`, `betonplatten`, `betonrohre`, `bewehrung`, `bewehrungsmatte`, `sandhaufen` (auch Kies), `balken`, `schuttmulde`, `schuttrutsche`, `kabeltrommel`, `betonkuebel`. Absperrung/Sicherheit: `bauzaun`, `bake`, `pylone`, `absperrband`, `blinklicht`, `baulampe`, `stromverteiler`, `dixi`, `sitzbank`. Geräte und Werkzeug: `ruettelplatte`, `presslufthammer`, `schubkarre`, `mischer_klein`, `wasserwaage`, `hammer`, `saege`, `zollstock` (nur Gliederstriche), `bohrmaschine`, `schaufel`, `spitzhacke`, `eimer`, `bauhelm`, `planrolle`, `theodolit`, `messlatte`, `werkzeugkiste`, `brotdose`, `thermoskanne`, `leiter`. Figur: `arbeiter` (Helm, Warnweste ohne Logo; Parameter `arms`, `skin`, `hairC`, `weste`, `helm`).

**Vorhanden wiederverwendet:** `katze`, `vogel`, `hund`, `frosch`, `schnecke`, `schmetterling`, `ente`, `apfel`, `muelltonne`, `baum`, `strommast`, `moewen`, `flugzeug`, `drachen`.

Alle Fahrzeuge sind nach rechts gezeichnet (Vorderseite = Arbeitsrichtung). Gespiegelt (`flip`) sind: Betonmischer (rollt rückwärts an die Pumpe), Teleskoplader und Stapler (arbeiten nach links), Raupe (schiebt zum Kieshaufen), Bauzaun/Bake einzeln.

## Mini-Geschichten („Zu erzählen“)
1. **Bagger belädt Kipper:** Der Kettenbagger kippt seinen Löffel voll Erde in die Mulde des Kippers an der Rampe. Der Kipper bringt sie weg.
2. **Betonmischer füllt die Betonpumpe:** Der Mischer ist rückwärts an die Pumpe gefahren; der Mast der Pumpe reicht bis zum dritten Stock des Rohbaus.
3. **Kran hebt Balken:** Der Turmdrehkran trägt die Balken zum Haus mit dem Dachstuhl. Dort fehlt das Dach.
4. **Walze und Fertiger:** Der Fertiger legt heißen Asphalt aus, hinten walzt die Straßenwalze ihn glatt. Der Kipper mit dem nächsten Asphalt schiebt der Fertiger vor sich her.
5. **Gabelstapler bringt Paletten:** Der Stapler holt Säcke und fährt sie zum Ziegelstapel.
6. **Vermesser prüft die Höhe:** Das Vermessungsgerät steht am Grubenrand, die Messlatte in der Grube (Streifen statt Zahlen).
7. **Schubkarre fährt Sand:** Der Arbeiter schiebt den Sand zum kleinen Betonmischer.
8. **Autokran senkt ein Betonrohr** in die Baugrube.
9. **Polier zeigt den Plan:** Er deutet aufs Fundament, die Planrolle liegt daneben; der Presslufthammer und die Rüttelplatte arbeiten gleich dahinter.
10. **Pause:** Brotdose, Thermoskanne und Apfel liegen auf der Bank, der Hund wartet auf ein Stück Brot.
11. **Radlader und Raupe** schieben den Kieshaufen zusammen.
12. **Der Arbeiter auf dem Gerüst winkt** der Betonpumpe zu, die ihren Mast neben ihm ausfährt.
13. **Katze auf dem Bauzaun** schaut dem Papageien (Vogel) auf dem Zaun nach.
14. **Frosch in der Pfütze** der Baugrube sieht dem Bagger zu; Ente in der Pfütze auf der Straße.
15. **Kranführer-Aussicht:** Ein Drachen steigt neben dem Kran in den Himmel, ein Flugzeug zieht vorbei.

## Das kann man hier lernen
1. **Bauphasen:** Erst wird die Grube ausgehoben, dann das Fundament gegossen, dann wächst der Rohbau, dann das Dach, zuletzt die Straße.
2. **Bagger** graben mit Löffel am Arm; ein **Minibagger** passt in enge Gräben.
3. **Kipper** fahren Erde ab, indem sie die Mulde kippen.
4. **Betonmischer** drehen die Trommel, damit der Beton nicht hart wird; eine **Betonpumpe** bringt ihn mit dem Mast nach oben.
5. **Beton + Stahl:** Das Eisen (Bewehrung) macht Beton stabil.
6. **Turmdrehkran:** Das Gegengewicht hinten hält den Kran im Gleichgewicht.
7. **Autokran** steht auf Stützen, damit er nicht umkippt.
8. **Gerüst, Helm, Warnweste, Bauzaun, Absperrband und Pylonen** sorgen für Sicherheit.
9. **Rüttelplatte und Walze** machen den Boden fest und glatt; der **Fertiger** verteilt den Asphalt.
10. **Wasserwaage und Vermessungsgerät** zeigen, ob etwas gerade und richtig hoch ist.
11. **Mauern** werden versetzt gemauert, so hält sie besser.
12. **Dachstuhl** aus Holz trägt später die Dachziegel.
13. **Teleskoplader und Gabelstapler** heben Paletten, der Arm des Teleskopladers fährt aus.
14. **Baustellenlicht und Warnbake** zeigen Gefahren schon von weitem.

## Offene Mängel
- Das Bild ist im unteren Drittel dicht; Fertiger und Walze überdecken sich leicht mit Pylonen, Bake und Pumpenmast. Hintergrund (Himmel) ist bewusst ruhiger.
- Der Pumpenmast verläuft vor der Rampe (Kipper) und dem Gerüst; zusammen mit dem Autokran-Ausleger entsteht links eine diagonale Kreuzung.
- Der Rohbau ist eine Schnittansicht ohne Innenräume; der Bauaufzug steht vor der Fassade, nicht daran.
- Kein Mensch sitzt in den Fahrzeugen (nur Fahrerhäuser). Kein Schriftzug auf Fahrzeugen und Schildern.
- `bs_dachstuhl` und `bs_schuttrutsche` sind im Bild nicht enthalten.
- Animation nur beim Baustellenlicht (blinkt, SMIL).
- Der Wimmelbild-Typ hat keine eigene Suchliste (`interaktionen` leer).
