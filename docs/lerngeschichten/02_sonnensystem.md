# 02 · sonnensystem – Reise durch das Sonnensystem

**Alter:** 4–8 Jahre (Textstufen 4–5 und 6–8) · **Seiten:** 10 · **Besetzung:** `kind` (Entdecker:in, mit Raumhelm)
**Refrain:** „Eins, zwei, drei – ab ins All!“ · **Musik:** ruhige, weite Weltraumklänge

## Lernziele
- Die Sonne ist ein Stern (riesig, leuchtet selbst, gibt Licht und Wärme).
- Es gibt acht Planeten; ihre Reihenfolge und je ein typisches Merkmal.
- Erde mit Mond, Raumstation und Satelliten; Mars mit Rover.
- Gasplaneten (Jupiter, Saturn), Ringe aus Eis- und Gesteinsbrocken, Uranus kippt auf die Seite, Neptun ist windig.
- Komet (Schweif zeigt von der Sonne weg), Asteroidengürtel; die Sonne ist ein Stern in der Milchstraße.
- Größenvergleiche nur **qualitativ** (keine „maßstäblich“-Behauptung).

## Rahmenhandlung
{kind.name} fliegt mit einer Rakete vom Startplatz ins All, besucht die Planeten von innen nach außen, kehrt durch den Asteroidengürtel zurück und sieht zum Schluss die Milchstraße.
Das Kind schwebt im Raumhelm (Schwerelosigkeit) links unten; auf dem Mars steht es auf dem Boden.

## Richtungsregel für diese Geschichte
Symbole zeigen nach rechts. Die Rakete ist nach oben gezeichnet (Nase oben, Feuer unten) und wird über `r` gedreht: `r:80` = Nase nach rechts (leicht oben), `r:-90` = Nase nach links, Feuerstrahl immer hinten. Der Komet fliegt zur Sonne (links) und hat daher `flip:true`; sein Schweif zeigt nach rechts, von der Sonne weg.

## Seiten
| Nr | id | Titel | Szene und Bewegung (Richtung) | Wissenskasten |
|---|---|---|---|---|
| 1 | so1 | Start mit der Rakete | `bg_raketenstart`; Rakete steigt senkrecht (Nase oben), Rauch wächst; Kind mit Helm winkt | Rakete stößt Gase nach unten aus und wird nach oben geschoben |
| 2 | so2 | Die Sonne ist ein Stern | `sonne_gross` links, winziger Erdpunkt; Rakete fliegt nach rechts (r:78) | Sonne = Stern, nie direkt hineinschauen |
| 3 | so3 | Merkur und Venus | Sonne links, Merkur (klein), Venus; Rakete nach rechts | Venus heißester Planet (Wolken halten Wärme) |
| 4 | so4 | Erde und Mond | Erde groß, Mond, Raumstation und Satellit ziehen nach rechts | Mond braucht etwa einen Monat pro Runde |
| 5 | so5 | Der Mars und der Rover | `bg_mars`; Rover fährt nach rechts (Räder drehen sich), Rakete gelandet | Mars rot durch rostigen Eisenstaub |
| 6 | so6 | Jupiter, der Riese | Jupiter groß, kleine Erde zum Vergleich; Rakete nach rechts | größter Planet, Gasplanet, kein fester Boden |
| 7 | so7 | Saturn und seine Ringe | Saturn mit schrägen Ringen (hinten/vorn korrekt überlappt); Rakete nach rechts | Ringe aus Eis- und Gesteinsbrocken |
| 8 | so8 | Uranus und Neptun | Uranus mit senkrechten Ringen, Neptun mit Wirbel; Rakete nach rechts | Uranus kippt, Neptun stärkste Winde |
| 9 | so9 | Kometen und Asteroiden | Komet fliegt nach links (flip), Schweif rechts; Rakete fliegt nach links (r:-90) durch den Gürtel | Schweif zeigt von der Sonne weg; Asteroiden zwischen Mars und Jupiter |
| 10 | so10 | Heimflug und Milchstraße | Galaxie mit orangefarbener Markierung für die Sonne; Erde wächst, Rakete nach rechts | Sonne = ein Stern von vielen Milliarden |

Texte (Stufe 4–5 / 6–8) stehen vollständig in `sonnensystem.story.js` (Vorlayout-Eintrag `id:'sonnensystem'`).

## Grafikliste
Wiederverwendet: `rakete` (mit `feuer`/`boden`), `erde`, `helm`, `kind`, `rauch`, `wolke`.
Neu (Besitzer: diese Geschichte): `sonne_gross` (Stern mit Flecken, Flammen und Bögen), `merkur` (grau, Krater), `venus` (gelbe Wolkenbänder), `mars` (rot, Polkappen, Täler), `jupiter` (Wolkenbänder, Großer Roter Fleck), `saturn` (Ringe C/B/A mit Lücke, vorn/hinten getrennt gezeichnet), `uranus` (hellblau, senkrechte Ringe), `neptun` (tiefblau, dunkler Wirbel), `komet` (Kern, Koma, Staub- und Ionenschweif, Kopf rechts), `asteroid`, `asteroiden`, `ss_mond`, `mars_rover` (6 Räder, Mast mit Kamera, Arm, Antenne, Solarpaneel, Rad-Animation im Uhrzeigersinn = Fahrt nach rechts), `raumstation`, `satellit`, `galaxie` (Option `marker`), Hintergründe `bg_sonnensystem`, `bg_mars`, `bg_raketenstart`.
Planeten sind einheitlich mit Radius 30 gezeichnet; Lichtseite links (Schatten rechts), passend zur Sonne links im Bild.

## Sachprüfung
- „Mehr als eine Million Erden passen in die Sonne“: ca. 1,3 Mio. – stimmt. „Mehr als tausend Erden in Jupiter“: ca. 1300 – stimmt.
- Venus heißester Planet (rund 460 °C) – stimmt. Neptun stärkste Winde im Sonnensystem – stimmt. Mars rot durch Eisenoxid – stimmt.
- Mond braucht etwa 27–29 Tage – „etwa einen Monat“. Großer Roter Fleck größer als die Erde – stimmt (derzeit etwas größer).
- Bildlich nicht maßstäblich; der Text behauptet es nicht. Der Gürtel wird als locker beschrieben (Sicherheit durch Abstände).

## Offene Punkte
- Planetenmonde (Jupiter, Saturn) nicht gezeichnet.
- Kind schwebt im Helm ohne eigenen Raumanzug (Kleidung nach Avatar).
