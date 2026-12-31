# CLAUDE.md – RainbowPopcornFactory

Personalisierte Kindergeschichten und Bilder als Web-App: Geschichten ansehen, personalisieren, im Editor gestalten, als PDF, Bilder oder Video exportieren. Alle Grafiken sind SVG im Stil „Klare Linien“ und werden mit KI erzeugt.

## Quelle der Wahrheit
- **`specs/`** ist die Entwicklungsbeschreibung. Einstieg: `specs/README.md`, dann `specs/00_ueberblick.md`.
- Entscheidungen: `docs/03_Offene_Fragen.md`. Offene Punkte: `specs/12_offene-fragen.md`.
- Arbeitspakete mit Abnahmekriterien: `specs/11_roadmap.md`. **Arbeite immer an genau einem WP** und prüfe am Ende seine Abnahmekriterien.
- Widerspricht der Code den Specs, gelten die Specs. Ist eine Spec unklar oder widersprüchlich: **nachfragen**, nicht raten. Neue Entscheidungen werden in `docs/03_Offene_Fragen.md` und der betroffenen Spec nachgetragen.

## Technik
- Docker Compose; Backend Python 3.12 + FastAPI + Pydantic v2 + SQLAlchemy/Alembic; Frontend React + TypeScript + Vite; Jobs über Redis; Worker mit Chromium, resvg, FFmpeg.
- KI über ein eigenes Gateway (OpenAI-kompatibel): Cloud-Modelle für Basisgrafiken, lokal Qwen 4.0 (Ollama, Profil `ki`). **Derzeit gibt es nur OpenRouter** als Anbieter; das lokale Modell ist vorbereitet, aber aus (`docs/03` Nr. 48).
- **Ein Render-Kern** (TypeScript) für Player, Editor, Thumbnails und alle Exporte. Referenz-Implementierung: Script `engine` in `prototypes/vorlayout/index.html`.

## Regeln
- **Sprache:** UI-Texte, Kommentare in Specs und Commit-Messages auf Deutsch; Code-Bezeichner dürfen englisch oder deutsch sein, aber einheitlich je Modul (Datenmodell-Felder wie in `specs/02_datenmodell.md`).
- **Bilder enthalten nie Text.** Text ist immer eine eigene Ebene.
- **Eltern-Oberfläche ohne Technik:** keine IDs, Koordinaten, JSON oder Fachbegriffe; Rückmeldungen als Sätze (`specs/07_ui-design-und-layout.md` §4).
- **Immer responsiv:** Die ganze Seite der Geschichte muss ohne Scrollen sichtbar sein; Breakpoints in `specs/07` §2. Touch-Ziele mindestens 44 px (Kind 64 px).
- **SVG-Sicherheit:** Jedes fremde oder erzeugte SVG läuft durch die Prüfung in `specs/03` §5, bevor es gespeichert oder angezeigt wird.
- **Kinderdaten:** Fotos nach der Verarbeitung löschen, keine Namen oder Fotos an Cloud-KI (`specs/10`).
- **Tests:** pytest (Backend), Vitest (Frontend), Playwright (E2E und Bildvergleich). Der Platzhalter-Test über alle Varianten muss 0 Fehler ergeben.
- **Prototypen** (`prototypes/vorlayout/`, `prototypes/editor/`, `prototypes/stilproben/`) sind Referenz, kein Produktiv-Code.

