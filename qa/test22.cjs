const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const test = require("node:test");

const read = path => readFileSync(resolve(__dirname, "..", path), "utf8");

test("S22 review has a separate entry, build output and true slide number", () => {
  const html = read("s22-review.html");
  const review = read("src/s22-review.tsx");
  assert.match(html, /\/src\/s22-review\.tsx/);
  assert.match(html, /noindex,nofollow/);
  assert.match(read("vite.s22.config.ts"), /input:\s*"s22-review.html"/);
  assert.match(review, /22 \/ 24/);
  assert.match(review, /Standalone draft review/);
  assert.doesNotMatch(review, /Previous slide|Next slide|usePresentation|from "\.\/deck"/);
  assert.doesNotMatch(read("index.html"), /s22-review/);
});

test("S22 retains the approved qualitative captions and pending qualifier", () => {
  const slide = read("src/slides/22-limitations/LimitationsSlide.tsx");
  for (const copy of [
    "Limitations", "FIG. 22", "MODEL EVALUATION / CONCEPTUAL ILLUSTRATION",
    "Unseen Networks", "Performance may vary.", "Rare Attacks",
    "Limited examples can reduce reliability.", "Input Quality",
    "Valid features are required.", "A prediction is not a guarantee.",
    "Illustrative limitations · Rebuilt evidence pending",
  ]) assert.ok(slide.includes(copy), copy);
  assert.doesNotMatch(slide, /markerEnd|marker-start|fetch\(|\d+(?:\.\d+)?% accuracy/);
});

test("S22 uses the shared clock and a fully settled reduced-motion state", () => {
  const slide = read("src/slides/22-limitations/LimitationsSlide.tsx");
  const css = read("src/slides/22-limitations/styles.css");
  assert.match(read("src/s22-review.tsx"), /useProjectorMotion\(frame\)/);
  assert.match(slide, /MOTION_RATE/);
  assert.deepEqual([...slide.matchAll(/(?:style=\{at\(|second=\{)(\d+)/g)].map(match => Number(match[1])).sort(), [0, 1, 2, 3, 4, 5]);
  assert.match(css, /animation:[^;]*both/);
  assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*animation:\s*none[\s\S]*opacity:\s*1/);
});
