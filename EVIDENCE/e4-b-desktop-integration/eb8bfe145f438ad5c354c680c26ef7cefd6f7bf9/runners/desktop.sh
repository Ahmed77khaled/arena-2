#!/usr/bin/env bash
set -euo pipefail
source tools/server.sh

test "$(git -C candidate rev-parse HEAD)" = "$SOURCE_SHA"
npm --prefix candidate ci 2>&1 | tee evidence/npm-ci.log
npm --prefix candidate run build 2>&1 | tee evidence/build.log
npm --prefix candidate run preview -- --host 127.0.0.1 --port 8790 --strictPort > evidence/preview.log 2>&1 &
preview=$!
trap 'kill "$preview" 2>/dev/null || true' EXIT
wait_for_preview "$E4B_URL"

failures=0
node tools/full-deck.mjs "$E4B_URL" evidence/deck 2>&1 | tee evidence/deck.log || failures=1
node tools/s14-temporal.mjs evidence/s14 2>&1 | tee evidence/s14.log || failures=1
node tools/verify-copy.mjs evidence/copy 2>&1 | tee evidence/copy.log || failures=1
exit "$failures"
