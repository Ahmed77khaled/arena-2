import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = process.argv[2] ?? "s14-temporal";
const baseUrl = process.env.E4B_URL ?? "http://127.0.0.1:8790/";
const modes = ["projector", "cinematic"];
const profiles = [
  ...[[1920, 1080], [1440, 810], [1366, 768], [1280, 720]].flatMap(([width, height]) =>
    modes.map(mode => [`${width}x${height}-${mode}`, width, height, mode, "no-preference"])),
  ["1440x810-projector-reduced", 1440, 810, "projector", "reduce"],
  ["1280x720-cinematic-reduced", 1280, 720, "cinematic", "reduce"],
].filter(([name]) => !process.env.E4B_PROFILES || process.env.E4B_PROFILES.split(",").includes(name));
assert.ok(profiles.length, "no matching desktop profiles");
const active = '.xgb-canvas[data-active="true"]';
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.E4B_CHROMIUM });
const results = [];

async function navigateFromRandomForest(page) {
  await page.locator('.frame[data-slide="rf"]:not([data-motion="transition"])').waitFor();
  await page.keyboard.press("ArrowRight");
  await page.locator(active).waitFor();
}

async function waitForSlideTransition(page) {
  await page.locator('.frame[data-slide="xgb"]:not([data-motion="transition"])').waitFor();
  await page.waitForFunction(() => {
    const canvas = document.querySelector('.xgb-canvas[data-active="true"]');
    return [canvas, ...canvas.querySelectorAll(".deck-title, .slide-figure")].every(node => {
      const style = getComputedStyle(node);
      const atRest = style.transform === "none" || new DOMMatrixReadOnly(style.transform).isIdentity;
      return atRest && Number(style.opacity) > 0.999;
    });
  });
}

async function measureGeometry(page) {
  return page.locator(active).evaluate(canvas => {
    const box = element => {
      const { left, top, right, bottom, width, height } = element.getBoundingClientRect();
      return { left, top, right, bottom, width, height };
    };
    const get = selector => canvas.querySelector(selector);
    const rect = selector => box(get(selector));
    const center = item => item.left + item.width / 2;
    const list = selector => [...canvas.querySelectorAll(selector)];
    const visible = element => Number(getComputedStyle(element).opacity) > 0.95;
    const frame = box(canvas.closest(".frame"));
    const footer = rect(".deck-bar");
    const selectors = [
      ".deck-title", ".xgb-training", ".xgb-training-viz",
      ".xgb-comparisons", ".xgb-disclaimer", ".xgb-role",
    ];
    const regions = selectors.map(rect);
    const content = [
      ...regions, rect(".slide-figure"),
      ...list(".xgb-training-viz text").map(box),
    ];
    const result = rect(".xgb-result");
    const [left, right] = list(".xgb-comparison").map(box);
    const rail = rect(".xgb-rail-back");
    const marker = rect(".xgb-score-marker");
    const end = box(list(".xgb-score-point circle").at(-1));
    const footerGap = footer.top - regions.at(-1).bottom;
    const phase = list(".xgb-phase-title > span").map(n => [n.textContent, Number(getComputedStyle(n).opacity)]);
    const endpoints = list(".xgb-score-pulse").map((path, i) => {
      const point = path.getPointAtLength(path.getTotalLength()).matrixTransform(path.getScreenCTM());
      const target = box(list(".xgb-score-point circle")[i + 1]);
      return Math.hypot(point.x - center(target), point.y - target.top - target.height / 2);
    });
    return {
      footerGap, phase, endpoints, roleText: get(".xgb-role").textContent,
      title: get(".deck-title").textContent.trim(),
      titleOpacity: Number(getComputedStyle(get(".deck-title")).opacity),
      verticalGaps: regions.slice(1).map((region, i) => region.top - regions[i].bottom),
      sideGaps: [result.left - left.right, right.left - result.right],
      contained: content.every(r => (
        r.left >= frame.left && r.right <= frame.right &&
        r.top >= frame.top && r.bottom <= footer.top
      )),
      overflow: list(".xgb-training, .xgb-result, .xgb-comparison, .xgb-disclaimer, .xgb-role")
        .filter(n => n.scrollWidth > n.clientWidth + 1 || n.scrollHeight > n.clientHeight + 1)
        .map(n => n.className),
      railCenterError: Math.abs(center(frame) - center(rail)),
      resultCenterError: Math.abs(center(frame) - center(result)),
      finalMarkerError: Math.abs(center(marker) - center(end)),
      captionOpacity: list(".xgb-story-caption > span").map(n => Number(getComputedStyle(n).opacity)),
      fullyVisible: list(".xgb-stage, .xgb-score-marker").every(visible),
      finalText: [".xgb-comparison h3", ".xgb-kicker", ".xgb-class", ".xgb-comparison:last-child h3"]
        .map(s => get(s).textContent),
      scoreText: list(".xgb-score-point text").map(n => n.textContent),
      disclaimer: get(".xgb-disclaimer").textContent,
      nextDisabled: get('button[aria-label="Next slide"]').disabled,
      footerCounter: get("time").textContent,
      frame, footer,
      role: rect(".xgb-role"),
    };
  });
}

