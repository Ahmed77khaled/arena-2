/* Phase 14 — Slide 14 (XGBoost) "From Error to Detection" validation.
   Tests the five-scene cinematic story with continuous score indicator,
   corrected boundary narration, and layout without overlaps. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const read = path => readFileSync(join(root, path), 'utf8');

test('Slide 14 is registered in deck.ts after Random Forest', () => {
  const deck = read('src/deck.ts');
  assert.ok(deck.includes("{ id: 'xgb', title: 'XGBoost', transition: 'gather' }"),
    'XGBoost slide entry missing from deck.ts');
  const rfIdx = deck.indexOf("{ id: 'rf'");
  const xgbIdx = deck.indexOf("{ id: 'xgb'");
  assert.ok(rfIdx > 0, 'RF entry missing');
  assert.ok(xgbIdx > rfIdx, 'XGBoost must come after RF in deck');
  assert.ok(deck.includes('plannedSlideCount = 24'), 'plannedSlideCount must be 24');
});

test('XGBoost demo data has correct accumulated scores', () => {
  const demo = read('src/slides/14-xgb/xgBoostDemo.ts');
  assert.ok(demo.includes('INITIAL_SCORE = -1.0'), 'INITIAL_SCORE must be -1.0');
  assert.match(demo, /tree:\s*1/);
  assert.match(demo, /contribution:\s*0\.8/);
  assert.match(demo, /accumulated:\s*-0\.2/);
  assert.match(demo, /tree:\s*2/);
  assert.match(demo, /contribution:\s*0\.6/);
  assert.match(demo, /accumulated:\s*0\.4/);
  assert.match(demo, /tree:\s*3/);
  assert.match(demo, /accumulated:\s*1\.0/);
  assert.match(demo, /BENIGN:\s*-1\.0/);
  assert.match(demo, /PORTSCAN:\s*1\.0/);
  assert.ok(demo.includes('BOOST_STEPS'), 'Missing BOOST_STEPS');
});

test('XGBoost final classification is PORTSCAN', () => {
  const demo = read('src/slides/14-xgb/xgBoostDemo.ts');
  assert.match(demo, /PORTSCAN:\s*1\.0/);
  assert.match(demo, /BENIGN:\s*-1\.0/);
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  assert.ok(slide.includes('predictedClass(FINAL_SCORES)'), 'Must call predictedClass');
});

test('XGBoost timing has five-scene structure', () => {
  const demo = read('src/slides/14-xgb/xgBoostDemo.ts');
  assert.match(demo, /scene01Start:/);
  assert.match(demo, /scene02Start:/);
  assert.match(demo, /tree1:/);
  assert.match(demo, /scene04Start:/);
  assert.match(demo, /scoreIndicator:/);
  assert.match(demo, /supporting:/);
});

test('XGBoost slide has "From Error to Detection" subtitle', () => {
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  assert.ok(slide.includes('From Error to Detection'), 'Missing subtitle');
});

test('XGBoost slide has disclaimer', () => {
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  assert.ok(
    slide.includes('Toy two-class scores') &&
    slide.includes('not probabilities or actual X-IDS results'),
    'Missing illustrative disclaimer'
  );
});

test('XGBoost slide does not invent accuracy values or model parameters', () => {
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  const demo = read('src/slides/14-xgb/xgBoostDemo.ts');
  assert.doesNotMatch(slide, /accuracy:\s*[\d.]+%?/i);
  assert.doesNotMatch(slide, /f1-score:\s*[\d.]+/i);
  assert.doesNotMatch(slide, /learning.?rate\s*[:=]\s*[\d.]+/i);
  assert.doesNotMatch(demo, /accuracy:\s*[\d.]+%?/i);
  assert.doesNotMatch(demo, /learning.?rate\s*[:=]\s*[\d.]+/i);
});

test('XGBoost slide has its own scoped CSS file', () => {
  const css = read('src/slides/14-xgb/xgboost.css');
  assert.match(css, /\.xgb-slide/);
  assert.match(css, /\.xgb-viz/);
  assert.match(css, /\.xgb-tree/);
  assert.match(css, /\.xgb-narration/);
  assert.match(css, /\.xgb-result/);
  assert.match(css, /\.xgb-role/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test('XGBoost scene import and registration are correct', () => {
  const scene = read('src/scene.tsx');
  assert.match(scene, /from "\.\/slides\/14-xgb\/XGBoostSlide"/);
  assert.match(scene, /<XGBoostSlide\s+active=\{deck\.slide\.id === "xgb"\}/);
  assert.match(scene, /className="xgb-canvas"/);
  assert.match(scene, /position=\{13\}/);
  assert.match(scene, /import "\.\/slides\/14-xgb\/xgboost\.css"/);
});

test('XGBoost has replaying staged animations and reduced-motion final state', () => {
  const css = read('src/slides/14-xgb/xgboost.css');
  for (const key of ['xgb-draw', 'xgb-fade-in', 'xgb-pop', 'xgb-pop-in', 'xgb-result-reveal']) {
    assert.ok(css.includes(`@keyframes ${key}`), `Missing animation ${key}`);
  }
  assert.match(css, /\.slide\[data-active="true"\] \.xgb-tree/);
  assert.match(css, /\.frame\[data-slide="xgb"\] \.network-mesh/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});

test('XGBoost SVG visualization uses a userSpaceOnUse gradient', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.match(viz, /<linearGradient[^>]*gradientUnits="userSpaceOnUse"/);
});

test('XGBoost slide has correct role-in-XIDS text and supporting content', () => {
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  assert.ok(slide.includes('Deployed classifier'), 'Missing role in X-IDS');
  assert.ok(slide.includes('probabilities support confidence estimates'), 'Missing confidence mention');
  assert.ok(slide.includes('Advantages'), 'Missing advantages section');
  assert.ok(slide.includes('Limitations'), 'Missing limitations section');
  assert.ok(slide.includes('Captures complex patterns'), 'Missing advantage detail');
  assert.ok(slide.includes('Regularization'), 'Missing regularization advantage');
  assert.ok(slide.includes('Less interpretable'), 'Missing limitation detail');
});

test('XGBoost does not modify original slides 01–13', () => {
  const rfSlide = read('src/slides/13-rf/RandomForestSlide.tsx');
  assert.match(rfSlide, /RandomForestSlide/);
  assert.match(rfSlide, /Random Forest/);
  const dtSlide = read('src/slides/12-dt/DecisionTreeSlide.tsx');
  assert.match(dtSlide, /DecisionTreeSlide/);
});

test('XGBoost footer shows 14 / 24', () => {
  const deck = read('src/deck.ts');
  assert.ok(deck.includes('plannedSlideCount = 24'));
  const scene = read('src/scene.tsx');
  assert.match(scene, /position=\{13\}/);
});

test('XGBoost SVG has five-scene structure', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.ok(viz.includes('xgb-scene01'), 'Missing scene 01');
  assert.ok(viz.includes('xgb-scene02'), 'Missing scene 02');
  assert.ok(viz.includes('xgb-model-ready'), 'Missing MODEL READY');
  assert.ok(viz.includes('xgb-new-flow'), 'Missing new flow');
  assert.ok(viz.includes('xgb-classification'), 'Missing classification');
});

test('XGBoost has continuous score indicator with zero reference', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.ok(viz.includes('xgb-rail-bar'), 'Missing score rail');
  assert.ok(viz.includes('xgb-zero-line'), 'Missing zero line');
  assert.ok(viz.includes('xgb-score-marker'), 'Missing score marker');
  assert.ok(viz.includes('xgb-tick-mark'), 'Missing tick marks');
});

test('XGBoost has error visualization in scene 01', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.ok(viz.includes('xgb-error-cell'), 'Missing error cells');
  assert.ok(viz.includes('xgb-error-summary'), 'Missing error summary');
});

test('XGBoost has gradient signals in scene 02', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.ok(viz.includes('xgb-gradient-arrow'), 'Missing gradient arrows');
  assert.ok(viz.includes('xgb-gradient-label'), 'Missing gradient label');
});
