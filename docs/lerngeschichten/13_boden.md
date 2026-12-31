# 13 · boden – Unter unseren Füßen (9 Seiten)

## Lernziele
Das Kind lernt, dass im Boden viel passiert: Regenwurm (lockert und düngt), Wurzeln (festhalten, Wasser, Vorrat), Maulwurf (gräbt Gänge), Ameisenstadt (Königin, Brut, Arbeiterinnen), Pilze (Fruchtkörper und Myzel; keine wilden Pilze essen), Keimung (Wurzel nach unten, Spross nach oben), Kartoffel (Knolle) und Möhre (Wurzel), Kompost (Kreislauf).

## Rahmenhandlung
{kind.name} findet im Garten eine Lupe, die zum Tor wird und das Kind schrumpft. Unter der Erde (Querschnitt) sind die Tiere im Verhältnis riesig. Das Kind steht immer in einer leeren Erdhöhle links unten (Ausnahme: Seite 6 Waldboden). Am Ende leuchtet das Tor, das Kind wird wieder groß.
**Refrain:** „Unter unseren Füßen wuselt es!“ (Seite 1 und 9).

## Seiten (Kürzel bo1–bo9)
| Seite | Szene / Hintergrund | Objekte und Bewegung | Kernaussage |
|---|---|---|---|
| 1 Die Lupe wird zum Tor | `bg_garten`; Maulwurfshügel, Blumen | Kind geht nach **rechts** auf die Lupe zu und schrumpft (s .4 → .15); Lupe wächst (s 1.5 → 3.3), Glitzer blendet ein; Ameise läuft nach **rechts** (ohne flip) | Handvoll Erde: unzählige Lebewesen |
| 2 Der Regenwurm | `bg_erdquerschnitt` mit Wurmgang und Schacht | Wurm kriecht im Gang nach **rechts** (Kopf rechts, ohne flip); Laubblatt wird zum Schacht gezogen | Frisst Pflanzenreste, lockert und düngt |
| 3 Wurzeln | Querschnitt, Oberfläche y 92 | Gras und Löwenzahn „wachsen“ von der Oberfläche (Maßstab wächst, Fußpunkt fest) | Festhalten, Wasser, Vorrat |
| 4 Der Maulwurf | Querschnitt mit breitem Gang, Schacht, Hügel | Maulwurf (Pose „graben“) gräbt nach **rechts** (ohne flip); Regenwurm kriecht vor ihm nach rechts; Engerling in Seitenkammer | Allein, frisst Würmer/Larven, geschützt |
| 5 Die Ameisenstadt | Querschnitt, `ameisenbau` | Zwei Ameisen laufen nach **rechts** zum Haufen (ohne flip), eine nach **links** (mit flip) | Insekten, Aufgabenteilung |
| 6 Pilze und ihr Netz | Querschnitt Waldvariante, Tanne | Pilze wachsen, Pilzfäden blenden ein; Kind steht rechts über der Erde | Fruchtkörper vs. Myzel; nie wilde Pilze essen |
| 7 Ein Samen keimt | Querschnitt Beet | Zeitraffer: Stufe 1 links fest, Stufen 2 und 3 blenden ein und wachsen | Wasser und Wärme; Wurzel ab, Spross auf |
| 8 Kartoffeln und Möhren | Querschnitt Beet | Pflanzen wachsen (Maßstab) | Knolle vs. Wurzel; Vorrat |
| 9 Kompost | `bg_garten`, Komposthaufen, Spaten | Kind kommt nach **rechts** aus dem Tor und wird groß; Lupe schrumpft; Abfälle fallen nach **unten** auf den Haufen; Blumen wachsen | Kreislauf |

Texte (Stufe 4–5 / 6–8) und Wissenskästen stehen in `boden.story.js` (Lieferung des Helfers). Erzähltext ≤ 5 Zeilen, damit Bild und Ameisen/Kind nicht verdeckt werden.

## Grafikliste (neu, alle nach rechts gezeichnet)
- `bg_erdquerschnitt` (Parameter `v` wiese|wald|beet, `surf`, `gaenge`, `kammer`, `y1`, `y2`): Humus dunkelbraun, Lehm, Sand, Steine, Körnung, Gänge als hellere Röhren, Erdhöhle für das Kind.
- `bg_garten`: Rasen, Zaun, Hügel, Sonne links der Textbox.
- `regenwurm` (f: w|b|g): rosabraun, heller Gürtel, Ringe, Borsten, kleiner Mund, keine Augen.
- `maulwurf` (pose graben): Samtfell, rosa Nase, Schaufelpfoten mit Krallen, kleine Augen.
- `maulwurfshuegel`, `kaefer_larve` (Engerling, C-Form, braune Kopfkapsel, 3 Beinpaare).
- `wurzeln_gras` (art loewenzahn|gras): Haupt-/Seitenwurzeln, Wurzelhaare, Wasser.
- `pilz` (fliegenpilz|steinpilz|pfifferling), `myzel_netz` (Stiele, optional Baumwurzel).
- `samenkorn`, `keimling` (stufe 1–3), `kartoffel` (Pflanze + Knollen; `einzeln`), `karotte`.
- `ameisenbau` (Hügel, Gänge, 5 Kammern, Königin, Eier, Larven, Puppen, Vorrat).
- `komposthaufen`, `gartenerde_schaufel`, `bo_abfall` (5 Arten), `bo_laub`, `bo_glitzer`, `bo_kreispfeil`.
Wiederverwendet: `lupe`, `ameise`, `blume`, `tanne`, `kind`.

## Sachprüfung
- Regenwurm: keine Augen, lichtempfindliche Haut; Gürtel = Clitellum. Maulwurf: Samtfell, schlechte Augen, bei uns geschützt. Ameisen: Insekten, Brut: Ei – Larve – Puppe.
- Pilz: sichtbarer Teil = Fruchtkörper; Myzel hilft Bäumen (Wasser, Nährstoffe); Fliegenpilz giftig; Warnung vor wilden Pilzen.
- Kartoffel = Knolle (Spross), Möhre = Wurzel (Vorrat).
- Maßstab (Tiere riesig, Ameisenbau als Miniatur-Schnitt) ist bewusst künstlerisch.

## Offene Punkte
- Der Maßstab im Ameisenbau ist nur schematisch; Tiere im Bau sind klein.
- Bei Wurm und Maulwurf ist die Bewegung nur Verschiebung (keine Körperwellen).
