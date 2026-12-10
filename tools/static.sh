#!/usr/bin/env bash
set -euo pipefail

mkdir -p evidence
printf '%s\n' "$SOURCE_SHA" > evidence/candidate-sha.txt
output=$(realpath evidence)
cd candidate
test "$(git rev-parse HEAD)" = "$SOURCE_SHA"
node --version > "$output/tool-versions.txt"
npm --version >> "$output/tool-versions.txt"
npm ci 2>&1 | tee "$output/npm-ci.log"
npm run build 2>&1 | tee "$output/build.log"

sha256sum dist/assets/lamiaa-menshawy-*.webp dist/assets/aml-yasser-*.webp | tee "$output/portraits.sha256"
grep -Eq '^e9319af6ae0128f6e794ad9a4aa38df0eb434f43402291952394748e0418d374  dist/assets/lamiaa-menshawy-' "$output/portraits.sha256"
grep -Eq '^a5c4eedd07d4d7d13ca131a1a96b7aa10fa4871ccd4bbd01470ae5447f33f0e3  dist/assets/aml-yasser-' "$output/portraits.sha256"

required=(qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs)
expanded=(qa/test-display-mode.cjs qa/test-motion-timing.cjs qa/test-team-display.cjs)
node --test --test-reporter tap "${required[@]}" 2>&1 | tee "$output/required.log"
grep -Fxq '# pass 81' "$output/required.log"
node --test --test-reporter tap "${required[@]}" "${expanded[@]}" 2>&1 | tee "$output/expanded.log"
grep -Fxq '# pass 90' "$output/expanded.log"

for number in 04 05 06 07; do
  set +e
  node "qa/test$number.cjs" > "$output/historical-$number.log" 2>&1
  status=$?
  set -e
  printf 'qa/test%s.cjs exit %s\n' "$number" "$status" >> "$output/historical-status.txt"
  test "$status" -ne 0
  grep -Eq "Cannot find module '(/tmp/pwtest/node_modules/)?puppeteer-core'" "$output/historical-$number.log"
done
