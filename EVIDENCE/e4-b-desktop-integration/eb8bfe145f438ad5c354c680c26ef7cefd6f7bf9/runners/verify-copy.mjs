import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = process.argv[2] ?? "copy-evidence";
const baseUrl = process.env.E4B_URL ?? "http://127.0.0.1:8790/";
const modes = ["projector", "cinematic"];
const profiles = [
  ...[[1920, 1080], [1440, 810], [1366, 768], [1280, 720]].flatMap(([width, height]) =>
    modes.map(mode => [`${width}x${height}-${mode}`, width, height, mode, "no-preference"])),
  ["1440x810-projector-reduced", 1440, 810, "projector", "reduce"],
  ["1280x720-cinematic-reduced", 1280, 720, "cinematic", "reduce"],
].filter(([name]) => !process.env.E4B_PROFILES || process.env.E4B_PROFILES.split(",").includes(name));
assert.ok(profiles.length, "no matching desktop profiles");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.E4B_CHROMIUM,
});
const slideOrder = ["intro", "problem", "objectives", "architecture", "dataset",
  "preprocessing", "features", "imbalance", "ml", "dt", "rf", "xgb"];
const cases = [
  {
    number: 3, id: "intro", settle: ".ml-chip", regions: ".deck-title,.ml-chip,.intro-points li,.viz-label,.slide-figure",
    labels: [".ml-chip"], expected: [[".scan-active", ["ML ANALYZES FLOW FEATURES"]], [".scan-complete", ["SCAN COMPLETE"]]],
  },
  {
    number: 5, id: "objectives", settle: ".obj-takeaway", regions: ".deck-title,.obj-meta,.obj-stage,.obj-takeaway",
    labels: [".obj-stage", ".obj-takeaway"], expected: [
      [".obj-stage h3", ["Analyze", "Prepare", "Train", "Detect", "Deliver"]],
      [".obj-stage:nth-child(4) p", ["27 classes: BENIGN and 26 attack-related classes."]],
      [".obj-takeaway", ["From network flow records to a predicted class."]],
    ],
  },
  {
    number: 6, id: "architecture", settle: ".arch-flow-card:last-child", regions: ".deck-title,.slide-figure,.arch-flow-card,.arch-flow-lane",
    labels: [".arch-flow-card", ".plain-lead", ".slide-figure", ".arch-flow-lane"], expected: [
      [".plain-lead", ["From dataset preparation to CSV-based prediction."]],
      [".slide-figure", ["FIG. 06 / SYSTEM PIPELINE"]],
      [".arch-flow-lane:last-of-type", ["03 · MODEL INTEGRATION & PREDICTION"]],
      [".arch-flow-card strong", ["Enhanced CIC-IDS2017", "Data Preprocessing", "Feature Preparation", "Model Training",
        "Model Evaluation", "Saved Model + Encoder", "FastAPI Backend", "React Frontend", "Prediction Results"]],
    ],
  },
];
const results = [];
const active = '.slide[data-active="true"]';
const atSlide = id => '.frame[data-slide="' + id + '"]';

