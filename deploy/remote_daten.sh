#!/bin/bash
# Läuft auf dem Server (von upload_daten.sh gestartet): spielt die hochgeladene Entwicklungs-Datenbank ein.
# Vorher wird die Datenbank des Servers gesichert (persistent-backups/). Dateien aus storage/ sind schon hochgeladen.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
DC=(docker compose -f docker-compose.prod.yml)
DUMP=transfer/rpf-dev.dump

[ -s "$DUMP" ] || { echo "Fehler: $DUMP fehlt oder ist leer." >&2; exit 1; }
[ "$(head -c 5 "$DUMP")" = "PGDMP" ] || { echo "Fehler: $DUMP ist kein Datenbank-Abzug." >&2; exit 1; }

echo "Stelle sicher, dass die Datenbank läuft ..."
"${DC[@]}" up -d db redis
for _ in $(seq 1 30); do
    "${DC[@]}" exec -T db sh -c 'pg_isready -U "$POSTGRES_USER" -d "$POSTGRES_DB"' >/dev/null 2>&1 && break
    sleep 2
done

mkdir -p persistent-backups
SICHERUNG="persistent-backups/server-vor-uebertragung-$(date +%Y%m%d-%H%M%S).dump"
echo "Sichere die Datenbank des Servers nach $SICHERUNG ..."
"${DC[@]}" exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc --no-owner' > "$SICHERUNG"
[ "$(head -c 5 "$SICHERUNG")" = "PGDMP" ] || { echo "Fehler: Die Sicherung ist unbrauchbar, es wird nichts geändert." >&2; rm -f "$SICHERUNG"; exit 1; }

echo "Stoppe Webseite, Worker und Backend ..."
"${DC[@]}" stop web worker backend

echo "Spiele die Entwicklungs-Datenbank ein ..."
# Warnungen (z. B. fehlende Objekte beim Aufräumen) sind normal; geprüft wird danach am Ergebnis
"${DC[@]}" exec -T db sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists --no-owner --no-privileges' < "$DUMP" \
    || echo "Hinweis: pg_restore meldete Warnungen (siehe oben)."

echo "Entwicklungs-Konten (dev-…) entfernen: ihre Inhalte werden allgemein ..."
"${DC[@]}" exec -T db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v ON_ERROR_STOP=1 -q' <<'SQL'
UPDATE katalog_objekt SET besitzer = NULL WHERE besitzer LIKE 'dev-%';
UPDATE galerie_bild   SET besitzer = NULL WHERE besitzer LIKE 'dev-%';
UPDATE story          SET besitzer = NULL WHERE besitzer LIKE 'dev-%';
UPDATE familie        SET besitzer = NULL WHERE besitzer LIKE 'dev-%';
UPDATE projekt        SET nutzer_id = NULL WHERE nutzer_id LIKE 'dev-%';
UPDATE asset          SET besitzer = NULL WHERE besitzer LIKE 'dev-%';
UPDATE nutzer         SET aktiv = false WHERE kennung LIKE 'dev-%';
SQL

echo "Starte neu ..."
"${DC[@]}" up -d --remove-orphans
GESUND=0
for _ in $(seq 1 40); do
    if "${DC[@]}" exec -T backend python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/api/health', timeout=3)" >/dev/null 2>&1; then
        GESUND=1
        break
    fi
    sleep 3
done
[ "$GESUND" = 1 ] || { echo "FEHLER: Das Backend antwortet nicht. Die Sicherung liegt in $SICHERUNG." >&2; "${DC[@]}" logs --tail 40 backend >&2; exit 1; }

echo "Inhalte auf dem Server:"
"${DC[@]}" exec -T db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -tA' <<'SQL'
SELECT 'Geschichten: ' || count(*) FROM story WHERE status <> 'archiviert';
SELECT 'Galerie-Bilder: ' || count(*) FROM galerie_bild;
SELECT 'Katalog-Objekte: ' || count(*) FROM katalog_objekt;
SQL
rm -f "$DUMP"   # enthält persönliche Angaben: nicht liegen lassen
echo "Fertig. Sicherung des früheren Stands: $SICHERUNG"
