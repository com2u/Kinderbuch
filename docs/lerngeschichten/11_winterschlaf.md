# 11 · winterschlaf – Wie überwintern Tiere?

**Alter:** 4–8 Jahre (Textstufen 4–5 und 6–8) · **Format:** A4 quer · **Seiten:** 9 · **Besetzung:** `kind` (Entdecker:in)

## Lernziele
- Im Winter gibt es kaum Futter und es ist kalt – Tiere haben **verschiedene Wege**: wegziehen, Winterschlaf, Winterruhe, Kältestarre, Anpassung.
- Unterschiede kennen: **Winterschlaf** (Igel, Murmeltier, Fledermaus: Herzschlag und Körpertemperatur sinken stark, Fett als Vorrat) – **Winterruhe** (Eichhörnchen: schläft viel, wacht auf und frisst vom Vorrat) – **Kältestarre** (Frosch: wechselwarm).
- Zugvögel fliegen im Herbst weg und kommen im Frühling zurück.
- Vergessene Nussverstecke lassen neue Bäume wachsen. Schlafende Tiere nicht stören.

## Rahmenhandlung und Refrain
{kind.name} geht im Herbst durch den Wald und fragt sich, was die Tiere im Winter machen. Eine Station je Tier; am Ende ist Frühling und alle sind wieder da.
Refrain: „Jedes Tier hat seinen eigenen Weg durch den Winter.“

## Seiten
Alle Tiere sind nach rechts gezeichnet; links laufen/fliegen heißt `flip:true`. Maßstab: Tiere gegenüber dem Kind bewusst vergrößert (Bilderbuch).

| Nr. | Titel | Hintergrund | Objekte und Bewegung | Kernaussage |
|---|---|---|---|---|
| 1 | Herbst im Wald | `bg_herbstwald` | Kind winkt; sitzendes Eichhörnchen mit Nuss und Igel (stehen). 7 Herbstblätter (`herbstblatt`, Ahorn/Eiche/Birke) fallen von oben nach unten und drehen sich. | Winter = kalt, wenig Futter; vier Wege. |
| 2 | Die Kraniche ziehen weg | `bg_herbstland` | 7 Kraniche in V-Formation fliegen von **links nach rechts** (ohne flip, Kopf/Hals vorn, Beine hinten), Anführer vorn rechts, Flügel in drei Phasen. Kind schaut nach oben. | Zugvögel (Kranich, Storch, Star) ziehen im Herbst weg, kehren im Frühling zurück. |
| 3 | Der Igel im Laubhaufen | `bg_herbstwald` | Igel läuft nach **rechts** zum Haufen (blendet aus), Laubhaufen mit eingerolltem Igel blendet ein. Kind schaut zu. | Winterschlaf: Herzschlag/Temperatur sinken, Fett. |
| 4 | Das Eichhörnchen sammelt | `bg_herbstwald` | Eichhörnchen rennt mit Nuss nach **rechts** zum Baum (`vorratsversteck`); vergessene Nuss, daraus wächst ein Setzling (s und Deckkraft wachsen). | Winterruhe; vergessene Verstecke = neue Bäume. |
| 5 | Murmeltiere im Bau | `bg_bau_schnitt` | Kind geht auf dem Schnee nach rechts; drei schlafende Murmeltiere im Heunest (eines gespiegelt, nur Dekoration, keine Bewegung). | Echte Winterschläfer; Bau ist geschützt. |
| 6 | Der Frosch im Teich | `bg_teich_schnitt` | Fisch 1 schwimmt nach **rechts**, Fisch 2 nach **links** (`flip:true`); Frosch am Grund regungslos. Kind am Ufer. | Wechselwarm → Kältestarre. |
| 7 | Fledermäuse in der Höhle | `bg_hoehle_innen` | Fliegende Fledermaus (Seitenansicht) fliegt von links nach **rechts** in die Höhle und blendet aus, eine weitere hängt dann an der Decke; vier hängen schon kopfüber. Kind im Eingang. | Fledermäuse fressen Insekten → Winterschlaf, nicht stören. |
| 8 | Hase, Fuchs und Meisen | `bg_winterwald` | Hase blendet von braunem Sommerfell zu weißem Winterfell über (Fellwechsel); Fuchs geht nach **links** (`flip:true`, Kopf voran) am Rand entlang; Meisen (eine aufgeplustert) am Futterhäuschen; leichter Schneefall (nach unten). | Anpassung: Winterfell, Tarnung, Gefieder aufplustern. |
| 9 | Der Frühling kommt | `bg_fruehling` | Kraniche kehren von rechts nach **links** zurück (`flip:true`); Igel läuft nach rechts; Frosch auf Seerosenblatt, Murmeltier steht, Kind jubelt. | Alle wachen auf oder kehren zurück. |

