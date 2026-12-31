# 09 · burg – Leben auf der Ritterburg

Lerngeschichte für 4–8 Jahre (Textstufen 4–5 und 6–8), A4 quer, 9 Seiten. Regeln wie in `00_Uebersicht.md` (Er/Sie-Form im Präsens, Wissenskasten nur in Stufe 6–8, kein Text im Bild, Richtungsregel).

## Lernziele
Das Kind lernt,
1. wozu man im Mittelalter Burgen baute und aus welchen Teilen eine Burg besteht (Graben, Zugbrücke, Fallgitter, Ringmauer mit Zinnen und Wehrgang, Bergfried, Palas, Burghof);
2. wer auf einer Burg lebte und arbeitete (Burgherrin, Schmied, Koch, Falkner, Wächter, Ritter);
3. wie man Ritter wurde (Page → Knappe → Ritter) und wozu Rüstung, Schild und Wappen dienten;
4. wie man damals aß, heizte, Licht machte und Vorräte haltbar machte (Kamin, Fackeln, Keller, Salz/Rauch).

## Rahmenhandlung
{kind.name} steht vor einer großen Burg auf einem Berg. Ein freundlicher Ritter (Rappe/Schimmel-Pferd, rote Pferdedecke) lädt {kind.ihn_sie} ein, einen Tag auf der Burg zu verbringen. Die Reise führt vom Tor über Hof, Schmiede und Rittersaal zum Turnier, in die Küche und am Abend auf den Wehrgang, wo der Falkner seinen Falken fliegen lässt und die Nacht anbricht.
Besetzung: nur `kind` (Avatar, Pflicht). Die anderen Figuren sind Rollen der Geschichte (Ritter, Burgherrin, Schmied, Koch, Falkner, Wächter), ohne Eigennamen.

**Refrain:** „Fest steht die Burg auf dem Berg.“ (Ende der Seiten 1 und 9 im Erzähltext.)

## Seitenübersicht

| Seite | Titel | Kernaussage |
|---|---|---|
| b1 | Die Burg auf dem Berg | Burgen schützten Menschen und Land (ab dem 11. Jh.) |
| b2 | Zugbrücke und Tor | Graben, Zugbrücke und Fallgitter schützen das Tor |
| b3 | Im Burghof | Bergfried, Palas, Brunnen, Stall: eine kleine Stadt aus Stein |
| b4 | Die Schmiede | Glühendes Eisen ist weich und lässt sich schmieden |
| b5 | Rittersaal und Festmahl | Kamin und Fackeln; gegessen wird mit Messer und Fingern |
| b6 | Vom Pagen zum Ritter | Page (~7) → Knappe (~14) → Ritter (~21) |
| b7 | Das Turnier | Stumpfe Lanzen, Wappen zum Erkennen |
| b8 | Burgküche und Vorratskeller | Haltbar machen ohne Kühlschrank |
| b9 | Falkner, Wächter und gute Nacht | Falknerhandschuh; Wächter halten Nachtwache |

## Seiten im Detail
Koordinaten in mm (A4 quer 297 × 210), `at` = Fußpunkt. Mensch bei s=1 ist 170 hoch. Alle Bewegungen: **nach rechts = ohne flip, nach links = flip:true**, Vorderseite zeigt in Bewegungsrichtung.

### b1 · Die Burg auf dem Berg
- Hintergrund `bg_burgland`: Himmel mit Wolken, grüne Hügel, Felder, Wald, Dorf in der Ferne, Fluss, Weg zur Burg.
- Objekte: `burg` (groß, rechts, auf dem Hügel); `reiter` (Ritter auf Pferd) reitet auf dem Weg **nach rechts** zur Burg (start x klein → end x größer, ohne flip, Pferd geht im Schritt); `kind` winkt unten links.
- Wissenskasten: Burgen vor ~1000 Jahren, oft auf Bergen, schützten Menschen und Land.

### b2 · Zugbrücke und Tor
- Hintergrund `bg_torhaus` (Seitenschnitt: Wiese links, Graben mit Wasser im Querschnitt, Erde, Himmel, Ferne).
- Objekte: `torhaus` (rechts, mit Torbogen, Zinnen, Wimpel), `torhaus_tunnel` (dunkler Durchgang dahinter, Burghof sichtbar), `fallgitter` (hebt sich: `start` y unten → `end` y höher, verschwindet hinter der Mauer), `zugbruecke` (Drehpunkt am Tor, Brett nach links; start r=84 (hochgezogen) → end r=0 (heruntergelassen)), `ketten` je Zustand (überblenden), `reiter` im Stand auf der linken Wiese, schaut nach rechts (ohne flip), `kind` neben dem Pferd, Wächter auf dem Torturm (`burgvolk` art `waechter`, winkt).
- Wissenskasten: Graben, Zugbrücke, Gitter im Tor schützen vor ungebetenen Gästen.

