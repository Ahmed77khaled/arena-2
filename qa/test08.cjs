/* Phase 08 regression checks: keep Slide 12 overlays aligned after .reveal. */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");

const root = join(__dirname, "..");
const slide = readFileSync(join(root, "src/slides/12-decision-tree/DecisionTreeSlide.tsx"), "utf8");
const styles = readFileSync(join(root, "src/slides/12-decision-tree/styles.css"), "utf8");

test("Slide 12 reveal overlays do not depend on translateX for centering", () => {
  assert.doesNotMatch(slide, /transform:\s*["']translateX\(-50%\)["']/);
  const questionStyles = styles.match(/\.dt-question\s*\{([^}]*)\}/)?.[1];
  assert.ok(questionStyles, "Decision Tree question styles must exist");
  assert.doesNotMatch(questionStyles, /transform:\s*translateX\(-50%\)/);
});

test("the right condition and outcome are given explicit centered regions", () => {
  assert.match(slide, /className="dt-cond reveal"[^>]*at\(7\.5\)[^>]*left:\s*pctX\(\d+\),\s*top:\s*pctY\(\d+\),\s*width:/);
  assert.match(slide, /className="dt-class reveal"[^>]*at\(9\.0\)[^>]*left:\s*pctX\(\d+\),\s*top:\s*pctY\(\d+\),\s*width:/);
});

test("the closing question clears the illustrative result and footer", () => {
  const resultY = Number(slide.match(/className="dt-class reveal"[^>]*top:\s*pctY\((\d+)\)/)?.[1]);
  const questionY = Number(slide.match(/className="dt-question reveal"[^>]*top:\s*pctY\((\d+)\)/)?.[1]);
  assert.ok(Number.isFinite(resultY) && Number.isFinite(questionY));
  assert.ok(questionY - resultY >= 38, "question must start below the result caption");
  assert.ok(questionY <= 645, "question must leave comfortable space above the footer");
});

test("the explanatory panel explicitly neutralizes global paragraph typography", () => {
  const paragraphs = styles.match(/\.dt-panel p\s*\{([^}]*)\}/)?.[1];
  assert.ok(paragraphs, "panel paragraphs need explicit typography overrides");
  assert.match(paragraphs, /font-size:\s*inherit/);
  assert.match(paragraphs, /line-height:\s*inherit/);
  assert.match(paragraphs, /border-left:\s*0/);
  assert.match(paragraphs, /padding-left:\s*0/);
});

test("the Decision Tree scientific narrative and staged timings are retained", () => {
  for (const phrase of ["Root Node", "Decision Nodes", "Branches", "Leaf Nodes", "Advantages", "Limitations", "Illustrative Example", "not an actual model prediction", "What if one tree isn't enough?"]) {
    assert.ok(slide.includes(phrase), `${phrase} was unexpectedly removed`);
  }
  assert.match(slide, /at\(9\.4\)/);
});
