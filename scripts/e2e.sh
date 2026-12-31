#!/usr/bin/env bash
# Browser-Tests (Playwright im Docker-Dienst „e2e“) gegen die laufende App.
# Startet die Dienste bei Bedarf und importiert die Inhalte aus data/.
#   bash scripts/e2e.sh            alle Tests
#   bash scripts/e2e.sh -g Morph   nur passende Tests
#   Danach werden die Reste der Tests automatisch gelöscht (E2E_AUFRAEUMEN=0 schaltet das ab).
set -euo pipefail
cd "$(dirname "$0")/.."

docker compose up -d --wait --wait-timeout 180 frontend backend >/dev/null
docker compose exec -T backend alembic upgrade head >/dev/null 2>&1
docker compose exec -T backend python -m app.cli import >/dev/null
START=$(date -u +%Y-%m-%dT%H:%M:%S)
STATUS=0
docker compose --profile test run --rm -T e2e npx playwright test "$@" || STATUS=$?

# Reste der Tests wieder entfernen (Projekte, leere Profile, gelöschte Geschichten, e2e_-Objekte) – nur was seit dem
# Start entstanden ist; mit E2E_AUFRAEUMEN=0 abschalten (docs/03 Nr. 159)
if [ "${E2E_AUFRAEUMEN:-1}" = "1" ]; then
  echo "Räume Reste der Tests auf ..."
  docker compose exec -T backend python -m app.cli aufraeumen --seit "$START" --objekt-praefix e2e_ --ausfuehren \
    || echo "(Aufräumen fehlgeschlagen – Tests sind davon unberührt)"
fi
exit "$STATUS"