async function sampleAnimation(page) {
  return page.locator(active).evaluate(async canvas => {
    const get = selector => canvas.querySelector(selector);
    const list = selector => [...canvas.querySelectorAll(selector)];
    const css = element => getComputedStyle(element);
    const opacity = element => Number(css(element).opacity);
    const center = element => {
      const rect = element.getBoundingClientRect();
      return rect.left + rect.width / 2;
    };
    const trees = list(".xgb-tree-glyph");
    const paths = list(".xgb-score-pulse");
    const badges = list(".xgb-contribution");
    const points = list(".xgb-score-point");
    const gauge = get(".xgb-initial");
    const marker = get(".xgb-score-marker");
    const stages = [
      get(".xgb-training"), get(".xgb-baseline"), ...list(".xgb-tree-card"),
      get(".xgb-flow-label"), gauge, ...points, get(".xgb-result"), get(".xgb-role"),
    ];
    const phaseFirst = stages.map(() => null);
    const heading = get(".xgb-phase-prediction"), training = get(".xgb-phase-training"), flow = get(".xgb-flow-label");
    const headingAnimation = heading.getAnimations().find(a => a.animationName === "xgb-reveal");
    const flowAnimation = flow.getAnimations().find(a => a.animationName === "xgb-reveal");
    const phaseCues = { headingDelay: headingAnimation?.effect.getTiming().delay, flowDelay: flowAnimation?.effect.getTiming().delay,
      firstTraining: null, firstPrediction: null, firstFlow: null, conflictingFrames: 0 };
    const pointErrors = points.map(() => null);
    const sampleXs = [];
    const frameIntervals = [];
    let previousFrame;
    const syncedXs = trees.map(() => []);
    const drawOffsets = trees.map(() => []);
    const legs = trees.map(() => []);
    const start = performance.now();
    await new Promise(resolve => {
      const tick = () => {
        const ms = performance.now() - start;
        if (previousFrame !== undefined) frameIntervals.push(ms - previousFrame);
        previousFrame = ms;
        const x = center(marker);
        const prediction = opacity(heading) > .95, trainingVisible = opacity(training) > .95, flowVisible = opacity(flow) > .05;
        if (trainingVisible && opacity(get(".xgb-training")) > .95 && phaseCues.firstTraining === null) phaseCues.firstTraining = ms;
        if (prediction && phaseCues.firstPrediction === null) phaseCues.firstPrediction = ms;
        if (flowVisible && phaseCues.firstFlow === null) phaseCues.firstFlow = ms;
        if ((prediction && trainingVisible) || (flowVisible && !prediction)) phaseCues.conflictingFrames++;
        stages.forEach((node, i) => {
          if (phaseFirst[i] === null && opacity(node) > 0.95) phaseFirst[i] = Math.round(ms);
        });
        points.forEach((node, i) => {
          if (pointErrors[i] === null && opacity(node) > 0.95) {
            pointErrors[i] = Math.abs(center(node.querySelector("circle")) - x);
          }
        });
        if (opacity(gauge) > 0.95 && opacity(marker) > 0.95) {
          sampleXs.push(x);
          trees.forEach((tree, i) => {
            const from = center(points[i].querySelector("circle"));
            const to = center(points[i + 1].querySelector("circle"));
            if (x > from + 0.1 && x < to - 0.1) legs[i].push((x - from) / (to - from));
            if (x > from + 0.1 && x < to - 0.1 &&
                css(tree).filter !== "none" && opacity(paths[i]) > 0.5 && opacity(badges[i]) > 0.25) {
              syncedXs[i].push(x);
              drawOffsets[i].push(parseFloat(css(paths[i]).strokeDashoffset));
            }
          });
        }
        if (phaseFirst.at(-1) !== null) resolve();
        else if (ms > 16000) resolve();
        else requestAnimationFrame(tick);
      };
      tick();
    });
    const distinct = values => new Set(values.map(n => Math.round(n * 100))).size;
    const span = values => values.length ? Math.max(...values) - Math.min(...values) : 0;
    return {
      phaseFirst, pointErrors, phaseCues,
      sampledFrames: frameIntervals.length + 1,
      maxFrameInterval: Math.max(...frameIntervals),
      railTravel: span(sampleXs),
      backwards: sampleXs.some((x, i) => i > 0 && x < sampleXs[i - 1] - 0.1),
      legs: legs.map((positions, i) => {
        const samples = [0, ...positions, 1];
        return {
          intermediatePositions: distinct(positions),
          largestStepFraction: Math.max(...samples.slice(1).map((x, j) => x - samples[j])),
          syncTravel: span(syncedXs[i]),
          pathDrawProgress: span(drawOffsets[i]),
        };
      }),
    };
  });
}

