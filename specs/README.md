# Entwicklungsbeschreibung RainbowPopcornFactory

> Stand 26.12.2026 · Die Dateien in diesem Ordner sind die **Quelle der Wahrheit** für die Umsetzung mit Claude Code.
> Einstieg für Claude Code: [../CLAUDE.md](../CLAUDE.md)

## Kapitel

| Nr. | Datei | Inhalt |
|---|---|---|
| 00 | [00_ueberblick.md](00_ueberblick.md) | Ziel, Rollen, Produktbausteine, Entscheidungen, Phasen, Glossar, Lesereihenfolge |
| 01 | [01_architektur.md](01_architektur.md) | Systemübersicht, Docker-Dienste, Repo-Struktur, Render-Kern, Bibliotheken |
| 02 | [02_datenmodell.md](02_datenmodell.md) | Tabellen und Beziehungen, Versionierung, Personalisierung `P` |
| 03 | [03_stil-und-katalog.md](03_stil-und-katalog.md) | Stil „Klare Linien“, Leinwände, Katalog-Struktur, Varianten, SVG-Prüfung, Malvorlagen |
| 04 | [04_seitenformat.md](04_seitenformat.md) | Seite, Ebenen, Morph (Start/Ende), Texte, Platzhalter-Syntax, Bedingungen, Erzählform, Formate |
| 05 | [05_app-erlebnis.md](05_app-erlebnis.md) | Startseite, Galerie, Genre-Reihen, Wiedergabe-Modi, Player, Interaktionen, Admin-Live-Bearbeitung |
| 06 | [06_editor-und-rollen.md](06_editor-und-rollen.md) | Rollen und Rechte, Arbeitsablauf Text → Seite, Objektkatalog (Identität/Version/Variante/Instanz), KI-Kontext und Operationen |
| 07 | [07_ui-design-und-layout.md](07_ui-design-und-layout.md) | Responsives Layout, Sitemap, **Eltern-Ansicht ohne Technik**, Kindermodus, Admin-Editor, Design-System, Barrierefreiheit |
| 08 | [08_ki-pipelines.md](08_ki-pipelines.md) | Modelle je Aufgabe, KI-Gateway, Operationen-Schema, SVG-Erzeugung, Foto- und Text-Pipelines |
| 09 | [09_export-und-render.md](09_export-und-render.md) | PDF (A4 hoch/quer, druckfertig), Bilder, Video-Ablauf, Teilen-Link, Druckdienst, Qualitätssicherung |
| 10 | [10_datenschutz-recht-sicherheit.md](10_datenschutz-recht-sicherheit.md) | Kinderdaten und Fotos, Moderation, Lizenzen, SVG- und Upload-Sicherheit |
| 11 | [11_roadmap.md](11_roadmap.md) | Arbeitspakete WP-01 … WP-29 mit Abnahmekriterien |
| 12 | [12_offene-fragen.md](12_offene-fragen.md) | offene Punkte mit Vorschlag und betroffenem Arbeitspaket |

## Geschichten (Inhalte, aus dem Vorlayout erzeugt)

| Datei | Geschichte | Besonderheit |
|---|---|---|
| [stories/geburtstagsmorgen.md](stories/geburtstagsmorgen.md) | Der große Geburtstagsmorgen | Kerzen = Alter, Wunschgeschenk, Gäste |
| [stories/deutschlandreise.md](stories/deutschlandreise.md) | Reise durch Deutschland | Karte mit Wohnort, Stempel, Reisepass |
| [stories/elternundich.md](stories/elternundich.md) | Mama/Papa und ich | Titel und Verben passen sich der Besetzung an |
| [stories/gutenacht.md](stories/gutenacht.md) | Gute Nacht, {Wohnort}! | ab 2 Jahren, Wiederholungsmuster |
| [stories/urlaub.md](stories/urlaub.md) | Wir fahren in den Urlaub! | Reiseziel × Verkehrsmittel, Parallaxe |

Neu erzeugen: `node scripts/vorlayout_export.mjs` (Quelle: Objekt `STORIES` in `prototypes/vorlayout/index.html`).
Seed-Dateien für die Datenbank: `node scripts/vorlayout_seed.mjs` → `data/stories/<id>.json` (siehe 02 §5).

## Begleitdokumente (`../docs/`)
- [02_Themenkatalog.md](../docs/02_Themenkatalog.md): Themen, Sticker je Bundesland/Kontinent, Altersstufen
- [03_Offene_Fragen.md](../docs/03_Offene_Fragen.md): **Entscheidungsprotokoll** (alle Antworten mit Datum)
- [04_Stilguide.md](../docs/04_Stilguide.md): Stil-Guide im Detail
- [06_Ideensammlung.md](../docs/06_Ideensammlung.md): alle Ideen mit Status
- [01_Konzept.md](../docs/01_Konzept.md): historischer Anfangsstand

## Referenz-Prototypen (nicht produktiv)
| Datei | Zeigt |
|---|---|
| `prototypes/vorlayout/index.html` | alle 16 Geschichten mit Personalisierung, Morph, Platzhaltern, Katalog; enthält die Referenz-Engine |
| `prototypes/editor/index.html` | Startseite, Rollen, Genre-Reihen, **Admin-Editor**, **Eltern-Ansicht**, Kindermodus; KI simuliert. Quelle `prototypes/editor/editor.src.html`, bauen mit `node scripts/build_editor.mjs`. Direkt-Einstieg z. B. `?rolle=eltern&story=urlaub&seite=6&anpassen=1` |
| `prototypes/stilproben/index.html`, `prototypes/stilproben/varianten.html` | Stilvergleich, Stil-Konfigurator, Figuren-Varianten A–D |

Lokal ansehen: `python3 -m http.server 8765` im Projektordner, dann `http://localhost:8765/prototypes/editor/index.html`.
