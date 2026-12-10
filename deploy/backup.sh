#!/usr/bin/env bash
# Nightly backup of MongoDB and uploads into deploy/backups/, keeping 14 days.
# Cron (as the deploy user): 30 3 * * * /home/deploy/quoteasily.com/deploy/backup.sh >> /home/deploy/backup.log 2>&1
set -euo pipefail
cd "$(dirname "$0")"
set -a; . ./.env; set +a
mkdir -p backups
stamp=$(date +%Y%m%d-%H%M)

docker compose exec -T mongo mongodump --quiet --archive --gzip \
  -u "$MONGO_ROOT_USER" -p "$MONGO_ROOT_PASSWORD" --authenticationDatabase admin --db quoteeasily \
  > "backups/mongo-$stamp.archive.gz"
docker run --rm -v quoteasily_uploads:/u:ro -v "$PWD/backups":/b alpine tar czf "/b/uploads-$stamp.tgz" -C /u .

find backups -type f -mtime +14 -delete
echo "backup ok: $stamp"
# Restore: docker compose exec -T mongo mongorestore --archive --gzip --drop -u ... -p ... --authenticationDatabase admin < backups/mongo-<stamp>.archive.gz
# Copy backups off the server too (rsync/rclone to another machine or bucket).