async function captureMotionStages(page, name) {
  await page.waitForFunction(() => {
    const active = document.querySelector('.xgb-canvas[data-active="true"]');
    const opacity = selector => Number(getComputedStyle(active.querySelector(selector)).opacity);
    return opacity(".xgb-caption-second") > 0.95 &&
      [...active.querySelectorAll(".xgb-tree-card")].every(n => Number(getComputedStyle(n).opacity) > 0.95) &&
      opacity(".xgb-flow-label") < 0.05 && opacity(".xgb-phase-training") === 1;
  });
  await page.screenshot({ path: join(output, name + "-training.png"), timeout: 10000 });

  await page.waitForFunction(() => {
    const active = document.querySelector('.xgb-canvas[data-active="true"]');
    const selector = s => getComputedStyle(active.querySelector(s));
    return getComputedStyle(active.querySelectorAll(".xgb-tree-glyph")[1]).filter !== "none" &&
      Number(selector('.xgb-score-pulse[data-step="2"]').opacity) > 0.5 &&
      Number(selector('.xgb-contribution[data-step="2"]').opacity) > 0.65 &&
      Number(selector(".xgb-result").opacity) < 0.1 &&
      Number(selector(".xgb-phase-prediction").opacity) === 1;
  });
  await page.screenshot({ path: join(output, name + "-prediction.png"), timeout: 10000 });
}

