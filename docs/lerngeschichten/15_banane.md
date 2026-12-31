# 15 · banane – Die Reise einer Banane

**Alter:** 4–8 Jahre (Textstufen 4–5 und 6–8) · **Seiten:** 11 (im Plan 9; Hafen/Kran und Meer/Ankunft wurden getrennt, damit die Größenverhältnisse stimmen) · **Besetzung:** `kind` begleitet die Banane.

## Lernziele
- Bananen wachsen in warmen Ländern (Beispiel Ecuador); die Pflanze ist eine Staude, kein Baum; die Früchte biegen sich nach oben zum Licht.
- Bananen werden grün geerntet, gewaschen, verpackt, im Kühlcontainer per Lkw und Schiff (etwa zwei Wochen, Atlantik) transportiert.
- In der Reiferei werden sie gelb (Stärke wird zu Zucker; Reifegas, das auch Äpfel abgeben).
- Transport kostet Energie; Obst aus der Region hat einen kürzeren Weg; faire Arbeitsbedingungen (ein Satz, kein Logo).
- Bioabfall wird zu Kompost.

**Refrain:** „Von weit, weit her kommt die Banane zu uns.“

## Seiten (Kernaussage = Wissenskasten)
| Nr | ID | Hintergrund | Szene und Bewegung (Richtung) | Kernaussage |
|---|---|---|---|---|
| 1 | ba1 | bg_kueche | Banane auf dem Tisch wackelt, Globus; Kind staunt | Bananen wachsen nur in warmen Ländern |
| 2 | ba2 | bg_plantage | Pflanzen (Blüte / grüne Früchte / blaue Hülle) wachsen leicht; Arbeiter läuft nach rechts | Staude, kein Baum; Früchte biegen sich nach oben |
| 3 | ba3 | bg_plantage | Kabelbahn: Stauden gleiten nach rechts; Arbeiter mit Staude geht nach rechts | Grün geerntet |
| 4 | ba4 | bg_packhalle | Bananenhände treiben im Becken nach rechts; Karton wird nach rechts zur Palette getragen | Hand und Finger; faire Arbeit |
| 5 | ba5 | bg_hafen_ba | Lkw fährt nach rechts (Fahrerhaus vorn rechts, ohne flip); ferner Kran und Schiff | Kühlcontainer, ca. 13 Grad |
| 6 | ba6 | bg_hafen_ba | Kran senkt Kühlcontainer (Seil wird länger) auf den Stapel | Container sind genormt |
| 7 | ba7 | bg_meer | Schiff fährt nach rechts (Bug rechts), Kind oben auf den Containern fährt mit | Transport kostet Energie |
| 8 | ba8 | bg_hafen_ba | Schiff fährt nach rechts unter den Kran, Kran hebt Container; Kühl-Lkw wartet | Hafen: be- und entladen |
| 9 | ba9 | bg_reiferaum | Überblendung grün → gelb | Stärke wird Zucker |
| 10 | ba10 | bg_laden | Kind geht nach rechts zum Obstregal | Je weiter, desto mehr Energie |
| 11 | ba11 | bg_garten | Schale fliegt nach rechts in die Biotonne | Bioabfall wird Kompost |

Texte (Stufe 4–5 / 6–8) stehen in `banane.story.js` (Arbeitskopie).

## Richtungsregeln
Alle Fahrzeuge und das Schiff sind nach rechts gezeichnet und bewegen sich nur nach rechts, ohne `flip`. Der Kran senkt/hebt nur senkrecht (Seil `ba_seil` ist an die Laufkatze gebunden; Seillänge = Skalierung). Frontal gezeichnete Menschen laufen in Bewegungsrichtung nach rechts.

## Grafikliste (neu, Präfix `ba_`/`bg_`; `lkw` gehört dieser Geschichte)
`banane` (reife: gruen/halb/gelb/fleckig, offen), `bananenhand`, `bananenstaude_ernte` (Hülle blau), `bananenpflanze` (alter: jung/bluete/gruen, huelle), `plantagenarbeiter` (trag), `container` (Kühlcontainer, blau-weiß, Schneeflocke, kran), `ba_seil`, `ba_kran` (Kran ohne Last), `lkw` (last: container/kuehlkoffer/leer), `ba_karton`, `ba_palette`, `ba_wasserbecken`, `ba_schale`, `ba_biotonne`, `ba_kompost`, `ba_obstregal`, `ba_haken`, `ba_kabelmast`, Hintergründe `bg_plantage`, `bg_packhalle`, `bg_reiferaum`, `bg_garten`, `bg_hafen_ba`.
Wiederverwendet: `tisch`, `globus`, `bg_kueche`, `bg_laden`, `beruf`, `containerschiff`, `wellen`, `bg_meer`, `moewen`, `kind`.

## Sachprüfung / offene Punkte
- Ecuador, grüne Ernte, Büschel „Hand“/„Finger“, ca. 13 °C, ca. zwei Wochen, Reifegas (Äpfel geben es ebenfalls ab), Stärke → Zucker: gesichert; Zahlen mit „etwa“.
- Größenverhältnisse sind kindgerecht, nicht maßstäblich (Kind kleiner als reale Proportionen zum Lkw).
- Kein Text im Bild; Schilder sind leer, Bildzeichen (Banane, Schneeflocke, Blatt) statt Schrift.
