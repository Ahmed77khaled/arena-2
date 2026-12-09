const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const slidePath = path.join(__dirname, '../src/slides/14-xgb/XGBoostSlide.tsx');
const vizPath = path.join(__dirname, '../src/slides/14-xgb/XGBoostViz.tsx');
const demoPath = path.join(__dirname, '../src/slides/14-xgb/xgBoostDemo.ts');
const cssPath = path.join(__dirname, '../src/slides/14-xgb/xgboost.css');

const slideContent = fs.readFileSync(slidePath, 'utf-8');
const vizContent = fs.readFileSync(vizPath, 'utf-8');
const demoContent = fs.readFileSync(demoPath, 'utf-8');
const cssContent = fs.readFileSync(cssPath, 'utf-8');

// Test 1: Three short messages present
test('Slide 14 has three short sequential messages', () => {
  assert.match(slideContent, /Learn from Errors/);
  assert.match(slideContent, /Improve Step by Step/);
  assert.match(slideContent, /Detect the Attack/);
});

// Test 2: Simplified supporting text
test('Slide 14 has simplified supporting text', () => {
  assert.match(slideContent, /Learns complex patterns/);
  assert.match(slideContent, /Harder to interpret/);
  assert.match(slideContent, /X-IDS Deployed Model/);
});

// Test 3: Disclaimer present
test('Slide 14 has scientific disclaimer', () => {
  assert.match(slideContent, /Toy scores.*not probabilities or actual X-IDS results/);
});

// Test 4: Illustrative scores preserved
test('Slide 14 has correct illustrative scores', () => {
  assert.match(demoContent, /INITIAL_SCORE\s*=\s*-1\.0/);
  assert.match(demoContent, /tree:\s*1,\s*contribution:\s*0\.8/);
  assert.match(demoContent, /tree:\s*2,\s*contribution:\s*0\.6/);
  assert.match(demoContent, /tree:\s*3,\s*contribution:\s*0\.6/);
  assert.match(demoContent, /accumulated:\s*-0\.2/);
  assert.match(demoContent, /accumulated:\s*0\.4/);
  assert.match(demoContent, /accumulated:\s*1\.0/);
});

// Test 5: Error matrix present
test('Slide 14 has error matrix visualization', () => {
  assert.match(vizContent, /xgb-error-cell/);
  assert.match(vizContent, /xgb-error-mark/);
});

// Test 6: Sequential trees present
test('Slide 14 has sequential tree animations', () => {
  assert.match(vizContent, /xgb-tree/);
  assert.match(vizContent, /xgb-branch/);
  assert.match(vizContent, /tree1/);
  assert.match(vizContent, /tree2/);
  assert.match(vizContent, /tree3/);
});

// Test 7: Continuous score indicator
test('Slide 14 has continuous score indicator', () => {
  assert.match(vizContent, /xgb-score-marker/);
  assert.match(vizContent, /xgb-rail-bar/);
  assert.match(vizContent, /xgb-zero-line/);
});

// Test 8: MODEL READY and classification
test('Slide 14 has MODEL READY and classification', () => {
  assert.match(vizContent, /xgb-model-ready/);
  assert.match(vizContent, /xgb-classification/);
  assert.match(slideContent, /PORTSCAN/);
});

// Test 9: No verbose captions
test('Slide 14 does not have verbose captions', () => {
  assert.doesNotMatch(slideContent, /An initial model makes predictions/);
  assert.doesNotMatch(slideContent, /Loss gradients reveal where the model errs/);
  assert.doesNotMatch(slideContent, /Trees are trained sequentially/);
});

// Test 10: No redundant teaching panels
test('Slide 14 does not have redundant teaching panels', () => {
  assert.doesNotMatch(slideContent, /Captures complex patterns/);
  assert.doesNotMatch(slideContent, /Regularization helps control overfitting/);
  assert.doesNotMatch(slideContent, /Training and tuning can be demanding/);
});

// Test 11: CSS has three messages styling
test('CSS has three messages styling', () => {
  assert.match(cssContent, /\.xgb-messages/);
  assert.match(cssContent, /\.xgb-msg/);
  assert.match(cssContent, /xgb-msg-fade/);
  assert.match(cssContent, /xgb-msg-out/);
});

