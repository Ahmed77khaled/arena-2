#!/usr/bin/env bash
set -euo pipefail
required=(qa/test08.cjs qa/test09.cjs qa/testTouch.cjs qa/testStructure.cjs qa/testOpeningGate.cjs qa/testModelLayout.cjs qa/test-supervision.cjs qa/test15.cjs qa/test16.cjs qa/test17.cjs qa/test18.cjs)
extras=(qa/test-display-mode.cjs qa/test-motion-timing.cjs qa/test-team-display.cjs)
cd candidate
node --test --test-reporter=tap "${required[@]}" | tee ../evidence/required.log
grep -Fxq '# pass 101' ../evidence/required.log
node --test --test-reporter=tap "${required[@]}" "${extras[@]}" | tee ../evidence/expanded.log
grep -Fxq '# pass 110' ../evidence/expanded.log
