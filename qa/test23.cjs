const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const test = require("node:test");

const read = path => readFileSync(resolve(__dirname, "..", path), "utf8");

test("S23 is appended after S22 with its true slot and planned 24-slide numbering", async () => {
  const { slides, slideNumbers, slideNumber, plannedSlideCount } =
    await import(pathToFileURL(resolve(__dirname, "../src/deck.ts")).href);
  assert.equal(plannedSlideCount, 24);
  assert.equal(slides.length, 21);
  assert.deepEqual(slideNumbers, [...Array.from({ length: 19 }, (_, i) => i + 1), 22, 23]);
  assert.equal(slides[19].id, "limitations");
  assert.equal(slides[20].id, "future-work");
  assert.equal(slideNumber(20), 23);
  assert.ok(!slideNumbers.includes(20) && !slideNumbers.includes(21) && !slideNumbers.includes(24));
  const scene = read("src/scene.tsx");
  assert.match(scene, /FutureWorkSlide active=\{deck\.slide\.id === "future-work"\}/);
  assert.match(scene, /<DeckBar position=\{20\}/);
  assert.match(read("src/slides.css"), /slides\/23-future-work\/styles\.css/);
});

test("S23 keeps all future directions explicit and avoids invented evidence", () => {
  const component = read("src/slides/23-future-work/FutureWorkSlide.tsx");
  for (const copy of [
    "Future Work", "FUTURE RESEARCH / PROPOSED DIRECTIONS", "FIG. 23",
    "PROPOSED / NOT IMPLEMENTED", "Current system", "EVIDENCE BOUNDARY",
    "Test on New Networks", "External validation",
    "Improve Rare-Attack Detection", "More representative examples",
    "Real-Time Monitoring", "Validate live inputs",
    "LONG-TERM POSSIBILITY", "Explore IPS", "After validation",
    "Validate.", "Improve.", "Extend.",
  ]) assert.ok(component.includes(copy), copy);
  assert.match(component, /MOTION_RATE/);
  assert.match(component, /aria-label=.*Three proposed future research directions/s);
  assert.doesNotMatch(component, /fetch\(|axios|\b\d+(?:\.\d+)?%\s*(?:accuracy|precision|recall|f1)/i);
  assert.doesNotMatch(component, /Implemented IPS|Automatic prevention|Guaranteed detection/i);
});

test("S23 animation has a settled reduced-motion state and no auto-advance", () => {
  const component = read("src/slides/23-future-work/FutureWorkSlide.tsx");
  const css = read("src/slides/23-future-work/styles.css");
  const beats = [...new Set([...component.matchAll(/at\((\d+(?:\.\d+)?)\)/g)].map(m => Number(m[1])))].sort((a, b) => a - b);
  assert.deepEqual(beats, [0, 0.15, 0.8, 0.9, 1.7, 3, 4.2, 5.5, 6.5]);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /stroke-dashoffset:\s*0\s*!important/);
  assert.match(css, /opacity:\s*1\s*!important/);
  assert.doesNotMatch(component, /setTimeout|setInterval|navigate\(|autoAdvance/i);
  assert.doesNotMatch(css, /infinite/);
  assert.match(css, /max-width:\s*950px/);
});

test("S23 QA workflow is isolated to its branch and never deploys", () => {
  const workflow = read(".github/workflows/s23-draft-qa.yml");
  assert.match(workflow, /chatgpt\/s23-beyond-evidence-boundary/);
  assert.match(workflow, /npm run build/);
  assert.match(workflow, /qa\/test23\.cjs/);
  assert.doesNotMatch(workflow, /deploy-pages|upload-pages-artifact|workflow_dispatch/);
});
