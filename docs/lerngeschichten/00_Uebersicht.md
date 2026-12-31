# Lerngeschichten – 15 neue Konzepte (30.12.2026)

Ziel: Kinder (4–8 Jahre) lernen in einer spannenden Geschichte Themen kennen, die sie im Alltag selten sehen. Jede Seite hat eine **Kernaussage** (Wissenskasten, nur Stufe 6–8; in Stufe 4–5 steckt sie im Satz). Aufbau, Textstufen und Platzhalter wie bei den bestehenden Lerngeschichten (`meer`, `afrika`, `eis`, `berufe`, `zeit`, `stadt`).

Schon vorhanden und deshalb **nicht** doppelt: Meer/Tiefsee, Afrika-Safari, Südpol/Eis, Berufe, Uhr und Zeit, Wie funktioniert eine Stadt, Bauernhof, Mondreise, Regen, Deutschlandreise.

| Nr. | ID | Titel | Seiten | Kernthema | Datei |
|---|---|---|---|---|---|
| 1 | `dinos` | Zeitreise zu den Dinosauriern | 9 | Urzeit, Fossilien, Pflanzen- und Fleischfresser, Aussterben | `01_dinos.md` |
| 2 | `sonnensystem` | Reise durch das Sonnensystem | 10 | Sonne, acht Planeten, Monde, Ringe | `02_sonnensystem.md` |
| 3 | `regenwald` | Im Regenwald | 9 | Stockwerke, Tiere, Pflanzen, Menschen, Schutz | `03_regenwald.md` |
| 4 | `brot` | Vom Korn zum Brot | 9 | Getreide, Ernte, Mühle, Hefe, Backofen | `04_brot.md` |
| 5 | `wassertropfen` | Die Reise eines Wassertropfens | 9 | Wasserkreislauf | `05_wassertropfen.md` |
| 6 | `koerper` | Eine Reise durch den Körper | 9 | Zähne, Magen, Herz, Lunge, Gehirn, Knochen | `06_koerper.md` |
| 7 | `bienen` | Das Geheimnis der Bienen | 9 | Bienenvolk, Bestäubung, Schwänzeltanz, Honig | `07_bienen.md` |
| 8 | `erdinneres` | Reise zum Mittelpunkt der Erde | 9 | Erdschichten, Höhle, Kristalle, Vulkan | `08_erdinneres.md` |
| 9 | `burg` | Leben auf der Ritterburg | 9 | Mittelalter, Burg, Ritter, Handwerk | `09_burg.md` |
| 10 | `pharaonen` | Im Land der Pharaonen | 9 | Nil, Pyramiden, Pharao, Schreiber, Mumie | `10_pharaonen.md` |
| 11 | `winterschlaf` | Wie überwintern Tiere? | 9 | Zugvögel, Winterschlaf, Winterruhe, Vorrat, Winterfell | `11_winterschlaf.md` |
| 12 | `wueste` | Durch die Wüste | 8 | Dünen, Kamel, Oase, Wüstentiere, Tag und Nacht | `12_wueste.md` |
| 13 | `boden` | Unter unseren Füßen | 9 | Regenwurm, Maulwurf, Wurzeln, Pilze, Ameisen | `13_boden.md` |
| 14 | `orchester` | Wie klingt ein Orchester? | 9 | Instrumentenfamilien, Schall, hohe und tiefe Töne | `14_orchester.md` |
| 15 | `banane` | Die Reise einer Banane | 9 | Plantage, Schiff, Reifen, Handel | `15_banane.md` |

## Gemeinsame Regeln (gelten für alle 15)

