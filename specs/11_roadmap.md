# 11 · Roadmap und Arbeitspakete für Claude Code

> Entwicklungsbeschreibung, Kapitel 11 · Stand 26.12.2026
> Jedes Arbeitspaket (WP) ist so geschnitten, dass Claude Code es in einer Sitzung umsetzen kann. Ein WP ist **fertig**, wenn alle Abnahmekriterien erfüllt sind und die Tests grün sind.

## Phase 2 · Basis (vertikaler Durchstich mit „Der große Geburtstagsmorgen“)

| WP | Inhalt | Abnahmekriterien |
|---|---|---|
| **WP-01 Gerüst** | Repo-Struktur (01 §3), Docker Compose (frontend, backend, db, redis), `.env.example`, Healthcheck, CI-Skript für Lint und Tests | `docker compose up` startet alles; `GET /api/health` liefert ok; Frontend zeigt Startseite; Tests laufen |
| **WP-02 Datenmodell** | Tabellen aus 02 §2 (ohne Phase-6-Teile), Alembic-Migration, Import aus `/data` und aus `prototypes/vorlayout` (5 Geschichten) | Import legt 5 Vorlagen mit allen Seiten an; Rundreise Export → Import ist verlustfrei |
| **WP-03 Render-Kern (TS)** | Port der Engine (`renderPage`, `fillText`, `pickText`, `cond`, Interpolation) nach TypeScript mit Typen für das Seitenformat | Unit-Tests: Platzhalter-Test über alle Varianten = 0 Fehler; Bildvergleich gegen `specs/stories/*/seite-*.svg` |
| **WP-04 Katalog-API** | Katalog-Objekte, Versionen, Varianten, Upload, **SVG-Prüfung** (03 §5), Auslieferung mit CSP | Unsicheres SVG wird abgelehnt (Tests mit Script, `foreignObject`, externem `href`, XXE); gültiges wird gespeichert |
| **WP-05 Player** | Start → Geschichten-Reihen → Player mit Blättern, Morph, Textstufe, responsiv (07 §2) | Auf 1440×900, 1100×820, 412×915 ist die ganze Seite sichtbar, ohne zu scrollen; Morph läuft flüssig (≥ 30 fps auf Desktop) |
| **WP-06 Admin-Editor I** | Auswahl, Verschieben, Skalieren, Drehen, Ebenen, Start/Ende, Texte (Sprechblase, Textbox, Wissensbox), Speichern, Rückgängig | Alle Prototyp-Funktionen des Admin-Editors laufen mit Speicherung; Rückgängig über 50 Schritte |
| **WP-07 Admin-Editor II** | Katalog einfügen, Instanz/Objekt kopieren, Varianten wählen, Seite kopieren/neu, Story-Skript mit Status | Kopie übernimmt Metadaten; Seitenstatus wird korrekt berechnet |
| **WP-08 Personalisierung** (vor WP-07 umgesetzt, docs/03 Nr. 78) | `P` im Projekt, Karten aus Platzhaltern ableiten, Rollen-Umschalter (Entwicklung) | Geschichte zeigt nur relevante Felder; Änderungen wirken sofort auf allen Seiten |

## Phase 3 · Inhalte und KI

| WP | Inhalt | Abnahmekriterien |
|---|---|---|
| **WP-09 KI-Gateway** | Anbieter-Abstraktion, Modell je Aufgabe, Protokoll, Kostenlimit, Moderation | Wechsel Cloud ↔ Qwen per Konfiguration; jeder Aufruf steht im Protokoll |
| **WP-10 Prompt → Operationen** | Kontext-Paket (06 §6.1), JSON-Schema (08 §4), Validierung, Vorschau, Rollenfilter, Verlauf | 20 Beispiel-Prompts aus einer Testliste ergeben die erwarteten Operationen; verbotene Operationen werden abgelehnt |
| **WP-11 SVG-Erzeugung** | generate_object, new_version, derive_variant mit Charakterbogen und Referenz, Prüfung, Entwurf → Freigabe | Neue Objekte bestehen die Stil-Prüfung oder landen mit Bericht als „abgelehnt“ |
| ✅ **WP-12 Story aus Text** | Seiten aufteilen, Szenen, Textstufen, Basis-Canvas vorschlagen | Aus einem Fließtext entsteht eine Vorlage mit Seiten im Status „skizze“ |
| 🟡 **WP-13 PDF-Export** (erster Schritt umgesetzt, docs/03 Nr. 155) | A4 quer/hoch, Beschnitt, Schriften, Malvorlagen-PDF | Preflight besteht; PDF öffnet in Acrobat ohne Warnungen |
| **WP-14 Galerie** | Bilder-Galerie, Bild-Ansicht mit Zoom, Wimmelbild-Suchaufgaben | 1 Deutschland-Wimmelbild mit 3 Suchaufgaben spielbar |
| **WP-15 Avatar aus Foto** | Vision-Merkmale → Baukasten, Einwilligung, Foto löschen | Foto ist nach der Verarbeitung nicht mehr gespeichert (Test) ✅ (28.12.2026, docs/03 Nr. 149; Cloud-Test, Bart/Oma/Opa offen) |