async function measureMarkerInterpolation(page) {
  return page.locator(active).evaluate(canvas => {
    const marker = canvas.querySelector(".xgb-score-marker");
    const animation = marker.getAnimations().find(item => item.animationName === "xgb-score-motion");
    const timing = animation.effect.getTiming();
    const keyframes = animation.effect.getKeyframes();
    const center = element => {
      const box = element.getBoundingClientRect();
      return box.left + box.width / 2;
    };
    const points = [...canvas.querySelectorAll(".xgb-score-point circle")].map(center);
    // Check rendered positions at even time increments, independent of host frame cadence.
    const originalTime = animation.currentTime;
    animation.pause();
    try {
      return points.slice(1).map((end, leg) => {
        const start = points[leg];
        const from = keyframes[2 * leg + 1].computedOffset;
        const to = keyframes[2 * leg + 2].computedOffset;
        const samples = Array.from({ length: 17 }, (_, index) => {
          const fraction = index / 16;
          animation.currentTime = timing.delay + timing.duration * (from + (to - from) * fraction);
          return Math.abs(center(marker) - (start + (end - start) * fraction));
        });
        return { samples: samples.length, maxPositionError: Math.max(...samples) };
      });
    } finally {
      animation.currentTime = originalTime;
      animation.play();
    }
  });
}

function checkFinal(geometry) {
  assert.match(geometry.title, /XGBoost/i);
  assert.ok(geometry.titleOpacity > .999, "title is visible");
  assert.ok(geometry.footerGap > 0, "role overlaps footer: " + geometry.footerGap);
  assert.ok(geometry.contained, "content crosses slide or footer boundary");
  assert.ok(geometry.verticalGaps.every(g => g >= 0), "vertical overlap: " + geometry.verticalGaps.join(", "));
  assert.ok(geometry.sideGaps.every(g => g > 0), "classification overlaps comparison");
  assert.deepEqual(geometry.overflow, [], "text overflow");
  assert.ok(Math.abs(geometry.railCenterError - geometry.frame.width * .015) < .1 && geometry.resultCenterError < 1, "whole SVG offset and centered result");
  assert.deepEqual(geometry.phase, [["TRAINING", 0], ["PREDICTION", 1]]);
  assert.equal(geometry.roleText, "X-IDS Integrated Model");
  assert.ok(geometry.endpoints.every(error => error < .1), "path endpoints align to score markers");
  assert.ok(geometry.finalMarkerError < 1, "final marker alignment");
  assert.ok(geometry.fullyVisible, "final stages visible");
  assert.deepEqual(geometry.captionOpacity, [0, 0, 1], "final caption");
  assert.deepEqual(geometry.finalText, ["Advantages", "DETECTED", "PORTSCAN", "Limitations"]);
  assert.deepEqual(geometry.scoreText.map(s => Number(s.replace("−", "-"))), [-1, -0.2, 0.4, 1]);
  assert.match(geometry.disclaimer, /Illustrative scores only.*not real results or probabilities/);
  assert.ok(geometry.nextDisabled && /^14\s*\/\s*24$/.test(geometry.footerCounter.trim()), "end of implemented deck");
}

