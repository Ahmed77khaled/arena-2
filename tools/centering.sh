#!/usr/bin/env bash
set -euo pipefail
source tools/server.sh

mkdir -p evidence
printf '%s\n' "$SOURCE_SHA" > evidence/candidate-sha.txt
printf '%s\n' "$BASELINE_SHA" > evidence/baseline-sha.txt
test "$(git -C candidate rev-parse HEAD)" = "$SOURCE_SHA"
test "$(git -C baseline rev-parse HEAD)" = "$BASELINE_SHA"
npm install --prefix tools --ignore-scripts --no-save playwright-core@1.57.0
node tools/node_modules/playwright-core/cli.js install --with-deps chromium
for source in candidate baseline; do
  (npm --prefix "$source" ci && npm --prefix "$source" run build) 2>&1 | tee "evidence/$source-build.log"
done
npm --prefix candidate run preview -- --host 127.0.0.1 --port 8790 --strictPort > evidence/candidate-preview.log 2>&1 &
candidate_pid=$!
npm --prefix baseline run preview -- --host 127.0.0.1 --port 8791 --strictPort > evidence/baseline-preview.log 2>&1 &
baseline_pid=$!
trap 'kill "$candidate_pid" "$baseline_pid" 2>/dev/null || true' EXIT
wait_for_preview "$E4B_URL"
wait_for_preview "$E4B_BASELINE_URL"
node tools/measure-xgb.mjs evidence/centering 2>&1 | tee evidence/centering.log
