#!/usr/bin/env bash
# Pull the latest code and roll out both sites. Run on the VPS from anywhere: ./deploy/deploy.sh
set -euo pipefail
cd "$(dirname "$0")"

[ -f .env ] || { echo "deploy/.env is missing: cp .env.example .env and fill it in"; exit 1; }
grep -q '^AUTH_SECRET=.\+' .env || { echo "AUTH_SECRET is empty in deploy/.env"; exit 1; }

git -C .. pull --ff-only
docker compose build --pull
docker compose up -d --remove-orphans
docker image prune -f >/dev/null

echo "Waiting for the app to report healthy..."
for i in $(seq 1 30); do
  status=$(docker inspect -f '{{.State.Health.Status}}' "$(docker compose ps -q app)" 2>/dev/null || echo starting)
  [ "$status" = healthy ] && { docker compose ps; echo "Deployed."; exit 0; }
  sleep 4
done
echo "App did not become healthy. Logs: docker compose logs --tail=100 app"; exit 1