- **Besetzung:** `kind` (Avatar) ist Entdecker:in, Text in Er/Sie-Form im Präsens mit den bekannten Platzhaltern (`{kind.name}`, `{kind.er_sie}` …). Keine Namen anderer Personen außer Figuren der Geschichte.
- **Seitenaufbau:** je Seite `erzaehl` (Stufe 4–5: 2–3 kurze Sätze, Stufe 6–8: 3–5 Sätze) und `wissen` (eine Kernaussage, ein bis zwei Sätze). Fachwörter werden beim ersten Mal erklärt. Zahlen nur, wenn sie gesichert sind; sonst „etwa“ oder „sehr viele“.
- **Sachrichtigkeit:** Aussagen gegenlesen, keine Vermenschlichung, die etwas Falsches lehrt (z. B. Kamelhöcker sind Fettspeicher, nicht Wasser; Kaktus gibt es nur in Amerika; Vögel sind Nachfahren der Dinosaurier; Spinnen sind keine Insekten).
- **Kein Text im Bild:** keine Buchstaben, Ziffern, Schilder mit Schrift, Hieroglyphen oder Notenschrift als Textersatz. Zeiger, Balken und Bildzeichen sind erlaubt.
- **Freundlich:** nichts Gruseliges. Raubtiere sind neugierig oder satt, nie angreifend; Aussterben und Tod werden ruhig und sachlich erzählt.
- **Richtungen (verbindlich):** Alle Tiere, Fahrzeuge, Figuren sind **nach rechts (+x) gezeichnet**. Was sich nach links bewegt oder nach links schaut, bekommt `flip:true`. Bei jeder Bewegung (`start` → `end`) zeigt die Vorderseite in Bewegungsrichtung: Bewegung nach rechts (x wächst) ohne `flip`, nach links (x sinkt) mit `flip:true`. Kein Rückwärtsfahren, kein Seitwärtsgehen. Fliegende Tiere: Schwanz hinten, Kopf vorn. Wasser, Rauch, Dampf, Magma fließen so, wie die Schwerkraft und der Text es sagen (Wasser bergab). Der Helfer prüft jede Seite im Start- und Endbild.
- **Grafiken:** Stil „Klare Linien“ (siehe `docs/04_Stilguide.md`), jede Grafik gleich beim ersten Mal sauber: echte Proportionen und Merkmale, Details (Fugen, Muster, Glanzlichter, Schattenseite), gut skalierbar, mit Vorschau geprüft und überarbeitet. Vorhandene Grafiken werden wiederverwendet, wenn sie passen.
- **Animation:** nur dort, wo sie etwas erklärt (Sand rieselt, Teig geht auf, Herz schlägt, Schall schwingt); sparsam, mit klarer Richtung.
- **Umsetzung:** Vorlayout (`prototypes/vorlayout/index.html`) ist die Quelle; daraus entstehen Spezifikation, Platzhaltergrafiken, Katalog-Metadaten und Seed-Dateien (siehe `docs/03_Offene_Fragen.md` Nr. 170).

## Seitenplan je Geschichte (Kurzfassung)

Die ausführlichen Konzepte (Seiten, Kernaussagen, Texte, Grafikliste mit echten Merkmalen, Bewegungsrichtungen) stehen in den Einzeldateien.

### 1 · dinos – Zeitreise zu den Dinosauriern
1 Im Museum: Skelett, Fossil leuchtet, Zeitreise beginnt · 2 Urwald der Urzeit: Farne, Langhals frisst von der Baumkrone · 3 Triceratops-Herde: drei Hörner, Nackenschild · 4 Der Tyrannosaurus: Fleischfresser (aus sicherem Versteck) · 5 Das Nest: Eier und Dino-Baby · 6 Nicht jedes Urzeittier ist ein Dinosaurier: Flugsaurier und Meeresreptil · 7 Ein heller Streifen am Himmel: Asteroid, Klimawechsel · 8 Fossilien: Forscher graben ein Skelett aus · 9 Die Dinos leben weiter: Vögel.

### 2 · sonnensystem – Reise durch das Sonnensystem
1 Start mit der Rakete · 2 Die Sonne ist ein Stern · 3 Merkur und Venus · 4 Erde und Mond · 5 Mars mit Rover · 6 Jupiter, der Riese · 7 Saturn und seine Ringe · 8 Uranus und Neptun · 9 Kometen und Asteroiden · 10 Heimflug, die Milchstraße.

### 3 · regenwald – Im Regenwald
1 Ankunft am großen Fluss · 2 Warm und feucht: Wolken, Regen · 3 Die Stockwerke des Waldes · 4 Am Boden: Blattschneiderameisen, Pilze · 5 Im Kronendach: Tukan, Ara, Affen · 6 Das Faultier und der Jaguar · 7 Fluss: Seerose, Kaiman-Ausguck, Fische · 8 Menschen im Wald, Kakao · 9 Warum der Wald wichtig ist.

