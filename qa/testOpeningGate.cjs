const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
const gate = import(pathToFileURL(join(__dirname, '../src/shared/hooks/openingGate.ts')).href);
const read = p => readFileSync(join(__dirname, '..', p), 'utf8');

test('first forward command starts intro; repeated forward commands hold until completion', async () => {
  const { openingAdvance } = await gate;
  assert.equal(openingAdvance('waiting'), 'start');
  assert.equal(openingAdvance('playing'), 'hold');
  assert.equal(openingAdvance('paused'), 'hold');
  assert.equal(openingAdvance('complete'), 'advance');
});
test('waiting touch taps are distinct from dragging or scrolling', async () => {
  const { isOpeningTap } = await gate;
  assert.equal(isOpeningTap({x:20,y:20},{x:24,y:24}), true);
  assert.equal(isOpeningTap({x:20,y:20},{x:20,y:90}), false);
  assert.equal(isOpeningTap({x:20,y:20},{x:70,y:20}), false);
});
test('initial frame freezes both SVG clocks and reduced motion does not start waiting intro', () => {
  const p = read('src/shared/hooks/usePlayback.ts');
  assert.match(p, /useState<OpeningMode>\("waiting"\)/);
  assert.match(p, /s\.pauseAnimations\(\);\s*network\.current!\.pauseAnimations\(\);\s*s\.setCurrentTime\(0\);\s*network\.current!\.setCurrentTime\(0\);/);
  assert.match(p, /reduce\.matches && currentMode\.current !== "waiting"/);
});
test('forward navigation and touch start are wired; waiting presentation chrome hidden', () => {
  const scene=read('src/scene.tsx'), hook=read('src/shared/hooks/usePresentation.ts'), css=read('src/shared/styles/opening-wait.css');
  assert.match(hook, /index===0 && !allowOpeningAdvance\(\)/);
  assert.match(scene, /openingAdvance\(p\.mode\)/);
  assert.match(scene, /p\.mode === "waiting" && isOpeningTap/);
  assert.match(scene, /data-opening-state=\{p\.mode\}/);
  assert.match(css, /data-opening-state="waiting"/);
  assert.match(css, /visibility: hidden/);
});