async function captureMidState(page, spec, name, motion) {
  if (spec.number === 6) {
    const frame = page.locator(atSlide("architecture"));
    const morph = await frame.evaluate((node, reduce) => {
      const dots = [...node.querySelectorAll(".arch-handoff-dot")];
      const style = dot => getComputedStyle(dot);
      const read = () => dots.map(dot => ({
        opacity: Number(style(dot).opacity),
        transform: style(dot).transform,
        motion: dot.getAnimations().some(animation => animation.animationName === "arch-handoff-travel"),
      }));
      const match = node.dataset.architectureMorph === "true";
      const transition = node.dataset.motion;
      if (reduce) return { match, transition, first: read() };
      return new Promise(resolve => {
        const start = performance.now();
        let first;
        function tick() {
          const dotsAtFrame = read();
          if (first === undefined && dotsAtFrame.some(dot => dot.opacity > .1)) first = dotsAtFrame;
          if ((first && performance.now() - start > 260) || performance.now() - start > 1100) {
            resolve({ match, transition, first, later: dotsAtFrame });
          } else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, motion === "reduce");
    assert.ok(morph.match, "S05 to S06 selects the architecture handoff");
    assert.equal(morph.first?.length, 5);
    if (motion === "reduce") {
      assert.equal(morph.transition, "focus");
      assert.ok(morph.first.every(dot => dot.opacity === 0 && !dot.motion), "reduced mode skips traveling dots");
    } else {
      assert.equal(morph.transition, "transition");
      assert.ok(morph.first.every(dot => dot.motion), "all five dots use the handoff animation");
      morph.movingDots = morph.later.filter((dot, i) => dot.opacity > .05 && dot.transform !== morph.first[i].transform).length;
      assert.equal(morph.movingDots, 5, "all five visible dots move across the handoff");
      await page.screenshot({ path: join(output, name + "-s6-mid.png") });
    }
    return morph;
  }
  if (motion === "reduce") return null;
  await page.waitForFunction(({ number, active }) => {
    const canvas = document.querySelector(active);
    const alpha = node => Number(getComputedStyle(node).opacity);
    if (number === 3) {
      return alpha(canvas.querySelector(".ml-chip")) > .98 &&
        alpha(canvas.querySelector(".scan-active")) > .98 && alpha(document.querySelector(".ml-scan")) > .3;
    }
    const stages = [...canvas.querySelectorAll(".obj-stage")];
    return alpha(stages[0]) > .98 && alpha(stages.at(-1)) < .05;
  }, { number: spec.number, active });
  await page.screenshot({ path: join(output, name + "-s" + spec.number + "-mid.png") });
  return spec.number === 3 ? "Analysis copy visible during scan" : "First stage visible before final stage";
}

try {
  for (const [name, width, height, mode, motion = "no-preference"] of profiles) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: motion });
    const profile = { name, width, height, mode, motion, browser: "Chromium " + browser.version(), cases: [], errors: [] };
    results.push(profile);
    page.on("pageerror", e => profile.errors.push(String(e)));
    page.on("console", msg => { if (msg.type() === "error") profile.errors.push(msg.text()); });
    page.on("requestfailed", req => profile.errors.push(req.url() + ": " + req.failure()?.errorText));
    page.on("response", res => { if (res.status() >= 400) profile.errors.push(res.status() + " " + res.url()); });
    try {
      const url = new URL(baseUrl);
      url.searchParams.set("mode", mode);
      await page.goto(url.href);
      await page.locator('.frame[data-display-mode="' + mode + '"]').waitFor();
      profile.viewport = await page.evaluate(() => ({
        width: innerWidth, height: innerHeight, finePointer: matchMedia("(pointer: fine)").matches,
        coarsePointer: matchMedia("(pointer: coarse)").matches,
      }));
      assert.deepEqual(profile.viewport, { width, height, finePointer: true, coarsePointer: false });
      await page.locator('.frame[data-opening-state="waiting"]').waitFor();
      await page.keyboard.press("ArrowRight");
      await page.locator('.frame[data-opening-state="complete"]').waitFor();
      await page.keyboard.press("End");
      await page.locator(atSlide("xgb")).waitFor();
      for (const id of slideOrder.slice(0, -1).reverse()) {
        await page.keyboard.press("ArrowLeft");
        await page.locator(atSlide(id)).waitFor();
      }
      for (const spec of cases) {
        const row = { number: spec.number };
        profile.cases.push(row);
        try {
          let current = await page.locator(".frame").getAttribute("data-slide");
          while (current !== spec.id) {
            const next = slideOrder[slideOrder.indexOf(current) + 1];
            await page.keyboard.press("ArrowRight");
            await page.locator(atSlide(next)).waitFor();
            current = next;
          }
          row.mid = await captureMidState(page, spec, name, motion);
          const slide = page.locator(active);
          await page.waitForFunction(({ active, spec }) => {
            const current = document.querySelector(active);
            const opaque = node => Number(getComputedStyle(node).opacity) > .98;
            const transform = getComputedStyle(current).transform;
            if (transform !== "none" && !new DOMMatrixReadOnly(transform).isIdentity) return false;
            if (!opaque(current.querySelector(spec.settle))) return false;
            if (spec.number === 3) return opaque(current.querySelector(".scan-complete"));
            if (spec.number === 6) return [...current.querySelectorAll(".arch-wire")].every(opaque);
            return true;
          }, { active, spec });
          const clean = value => value.replace(/\s+/g, " ").trim();
          for (const [selector, expected] of spec.expected) {
            assert.deepEqual((await slide.locator(selector).allTextContents()).map(clean), expected, selector);
          }
          row.geometry = await slide.evaluate((canvas, spec) => {
            const box = node => node.getBoundingClientRect();
            const frame = box(canvas.closest(".frame"));
            const footer = box(canvas.querySelector(".deck-bar"));
            const measureText = node => {
              const range = document.createRange();
              range.selectNodeContents(node);
              return range.getBoundingClientRect();
            };
            const gap = (outer, inner) => Math.min(inner.left - outer.left, outer.right - inner.right, inner.top - outer.top, outer.bottom - inner.bottom);
            const regions = [...canvas.querySelectorAll(spec.regions)];
            const margins = spec.labels.flatMap(selector => [...canvas.querySelectorAll(selector)].map(node => {
              const children = [...node.querySelectorAll("h3,p,strong,.scan-active,.scan-complete")];
              return { selector, text: node.textContent.trim(), gap: Math.min(...(children.length ? children : [node]).map(child => gap(box(node), measureText(child)))),
                overflowX: node.scrollWidth - node.clientWidth, overflowY: node.scrollHeight - node.clientHeight };
            }));
            const clearance = Math.min(...regions.map(node => footer.top - box(node).bottom));
            const withinFrame = regions.every(node => gap(frame, box(node)) >= -.5);
            const center = r => (r.left + r.right) / 2;
            const takeaway = canvas.querySelector(".obj-takeaway");
            const cardSize = canvas.querySelector(".arch-flow-card");
            const cards = [...canvas.querySelectorAll(".obj-stage,.arch-flow-card")].map(box);
            const cardOverlaps = cards.flatMap((a, i) => cards.slice(i + 1).flatMap((b, j) => (
              Math.min(a.right, b.right) - Math.max(a.left, b.left) > .5 &&
              Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > .5 ? [[i + 1, i + j + 2]] : []
            )));
            return { withinFrame, clearance, margins, takeawayCenterError: takeaway && Math.abs(center(frame) - center(box(takeaway))),
              cardWidth: cardSize && box(cardSize).width, cardOverlaps,
              wireCount: canvas.querySelectorAll(".arch-wire").length };
          }, spec);
          await page.screenshot({ path: join(output, name + "-s" + spec.number + ".png") });
          assert.ok(row.geometry.withinFrame && row.geometry.clearance > 0, "content clears frame and footer");
          assert.ok(row.geometry.margins.every(item => item.gap >= -1 && item.overflowX <= 1 && item.overflowY <= 1),
            "copy fits its container");
          assert.deepEqual(row.geometry.cardOverlaps, [], "cards do not overlap");
          if (spec.number === 5) assert.ok(row.geometry.takeawayCenterError < 1);
          if (spec.number === 6) assert.equal(row.geometry.wireCount, 8);
          row.pass = true;
        } catch (error) {
          row.pass = false;
          row.failure = error.stack;
          await page.screenshot({ path: join(output, name + "-s" + spec.number + "-failure.png") }).catch(() => {});
        }
      }
    } catch (error) {
      profile.failure = error.stack;
    } finally {
      console.log(JSON.stringify(profile));
      await page.close();
    }
  }
} finally {
  await browser.close();
  await writeFile(join(output, "report.json"), JSON.stringify(results, null, 2));
}
if (results.some(p => p.failure || p.errors.length || p.cases.length !== cases.length || p.cases.some(row => !row.pass))) process.exitCode = 1;