// Test 12: CSS has support bar styling
test('CSS has support bar styling', () => {
  assert.match(cssContent, /\.xgb-support/);
  assert.match(cssContent, /\.xgb-support-item/);
  assert.match(cssContent, /\.xgb-support-label/);
  assert.match(cssContent, /\.xgb-support-text/);
});

// Test 13: Reduced motion support
test('Slide 14 has reduced motion support', () => {
  assert.match(cssContent, /prefers-reduced-motion/);
  assert.match(cssContent, /animation:\s*none/);
});

// Test 14: Footer clearance
test('Slide 14 maintains footer clearance', () => {
  // Support bar should be at 79%, footer at 92%
  assert.match(cssContent, /\.xgb-support\s*{[^}]*top:\s*79%/);
});

// Test 15: No overlaps - layout zones
test('Slide 14 has proper layout zones', () => {
  // Title: 3%, Messages: 7%, SVG: 12%, Result: 68%, Support: 77%
  const titleTop = cssContent.match(/\.xgb-slide \.deck-title\s*{[^}]*top:\s*([\d.]+)%/);
  const messagesTop = cssContent.match(/\.xgb-messages\s*{[^}]*top:\s*([\d.]+)%/);
  const vizTop = cssContent.match(/\.xgb-viz\s*{[^}]*top:\s*([\d.]+)%/);
  const resultTop = cssContent.match(/\.xgb-result\s*{[^}]*top:\s*([\d.]+)%/);
  const supportTop = cssContent.match(/\.xgb-support\s*{[^}]*top:\s*([\d.]+)%/);
  
  assert.ok(titleTop && parseFloat(titleTop[1]) < 5);
  assert.ok(messagesTop && parseFloat(messagesTop[1]) >= 5 && parseFloat(messagesTop[1]) < 12);
  assert.ok(vizTop && parseFloat(vizTop[1]) >= 10 && parseFloat(vizTop[1]) < 20);
  assert.ok(resultTop && parseFloat(resultTop[1]) >= 60 && parseFloat(resultTop[1]) < 75);
  assert.ok(supportTop && parseFloat(supportTop[1]) >= 70 && parseFloat(supportTop[1]) < 90);
});

// Test 16: TRAINING and PREDICTION labels
test('Slide 14 has TRAINING and PREDICTION labels', () => {
  assert.match(vizContent, /TRAINING/i);
  assert.match(vizContent, /PREDICTION/i);
});

// Test 17: Correct boundary crossing message
test('Slide 14 correctly indicates boundary crossing after Tree 02', () => {
  // The accumulated score after Tree 02 is 0.4 (positive)
  // This should be reflected in the visualization
  assert.match(demoContent, /tree:\s*2[\s\S]*?accumulated:\s*0\.4/);
});

// Test 18: No external dependencies
test('Slide 14 does not add external dependencies', () => {
  // Should not import external packages other than React
  const externalImports = slideContent.match(/import.*from\s*['"]([^'".][^'"]*)['"]/g) || [];
  const allowedExternal = ['react', 'react-dom'];
  const disallowedImports = externalImports.filter(imp => {
    const match = imp.match(/from\s*['"]([^'"]+)['"]/);
    return match && !allowedExternal.includes(match[1]);
  });
  assert.equal(disallowedImports.length, 0, `Found disallowed external imports: ${disallowedImports.join(', ')}`);
});

// Test 19: Accessibility - sr-only description
test('Slide 14 has accessibility description', () => {
  assert.match(slideContent, /sr-only/);
  assert.match(slideContent, /XGBoost learns from errors/);
});

// Test 20: Animation timing preserved
test('Slide 14 has proper animation timing', () => {
  assert.match(demoContent, /XGB_TIMING/);
  assert.match(demoContent, /scene01Start/);
  assert.match(demoContent, /tree1:/);
  assert.match(demoContent, /scene04Start/);
  assert.match(demoContent, /classification:/);
  assert.match(demoContent, /supporting:/);
});