### b3 · Im Burghof
- Hintergrund `bg_burghof`: Ringmauer mit Zinnen und Wehrgang hinten, Palas (Wohn- und Festgebäude mit Treppe) rechts, Bergfried hoch links hinten, Stall mit Heu und Pferdekopf links, Kopfsteinpflaster.
- Objekte: `burgbrunnen` (Mitte), `huhn` ×2 laufen nach rechts (ohne flip), `fass`, `karren`-Heu (aus `bg`), `burgvolk` art `burgherrin` begrüßt, `burgvolk` art `magd` mit Eimer am Brunnen, `kind` läuft von links **nach rechts** (ohne flip).
- Wissenskasten: Bergfried = höchster Turm (Ausguck, letzter Zufluchtsort), Palas = Wohn- und Festhaus, Brunnen = Wasser.

### b4 · Die Schmiede
- Hintergrund `bg_schmiede`: Steinwand, großes Rauchfang-Feuer (Esse), Werkzeugwand (Zangen, Hämmer), Fenster, Holzboden/Lehmboden.
- Objekte: `schmiede_esse` (links, glühende Kohle, Blasebalg, Flackern), `schmied_amboss` (Amboss auf Holzblock mit glühendem Eisenstück, Funken), `burgvolk` art `schmied` mit Hammer (rechte Hand) und Zange (linke Hand) hinter dem Amboss, `wasserbottich` (Wasser zum Abkühlen, Dampf), `hufeisen` (mehrere an der Wand), `schwert` (fertiges Schwert auf der Werkbank/Wand), `kind` schaut aus Abstand zu.
- Animation: Funken sprühen (kleine Punkte steigen auf), Glut pulsiert; Hammer schwingt (Position Start/Ende).
- Wissenskasten: Eisen wird im Feuer weich, nach dem Formen wieder hart; Schmied macht Schwerter, Hufeisen, Nägel.

### b5 · Rittersaal und Festmahl
- Hintergrund `bg_rittersaal`: hohe Steinwand, Spitzbogenfenster mit Licht, Fackeln an der Wand, Fliesenboden, Kamin mit Feuer an der Seite, Wandbehang (Streifen/Wappenbild, ohne Schrift), Deckenbalken.
- Objekte: `rittertafel` (lange Tafel mit Tuch, Braten, Brot, Obst, Krüge, Messer, Löffel – keine Gabeln), `burgvolk` art `burgherrin`, `ritter` sitzt/steht mit Becher (stehend hinter der Tafel), `kamin` (Wand), `fackel` ×2, `kind` vorn.
- Wissenskasten: Kamin und Fackeln wärmen und leuchten, gegessen wird mit Messer und Fingern.

### b6 · Vom Pagen zum Ritter
- Hintergrund `bg_burghof` (Übungsplatz am Rand, Strohpuppe aus `strohpuppe`).
- Objekte: drei Figuren in einer Reihe wachsend: `burgvolk` art `page` (klein, einfache Tunika), art `knappe` (Teenager mit Schild und Kettenhaube), `ritter` (groß, voller Harnisch, Helm offen, Schild und Schwert), dazwischen Pfeile (`pfeil_weiter`), `strohpuppe` mit Holzschwert. `kind` probiert das Holzschwert.
- Animation: Figuren erscheinen nacheinander (Deckkraft 0 → 1) von links nach rechts.
- Wissenskasten: Page, Knappe, Ritter – die Ausbildung dauerte viele Jahre.

### b7 · Das Turnier
- Hintergrund `bg_turnierplatz`: Wiese, Schranke (Stechbahn) mit Wimpeln, Tribüne mit Zuschauern hinten, Zelte, Burg in der Ferne.
- Objekte: `schranke` (mitte), zwei `reiter`: **links → rechts** (ohne flip) reitet auf die Mitte zu, **rechts → links** (flip:true) reitet auf die Mitte zu; beide im Galopp mit stumpfer Lanze und Pferdedecke mit Wappenmuster (`decke:{muster:'streifen'}` / `'kreuz'`), `tribuene` mit Fähnchen, `kind` schaut zu und winkt.
- Wissenskasten: Wappen auf Schild und Decke zeigen, wer unter dem Helm steckt.

### b8 · Burgküche und Vorratskeller
- Hintergrund `bg_burgkueche`: Steingewölbe, Kellertür (Bogen mit Treppe) rechts, Regale, hängende Kräuter und Würste.
- Objekte: `kessel_herd` (großer Herd mit Kessel, Dampf), `bratspiess` (Braten dreht sich, Handkurbel), `burgvolk` art `koch` rührt im Kessel, `kellerblick` (Querschnitt: Fässer, Käse, Schinken, Säcke, Äpfel), `fass`, `kind` kostet.
- Wissenskasten: Ohne Kühlschrank hielt man Essen mit Kälte, Salz und Rauch haltbar.

### b9 · Falkner, Wächter und gute Nacht
- Hintergrund `bg_wehrgang`: Zinnenmauer, Wehrgang-Boden, Abendhimmel, Hügel, Dorf; im Ende kommt `nachtfilter`, `mond`, `sterne`.
- Objekte: `burgvolk` art `falkner` mit `falke` (sitzt) auf dem Handschuh; `falke` (fliegt) startet an der Hand und fliegt **nach rechts** weg (start x klein → end x groß, ohne flip, Kopf voran); gegen Ende erscheint `burgvolk` art `waechter` mit `laterne`; `kind` gähnt (müde, Überblendung).
- Wissenskasten: Falknerhandschuh schützt vor Krallen; Falken sind sehr schnell.

