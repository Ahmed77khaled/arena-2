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
    'Advantages', 'Limitations',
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

test('S14 retains its position, independent component and existing navigation', async () => {
  const { slides, plannedSlideCount } = await import(pathToFileURL(join(root, 'src/deck.ts')).href);
  assert.equal(slides.length, 24); assert.equal(plannedSlideCount,24);
  assert.deepEqual(slides.slice(11,14).map(s=>s.id),['dt','rf','xgb']);
  assert.match(read('src/scene.tsx'), /<XGBoostSlide active=\{deck\.slide\.id === "xgb"\}/);
  assert.match(read('src/scene.tsx'), /<DeckBar position=\{13\}/);
});
test('S14 illustrative signed scores accumulate correctly and select the largest toy class score', async () => {
  const { SCORE_STEPS, FINAL_SCORES, EXAMPLE_CLASS, signedScore } = await import(pathToFileURL(join(root,'src/slides/14-xgboost/boostDemo.ts')).href);
  assert.deepEqual(SCORE_STEPS,[-10,-2,4,10]);
  assert.deepEqual(FINAL_SCORES,{BENIGN:-10,PORTSCAN:10});
  assert.equal(EXAMPLE_CLASS,'PORTSCAN'); assert.equal(signedScore(-2),'−0.2');
});
test('S14 separates training and prediction, labels toy scores, replays and settles under reduced motion',()=>{
  const slide=read('src/slides/14-xgboost/XGBoostSlide.tsx'), css=read('src/slides/14-xgboost/styles.css');
  for(const phrase of ['TRAINING','loss gradients','PREDICTION','not probabilities or actual X-IDS results','Advantages','Limitations','integrated classifier']) assert.ok(slide.includes(phrase));
  assert.match(css,/\.slide\[data-active="true"\] \.xgb-stage/);
  assert.match(css,/@media \(prefers-reduced-motion:reduce\)/);
  assert.match(slide,/STAGE_TIMES = \[2\.5, 4\.05, 5\.6\]/);
});