## Phase 4 · Video und Interaktion
| WP | Inhalt | Abnahmekriterien |
|---|---|---|
| **WP-16 TTS & Audio** | Vorlesen mit der Gerätestimme des Browsers (docs/03 Nr. 124, 136), Musik-Bibliothek per Admin-Upload (Nr. 125, 135), Mischung (Musik leiser beim Vorlesen); Cloud-TTS mit Wortzeiten später für den Video-Export | Vorlesen mit Wort-Hervorhebung im Player ✅ (27.12.2026) |
| **WP-17 Video-Export** | Ablauf aus 09 §4, Formate, Untertitel | MP4 in 1080p und 9:16; Dauer folgt der Sprechdauer |
| **WP-18 Interaktionen** | Suchen & Antippen, Ziehen & Ablegen, Antippen & Reagieren | Aufgaben aus „Urlaub“ S. 4, „Gute Nacht“ S. 6/7 und „Eltern und ich“ S. 4 funktionieren |
| **WP-19 Malvorlage zurück** | Marker, Entzerrung, Farbzuordnung | Foto eines ausgemalten Testblatts ergibt die richtigen Flächenfarben (Toleranz) |

## Phase 5 · Kunde
| WP | Inhalt | Abnahmekriterien |
|---|---|---|
| **WP-20 Eltern-Ansicht** | Player + ✏️ Anpassen + 🧒 Personalisieren + ⬇️ Exportieren (07 §4), **ohne Technik** | Nutzertest: Eltern ändern Haustier, Namen und eine Sprechblase in unter 2 Minuten ohne Hilfe |
| **WP-21 Wizard** | aus Platzhaltern abgeleitete Schritte, überspringbar | Für alle 5 Geschichten automatisch korrekt |
| **WP-22 Kindermodus** | große Knöpfe, Eltern-Tor, Vorlesen, erlaubte Interaktionen | Kind kann den Modus nicht ohne Eltern-Tor verlassen ✅ (27.12.2026; Vorlesen und Interaktionen: WP-16/WP-18) |
| **WP-23 Teilen** | Links, Ablauf, Widerruf, Nur-Ansehen-Player | Widerrufener Link zeigt eine Hinweis-Seite |

## Phase 6 · Betrieb
**WP-24 Konten und Login** (Authelia, Benutzerverwaltung, Mein Konto ✅ 28.12.2026, docs/03 Nr. 146; Besitz je Konto offen) · **WP-25 Credits und Bezahlung** (Konto, Buchungen, Verbrauch je KI-Wunsch ✅; Bezahlung offen, Nr. 147) · WP-26 Druckdienst · WP-27 Mehrsprachigkeit (Texte, Stimmen) · WP-28 Hosting, Backups, Monitoring · WP-29 Rechtstexte und Einwilligungen.

## Hilfe
| WP | Inhalt | Abnahmekriterien |
|---|---|---|
| **WP-30 Hilfe & Handbuch** | (?)-Knopf mit Seitenhilfe, Gesamthilfe `/hilfe` mit Schnellstart und Handbuch, Rollen-Filter, kein Zugang im Kindermodus (docs/03 Nr. 145) | Jede Seite hat ein Hilfe-Thema; Eltern-Themen ohne Fachbegriffe; Kindermodus ohne (?) ✅ (28.12.2026) |

## Inhalte parallel (ohne Code)
- Weitere Geschichten im Vorlayout: Große Schwester/großer Bruder · Erster Kita-Tag · Die Freundebande · Oma, Opa und der Zauberkoffer · Wo ist [Haustier]?
- Basisgrafiken im Katalog per KI erzeugen, ausgehend von den Platzhaltergrafiken im Vorlayout.
- Galerie: Deutschland-Wimmelbild, 16 Bundesländer, Kontinente.
