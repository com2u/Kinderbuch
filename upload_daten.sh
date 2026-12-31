#!/bin/bash
#
# upload_daten.sh – EINMALIG: Entwicklungs-Datenbank und storage/ (Katalog-Grafiken, Galerie, Musik, Stimmen) auf den
# Server übertragen. ACHTUNG: Die Datenbank des Servers wird ERSETZT (vorher wird sie gesichert).
#
# Voraussetzung: Die lokale Entwicklung läuft (docker compose up), der Server wurde schon mit upload_backend.sh angelegt.
# Danach gehören die Inhalte der Entwicklungs-Konten (dev-…) niemandem (= allgemein, vom Admin änderbar); die
# Entwicklungs-Konten werden gesperrt. Anmeldungen und Credits des Servers gehen dabei verloren (neu angelegt beim Login).
#
# Aufruf:  bash upload_daten.sh --trocken   nur den lokalen Abzug machen und anzeigen, was übertragen würde
#          bash upload_daten.sh             fragt nach „JA“, dann übertragen
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"
TROCKEN=0
[ "${1:-}" = "--trocken" ] && TROCKEN=1

ENV_FILE="${ENV_FILE:-$SCRIPT_DIR/.env}"
[ -f "$ENV_FILE" ] || { echo "Fehler: $ENV_FILE fehlt (DEPLOY_BACKEND_* nötig)." >&2; exit 1; }
set -a
# shellcheck disable=SC1090
. "$ENV_FILE"
set +a
REMOTE_HOST="${DEPLOY_BACKEND_HOST:-}"
REMOTE_USER="${DEPLOY_BACKEND_USER:-}"
REMOTE_PASS="${DEPLOY_BACKEND_PASS:-}"
REMOTE_DIR="${DEPLOY_BACKEND_DIR:-/root/KinderBuch}"
REMOTE_DIR="${REMOTE_DIR%/}"
for var in DEPLOY_BACKEND_HOST DEPLOY_BACKEND_USER DEPLOY_BACKEND_PASS; do
    [ -n "${!var:-}" ] || { echo "Fehler: $var ist in $ENV_FILE nicht gesetzt." >&2; exit 1; }
done
for tool in sshpass rsync ssh docker; do
    command -v "$tool" >/dev/null 2>&1 || { echo "Fehler: '$tool' ist nicht installiert." >&2; exit 1; }
done

ABZUG="$(mktemp -d)/rpf-dev.dump"
trap 'rm -rf "$(dirname "$ABZUG")"' EXIT

echo "=== Entwicklungs-Daten auf den Server übertragen ==="
echo "Ziel: $REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR"
echo "Erstelle den Abzug der lokalen Entwicklungs-Datenbank ..."
docker compose exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc --no-owner --no-privileges' > "$ABZUG"
[ "$(head -c 5 "$ABZUG")" = "PGDMP" ] || { echo "Fehler: Der Abzug ist unbrauchbar. Läuft die Entwicklung (docker compose up)?" >&2; exit 1; }
echo "Abzug: $(du -h "$ABZUG" | cut -f1)"

DATEIEN=(katalog musik vorlesen stimmen)
for d in "${DATEIEN[@]}"; do
    [ -d "storage/$d" ] && echo "storage/$d: $(du -sh "storage/$d" | cut -f1), $(find "storage/$d" -type f | wc -l) Dateien"
done
echo "Nicht übertragen: storage/export (kurzlebige PDFs)."

if [ "$TROCKEN" = "1" ]; then
    echo "Trocken-Lauf: nichts übertragen."
    exit 0
fi

echo ""
echo "ACHTUNG: Die Datenbank auf dem Server wird durch die Entwicklungs-Datenbank ERSETZT."
echo "Vorher wird sie dort gesichert (persistent-backups/). Anmeldungen und Credits auf dem Server gehen verloren."
read -r -p 'Zum Fortfahren „JA“ eintippen: ' ANTWORT
[ "$ANTWORT" = "JA" ] || { echo "Abgebrochen."; exit 1; }

export SSHPASS="$REMOTE_PASS"
SSH_OPTS="-o StrictHostKeyChecking=accept-new -o ServerAliveInterval=30"
SSH=(sshpass -e ssh $SSH_OPTS "$REMOTE_USER@$REMOTE_HOST")
RSYNC=(rsync -az -e "sshpass -e ssh $SSH_OPTS")

"${SSH[@]}" "mkdir -p '$REMOTE_DIR'/{transfer,deploy,storage}"
echo "Lade das Hilfsskript hoch ..."
"${RSYNC[@]}" deploy/remote_daten.sh "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/deploy/remote_daten.sh"
echo "Lade die Dateien hoch (storage/) ..."
for d in "${DATEIEN[@]}"; do
    [ -d "storage/$d" ] || continue
    "${RSYNC[@]}" "storage/$d/" "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/storage/$d/"
done
echo "Lade den Datenbank-Abzug hoch ..."
"${RSYNC[@]}" "$ABZUG" "$REMOTE_USER@$REMOTE_HOST:$REMOTE_DIR/transfer/rpf-dev.dump"

echo "Spiele auf dem Server ein ..."
"${SSH[@]}" "bash '$REMOTE_DIR/deploy/remote_daten.sh'"
echo "=== Fertig ==="