try {
  for (const [name, width, height, mode, reducedMotion] of profiles) {
    const result = { name, width, height, mode, reducedMotion, errors: [] };
    results.push(result);
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion });
    page.setDefaultTimeout(16000);
    page.on("pageerror", error => result.errors.push(String(error)));
    page.on("console", entry => { if (entry.type() === "error") result.errors.push(entry.text()); });
    page.on("requestfailed", request => result.errors.push(request.url() + " " + request.failure()?.errorText));
    page.on("response", response => { if (response.status() >= 400) result.errors.push(response.status() + " " + response.url()); });
    try {
      const url = new URL(baseUrl);
      url.searchParams.set("mode", mode);
      await page.goto(url.href);
      await page.locator('.frame[data-display-mode="' + mode + '"]').waitFor();
      result.viewport = await page.evaluate(() => ({
        width: innerWidth, height: innerHeight, finePointer: matchMedia("(pointer: fine)").matches,
        coarsePointer: matchMedia("(pointer: coarse)").matches,
      }));
      assert.deepEqual(result.viewport, { width, height, finePointer: true, coarsePointer: false });
      for (let attempt = 0; attempt < 3; attempt++) {
        await page.keyboard.press("ArrowRight");
        if (await page.locator(".frame").getAttribute("data-opening-state") !== "waiting") break;
        await page.waitForTimeout(100);
      }
      await page.locator('.frame[data-opening-state="complete"]').waitFor();
      await page.keyboard.press("End");
      await page.locator(active).waitFor();
      await page.keyboard.press("ArrowLeft");
      await navigateFromRandomForest(page);

      if (reducedMotion === "no-preference") {
        const timeline = await sampleAnimation(page);
        result.timeline = timeline;
        const phases = timeline.phaseCues;
        assert.equal(phases.headingDelay, 6550);
        assert.equal(phases.flowDelay, phases.headingDelay);
        assert.ok(Number.isFinite(phases.firstTraining) && Number.isFinite(phases.firstPrediction) && Number.isFinite(phases.firstFlow));
        assert.ok(phases.firstTraining < phases.firstPrediction && phases.firstPrediction <= phases.firstFlow);
        assert.equal(phases.firstPrediction, phases.firstFlow, "prediction heading and incoming flow appear in the same sampled frame");
        assert.equal(phases.conflictingFrames, 0, "prediction header changes before the inference label becomes visible");
        assert.ok(timeline.phaseFirst.every((t, i, all) => t !== null && (i === 0 || t >= all[i - 1])), "reveal order");
        assert.ok(timeline.pointErrors.every(e => e !== null && e < 1), "marker lands on each score");
        assert.ok(timeline.railTravel > 40 && !timeline.backwards, "marker travels forward across scored intervals");
        for (const leg of timeline.legs) {
          assert.ok(leg.syncTravel > 5 && leg.pathDrawProgress > 0.1, "tree, badge, drawing path and moving marker must coincide");
          assert.ok(leg.intermediatePositions >= 2, "intermediate positions visible during each interval");
        }
      } else {
        result.reducedMotionAnimations = await page.locator(".xgb-slide").evaluate(slide => (
          slide.getAnimations({ subtree: true }).map(animation => animation.animationName)
            .filter(name => name?.startsWith("xgb-"))
        ));
        assert.deepEqual(result.reducedMotionAnimations, []);
      }

      await waitForSlideTransition(page);
      result.geometry = await measureGeometry(page);
      checkFinal(result.geometry);
      await page.keyboard.press("ArrowRight");
      assert.equal(await page.locator(".frame").getAttribute("data-slide"), "xgb");
      await page.keyboard.press("ArrowLeft");
      await navigateFromRandomForest(page);
      if (reducedMotion === "no-preference") {
        const initial = await page.locator(active).evaluate(canvas => ({
          result: Number(getComputedStyle(canvas.querySelector(".xgb-result")).opacity),
          score: Number(getComputedStyle(canvas.querySelector(".xgb-initial")).opacity),
        }));
        assert.deepEqual(initial, { result: 0, score: 0 }, "replay resets");
        await captureMotionStages(page, name);
        await page.waitForFunction(() => {
          const node = document.querySelector('.xgb-canvas[data-active="true"] .xgb-role');
          return Number(getComputedStyle(node).opacity) > 0.95;
        });
      }
      await waitForSlideTransition(page);
      const reentryGeometry = await measureGeometry(page);
      await page.screenshot({ path: join(output, name + "-final.png") });
      checkFinal(reentryGeometry);
      if (reducedMotion === "no-preference") {
        result.interpolation = await measureMarkerInterpolation(page);
        assert.ok(result.interpolation.every(leg => leg.maxPositionError < 0.1), "continuous marker interpolation");
      }
      result.reentry = reducedMotion === "reduce" ? "static final state restored" : "reset and played to final";
      assert.deepEqual(result.errors, []);
      result.pass = true;
    } catch (error) {
      result.pass = false;
      result.failure = error.stack ?? String(error);
      await page.screenshot({ path: join(output, name + "-failure.png") }).catch(() => {});
    } finally {
      console.log(JSON.stringify(result));
      await page.close();
    }
  }
} finally {
  const report = { browser: "Chromium " + browser.version(), profiles: results };
  await browser.close();
  await writeFile(join(output, "report.json"), JSON.stringify(report, null, 2));
}
if (results.some(result => !result.pass)) process.exitCode = 1;
