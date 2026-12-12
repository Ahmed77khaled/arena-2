const { test } = require('node:test');
const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { join, resolve } = require('node:path');

const root = join(__dirname, '..', 'src');
const folders = [
  '01-opening', '02-team', '03-introduction', '04-problem',
  '05-objectives', '06-architecture', '07-dataset', '08-preprocessing',
  '09-features', '10-imbalance', '11-ml-approach',
  '12-decision-tree', '13-random-forest', '14-xgboost', '15-model-comparison', '16-confusion-matrix', '17-feature-importance', '18-model-integration', '19-api-integration', '20-dashboard-interface', '21-system-demonstration', '22-limitations',
];

test('each registered slide folder owns its component and local CSS', () => {
  for (const folder of folders) {
    const dir = join(root, 'slides', folder);
    assert.ok(existsSync(dir), `Missing slide folder: ${folder}`);
    assert.ok(existsSync(join(dir, 'styles.css')), `Missing CSS: ${folder}`);
    assert.ok(existsSync(join(dir, `${{
      '01-opening': 'OpeningSlide', '02-team': 'TeamSlide',
      '03-introduction': 'IntroSlide', '04-problem': 'ProblemSlide',
      '05-objectives': 'ObjectivesSlide', '06-architecture': 'ArchitectureSlide',
      '07-dataset': 'DatasetSlide', '08-preprocessing': 'PreprocessingSlide',
      '09-features': 'FeaturesSlide', '10-imbalance': 'ImbalanceSlide',
      '11-ml-approach': 'MLApproachSlide', '12-decision-tree': 'DecisionTreeSlide',
      '13-random-forest': 'RandomForestSlide', '14-xgboost': 'XGBoostSlide', '15-model-comparison': 'ModelComparisonSlide', '16-confusion-matrix': 'ConfusionMatrixSlide', '17-feature-importance': 'FeatureImportanceSlide', '18-model-integration': 'ModelIntegrationSlide', '19-api-integration': 'ApiIntegrationSlide', '20-dashboard-interface': 'DashboardSlide', '21-system-demonstration': 'DemoSlide', '22-limitations': 'LimitationsSlide',
    }[folder]}.tsx`)), `Missing component: ${folder}`);
  }
});

test('scene imports slide components from individual folders without old root copies', () => {
  const scene = readFileSync(join(root, 'scene.tsx'), 'utf8');
  for (const folder of folders) {
    assert.ok(scene.includes(`./slides/${folder}/`), `Scene missing slide import: ${folder}`);
  }
  assert.ok(scene.includes('shared/visuals/'));
});

test('slide stylesheet manifest imports every original section in cascade order', () => {
  const manifest = readFileSync(join(root, 'slides.css'), 'utf8');
  const imports = [...manifest.matchAll(/@import\s+["']([^"']+)["'];/g)].map(match => match[1]);
  const expected = [
    'shared/styles/motion.css', 'slides/02-team/styles.css',
    'shared/styles/navigation.css', 'slides/03-introduction/styles.css',
    'slides/04-problem/styles.css', 'shared/styles/traffic.css',
    'shared/styles/journey.css', 'slides/05-objectives/styles.css',
    'slides/06-architecture/styles.css', 'shared/styles/dataflow.css',
    'slides/07-dataset/styles.css', 'slides/08-preprocessing/styles.css',
    'shared/styles/featureflow.css', 'slides/09-features/styles.css',
    'slides/10-imbalance/styles.css', 'slides/11-ml-approach/styles.css',
    'slides/12-decision-tree/styles.css', 'slides/13-random-forest/styles.css',
    'shared/styles/reduced-motion.css', 'shared/styles/mobile.css', 'slides/14-xgboost/styles.css', 'slides/15-model-comparison/styles.css', 'slides/16-confusion-matrix/styles.css', 'slides/17-feature-importance/styles.css', 'slides/18-model-integration/styles.css', 'slides/19-api-integration/styles.css', 'slides/20-dashboard-interface/styles.css', 'slides/21-system-demonstration/styles.css', 'slides/22-limitations/styles.css',
  ].map(path => './' + path);
  assert.deepEqual(imports.slice(0, expected.length), expected);
  assert.equal(new Set(imports).size, imports.length, 'CSS imports should not repeat');
  for (const file of imports) {
    assert.ok(readFileSync(resolve(root, file), 'utf8').trim(), 'Empty CSS import: ' + file);
  }
});

test('opening and shared presentation styles remain easy to locate', () => {
  const opening = readFileSync(join(root, 'slides/01-opening/styles.css'), 'utf8');
  const shared = readFileSync(join(root, 'shared/styles/presentation.css'), 'utf8');
  assert.match(opening, /\.opening-credit\s*\{/);
  assert.match(shared, /\.frame\s*\{/);
  assert.match(shared, /\.touch-next\s*\{/);
});
