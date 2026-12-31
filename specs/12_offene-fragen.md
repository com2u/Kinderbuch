# 12 · Offene Fragen

> Entwicklungsbeschreibung, Kapitel 12 · Stand 26.12.2026
> Entscheidungsprotokoll mit allen beantworteten Fragen: [../docs/03_Offene_Fragen.md](../docs/03_Offene_Fragen.md). Hier stehen nur die **offenen** Punkte, sortiert nach dem Arbeitspaket, das sie braucht.

| # | Frage | Vorschlag | Braucht es für |
|---|---|---|---|
| 1 | Welche Qwen-4.0-Größe und Quantisierung passt in 16 GB? Gibt es eine Vision-Variante? | ausprobieren; sonst separates kleines Vision-Modell | WP-09, WP-15 |
| 2 | ~~Budget für Cloud-Modelle pro Monat?~~ entschieden: vorerst kein Limit, aber Protokoll mit Kosten (docs/03 Nr. 85) | – | WP-09 |
| 3 | ~~Welches Cloud-Modell für SVG-Erzeugung?~~ entschieden: starkes Modell auf OpenRouter, austauschbar; Vergleichstest später (docs/03 Nr. 86) | – | WP-11 |
| 4 | ✅ erledigt (docs/03 Nr. 153): ~~UI-Stil der App: ruhig oder verspielt?~~ | – | WP-05 |
| 5 | ✅ erledigt (docs/03 Nr. 153): ~~Geräte-Prioritäten~~ | – | WP-05, WP-20 |
| 6 | ✅ erledigt (docs/03 Nr. 153): ~~Buch-Schrift~~ | – | WP-13 |
| 7 | ✅ erledigt (docs/03 Nr. 153): ~~Text im Bild (Ruhezone) oder Textband je Format?~~ | – | WP-13, WP-17 |
| 8 | ✅ erledigt (docs/03 Nr. 153): ~~Hat jede Geschichte ein A4-hoch-Layout?~~ | – | WP-13 |
| 9 | ✅ erledigt (docs/03 Nr. 153): ~~Teilen-Link: Was ist öffentlich sichtbar?~~ | – | WP-23 |
| 10 | ✅ erledigt (docs/03 Nr. 154): erste 3 KI-Wünsche je Projekt frei, noch nicht umgesetzt | erste 3 frei je Projekt | WP-25 |
| 11 | ✅ erledigt (nein, docs/03 Nr. 153): ~~Dürfen Kinder per Sprache Wünsche äußern, die Eltern freigeben?~~ | – | – |
| 12 | Behalten Eltern eigene Objekte privat und nutzen sie in anderen Büchern? | ja, im Konto (Phase 6) | WP-24 |
| 13 | ✅ erledigt (docs/03 Nr. 154): nein, nur mit Konto | – | WP-08 |
| 14 | ✅ erledigt (docs/03 Nr. 153): ~~Musik und Stimmen: Quellen, Lizenzen, mehrere Sprecher?~~ | – | WP-16 |
| 15 | Druckdienst-Anbieter und Buchformate: erst ganzseitiger PDF-Export, dann testet der Entwickler Anbieter (docs/03 Nr. 153) | Angebote einholen | WP-26 |
| 16 | Urlaubsort mit Präposition („von der Ostsee“)? | Auswahlliste mit fertigen Wendungen | WP-21 |
| 17 | Logo | später als Bildzeichen im Stil „Klare Linien“ | – |
| 18 | ✅ erledigt (docs/03 Nr. 154): alles auf dem eigenen Server (Controller) in Docker hinter dem Nginx Proxy Manager, siehe docs/03 Nr. 156 | – | WP-28 |
| 19 | ✅ erledigt (docs/03 Nr. 149, 150): ~~Nur OpenRouter (docs/03 Nr. 48): Laut 10 dürfen keine Namen und Fotos an Cloud-KI. Wie laufen „Prompt → Operationen“ und „Foto → Avatar“ ohne lokales Modell?~~ | – | WP-09, WP-10, WP-15 |
| 20 | ✅ erledigt (docs/03 Nr. 109, 117): ~~Sollen die 89 Platzhaltergrafiken des Vorlayouts als Katalog-Objekte (Version 1, alle Varianten als SVG) angelegt werden, damit Render-Kern und Editor schon mit dem echten Katalog arbeiten? | ja, als Import-Skript mit Kategorie-Zuordnung, vor WP-06 | WP-06 |
| 21 | ✅ erledigt (docs/03 Nr. 153): ~~Sollen KI-Grafiken Farben als Paletten-Schlüssel (`data-farbe`, 08 §5) tragen, damit der Render-Kern Farben ohne neue Variante tauschen kann (z. B. Lieblingsfarbe, Fellfarbe)? Derzeit feste Farben (docs/03 Nr. 122).~~ | – | WP-11, Paket D |