## Grafikliste (neu) – mit echten Merkmalen
Alle Symbole: Ursprung unten Mitte, Blick nach rechts, Stil „Klare Linien“.
- **pferd** (Besitzer): echte Proportionen (Widerristhöhe 150, Rumpf etwa quadratisch, Hals schräg aufsteigend, Kopf lang mit Ohren, Stirnlocke, Mähne an der Halskrone, langer Schweif, Beine mit Knie, Röhrbein, Fesselgelenk, Huf, Sprunggelenk hinten abgewinkelt). Fellfarben `braun|schimmel|fuchs|rappe`; Posen `steh|schritt|galopp`; optional Sattel, Zaumzeug, Pferdedecke (Muster `streifen|kreuz|raute|geteilt`).
- **reiter**: Pferd + Ritter im Profil (Helm, Kettenhemd, Waffenrock, Gürtel, Stiefel im Steigbügel, Zügel, optional Lanze mit Wimpel).
- **ritter** (Vorderansicht): Kettenhemd mit Ringmuster, Waffenrock mit Bildzeichen (Kreuz/Streifen/Löwe-Silhouette), Gürtel, Schwert, Schild, Helm (offen mit Nasenschutz oder geschlossener Topfhelm), Beinlinge, Stiefel.
- **burgvolk**: `burgherrin` (langes Kleid, Schleier-Hut), `magd`, `schmied` (Lederschürze), `koch`, `falkner` (Lederhandschuh), `waechter`, `page`, `knappe`.
- **burg** (Hauptbild, Hügel), **torhaus**, **torhaus_tunnel**, **fallgitter**, **zugbruecke**, **ketten**, **burgbrunnen**, **bergfried**, **burgmauer_zinnen**.
- **schwert**, **schild**, **lanze**, **ritterhelm**, **hufeisen**, **schmiede_esse**, **schmied_amboss**, **wasserbottich**, **rittertafel**, **kamin**, **fackel**, **kessel_herd**, **bratspiess**, **fass**, **kellerblick**, **laterne**, **falke**, **schranke**, **tribuene**, **strohpuppe**, **pfeil_weiter**.
- Hintergründe: `bg_burgland`, `bg_torhaus`, `bg_burghof`, `bg_schmiede`, `bg_rittersaal`, `bg_turnierplatz`, `bg_burgkueche`, `bg_wehrgang`.
- Wiederverwendet: `kind`, `huhn`, `nachtfilter`, `mond`, `sterne`, `apfel`.

## Sachprüfung / offene Punkte
- Zahlen: nur „etwa“ (sieben, vierzehn, einundzwanzig; 1000 Jahre).
- Gabeln: im Mittelalter nördlich der Alpen kaum üblich – deshalb im Bild und Text keine Gabeln.
- Bergfried: meist Wach- und Zufluchtsturm, nicht Wohnturm.
- Turnier: stumpfe Lanzen (Krönlein), freundlich, keine Verletzten.
- Wappen nur als Bildzeichen (Streifen, Kreuz, Raute, Löwensilhouette), keine echten Wappen, keine Schrift.
- Keine Drachen, nichts Gruseliges. Menschen vielfältig (Hautfarben, Haare, Geschlechter bei Wächter/Koch/Schmied gemischt).
- Pferd: Blick und Bewegung nach rechts, Flip nur bei Gegenrichtung.

## Umsetzungsstand (Nachtrag)
- Alle 9 Seiten (b1–b9) sind umgesetzt, Stufen 4–5 und 6–8, Refrain „Fest steht die Burg auf dem Berg.“ auf b1 und b9.
- Abweichungen vom Entwurf: b2 zeigt das Torhaus von vorn (Zugbrücke hoch → unten per Überblendung, Fallgitter fährt nach oben); b9 spielt auf dem Wehrgang (`bg_wehrgang`), der Falke fliegt von der Hand des Falkners nach rechts oben (ohne flip), der Nachtwächter blendet mit Laterne ein.
- Turnier (b7): vorderer Reiter von links nach rechts (ohne flip), hinterer von rechts nach links (flip), Schranke dazwischen, Lanzen stumpf.
- Neue Symbole (44, siehe `burg.meta.json`): pferd, reiter, burgvolk, ritter, schild, schwert, ritterhelm, hufeisen, krug, eimer, laterne, hammer, zange, kelle, burg, torhaus, torhaus_tunnel, fallgitter, zugbruecke, burgbrunnen, fass, fackel, kamin, kessel_herd, bratspiess, schmiede_esse, schmied_amboss, wasserbottich, rittertafel, kellerblick, falke, schranke, tribuene, strohpuppe, pfeil_weiter, wimpelkette und 8 Hintergründe `bg_burgland`, `bg_torhaus`, `bg_burghof`, `bg_schmiede`, `bg_rittersaal`, `bg_turnierplatz`, `bg_burgkueche`, `bg_wehrgang`.
