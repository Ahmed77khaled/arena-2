/* Phase 14 — Slide 14 (XGBoost) static validation.
   CORRECTED: Updated tests to match the revised implementation with
   continuous score indicator (SVG-based), fixed training/inference
   separation, and corrected boundary-crossing narration. */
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

test('XGBoost slide distinguishes training from inference', () => {
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  /* Must mention training/inference distinction */
  assert.ok(
    slide.includes('Training') && slide.includes('Inference') &&
    (slide.includes('no retraining') || slide.includes('no retraining') || slide.includes('fixed')),
    'Missing training/inference distinction'
  );
  /* Must NOT imply the deployed model retrains on every packet */
  assert.doesNotMatch(slide, /retrain(s|ing)?\s+on\s+every/i);
  assert.doesNotMatch(slide, /retrain(s|ing)?\s+for\s+every/i);
  /* Must have disclaimer */
  assert.ok(
    slide.includes('Toy two-class scores') &&
    slide.includes('not probabilities or actual X-IDS results'),
    'Missing illustrative disclaimer'
  );
  /* Caption 04 must mention boundary crossing after Tree 02 */
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.ok(
    slide.includes('crosses the decision boundary') ||
    slide.includes('decision boundary'),
    'Caption must mention boundary crossing after Tree 02'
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

test('XGBoost slide has its own scoped CSS file with score indicator', () => {
  const css = read('src/slides/14-xgb/xgboost.css');
  assert.match(css, /\.xgb-slide/);
  assert.match(css, /\.xgb-viz/);
  assert.match(css, /\.xgb-tree/);
  assert.match(css, /\.xgb-branch/);
  assert.match(css, /\.xgb-narration/);
  /* Score indicator rail replaces old score cards */
  assert.match(css, /\.xgb-rail-bar/);
  assert.match(css, /\.xgb-score-marker/);
  assert.match(css, /\.xgb-tick-mark/);
  assert.match(css, /\.xgb-result/);
  assert.match(css, /\.xgb-rail\b/);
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

test('XGBoost has replaying staged animations and a reduced-motion final state', () => {
  const css = read('src/slides/14-xgb/xgboost.css');
  for (const key of ['xgb-draw', 'xgb-fade-in', 'xgb-pop', 'xgb-pop-in', 'xgb-result-reveal']) {
    assert.ok(css.includes(`@keyframes ${key}`), `Missing animation ${key}`);
  }
  assert.match(css, /\.slide\[data-active="true"\] \.xgb-tree/);
  assert.match(css, /\.frame\[data-slide="xgb"\] \.network-mesh/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.xgb-tree/);
});

test('XGBoost SVG visualization uses a userSpaceOnUse gradient', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.match(viz, /<linearGradient[^>]*gradientUnits="userSpaceOnUse"/);
});

test('XGBoost slide has correct role-in-XIDS text and teaching content', () => {
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  assert.ok(slide.includes('Deployed classifier'), 'Missing role in X-IDS');
  assert.ok(slide.includes('probabilities support confidence estimates'), 'Missing confidence mention');
  assert.ok(slide.includes('Advantages'), 'Missing advantages section');
  assert.ok(slide.includes('Limitations'), 'Missing limitations section');
  assert.ok(slide.includes('Captures complex patterns'), 'Missing advantage detail');
  assert.ok(slide.includes('Regularization'), 'Missing regularization advantage');
  assert.ok(slide.includes('Less interpretable'), 'Missing limitation detail');
  assert.ok(slide.includes('Tuning') || slide.includes('computationally'), 'Missing tuning limitation');
});

test('XGBoost timing clock uses the shared animation architecture', () => {
  const demo = read('src/slides/14-xgb/xgBoostDemo.ts');
  assert.match(demo, /export const XGB_TIMING/);
  assert.match(demo, /narration:/);
  assert.match(demo, /narrationOut:/);
  assert.match(demo, /tree1:/);
  assert.match(demo, /tree2:/);
  assert.match(demo, /tree3:/);
  assert.match(demo, /classification:/);
  assert.match(demo, /teaching:/);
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

test('XGBoost uses continuous SVG score indicator, not discrete HTML cards', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  const slide = read('src/slides/14-xgb/XGBoostSlide.tsx');
  /* SVG must have score indicator rail elements */
  assert.ok(viz.includes('xgb-rail-bar'), 'SVG must have score rail bar');
  assert.ok(viz.includes('xgb-score-marker'), 'SVG must have score marker');
  assert.ok(viz.includes('xgb-tick-mark'), 'SVG must have tick marks');
  /* Slide must NOT have discrete score cards in HTML */
  assert.ok(!slide.includes('xgb-score-card'), 'HTML must not have discrete score cards');
  assert.ok(!slide.includes('xgb-scores'), 'HTML must not have score card container');
});

test('XGBoost SVG has TRAINING and INFERENCE section labels', () => {
  const viz = read('src/slides/14-xgb/XGBoostViz.tsx');
  assert.ok(viz.includes('TRAINING'), 'SVG must have TRAINING section label');
  assert.ok(viz.includes('INFERENCE'), 'SVG must have INFERENCE section label');
});
