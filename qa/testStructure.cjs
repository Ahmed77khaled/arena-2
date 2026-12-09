const { test } = require('node:test');
const assert = require('node:assert/strict');
const { existsSync, readFileSync, statSync } = require('node:fs');
const { join } = require('node:path');
const root = join(__dirname, '..', 'src');
const read = p => readFileSync(join(root, p), 'utf8');
const slides = [
  ['01-opening', 'OpeningSlide'], ['02-team', 'TeamSlide'],
  ['03-intro', 'IntroSlide'], ['04-problem', 'ProblemSlide'],
  ['05-objectives', 'ObjectivesSlide'], ['06-architecture', 'ArchitectureSlide'],
  ['07-dataset', 'DatasetSlide'], ['08-preprocessing', 'PreprocessingSlide'],
  ['09-features', 'FeaturesSlide'], ['10-imbalance', 'ImbalanceSlide'],
  ['11-ml', 'MLApproachSlide'], ['12-dt', 'DecisionTreeSlide'],
  ['13-rf', 'RandomForestSlide'], ['14-xgb', 'XGBoostSlide'],
];
const styles = [
  'identity.css', 'presentation.css', 'slides.css',
  'opening-wait.css', 'opening-identity.css', 'opening-typography.css',
].map(name => 'shared/styles/' + name);

test('each of the 14 implemented Arena slides has a nonempty component in its own folder', () => {
  for (const [folder, component] of slides) {
    const dir = join(root, 'slides', folder);
    assert.ok(existsSync(dir) && statSync(dir).isDirectory(), 'Missing folder: ' + folder);
    const file = 'slides/' + folder + '/' + component + '.tsx';
    assert.match(read(file), new RegExp('export\\s+(?:function|const)\\s+' + component + '\\b'), file);
  }
});

test('scene imports each slide from its own folder, using shared visuals and components', () => {
  const scene = read('scene.tsx');
  for (const [folder, component] of slides) {
    const imports = [...scene.matchAll(/from\s+["']([^"']+)["']/g)].map(m => m[1]);
    assert.equal(imports.filter(p => p === './slides/' + folder + '/' + component).length, 1, component);
    assert.ok(!existsSync(join(root, component + '.tsx')), 'Legacy root copy: ' + component);
  }
  assert.match(scene, /from "\.\/shared\/visuals\/World"/);
  assert.match(scene, /from "\.\/shared\/components\/SlideCanvas"/);
  assert.match(scene, /from "\.\/shared\/components\/DeckBar"/);
});

test('Arena shared styles are loaded in cascade order, without duplicates or empty files', () => {
  const imports = [...read('scene.tsx').matchAll(/import\s+["']\.\/([^"']+\.css)["']/g)].map(m => m[1]);
  assert.deepEqual(imports.slice(0, styles.length), styles);
  assert.equal(new Set(imports).size, imports.length);
  for (const path of imports) assert.ok(read(path).trim(), 'Empty stylesheet: ' + path);
  const css = read('shared/styles/slides.css');
  for (const marker of ['Slide 02', 'Slide 03', 'Slide 04', 'Slide 05', 'Slide 06', 'Slide 07', 'Slide 08', 'Slide 09', 'Slide 10', 'slides 01–13']) {
    assert.ok(css.includes(marker), 'Missing shared CSS section: ' + marker);
  }
  /* Slide 14 uses its own scoped stylesheet rather than appending to slides.css */
  const xgbCss = read('slides/14-xgb/xgboost.css');
  assert.match(xgbCss, /\.xgb-slide/, 'XGBoost scoped CSS must exist');
});

test('opening and shared presentation styles remain in their intended files', () => {
  assert.match(read('shared/styles/identity.css'), /\.frame\s*\{/);
  assert.match(read('shared/styles/presentation.css'), /\.touch-next\s*\{/);
  assert.match(read('shared/styles/presentation.css'), /\.opening-credit\s*\{/);
  assert.match(read('shared/styles/opening-wait.css'), /data-opening-state="waiting"/);
  assert.match(read('shared/styles/opening-identity.css'), /\.opening-title-ids/);
  assert.match(read('shared/styles/opening-typography.css'), /\.opening-supervisor-name/);
});
