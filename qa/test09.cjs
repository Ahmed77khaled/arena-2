const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

const root = join(__dirname, '..');
const read = path => readFileSync(join(root, path), 'utf8');

test('five illustrated trees form a majority without claiming measured X-IDS output', async () => {
  const { DEMO_PREDICTIONS, majorityVote } = await import(pathToFileURL(join(root, 'src/randomForestDemo.ts')).href);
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

test('bootstrap sampling draws with replacement and feature draws are a subset of the pool', async () => {
  const { BOOTSTRAP_ROWS, FEATURE_DRAWS, FEATURES } = await import(pathToFileURL(join(root, 'src/randomForestDemo.ts')).href);
  assert.equal(BOOTSTRAP_ROWS.length, 5);
  assert.equal(FEATURE_DRAWS.length, 5);
  assert.ok(BOOTSTRAP_ROWS.some(rows => rows.some((row, i) => rows.indexOf(row) !== i)), 'replacement must show up as a repeated row');
  assert.ok(FEATURE_DRAWS.every(draw => draw.length === 3 && new Set(draw).size === 3));
  assert.ok(FEATURE_DRAWS.every(draw => draw.every(feature => feature >= 0 && feature < FEATURES.length)));
  const distinct = new Set(FEATURE_DRAWS.map(draw => [...draw].sort().join(',')));
  assert.ok(distinct.size >= 4, 'each tree should see a different subset');
});

test('Random Forest shows five independent trees feeding example majority voting', () => {
  const viz = read('src/RandomForestViz.tsx');
  const slide = read('src/RandomForestSlide.tsx');
  assert.match(viz, /DEMO_PREDICTIONS\.map|TREES\.map/);
  assert.match(viz, /className="rf-tree"/);
  assert.match(slide, /majorityVote\(DEMO_PREDICTIONS\)/);
  assert.match(slide, /Illustrative Example|ILLUSTRATIVE EXAMPLE/);
  assert.match(slide, /NOT ACTUAL X-IDS PREDICTIONS/);
});

test('the flow rail uses a gradient with an explicit user-space axis', () => {
  const viz = read('src/RandomForestViz.tsx');
  // A horizontal path has a zero-height bounding box: the default
  // objectBoundingBox gradient can silently lose its stroke in SVG.
  assert.match(viz, /<linearGradient[^>]*gradientUnits="userSpaceOnUse"/);
});

test('Random Forest explanation is accurate, accessible and ends with the boosting question', () => {
  const slide = read('src/RandomForestSlide.tsx');
  for (const term of [
    'Bootstrap Sampling', 'Random Feature Selection', 'Majority Voting',
    'Advantages', 'Limitations', 'Role in X-IDS',
    'What if the next tree could learn from previous mistakes?',
  ]) assert.ok(slide.includes(term), `Missing teaching point: ${term}`);
  assert.match(slide, /aria-labelledby="rf-heading"/);
  assert.match(slide, /<h2 id="rf-heading">Random Forest<\/h2>/);
  assert.doesNotMatch(slide, /accuracy:\s*\d+|f1-score:\s*\d+|n_estimators|max_depth|random_state/i);
});

test('the slide stays on screen: it never advances the deck by itself', () => {
  const slide = read('src/RandomForestSlide.tsx');
  assert.doesNotMatch(slide, /navigate\(|setTimeout|setInterval|useEffect/);
});

test('Random Forest has replaying staged animations and a reduced-motion final state', () => {
  const css = read('src/slides.css');
  for (const key of ['rf-draw', 'rf-travel', 'rf-seed', 'rf-tree-in', 'rf-node-in', 'rf-vote-in', 'rf-bar', 'rf-hit', 'rf-beam']) {
    assert.ok(css.includes(`@keyframes ${key}`), `Missing animation ${key}`);
  }
  assert.match(css, /\.slide\[data-active="true"\] \.rf-tree/);
  assert.match(css, /\.slide\[data-active="true"\] \.rf-vote/);
  assert.match(css, /\.frame\[data-slide="rf"\] \.network-mesh/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.rf-tree/);
});
