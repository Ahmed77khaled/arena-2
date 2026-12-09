const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

const root = join(__dirname, '..');
const read = path => readFileSync(join(root, path), 'utf8');

test('five illustrated trees form a majority without claiming measured X-IDS output', async () => {
  const { DEMO_PREDICTIONS, majorityVote } = await import(pathToFileURL(join(root, 'src/slides/13-random-forest/randomForestDemo.ts')).href);
  assert.deepEqual(DEMO_PREDICTIONS, ['BENIGN', 'ATTACK', 'BENIGN', 'ATTACK', 'BENIGN']);
  assert.deepEqual(majorityVote(DEMO_PREDICTIONS), { label: 'BENIGN', count: 3, total: 5 });
  assert.deepEqual(majorityVote(['ATTACK', 'ATTACK', 'BENIGN']), { label: 'ATTACK', count: 2, total: 3 });
});

test('Slide 13 follows Decision Tree and keeps all prior slide identifiers', async () => {
  const { slides, plannedSlideCount } = await import(pathToFileURL(join(root, 'src/deck.ts')).href);
  assert.equal(plannedSlideCount, 24);
  assert.deepEqual(slides.slice(10, 13).map(s => s.id), ['ml', 'dt', 'rf']);
  assert.equal(slides[12].title, 'Random Forest');
  const scene = read('src/scene.tsx');
  assert.match(scene, /<RandomForestSlide\s+active=\{deck\.slide\.id === "rf"\}/);
  assert.match(scene, /position=\{12\}/);
});

test('Random Forest shows five independent trees feeding example majority voting', () => {
  const viz = read('src/slides/13-random-forest/RandomForestViz.tsx');
  const slide = read('src/slides/13-random-forest/RandomForestSlide.tsx');
  assert.match(viz, /DEMO_PREDICTIONS\.map/);
  assert.match(viz, /className="rf-tree"/);
  assert.match(slide, /majorityVote\(DEMO_PREDICTIONS\)/);
  assert.match(slide, /Illustrative Example/);
  assert.match(slide, /not actual X-IDS predictions/);
});

test('broadcast bus uses a gradient with an explicit user-space axis', () => {
  const viz = read('src/slides/13-random-forest/RandomForestViz.tsx');
  // A horizontal path has a zero-height bounding box: the default
  // objectBoundingBox gradient can silently lose its stroke in SVG.
  assert.match(viz, /<linearGradient[^>]*gradientUnits="userSpaceOnUse"/);
});

test('Random Forest explanation is accurate, accessible and ends with the boosting question', () => {
  const slide = read('src/slides/13-random-forest/RandomForestSlide.tsx');
  for (const term of [
    'Bootstrap Sampling', 'Random Feature Selection', 'Majority Voting',
    'Advantages', 'Limitations', 'Role in X-IDS',
    'What if trees learned sequentially to reduce prediction errors?',
  ]) assert.ok(slide.includes(term), `Missing teaching point: ${term}`);
  assert.doesNotMatch(slide, /accuracy:\s*\d+|f1-score:\s*\d+/i);
});

test('Random Forest has replaying staged animations and a reduced-motion final state', () => {
  const css = read('src/shared/styles/motion.css')
    + read('src/slides/13-random-forest/styles.css')
    + read('src/shared/styles/reduced-motion.css');
  for (const key of ['rf-bloom', 'rf-link-draw', 'rf-vote-pop', 'rf-result-glow']) {
    assert.ok(css.includes(`@keyframes ${key}`), `Missing animation ${key}`);
  }
  assert.match(css, /\.slide\[data-active="true"\] \.rf-tree/);
  assert.match(css, /\.frame\[data-slide="rf"\] \.network-mesh/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.rf-tree/);
});