test('S14 progressive redesign contains an open training diagram and additive score rail',()=>{
  const slide=read('src/slides/14-xgboost/XGBoostSlide.tsx'), css=read('src/slides/14-xgboost/styles.css');
  assert.equal([...slide.matchAll(/<TrainingTree index=/g)].length,3);
  assert.equal([...slide.matchAll(/<GradientBridge index=/g)].length,2);
  assert.match(slide,/SCORE_STEPS\.map/);
  assert.match(css,/@keyframes xgb-score-motion/);
  assert.match(css,/translateX\(var\(--xgb-p3\)\)/);
  assert.doesNotMatch(slide,/className="xgb-card/);
});

test('S14 From Error to Detection connects an imperfect baseline to fixed-model inference',()=>{
 const slide=read('src/slides/14-xgboost/XGBoostSlide.tsx'), css=read('src/slides/14-xgboost/styles.css');
 for(const token of ['From Error to Detection','xgb-baseline','New Flow','fixed tree scores','xgb-score-pulse','xgb-zero']) assert.ok(slide.includes(token), token);
 assert.match(css,/@keyframes xgb-score-pulse/);
 assert.match(css,/@keyframes xgb-classify/);
});

test('S14 minimal copy keeps three accessible story beats and a short toy disclaimer',()=>{
 const slide=read('src/slides/14-xgboost/XGBoostSlide.tsx'), css=read('src/slides/14-xgboost/styles.css');
 for(const token of ['Learn from Errors','Improve Step by Step','Detect the Attack','Illustrative scores only','xgb-sr-only','X-IDS Integrated Model']) assert.ok(slide.includes(token),token);
 assert.match(css,/@keyframes xgb-caption-first/);
 assert.doesNotMatch(slide,/>LOSS GRADIENTS<|>Guide next tree<|>FINAL CLASS · HIGHEST SCORE</);
});

test('S14 synchronized inference shares contribution times and centered score geometry',()=>{
 const slide=read('src/slides/14-xgboost/XGBoostSlide.tsx'),css=read('src/slides/14-xgboost/styles.css');
 assert.match(slide,/--xgb-predict-at/);
 assert.match(slide,/CONTRIBUTION_TIMES\[index\]/);
 assert.match(slide,/style=\{at\(CONTRIBUTION_TIMES\[i\]\)\}/);
 assert.match(slide,/pos\(SCORE_STEPS\[i\+1\]\)/);
 assert.match(slide,/RAIL_L = 218, RAIL_R = 1078/);
 assert.match(css,/@keyframes xgb-tree-focus/);
 assert.match(css,/grid-template-columns:25% 46% 25%/);
 assert.ok(slide.indexOf('Advantages')<slide.indexOf('DETECTED')&&slide.indexOf('DETECTED')<slide.indexOf('Limitations'));
});

test('E4-A scientific copy matches the documented notebook pipeline and preserves counts',()=>{
 const pre=read('src/slides/08-preprocessing/PreprocessingSlide.tsx');
 const stages=[...pre.matchAll(/\{ n: "0[1-6]", t: "([^"]+)"/g)].map(m=>m[1]);
 assert.deepEqual(stages,['FIX INFINITY','FILL GAPS','SELECT & MERGE','REMOVE COPIES','FIX CONFLICT','CLEANED DATA']);
 for(const phrase of ['SOURCE DATA TOTAL','91 SOURCE COLUMNS','5 CSV · 85 columns','2,099,976 <i>−</i> 15,253 <i>−</i> 1 <i>=</i> <b>2,084,722</b>']) assert.ok(pre.includes(phrase),phrase);
 const fx=read('src/slides/09-features/FeaturesSlide.tsx');
 assert.match(fx,/<strong>91<\/strong> SOURCE COLUMNS/);
 assert.deepEqual([...fx.matchAll(/\{ name: "[^"]+", n: (\d+) \}/g)].map(m=>+m[1]),[3,14,14,6,4,8,8,16,11]);
});
test('E4-A model-specific preparation and RF probability aggregation are explicit',()=>{
 const ml=read('src/slides/11-ml-approach/MLApproachSlide.tsx'),rf=read('src/slides/13-random-forest/RandomForestSlide.tsx');
 for(const phrase of ['27 classes','Single tree baseline','Ensemble baseline','Boosted trees · V4: 84 inputs','Shared Training Sample. Held-out Test Set.','2,099,976','1,679,980','419,996','500,000 used to train','Saved training run: 80/20 split, 500,000-flow sample.']) assert.ok(ml.includes(phrase),phrase);
 assert.doesNotMatch(ml,/Fair Model Comparison|labels 0–26|1,667,777|416,945/);
 for(const phrase of ['ILLUSTRATIVE VOTE','Toy votes; actual RF averages class probabilities.','not actual X-IDS predictions']) assert.ok(rf.includes(phrase),phrase);
});

test('E4-B labels the flow-record pipeline without implying live capture or deployment',()=>{
 const intro=read('src/slides/03-introduction/IntroSlide.tsx');
 const objectives=read('src/slides/05-objectives/ObjectivesSlide.tsx');
 const arch=read('src/slides/06-architecture/ArchitectureSlide.tsx');
 assert.match(intro,/>ML ANALYZES FLOW FEATURES</);
 assert.match(objectives,/title: "Prepare"/);
 assert.match(objectives,/27 classes: BENIGN and 26 attack-related classes/);
 for(const phrase of ['From dataset preparation to CSV-based prediction.','SYSTEM LIFECYCLE','Saved Inference Artifacts','APPLICATION / INFERENCE']) assert.ok(arch.includes(phrase),phrase);
 assert.equal([...arch.matchAll(/\{ name: "[^"]+", zone:/g)].length,9);
});

test('E4-B shares inference onset with the visible phase title and preserves the shared diagram',()=>{
 const slide=read('src/slides/14-xgboost/XGBoostSlide.tsx');
 const css=read('src/slides/14-xgboost/styles.css');
 assert.match(slide,/const PREDICTION_AT = 6\.55/);
 assert.match(slide,/className="xgb-phase-title" aria-hidden="true" style=\{at\(PREDICTION_AT\)\}/);
 assert.match(slide,/className="xgb-flow-label xgb-stage" style=\{at\(PREDICTION_AT\)\}/);
 assert.match(css,/@media \(prefers-reduced-motion:reduce\)[\s\S]*xgb-phase-prediction[^}]*opacity:1/);
 assert.match(css,/\.xgb-training-viz \{[^}]*left:6\.5%; width:90%/);
});