### 4 · brot – Vom Korn zum Brot
1 Ein Korn in der Erde · 2 Das Feld wächst · 3 Ernte mit dem Mähdrescher · 4 In der Mühle · 5 Mehl wird Teig · 6 Hefe macht den Teig groß · 7 Im Backofen · 8 Die Bäckerei am Morgen · 9 Brot am Frühstückstisch, Brotsorten.

### 5 · wassertropfen – Die Reise eines Wassertropfens
1 Tropfi im Meer · 2 Die Sonne holt Tropfi nach oben (Verdunsten) · 3 Wolken entstehen · 4 Der Wind trägt die Wolke zum Berg · 5 Regen und Schnee · 6 Der Bach · 7 Der Fluss, Fische und eine Stadt (Wasserwerk) · 8 Mündung · 9 Wieder im Meer: der Kreislauf.

### 6 · koerper – Eine Reise durch den Körper
1 Winzige Kapsel · 2 Zähne und Mund · 3 Magen und Darm · 4 Das Herz pumpt Blut · 5 Die Lunge atmet · 6 Das Gehirn · 7 Knochen und Muskeln · 8 Haut und Sinne · 9 Aussteigen und gesund bleiben.

### 7 · bienen – Das Geheimnis der Bienen
1 Ein Sommermorgen am Bienenstock · 2 Im Stock: Waben, Königin · 3 Die Arbeiterinnen · 4 Nektar sammeln · 5 Bestäubung: Blüte, Apfel · 6 Der Schwänzeltanz · 7 Honig machen · 8 Der Imker · 9 Der Winter im Stock.

### 8 · erdinneres – Reise zum Mittelpunkt der Erde
1 Der Bohrwagen startet · 2 Erde und Gesteinsschichten · 3 Fossilien im Fels · 4 Tropfsteinhöhle · 5 Kristalle und Edelsteine · 6 Heiße Quellen und Geysir · 7 Der Vulkan von innen · 8 Mantel und Kern (Erdschnitt) · 9 Zurück an die Oberfläche.

### 9 · burg – Leben auf der Ritterburg
1 Die Burg auf dem Berg · 2 Zugbrücke und Tor · 3 Im Burghof · 4 Die Schmiede · 5 Rittersaal und Festmahl · 6 Vom Pagen zum Ritter · 7 Turnier · 8 Burgküche und Vorrat · 9 Der Turm, der Falkner, die Nacht.

### 10 · pharaonen – Im Land der Pharaonen
1 Am Nil · 2 Die Überschwemmung · 3 Pyramidenbau · 4 Die Pyramide von innen · 5 Pharao und Krone · 6 Der Schreiber · 7 Tempel und Götterbilder · 8 Mumie und Wandbilder · 9 Heute: Forscher und Sphinx.

### 11 · winterschlaf – Wie überwintern Tiere?
1 Herbst im Wald · 2 Kraniche fliegen nach Süden · 3 Der Igel · 4 Das Eichhörnchen sammelt Vorrat · 5 Murmeltiere im Bau · 6 Frosch am Teichgrund · 7 Fledermäuse in der Höhle · 8 Hase und Fuchs im Winterfell · 9 Der Frühling kommt.

### 12 · wueste – Durch die Wüste
1 Dünenmeer · 2 Karawane mit Kamelen · 3 Das Kamel · 4 Fennek und Skorpion · 5 Sandsturm · 6 Die Oase · 7 Nacht in der Wüste (Sterne, Kälte) · 8 Kakteen gibt es woanders.

### 13 · boden – Unter unseren Füßen
1 Das Kind schrumpft (Lupe) · 2 Der Regenwurm · 3 Wurzeln · 4 Der Maulwurf · 5 Die Ameisenstadt · 6 Pilze · 7 Samen keimt · 8 Kartoffeln und Möhren wachsen unten · 9 Kompost, die Erde gibt zurück.

### 14 · orchester – Wie klingt ein Orchester?
1 Der Konzertsaal · 2 Der Dirigent · 3 Streicher · 4 Holzbläser · 5 Blechbläser · 6 Schlagwerk · 7 Schall schwingt · 8 Hohe und tiefe Töne · 9 Applaus.

### 15 · banane – Die Reise einer Banane
1 Frühstück: Woher kommt die Banane? · 2 Auf der Plantage · 3 Ernte und Waschen · 4 Im Hafen · 5 Auf dem Meer · 6 Ankunft im Hafen, Kran · 7 Reiferei · 8 Im Laden · 9 Zurück am Tisch, Schale und Kompost.
