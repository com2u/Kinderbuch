#!/usr/bin/env bash
# Prüft alles: Seed-Dateien gegen das Vorlayout, Lint und Tests für Backend (ruff, pytest) und Frontend (eslint, tsc, vitest).
# Im Docker-Modus laufen die Backend-Tests zusätzlich gegen PostgreSQL (Wegwerf-Datenbank),
# dazu die Browser-Tests (Playwright) gegen die laufende App.
#
#   scripts/check.sh          in den Docker-Containern (Python 3.12, Node 22 wie im Betrieb)
#   scripts/check.sh --local  auf dem Rechner (backend/.venv und frontend/node_modules müssen existieren)
#
# Endet mit Exit-Code ≠ 0, sobald ein Schritt fehlschlägt; alle Schritte laufen trotzdem durch.
set -uo pipefail
cd "$(dirname "$0")/.."

MODE=docker
[[ "${1:-}" == "--local" ]] && MODE=local

BACKEND_CMDS='ruff check . && ruff format --check . && pytest'
FRONTEND_CMDS='npm run -s lint && npm run -s typecheck && npm test --silent'

failed=()

step() {
  local name=$1; shift
  echo "▶ $name"
  if "$@"; then echo "✔ $name"; else echo "✘ $name"; failed+=("$name"); fi
  echo
}

step "Seed-Dateien passen zum Vorlayout" node scripts/vorlayout_seed.mjs --check
step "Platzhaltergrafiken passen zum Vorlayout" node scripts/platzhalter_symbole.mjs --check
step "Katalog-Liste passt zum Vorlayout" node scripts/katalog_liste.mjs --check

if [[ $MODE == docker ]]; then
  step "Backend (ruff, pytest, PostgreSQL)" docker compose run --rm -T -e RPF_TEST_POSTGRES=1 backend sh -ec "$BACKEND_CMDS"
  step "Frontend (eslint, tsc, vitest)" docker compose run --rm --no-deps -T frontend sh -ec "$FRONTEND_CMDS"
  step "Browser-Tests (Playwright)" bash scripts/e2e.sh
else
  step "Backend (ruff, pytest)" sh -ec "cd backend && . .venv/bin/activate && $BACKEND_CMDS"
  step "Frontend (eslint, tsc, vitest)" sh -ec "cd frontend && $FRONTEND_CMDS"
fi

if ((${#failed[@]})); then
  echo "Fehlgeschlagen: ${failed[*]}"
  exit 1
fi
echo "Alles grün."
