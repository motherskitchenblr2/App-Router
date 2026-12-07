#!/usr/bin/env sh
# App Router — restart contract. Idempotent: exits 0 if the preview is healthy,
# starts only what is down, backgrounds everything so this returns fast.
set -e

cd /workspace || exit 1

PROBE_URL="http://127.0.0.1:8080/"

if curl -fsS --max-time 2 "$PROBE_URL" >/dev/null 2>&1; then
  echo "app-router: preview already healthy"
  exit 0
fi

echo "app-router: starting dev server on 0.0.0.0:8080"
( npm run dev >/tmp/app-router-dev.log 2>&1 & )
echo "app-router: booting in background"