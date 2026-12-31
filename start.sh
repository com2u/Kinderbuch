#!/usr/bin/env bash
# Startet die RainbowPopcornFactory neu: stoppt alte Container, baut bei Bedarf neu, startet alles
# und importiert die Inhalte aus data/ (Datenbank-Migrationen laufen beim Start des Backends).
#
#   bash start.sh          Neustart (baut Images neu, wenn sich Dockerfile oder Abhängigkeiten geändert haben)
#   bash start.sh --ki     zusätzlich Ollama (Qwen, GPU)
#   bash start.sh --logs   danach die Protokolle live anzeigen (Strg+C beendet nur die Anzeige)
#   bash start.sh --stop   nur stoppen
#   bash start.sh --db-neu Datenbank löschen und leer neu anlegen (fragt vorher nach), dann starten
#   bash start.sh --ohne-browser   Browser danach nicht öffnen
set -euo pipefail
cd "$(dirname "$0")"

PROFILE=()
LOGS=0
DB_NEU=0
BROWSER=1
for arg in "$@"; do
  case $arg in
    --ki) PROFILE=(--profile ki) ;;
    --logs) LOGS=1 ;;
    --db-neu) DB_NEU=1 ;;
    --ohne-browser) BROWSER=0 ;;
    --stop)
      docker compose --profile ki down --remove-orphans
      echo "Gestoppt."
      exit 0
      ;;
    *) echo "Unbekannte Option: $arg (erlaubt: --ki, --logs, --stop, --db-neu, --ohne-browser)"; exit 2 ;;
  esac
done

echo "▶ Alte Container stoppen …"
docker compose --profile ki down --remove-orphans

if ((DB_NEU)); then
  echo
  echo "⚠ Die Datenbank (Volume kinderbuch-dev_pgdata) wird gelöscht – alle Geschichten, Projekte und Einstellungen darin gehen verloren."
  echo "  Inhalte aus data/ werden danach wieder importiert. Das Ollama-Volume bleibt erhalten."
  read -r -p "  Wirklich löschen? Tippe ja: " antwort
  if [[ $antwort != ja ]]; then echo "Abgebrochen."; exit 1; fi
  docker volume rm kinderbuch-dev_pgdata 2>/dev/null && echo "✔ Datenbank gelöscht" || echo "(keine Datenbank vorhanden)"
fi

mkdir -p storage

echo "▶ Bauen und starten …"
if ! docker compose "${PROFILE[@]}" up -d --build --wait --wait-timeout 180; then
  echo
  echo "✘ Nicht alle Dienste sind hochgekommen. Status und letzte Meldungen:"
  docker compose ps -a
  docker compose logs --tail 30
  if docker compose logs backend 2>/dev/null | grep -q "password authentication failed"; then
    echo
    echo "Hinweis: Das Datenbank-Passwort in .env passt nicht zur bestehenden Datenbank."
    echo "  Entweder in .env POSTGRES_PASSWORD und DATABASE_URL auf das alte Passwort setzen,"
    echo "  oder die Datenbank neu anlegen:  bash start.sh --db-neu"
  fi
  exit 1
fi

echo
docker compose ps --format "table {{.Service}}\t{{.Status}}"

# Inhalte aus data/ laden (Themen, Geschichten); beliebig oft wiederholbar
echo
echo "▶ Inhalte importieren …"
docker compose exec -T backend python -m app.cli import || echo "✘ Import fehlgeschlagen (siehe Meldung oben)"

# Vorlese-Stimmen (docs/03 Nr. 137): beim ersten Start einmalig ca. 400 MB nach storage/stimmen/ laden – im Hintergrund
if ! ls storage/stimmen/de_DE-thorsten-high.onnx >/dev/null 2>&1; then
  echo "▶ Vorlese-Stimmen werden im Hintergrund geladen (einmalig, einige Minuten) – Protokoll: storage/stimmen-laden.log"
  mkdir -p storage
  (docker compose exec -T backend python -m app.cli stimmen-laden >storage/stimmen-laden.log 2>&1 &)
fi

# Kurz warten, bis der Worker sich in Redis gemeldet hat, dann den Gesamtzustand zeigen
port=$(docker compose port backend 8000 | cut -d: -f2)
health=""
for _ in $(seq 1 15); do
  health=$(curl -fsS -m 3 "http://localhost:${port}/api/health" 2>/dev/null || true)
  [[ $health == *'"status":"ok"'* ]] && break
  sleep 1
done

echo
echo "Health: ${health:-keine Antwort}"
echo
fport=$(docker compose port frontend 5173 | cut -d: -f2)
echo "✔ Geschichten: http://localhost:${fport}/geschichten"
echo "  Startseite:  http://localhost:${fport}"
echo "  API-Doku:    http://localhost:${port}/api/docs"
echo "  Stoppen:     bash start.sh --stop"

# Browser direkt bei den Geschichten öffnen (falls ein Desktop da ist)
if ((BROWSER)) && [[ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ]] && command -v xdg-open >/dev/null; then
  xdg-open "http://localhost:${fport}/geschichten" >/dev/null 2>&1 || true
fi

if ((LOGS)); then
  docker compose "${PROFILE[@]}" logs -f
fi