### Texte (Stufe 4–5 | 6–8) und Wissenskästen
Die vollständigen Texte stehen in `winterschlaf.story.js` (Vorlayout). Sachprüfung der Aussagen:
- Zugvögel: Kraniche ziehen in V-Formation, wechseln vorn ab, Windschatten spart Kraft – korrekt. Stare: „viele“ (nicht alle) ziehen.
- Igel: Winterschlaf im Laubhaufen, Fett, Herzschlag/Temperatur sinken – korrekt; keine Zahlen genannt.
- Eichhörnchen: Winterruhe, wacht auf und frisst; Nüsse in Erde und Baumhöhlen; vergessene Nüsse → Bäume (Eichel/Haselnuss) – korrekt.
- Murmeltier: Gemeinschaftsbau, Heu, Eingang mit Erde verschlossen, „fast ein halbes Jahr“ (tatsächlich 6–7 Monate), echte Winterschläfer.
- Frosch: viele überwintern am Teichgrund (andere an Land); Wasser unter dem Eis nicht gefroren; wechselwarm – korrekt, Text sagt „kaum Luft und Kraft“.
- Fledermaus: Insektenfresser, Winterhöhle, Störung kostet Fettreserven.
- Schneehase: weißes Winterfell, schwarze Ohrspitzen bleiben; Fuchs Winterpelz; Meisen plustern auf (Luftpolster).

## Neue Grafiken (alle nach rechts blickend, Ursprung = Fußpunkt)
Besitzer-Regeln: `fledermaus`, `igel`, `eichhoernchen`, `kranich` gehören dieser Geschichte. `fledermaus` ist **bereits vorhanden** (Frontalansicht mit ausgebreiteten Flügeln) und wurde nicht überschrieben; stattdessen gibt es `fledermaus_haengend` und `fledermaus_seite`.

| Symbol | viewBox | Merkmale |
|---|---|---|
| `igel` (`kugel`) | -27 -28 61 37 | Stachelkuppel mit hellen Spitzen, spitze Schnauze mit schwarzer Nase, kleines Ohr, Füße; `kugel:1` = zusammengerollt mit schlafendem Gesicht. |
| `laubhaufen` (`igel`) | -60 -48 115 61 | Hügel aus 100+ einzelnen Blättern in Herbstfarben; `igel:true` mit eingerolltem Igel unter Vorderblättern. |
| `nuss` | -8 -15 16 19 | Nuss mit grünem Fruchtbecher, Glanz. |
| `herbstblatt` (`art`, `f`) | -11 -21 22 24 | Ahorn, Eiche oder Birke mit Blattadern, Farbe frei. |
| `setzling` | -17 -38 35 46 | Junger Baum mit drei Blättern auf einem Erdhügel. |
| `eichhoernchen` (`pose` sitz/lauf, `nuss`) | -43 -61 83 71 | Rotbraun, buschiger Schwanz, Ohrpinsel, helle Brust; sitzend mit Nuss in den Pfoten, rennend mit Nuss im Maul (Kopf rechts, Schwanz hinten). |
| `kranich` (`fl` auf/mitte/ab) | -66 -100 148 89 | Grauer Körper, langer dunkler Hals mit weißem Streifen, roter Scheitel, gelber Schnabel, schwarze Handschwingen, lange Beine nach hinten gestreckt. |
| `vorratsversteck` | -74 -165 148 186 | Herbstbaum mit Höhle voller Nüsse, Laub am Boden. |
| `murmeltier_schlaf` | -31 -33 62 41 | Zusammengerolltes Murmeltier, geschlossene Augen, Nagezähne. |
| `fledermaus_haengend` | -21 -53 41 64 | Krallen oben, in die Flügel gewickelt, Gesicht und Ohren unten, Ursprung am Kopf (Krallen bei y=-42). |
| `fledermaus_seite` | -34 -70 61 52 | Flug von der Seite, Kopf rechts, Flügel nach oben. |
| `frosch_starre` | -37 -37 74 47 | Blassgrüner Frosch, Augen zu, halb im Schlamm. |
| `schneehase` (`sommer`) | -26 -64 60 74 | Sitzend, lange Ohren mit schwarzen Spitzen; weiß oder braun. |
| `futterhaus` | -35 -89 70 102 | Pfosten, Dach mit Schnee, Körner, Meisenknödel. |
| `meise` (`plustern`) | -22 -24 40 30 | Blaumeise, normal oder aufgeplustert. |
| `fisch_teich` | -39 -38 79 45 | Goldbrauner Fisch mit roten Flossen, Kopf rechts. |
| Hintergründe | 0 0 297 210 | `bg_herbstwald`, `bg_herbstland`, `bg_winterwald`, `bg_fruehling`, `bg_bau_schnitt` (Schnitt durch Bau), `bg_teich_schnitt` (Schnitt durch Teich), `bg_hoehle_innen`. |

Wiederverwendet: `kind`, `fuchs`, `murmeltier`, `frosch`, `schnee`, `tanne_` (Hilfsfunktion im Hintergrund).

## Offene Punkte
- Flügelschlag der Kraniche ist nur als drei feste Posen (je Vogel unterschiedlich) gelöst, nicht animiert.
- Die Zahl der Winterschlafmonate und Herzschläge steht bewusst nicht im Text (nur „fast ein halbes Jahr“, „sehr langsam“).
- Kompass entfällt: „nach Süden“ steht nur im Text, im Bild fliegen die Kraniche nach rechts.
