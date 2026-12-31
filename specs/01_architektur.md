# 01 · Architektur und Technik

> Entwicklungsbeschreibung, Kapitel 1 · Stand 26.12.2026

## 1. Systemübersicht

```
Browser (React, Desktop/Tablet/Handy, Touch)
  ├─ Start · Galerie · Geschichten · Player · Eltern-Anpassen · Kindermodus · Admin-Editor
  └─ Render-Kern (TypeScript): Seite + Personalisierung + t (0..1) → SVG      ← gleiche Logik wie Server
            │  REST/JSON (+ WebSocket/SSE für Job-Fortschritt)
FastAPI-Backend (Python)
  ├─ api/stories      Vorlagen, Seiten, Versionen, Veröffentlichung
  ├─ api/catalog      Katalog-Objekte, Versionen, Varianten, Upload, SVG-Prüfung
  ├─ api/projects     Projekte (Eltern-Ausgaben), Personalisierung, Änderungen
  ├─ api/ai           KI-Gateway: Kontext bauen, Operationen erzeugen, SVG generieren
  ├─ api/exports      Export-Jobs (PDF, PNG/SVG, Video), Teilen-Links
  ├─ api/gallery      Wimmelbilder/Big Pictures
  └─ api/auth+billing (Phase 6) Konten, Credits, Zahlungen, Druckdienst
        │                     │                          │
   PostgreSQL (Dev: SQLite)   Objekt-Speicher (Dev: Ordner, später S3/MinIO)   Job-Queue (Redis + arq/RQ)
                                                                              │
                                                       Render-Worker: Chromium/Playwright (SVG→PDF/PNG),
                                                       resvg (schnelles PNG), FFmpeg (Video), TTS-Client
KI-Anbieter: Cloud-LLM/-Bildmodell (Basis-SVGs) · Qwen 4.0 lokal über Ollama/vLLM (OpenAI-kompatibel)
```

## 2. Docker Compose (Entwicklung)

| Dienst | Image/Inhalt | Port | Hinweis |
|---|---|---|---|
| `frontend` | Node 22, Vite-Dev-Server, React + TS | 5173 | Proxy `/api` → backend |
| `backend` | Python 3.12, FastAPI, Uvicorn `--reload` | 8000 | Volumes: Code, `data/`, `storage/` |
| `worker` | gleiches Image wie backend + Chromium, resvg, FFmpeg | – | verarbeitet Export- und KI-Jobs (arq, Queue `rpf:jobs`) |
| `db` | PostgreSQL 16 | 5432 | Dev darf SQLite nutzen (Flag) |
| `redis` | Redis 7 | 6379 | Job-Queue |
| `ollama` | Ollama mit Qwen 4.0 | 11434 | Profil `ki`, GPU-Reservierung, startet nicht standardmäßig |
| `minio` | S3-kompatibler Speicher | 9000 | optional, Profil `s3` |

Ein Befehl startet alles: `docker compose up`. Mit Qwen: `docker compose --profile ki up`.

## 3. Repository-Struktur (Ziel)

```
/CLAUDE.md                  Arbeitsanweisungen für Claude Code
/specs/                     diese Entwicklungsbeschreibung (Quelle der Wahrheit)
/docs/                      Konzept, Themenkatalog, Stil-Guide, Entscheidungen, Ideensammlung
/data/                      kuratierte Inhalte als Dateien (Themen, Story-Vorlagen-Seeds, Paletten)
/prototypes/                Referenz-Prototypen (vorlayout, editor, stilproben) – nicht produktiv
/backend/app/               FastAPI: routers/, services/, models/, render/, ai/, jobs/
/backend/tests/
/frontend/src/              React: app/, pages/, components/, editor/, player/, render/ (Render-Kern), api/
/frontend/tests/
/packages/render-core/      (optional) gemeinsamer TS-Render-Kern, auch für den Worker per Node
/docker-compose.yml  /.env.example
```

Die Prototypen (`vorlayout/`, `editor/`, `stilproben/`) liegen seit WP-01 unter `/prototypes/`.

## 4. Render-Kern: eine Logik für alle Ausgaben

- **Eingabe:** Seite (Objekte, Texte), Katalog-SVGs, Personalisierung `P`, Zeitpunkt `t` (0 = Startbild, 1 = Endbild), Format.
- **Ausgabe:** ein vollständiges SVG.
- **Verwendung:** Player, Editor, Thumbnails, PDF, PNG, Video-Frames.
- **Umsetzung:** TypeScript-Modul im Frontend. Der Worker nutzt **dasselbe Modul** über Node (oder headless Chromium). So sieht der Export immer genauso aus wie die Vorschau.
- Die Referenz-Implementierung ist die Engine in `prototypes/vorlayout/index.html` (Funktionen `renderPage`, `fillText`, `cond`, `frame`). Sie wird nach TypeScript portiert und mit Tests abgesichert (siehe Kapitel 11, WP-03).
- **Stand WP-03:** Port in `frontend/src/render/` (`renderPage(seite, t, P, {placeholders, ids, katalog})`). Grafiken kommen über die Schnittstelle `Katalog`; bis WP-04 ist das der Platzhalter-Katalog aus dem Vorlayout (`scripts/platzhalter_symbole.mjs`). Tests: `frontend/tests/render/` (Bildvergleich, Platzhalter-Test, Unit-Tests).

## 5. Wichtige Bibliotheken (Vorschlag)

| Zweck | Wahl |
|---|---|
| API | FastAPI, Pydantic v2, SQLAlchemy 2 / SQLModel, Alembic |
| Jobs | arq (Redis), entschieden in WP-01 |
| SVG-Prüfung | defusedxml + eigene Regeln (Kapitel 03 §5), SVGO (Node) zur Optimierung |
| Raster | resvg (schnell), Chromium für Text in `foreignObject` |
| PDF | Chromium/Playwright Druck nach PDF (Vektor), Beschnitt per Seitengröße |
| Video | FFmpeg (H.264/AAC, MP4) |
| Frontend | React 18+, TypeScript, Vite, Zustand (State), React Router, Pointer Events |
| Tests | pytest, Vitest, Playwright (E2E, auch Bildvergleich) |
| Lint | ruff (Python), ESLint + `tsc --noEmit` (TypeScript); alles zusammen: `scripts/check.sh` |

## 6. Querschnittsthemen

- **Konfiguration:** über Umgebungsvariablen (`.env`), Vorlage `.env.example`.
- **Logging:** strukturiert (JSON), KI-Aufrufe mit Prompt, Modell, Kosten und Dauer.
- **Fehler:** Die API antwortet mit RFC-7807-Problem-JSON und deutschen, nutzerfreundlichen Meldungen für die Eltern-Oberfläche.
- **Single-User bis Phase 5:** keine Anmeldung; ein fester Admin-Nutzer. Die Rolle kommt aus einem **Entwicklungs-Umschalter**.
- **Internationalisierung:** UI-Texte von Anfang an über i18n-Schlüssel (`de` zuerst); Story-Texte pro Sprache im Datenmodell vorgesehen.
