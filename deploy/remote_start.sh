#!/bin/bash
# Läuft auf dem Server (von upload_backend.sh gestartet): Images bauen, alte Container stoppen, neu starten.
# Datenbank und Dateien (data/, storage/) bleiben erhalten.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
DC=(docker compose -f docker-compose.prod.yml)

# Beim ersten Mal die .env aus der Vorlage anlegen (Zufallspasswörter); danach nie anfassen
if [ ! -f .env ]; then
    cp deploy/server.env.example .env
    sed -i "s/__POSTGRES_PASSWORD__/$(openssl rand -hex 24)/; s/__PROXY_SECRET__/$(openssl rand -hex 32)/" .env
    chmod 600 .env
    echo ">>> Neue .env angelegt. Bitte AI_CLOUD_API_KEY in $(pwd)/.env eintragen."
fi
mkdir -p data storage


echo "Baue die Images (Backend, Worker, Webseite) ..."
"${DC[@]}" build

# Umbenennung (Projekt "rpf-prod" -> "kinderbuch"): Datenbank des alten Projekts sichern und im neuen einspielen
ALT=(docker compose -p rpf-prod -f docker-compose.prod.yml)
UEBERNEHMEN=""
if [ -n "$("${ALT[@]}" ps -q db 2>/dev/null)" ] && ! docker volume inspect kinderbuch_pgdata >/dev/null 2>&1; then
    echo "Sichere die Datenbank des alten Projekts rpf-prod ..."
    mkdir -p persistent-backups
    UEBERNEHMEN="persistent-backups/rpf-prod-vor-umbenennung-$(date +%Y%m%d-%H%M%S).dump"
    "${ALT[@]}" exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc --no-owner --no-privileges' > "$UEBERNEHMEN"
    if [ "$(head -c 5 "$UEBERNEHMEN")" != "PGDMP" ]; then
        echo "FEHLER: Die Sicherung ist unbrauchbar, es wird nichts geändert." >&2
        rm -f "$UEBERNEHMEN"
        exit 1
    fi
    echo "Sicherung: $UEBERNEHMEN"
    "${ALT[@]}" down --remove-orphans
fi

# Laufen schon Container dieses Projekts, werden sie vor dem Neustart gestoppt und entfernt (Datenbank-Volume bleibt)
if [ -n "$("${DC[@]}" ps -aq 2>/dev/null)" ]; then
    echo "Stoppe die laufenden Container ..."
    "${DC[@]}" down --remove-orphans
fi

echo "Starte neu ..."
if ! AUSGABE=$("${DC[@]}" up -d --remove-orphans 2>&1); then
    echo "$AUSGABE" >&2
    if echo "$AUSGABE" | grep -qE "non-overlapping IPv4 address pool|Pool overlaps"; then
        # Docker findet keinen freien Adressbereich für das Netz (viele Netzwerke / Routen auf dem Server)
        echo "Docker findet keinen freien Adressbereich für das Netz dieses Projekts." >&2
        echo "Das Projekt nutzt RPF_SUBNET (Standard 10.189.77.0/24). Belegte Bereiche ansehen mit:" >&2
        echo "    docker network inspect \$(docker network ls -q) --format '{{.Name}} {{range .IPAM.Config}}{{.Subnet}} {{end}}'" >&2
        echo "    ip route" >&2
        echo "Dann in $(pwd)/.env einen freien Bereich eintragen, z. B. RPF_SUBNET=10.201.77.0/24, und erneut hochladen." >&2
        exit 1
    fi
    exit 1
fi

if [ -n "$UEBERNEHMEN" ]; then
    echo "Spiele die gesicherte Datenbank im neuen Projekt ein ..."
    "${DC[@]}" stop backend worker web
    for _ in $(seq 1 30); do
        "${DC[@]}" exec -T db sh -c 'pg_isready -U "$POSTGRES_USER" -d "$POSTGRES_DB"' >/dev/null 2>&1 && break
        sleep 2
    done
    "${DC[@]}" exec -T db sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists --no-owner --no-privileges' < "$UEBERNEHMEN" \
        || echo "Hinweis: pg_restore meldete Warnungen (siehe oben)."
    "${DC[@]}" up -d --remove-orphans
    echo "Datenbank übernommen. Das alte Volume rpf-prod_pgdata kann nach der Prüfung entfernt werden: docker volume rm rpf-prod_pgdata"
fi

echo "Warte auf das Backend ..."
GESUND=0
for _ in $(seq 1 40); do
    if "${DC[@]}" exec -T backend python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/api/health', timeout=3)" >/dev/null 2>&1; then
        GESUND=1
        break
    fi
    sleep 3
done
if [ "$GESUND" != 1 ]; then
    echo "FEHLER: Das Backend antwortet nicht. Letzte Protokollzeilen:" >&2
    "${DC[@]}" logs --tail 60 backend >&2
    exit 1
fi
echo "Backend läuft."

# Neue Start-Inhalte laden (überschreibt keine Bearbeitungen)
"${DC[@]}" exec -T backend python -m app.cli import
"${DC[@]}" ps
docker image rm rpf-backend:prod rpf-worker:prod rpf-web:prod >/dev/null 2>&1 || true  # alte Namen
docker image prune -f >/dev/null