## Nützliche Befehle
- Docker-Namen: Entwicklung Projekt `kinderbuch-dev` (Volume `kinderbuch-dev_pgdata`), Server Projekt `kinderbuch` (Container `kinderbuch-web` …); keine Abkürzung „rpf“ mehr.
- `bash start.sh`: stoppt alte Container, baut bei Bedarf neu, startet alles im Hintergrund und zeigt den Zustand und öffnet den Browser bei den Geschichten (`--ki` mit Ollama, `--logs` Protokolle live, `--stop` nur stoppen, `--db-neu` Datenbank leer neu anlegen, `--ohne-browser`)
- `cp .env.example .env` (optional), dann `docker compose up`: frontend (http://localhost:5173), backend (http://localhost:8000/api/health, Doku unter `/api/docs`), worker, db, redis
- `docker compose --profile ki up`: zusätzlich Ollama (Qwen, GPU)
- `docker compose exec backend python -m app.cli ki-status` / `ki-test` / `ki-bewerten` / `ki-zeichnen`: KI-Einstellungen anzeigen, Verbindung testen (Bruchteile eines Cents), Testliste WP-10 mit dem echten Modell prüfen (einige Cent)
- `docker compose exec backend python -m app.cli aufraeumen [--ausfuehren]`: Reste zählen bzw. löschen (gelöschte Geschichten, alte Projekte, leere Profile, `--objekt-praefix e2e_`); vorher sichern, Details docs/03 Nr. 159
- `bash scripts/e2e.sh`: Browser-Tests (Playwright im Docker-Dienst `e2e`) gegen die laufende App; räumt danach ihre Reste automatisch auf (`E2E_AUFRAEUMEN=0` schaltet das ab)
- `bash scripts/check.sh`: Lint und Tests für Backend und Frontend in den Containern; `bash scripts/check.sh --local` auf dem Rechner (braucht `backend/.venv` und `frontend/node_modules`)
- Lokal ohne Docker: `cd backend && python3 -m venv .venv && .venv/bin/pip install -e ".[dev]"`; `cd frontend && npm install`
- `python3 -m http.server 8765`: Prototypen unter `http://localhost:8765/prototypes/editor/index.html` ansehen
- `node scripts/vorlayout_export.mjs`: Story-Specs und Seitenbilder aus dem Vorlayout erzeugen
- `node scripts/vorlayout_seed.mjs`: Seed-Dateien `data/stories/*.json` aus dem Vorlayout erzeugen (`--check` prüft nur)
- `docker compose exec backend python -m app.cli import`: neue Inhalte aus `data/` laden (macht `start.sh` automatisch, überschreibt keine Bearbeitungen); `import --aktualisieren` überschreibt Entwürfe mit den Dateien; `export` schreibt die Datenbank zurück nach `data/stories/`
- Neue Migration: `docker compose exec backend alembic revision --autogenerate -m "…"`; sie läuft beim Start des Backends
- `node scripts/build_editor.mjs`: Editor-Prototyp mit aktueller Engine bauen
- `node scripts/platzhalter_symbole.mjs`: Platzhaltergrafiken des Render-Kerns aus dem Vorlayout erzeugen (`--check` prüft nur)
- `python3 scripts/stilproben.py`: Stilproben neu erzeugen
- `bash upload_backend.sh` (`--trocken` = nur prüfen): lädt das Projekt auf den Server (Controller) hoch, baut dort alle Container (`docker-compose.prod.yml`, `deploy/remote_start.sh`), stoppt alte und startet neu; Zugangsdaten `DEPLOY_BACKEND_*` in der lokalen `.env`; `bash upload_daten.sh` (einmalig, ersetzt die Server-Datenbank nach Rückfrage) überträgt Datenbank und `storage/` der Entwicklung; Aufbau und NPM-Einträge in `docs/05_Betrieb_Anmeldung.md`

## Stand
Umgesetzt: WP-01 bis WP-06, WP-08 bis WP-11 sowie WP-07 erweitert (Seiten neu/kopieren/löschen/sortieren, Katalog einfügen, Varianten, Kopieren, Story-Skript, neue Geschichten, eigene Bilder mit Galerie und Zoom) und ein zentrales Familienprofil („Unsere Familie“). Pakete E–H (Bedienung, Katalog-Bilder, Kind-Modus, Personalisierung mit Farben, Frisuren, Wünschen) umgesetzt. WP-16 (Vorlesen per Gerätestimme, Hintergrundmusik) umgesetzt. WP-22 (Eltern-Tor im Kind-Modus) umgesetzt. WP-30 (Popcorn-Hilfe: (?)-Knopf, Schnellstart, Handbuch) umgesetzt. Entscheidungen: `docs/03_Offene_Fragen.md` bis Nr. 172. Paket D (Karten aus Katalog-Eigenschaften) umgesetzt.
- Backend: Tabellen `backend/app/models/`, Migrationen `backend/alembic/versions/`, Router `backend/app/routers/` (geschichten, projekte, familie, bilder, katalog), Import/Export `backend/app/services/seed.py`, Bearbeiten `backend/app/services/vorlagen.py`.
- Frontend: Render-Kern `frontend/src/render/`, Player `frontend/src/player/`, Editor `frontend/src/editor/` (Geschichten und Bilder), Personalisierung `frontend/src/personalisierung/`, Browser-Tests `frontend/e2e/` (legen Testinhalte an und räumen sie wieder auf).
- KI-Gateway (WP-09): `backend/app/ai/` mit Protokoll; Modell je Aufgabe in `.env` (docs/03 Nr. 100). Tests rufen nie den echten KI-Dienst auf (simulierter Anbieter).
- Prompt → Operationen (WP-10): `backend/app/ai/operationen.py`, Testliste `data/ki/testliste_operationen.yaml`, Editor-Feld `frontend/src/editor/KiPrompt.tsx`; Katalog-Liste für die KI: `node scripts/katalog_liste.mjs`.
- Katalog als Mischform: Einträge in der Datenbank (`backend/app/services/katalog_import.py`), Verwaltung `/admin/katalog` (`frontend/src/pages/KatalogPage.tsx`), Render-Kern `frontend/src/render/mischkatalog.ts`.
- KI im Katalog (WP-11): `backend/app/ai/svg_erzeugung.py` (Stil-Prüfung in `services/svg_pruefung.py`), `POST /api/ki/katalog`, Oberfläche `frontend/src/pages/KatalogKi.tsx`; Kommandozeile `python -m app.cli ki-zeichnen "Beschreibung" --name … --kategorie …` (kostet einige Cent).
- Vorlesen und Musik (WP-16): `frontend/src/player/vorlesen.ts`, `player/musik.ts`, `player/Toneinstellungen.tsx`; Musik-API `backend/app/routers/musik.py` (Dateien in `storage/musik/`), Verwaltung `/admin/musik`.
- Eltern-Tor (WP-22): `frontend/src/components/ElternTor.tsx`, Aufgaben in `elterntor.ts`.
- Paket D: `frontend/src/personalisierung/ObjektKarten.tsx` und `felder.ts` (`objektKarten`), API `GET /api/katalog/eigenschaften`, Werte in `personalisierung.objekte`.
- Editor-Paket (Nr. 143): Ebenen mit Vorschaubild, „Im Katalog bearbeiten“, Objekte nur in einer Geschichte (`katalog_objekt.geschichte_id`, `?geschichte=`/`?alle=true`), „Für alle freigeben“ in `/admin/katalog`.
- Hilfe (WP-30): `frontend/src/hilfe/` (`inhalt.ts` = alle Hilfetexte und Zuordnung Seite → Thema, `HilfeKnopf.tsx` im Kopf, `HilfePage.tsx` unter `/hilfe`); **neue Seite oder Funktion = Hilfe-Thema ergänzen**; Eltern-Themen ohne Fachbegriffe, im Kindermodus keine Hilfe.
- Konten (WP-24/25): Backend `rollen.py` (Anmeldung per Authelia-Header oder Entwicklungs-Umschalter), `models/nutzer.py`, `services/konten.py`, `routers/konto.py`; Frontend `pages/KontoPage.tsx`, `pages/NutzerPage.tsx`, `app/RolleProvider.tsx`; Einrichtung `docs/05_Betrieb_Anmeldung.md`. Rollen: Admin, Eltern, Benutzer (+ Kindermodus).
- Figur aus Foto (WP-15 Stufe 2, Nr. 150): `backend/app/ai/foto_figur.py` (Beschreibung + Zeichnung), `POST /api/ki/figur-beschreibung|figur-zeichnen`, `personalisierung.individuell`; Frontend `personalisierung/FigurAusFoto.tsx`, `render/individuell.ts`, `api/figur.ts`.
- Besitz je Konto (Nr. 151): `backend/app/services/besitz.py` (sichtbar/darf_sehen/darf_aendern), Spalte `besitzer` an Familie, Story, GalerieBild, KatalogObjekt; `/api/familie/mein`; neue Endpunkte mit Konto immer über `Anfrager` und die Besitz-Prüfung, nie nur `Admin`, wenn Eltern/Benutzer es dürfen sollen.
- Story aus Text (WP-12, Nr. 152): `backend/app/ai/story_aus_text.py`, `POST /api/ki/story-vorschlag`, `POST /api/geschichten/aus-vorschlag`, Frontend `components/StoryAusText.tsx`.
- PDF-Export (WP-13, Nr. 155): `backend/app/routers/export.py` (Auftrag, Status, Datei), Job `backend/app/jobs/pdf.py` (Chromium im Worker), Druckseite `frontend/src/pages/DruckPage.tsx` (`/druck/:id`), Dialog `components/PdfDialog.tsx`, `api/export.ts`; Andika im Worker-Image (`docker compose build worker` nach Änderung am Dockerfile).
- Bild aus Text (Galerie, Nr. 157): `POST /api/ki/bild-vorschlag` (`routers/ki.py`), Dialog `components/BildAusText.tsx`; bunte Bildzeichen `components/Bunt.tsx` (statt Text auf Knöpfen).
- Animierte SVG (Nr. 160): Prüfung `backend/app/services/svg_pruefung.py` (SMIL/CSS erlaubt, streng begrenzt), Render-Kern `frontend/src/render/mischkatalog.ts` (`svgInhalt`) und `render/animation.ts` (`starteAnimationen`); die KI animiert nur auf Wunsch in der Beschreibung (`backend/app/ai/svg_erzeugung.py`, kein Schalter).
- Foto → Avatar Stufe 1 (nur Backend, Oberfläche nutzt es nicht mehr) (WP-15): `backend/app/ai/foto_merkmale.py`, `services/foto.py`, `POST /api/ki/avatar-aus-foto`; Frontend `personalisierung/FotoAvatar.tsx`, `api/avatar.ts`; Cloud nur mit `AI_FOTO_CLOUD_TEST=true`.
- Wimmelbild (Nr. 164): `data/bilder/*.json` (Import `seed.import_bilder`), Erzeugung `scripts/wimmelbild_seed.mjs`, Suchspiel in `frontend/src/pages/BildPage.tsx` (`interaktionen`).
- Nächste Schritte: Besitz je Konto (Nr. 143), Farben als Paletten-Schlüssel (docs/03 Nr. 122, specs/12 Nr. 21; erst entscheiden).
