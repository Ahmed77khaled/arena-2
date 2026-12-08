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
  assert.match(hook, /index===0 && !allowOpeningAdvance\(next\)/);
  assert.match(hook, /next===index \|\| !allowNavigation\(\)/);
  assert.match(scene, /if \(internalHandoff\.current\) return true/);
  assert.match(scene, /action === "advance" && target === 1/);
  assert.match(scene, /openingAdvance\(p\.mode\)/);
  assert.match(scene, /p\.mode === "waiting" && isOpeningTap/);
  assert.match(scene, /data-opening-state=\{p\.mode\}/);
  assert.match(css, /data-opening-state="waiting"/);
  assert.match(css, /visibility: hidden/);
});

test('opening has no footer, playback controls, replay or animation counter', () => {
  const opening = read('src/slides/01-opening/OpeningSlide.tsx');
  assert.doesNotMatch(opening, /<footer\b|<time\b|<button\b|Replay intro|Skip intro|OPENING SEQUENCE|p\.replay|p\.bar|p\.time/);
  assert.match(opening, /ref=\{p\.title\}/);
  assert.match(opening, /ref=\{p\.status\}/);
  assert.match(opening, /className="opening-phase"/);
});
test('F and Escape remain fullscreen controls without the opening footer', () => {
  const hook=read('src/shared/hooks/usePresentation.ts'), scene=read('src/scene.tsx');
  assert.match(hook, /case 'f':fullscreen\(\);break;/);
  assert.match(hook, /case 'escape':if\(document\.fullscreenElement\)fullscreen\(\);break;/);
  assert.match(scene, /document\.exitFullscreen\(\)/);
  assert.match(scene, /requestFullscreen\(\)/);
  assert.match(scene, /if \(direction\) deck\.navigate\(deck\.index \+ direction\)/);
  assert.match(scene, /<DeckBar/);
});

test('opening wordmark keeps its exact identity with extra spacing after the hyphen', () => {
  const opening=read('src/slides/01-opening/OpeningSlide.tsx'), css=read('src/shared/styles/opening-identity.css');
  assert.match(opening, /<h1>X-<span className="opening-title-ids">IDS<\/span><\/h1>/);
  assert.match(css, /\.opening-slide h1 \.opening-title-ids\s*\{\s*padding-inline-start: 0\.075em;/);
});
test('opening hides only the upper brand while retaining other slides and the shield', () => {
  const scene=read('src/scene.tsx'), css=read('src/shared/styles/opening-identity.css'), world=read('src/shared/visuals/World.tsx');
  assert.match(scene, /\{\(!onOpening \|\| supervisionActive\) && \(\s*<div className="brand">[\s\S]*?<Mark \/>[\s\S]*?<\/div>\s*\)\}/);
  assert.match(scene, /<div className="edition">/);
  assert.match(css, /\.frame\[data-slide="opening"\] > header\s*\{\s*justify-content: flex-end;/);
  assert.match(scene, /<OpeningShieldSequence svgRef=\{p\.svg\}/);
  assert.match(world, /id="glyph"\s+d="M-69 -59H-33L60 60H23ZM34 -59H69L18 5L0 -18ZM-23 14L-5 37L-23 60H-60Z"/);
});

test('opening supervision name is independently emphasized without changing academic credit wording', () => {
  const opening=read('src/slides/01-opening/OpeningSlide.tsx'), css=read('src/shared/styles/opening-typography.css');
  assert.match(opening, /<span className="opening-supervision-label">Supervisor:<\/span>/);
  assert.match(opening, /<strong className="opening-supervisor-name">Dr\. Lamiaa Elmenshawy<\/strong>/);
  assert.match(opening, /Higher Institute for Engineering and Technology at Manzala/);
  assert.match(opening, /Academic Year: 2025–2026/);
  assert.match(css, /\.opening-slide \.opening-supervision \.opening-supervisor-name\s*\{\s*font-size: max\(12px, 1\.55cqw\)/);
  assert.match(css, /font-weight: 700/);
});
test('projector typography is scoped to opening with responsive readable type', () => {
  const css=read('src/shared/styles/opening-typography.css'), scene=read('src/scene.tsx');
  assert.match(scene, /import "\.\/shared\/styles\/opening-typography\.css"/);
  assert.match(css, /\.opening-slide main h2\s*\{\s*font-size: max\(17px, 2\.5cqw\)/);
  assert.match(css, /\.opening-slide main p\s*\{\s*font-size: max\(11px, 1\.55cqw\)/);
  assert.match(css, /font: 500 max\(9px, 1\.05cqw\)\/1\.3 Arial, Helvetica, sans-serif/);
  assert.match(css, /@media \(max-width: 950px\) and \(orientation: landscape\)/);
});

test('opening figure caption is removed without removing the shield', () => {
  const opening=read('src/slides/01-opening/OpeningSlide.tsx'), scene=read('src/scene.tsx');
  assert.doesNotMatch(opening, /FIG\. 01|NETWORK SHIELD|className="caption"/);
  assert.match(scene, /<OpeningShieldSequence svgRef=\{p\.svg\}/);
});
test('phase labels follow the existing SVG timing at every boundary', async () => {
  const { openingPhaseAt }=await import(pathToFileURL(join(__dirname, '../src/shared/hooks/openingPhase.ts')).href);
  const phases=[[0,'Initializing network'],[0.99,'Initializing network'],[1,'Linking nodes'],[2.49,'Linking nodes'],[2.5,'Classifying traffic'],[3.6,'Gathering particles'],[5,'Tracing perimeter'],[6.4,'Assembling facets'],[7.6,'Securing network'],[9,'System online'],[10,'System online']];
  for (const [t,label] of phases) assert.equal(openingPhaseAt(t),label);
  assert.match(read('src/shared/hooks/usePlayback.ts'), /const phase = openingPhaseAt\(t\)/);
});
test('waiting hides both corner labels; phase text stays available on phone landscape', () => {
  const opening=read('src/slides/01-opening/OpeningSlide.tsx'), css=read('src/shared/styles/opening-visuals.css'), waiting=read('src/shared/styles/opening-wait.css'), scene=read('src/scene.tsx');
  assert.match(opening, /<aside className="opening-phase">/);
  assert.match(opening, /ref=\{p\.status\}/);
  assert.match(css, /\.opening-slide \.opening-phase\s*\{\s*display: flex;/);
  assert.match(css, /\[data-opening-state="waiting"\] \.opening-phase,[\s\S]*?\[data-opening-state="waiting"\] > header \.edition\s*\{\s*visibility: hidden;/);
  assert.match(waiting, /\[data-opening-state="waiting"\] > header/);
  assert.match(scene, /import "\.\/shared\/styles\/opening-visuals\.css"/);
});

// Exercise the new bridge contract in the existing preview CI test entry point.
require("./test-supervision.cjs");

require("./test-team-display.cjs");

require("./test-motion-timing.cjs");

require("./test-display-mode.cjs");
