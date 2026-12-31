#!/bin/bash
#
# upload_backend.sh – RainbowPopcornFactory auf den Server (Controller) bringen: hochladen, dort bauen, neu starten.
#
# Lädt backend/, frontend/, data/, deploy/ und docker-compose.prod.yml per rsync hoch und startet auf dem Server
# deploy/remote_start.sh: Images bauen (Backend, Worker, Webseite), alte Container stoppen, neu starten, auf
# /api/health warten, neue Start-Inhalte laden. Die Zugangsdaten stehen nur in der lokalen, git-ignorierten .env
# (DEPLOY_BACKEND_HOST, _USER, _PASS, _DIR). Auf dem Server bleiben .env, data/, storage/ und die Datenbank erhalten.
#
# Aufruf:  bash upload_backend.sh            hochladen und starten
#          bash upload_backend.sh --trocken  nur prüfen, nichts hochladen
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

TROCKEN=0
[ "${1:-}" = "--trocken" ] && TROCKEN=1

# --- Einstellungen aus der lokalen .env ---
ENV_FILE="${ENV_FILE:-$SCRIPT_DIR/.env}"
if [ ! -f "$ENV_FILE" ]; then
    echo "Fehler: $ENV_FILE fehlt. Dort müssen DEPLOY_BACKEND_HOST, _USER, _PASS und _DIR stehen." >&2
    exit 1
fi
set -a
# shellcheck disable=SC1090
. "$ENV_FILE"
set +a

REMOTE_HOST="${DEPLOY_BACKEND_HOST:-}"
REMOTE_USER="${DEPLOY_BACKEND_USER:-}"
REMOTE_PASS="${DEPLOY_BACKEND_PASS:-}"
REMOTE_DIR="${DEPLOY_BACKEND_DIR:-/root/KinderBuch}"
REMOTE_DIR="${REMOTE_DIR%/}"
BACKEND_PORT_SERVER="${BACKEND_PORT:-8334}"
FRONTEND_PORT_SERVER="${FRONTEND_PORT:-4627}"

for var in DEPLOY_BACKEND_HOST DEPLOY_BACKEND_USER DEPLOY_BACKEND_PASS; do
    if [ -z "${!var:-}" ]; then
        echo "Fehler: $var ist in $ENV_FILE nicht gesetzt." >&2
        exit 1
    fi
done

echo "=== RainbowPopcornFactory: auf den Server bringen ==="
echo "Ziel: $REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR"

# --- Voraussetzungen ---
for tool in sshpass rsync ssh; do
    if ! command -v "$tool" >/dev/null 2>&1; then
        echo "Fehler: '$tool' ist nicht installiert (z. B. sudo apt-get install sshpass rsync openssh-client)." >&2
        exit 1
    fi
done
for f in docker-compose.prod.yml deploy/web.conf.template deploy/server.env.example deploy/remote_start.sh \
         backend/Dockerfile frontend/Dockerfile frontend/package-lock.json; do
    [ -f "$f" ] || { echo "Fehler: $f fehlt." >&2; exit 1; }
done
bash -n deploy/remote_start.sh

# Dateien, die nie hochgeladen werden (Geheimnisse, Entwicklungsreste, Gebautes)
AUSSCHLUSS=(--exclude ".git" --exclude ".venv" --exclude "venv" --exclude "__pycache__" --exclude ".pytest_cache"
    --exclude ".ruff_cache" --exclude "node_modules" --exclude "*.pyc" --exclude ".env" --exclude ".env.*"
    --exclude "dist" --exclude "test-results" --exclude "playwright-report" --exclude "coverage")

if [ "$TROCKEN" = "1" ]; then
    echo "Trocken-Lauf: alles in Ordnung, nichts hochgeladen. Es würde übertragen und gebaut:"
    echo "  backend/  frontend/  data/  deploy/  docker-compose.prod.yml"
    echo "  Server: bash deploy/remote_start.sh (bauen, alte Container stoppen, neu starten)"
    exit 0
fi

# sshpass -e liest das Passwort aus SSHPASS: es erscheint nicht in der Prozessliste
export SSHPASS="$REMOTE_PASS"
SSH_OPTS="-o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30"
SSH=(sshpass -e ssh $SSH_OPTS "$REMOTE_USER@$REMOTE_HOST")
RSYNC=(rsync -az -e "sshpass -e ssh $SSH_OPTS")

echo "Lege das Zielverzeichnis an ..."
"${SSH[@]}" "mkdir -p '$REMOTE_DIR'/{backend,frontend,data,deploy,storage}"

echo "Lade hoch ..."
"${RSYNC[@]}" --delete "${AUSSCHLUSS[@]}" backend/ "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/backend/"
"${RSYNC[@]}" --delete "${AUSSCHLUSS[@]}" frontend/ "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/frontend/"
# data/ enthält die Start-Geschichten; auf dem Server Bearbeitetes (z. B. ein Export) nie löschen
"${RSYNC[@]}" "${AUSSCHLUSS[@]}" data/ "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/data/"
"${RSYNC[@]}" --delete deploy/ "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/deploy/"
"${RSYNC[@]}" docker-compose.prod.yml "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/docker-compose.prod.yml"
echo "Upload fertig."

echo "Baue und starte auf dem Server (das dauert beim ersten Mal einige Minuten) ..."
"${SSH[@]}" "bash '$REMOTE_DIR/deploy/remote_start.sh'"

echo ""
echo "=== Fertig ==="
echo "Webseite: http://$REMOTE_HOST:$FRONTEND_PORT_SERVER   (Nginx Proxy Manager: app.rainbowpopcornfactory.com -> diesen Port)"
echo "API:      http://$REMOTE_HOST:$BACKEND_PORT_SERVER/api/health   (Nginx Proxy Manager: kinderbuchapi.com2u.selfhost.eu -> diesen Port; später auch api.rainbowpopcornfactory.com)"
