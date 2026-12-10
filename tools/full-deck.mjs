import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const [baseUrl = "http://127.0.0.1:8790", output = join(dirname(fileURLToPath(import.meta.url)), "full-deck")] =
  process.argv.slice(2);
const executablePath = process.env.E4B_CHROMIUM || undefined;
const profiles = [
  ...[[1920, 1080], [1440, 810], [1366, 768], [1280, 720]].flatMap(([w, h]) =>
    ["projector", "cinematic"].map(mode => [`${w}x${h}-${mode}`, w, h, mode, "no-preference"])),
  ["1440x810-projector-reduced", 1440, 810, "projector", "reduce"],
  ["1280x720-cinematic-reduced", 1280, 720, "cinematic", "reduce"],
];
const selected = process.env.E4B_PROFILE?.split(",");
const active = '.slide[data-active="true"]';
const slides = [
  { id: "opening", heading: "X-IDS", ready: "main h1, main h2" },
  { id: "team", heading: "Our Team", ready: ".team-cards li" },
  { id: "intro", heading: "Introduction", ready: ".intro-points li, .scan-complete", mid: 4600, minimum: 6100 },
  { id: "problem", heading: "Problem Statement", ready: ".traffic-panel, .challenge", minimum: 4200 },
  { id: "objectives", heading: "Project Objectives", ready: ".obj-stage, .obj-takeaway", mid: 1850, minimum: 3250 },
  { id: "architecture", heading: "System Architecture", ready: ".arch-flow-card, .arch-flow-lane", mid: 2300, minimum: 4500 },
  { id: "dataset", heading: "Dataset Overview", ready: ".ds-stat, .ds-day", minimum: 2200 },
  { id: "preprocessing", heading: "Data Preprocessing", ready: ".pre-step, .pre-math, .pre-connector", minimum: 5700 },
  { id: "features", heading: "Features (X) and Target (y)", ready: ".fx-panel, .fx-policy", minimum: 2550 },
  { id: "imbalance", heading: "Target Classes and Imbalance", ready: ".im-stat, .im-cnote", minimum: 3300 },
  { id: "ml", heading: "Machine Learning Approach", ready: ".ml-b-box, .ml-question, .ml-b-wire", minimum: 4200 },
  { id: "dt", heading: "Decision Tree", ready: ".dt-comparison, .dt-class, .dt-question", minimum: 6800 },
  { id: "rf", heading: "Random Forest", ready: ".rf-vote, .rf-voting-result, .rf-question", minimum: 6000 },
  { id: "xgb", heading: "XGBoost", ready: ".xgb-tree-card, .xgb-score-point, .xgb-result, .xgb-role", mid: 5550, minimum: 8500 },
].map((slide, i) => ({ ...slide, number: String(i + 1).padStart(2, "0") }));

const content = {
  problem: [
    [".traffic-panel.benign .stat-value > span", ["75.3"]],
    [".traffic-panel.hostile .stat-value > span", ["26"]],
  ],
  dataset: [
    [".ds-stat-value span", ["2,099,976", "91", "5"]],
    [".ds-count span", ["371,624", "322,078", "496,641", "362,076", "547,557"]],
  ],
  imbalance: [
    [".im-stat-value > span", ["75.3", "10"]],
    [".im-count span", ["314,095", "31,812", "31,694", "19,029", "13,724", "1,513", "813", "794", "2", "1"]],
  ],
  team: [
    [".team-cards h3", ["Abdul Rahman Nasr", "Ahmed Elfalah", "Amr Elrefaiy", "Amr Elmowafy", "Aya Mosleh"]],
    [".presenter-badge", ["PRESENTER", "PRESENTER", "PRESENTER", "PRESENTER"]],
    [".member-role", ["Introduction & System Architecture", "Dataset & Data Preprocessing", "ML Models & Evaluation", "System Implementation & Live Demo"]],
  ],
  preprocessing: [
    [".pre-hub strong", ["2,099,976 ROWS · 91 SOURCE COLUMNS"]],
    [".pre-steps strong", ["FIX INFINITY", "FILL GAPS", "SELECT & MERGE", "REMOVE COPIES", "FIX CONFLICT", "CLEANED DATA"]],
    [".pre-steps li > span", ["∞ → NaN", "median · mode", "5 CSV · 85 columns", "−15,253 rows", "−1 record", "2,084,722 rows"]],
    [".pre-rows-value", ["2,084,722"]],
    [".pre-math", ["2,099,976 − 15,253 − 1 = 2,084,722"]],
  ],
  features: [
    [".fx-split-head", ["91 SOURCE COLUMNS 84 + 6 + 1"]],
    [".fx-group-heading", ["84 NUMERIC FEATURES · 9 GROUPS"]],
    [".fx-panel-number", ["84", "1"]],
    [".fx-panel-ex-heading strong", ["6"]],
    [".fx-center strong", ["84"]],
    [".fx-panel-excluded li", ["id", "Flow ID", "Src IP", "Dst IP", "Timestamp", "Attempted Category"]],
    [".fx-gpos b", ["3", "14", "14", "6", "4", "8", "8", "16", "11"]],
  ],
  ml: [
    [".ml-b-features span", ["27 classes"]],
    [".ml-b-model small", ["Scaled inputs · balanced weights", "Unscaled · balanced subsamples", "Unscaled · encoded labels"]],
    [".ml-b-split h3", ["80% TRAIN", "20% TEST"]],
    [".ml-b-split strong", ["1,667,777", "416,945"]],
    [".ml-b-dataset > strong", ["2,084,722"]],
    [".ml-b-test-label", ["SAME HELD-OUT TEST SET"]],
    [".ml-take", ["Same Stratified Split. Shared Test Set."]],
  ],
  xgb: [
    [".xgb-class", ["PORTSCAN"]],
    [".xgb-disclaimer", ["Illustrative scores only · not real results or probabilities."]],
    [".xgb-role strong", ["X-IDS Integrated Model"]],
  ],
  rf: [
    [".rf-voting-caption", ["ILLUSTRATIVE VOTE"]],
    [".rf-vote strong", ["BENIGN", "ATTACK", "BENIGN", "ATTACK", "BENIGN"]],
    [".rf-voting-result strong", ["BENIGN"]],
    [".rf-voting-result small", ["3 of 5 votes"]],
    [".rf-demo-note", ["Toy votes; actual RF averages class probabilities."]],
    [".rf-comparison h3", ["Advantages", "Limitations"]],
  ],
};
const teachingSelectors = {
  preprocessing: [".pre-step", ".pre-connector", ".pre-math"],
  features: [".fx-panel", ".fx-policy"],
  ml: [".ml-b-dataset", ".ml-b-split", ".ml-b-model", ".ml-b-eval", ".ml-question"],
  rf: [".rf-vote", ".rf-voting-meter span", ".rf-voting-result", ".rf-question"],
};
const counters = {
  problem: content.problem,
  dataset: content.dataset,
  preprocessing: [content.preprocessing[3]],
  features: content.features.filter(([selector]) => /number|strong|\.fx-gpos b/.test(selector)),
  imbalance: content.imbalance,
  ml: content.ml.filter(([selector]) => selector.endsWith("strong")),
};
const approval = {
  hold: 5000, holdMin: 4600, holdMax: 5450,
  regularMountMin: 8500, regularMountMax: 9650,
  staticMountMin: 4750, staticMountMax: 5450,
};

function installAudit(selectors) {
  const audit = { entries: [], supervision: [], appDecodes: [], network: null, persistent: true, lowestOpacity: 1 };
  window.__deckQA = audit;
  let current, bridge, bridgeRun;
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const alpha = node => node ? Number(getComputedStyle(node).opacity) : 0;
  const imageReady = image => !!image?.complete && image.naturalWidth > 0;
  const round = value => Math.round(value * 10) / 10;
  const assetPath = src => src ? new URL(src, location.href).pathname : "";
  const supervisorImage = src => /\/(lamiaa-menshawy|aml-yasser)[^/]*\.webp$/.test(assetPath(src));
  const nativeDecode = HTMLImageElement.prototype.decode;
  HTMLImageElement.prototype.decode = function (...args) {
    const promise = nativeDecode.apply(this, args);
    if (supervisorImage(this.currentSrc || this.src) && !this.isConnected) {
      const row = { asset: assetPath(this.currentSrc || this.src), start: round(performance.now()) };
      audit.appDecodes.push(row);
      promise.then(() => {
        row.end = round(performance.now());
        row.natural = [this.naturalWidth, this.naturalHeight];
      }, error => {
        row.end = round(performance.now());
        row.error = String(error);
      });
    }
    return promise;
  };
  const bridgeSample = () => {
    const cards = all(".sup-card").map(card => {
      const portrait = card.querySelector(".sup-portrait");
      const image = portrait.querySelector("img");
      const parent = alpha(card) * alpha(card.querySelector(".sup-card-content"));
      const visible = parent * alpha(portrait);
      const readable = Math.min(visible, parent * alpha(card.querySelector("h3")), parent * alpha(card.querySelector(".sup-role")));
      return { asset: assetPath(image?.currentSrc || image?.src), complete: image?.complete ?? false,
        natural: [image?.naturalWidth ?? 0, image?.naturalHeight ?? 0], ready: imageReady(image),
        visible: round(visible * 1000) / 1000, readable: round(readable * 1000) / 1000 };
    });
    return { at: round(performance.now() - bridgeRun.started), cards,
      readable: cards.length === 2 && cards.every(card => card.ready && card.readable >= .97),
      missing: cards.filter(card => card.visible > .1 && !card.ready).length };
  };
  audit.measureBridge = bridgeSample;
  const change = () => {
    const frame = one(".frame");
    if (!frame) return;
    const time = performance.now();
    const id = frame.dataset.slide;
    if (current?.id !== id) {
      current = { id, started: time, motion: frame.dataset.motion, morph: frame.dataset.architectureMorph };
      audit.entries.push(current);
    }
    const mounted = one(".supervision-bridge");
    if (mounted && !bridge) {
      bridgeRun = { started: time, maxUnits: 0, earlyTeamImages: 0, blankFrames: 0, blankPortraitObservations: 0,
        samples: 0, minOpacity: 1, phase: {}, frameSamples: [], blankSamples: [] };
      audit.supervision.push(bridgeRun);
      bridgeRun.mount = bridgeSample();
    }
    if ((mounted || bridge) && id === "team" && bridgeRun.team === undefined) bridgeRun.team = round(time - bridgeRun.started);
    if (!mounted && bridge) bridgeRun.removed = round(time - bridgeRun.started);
    bridge = mounted;
  };
  new MutationObserver(change).observe(document, {
    subtree: true, childList: true, attributes: true,
    attributeFilter: ["data-slide", "data-active", "data-supervision"],
  });
  function frameSample(time) {
    const mesh = one(".network-mesh");
    if (!audit.network && mesh) audit.network = mesh;
    if (audit.network) {
      audit.persistent &&= mesh === audit.network && mesh.isConnected;
      audit.lowestOpacity = Math.min(audit.lowestOpacity, alpha(mesh));
    }
    if (bridge) {
      const sample = bridgeSample();
      const elapsed = sample.at;
      bridgeRun.samples++;
      bridgeRun.minOpacity = Math.min(bridgeRun.minOpacity, alpha(mesh));
      bridgeRun.earlyTeamImages = Math.max(bridgeRun.earlyTeamImages, all(".team-cards .cp-photo").length);
      const units = all(".sup-unit").filter(node => alpha(node) > .15 && node.getBoundingClientRect().width).length;
      bridgeRun.maxUnits = Math.max(bridgeRun.maxUnits, units);
      if (bridgeRun.samples <= 12) bridgeRun.frameSamples.push(sample);
      if (alpha(one(".sup-title")) >= .95) bridgeRun.phase.title ??= elapsed;
      if (sample.cards.every(card => card.ready)) bridgeRun.phase.bothImagesComplete ??= elapsed;
      if (sample.cards.every(card => card.ready && card.visible > .1)) bridgeRun.phase.bothVisible ??= elapsed;
      if (units === 5) bridgeRun.phase.fiveUnits ??= elapsed;
      if (sample.missing) {
        bridgeRun.blankFrames++;
        bridgeRun.blankPortraitObservations += sample.missing;
        bridgeRun.firstBlankFrame ??= elapsed;
        bridgeRun.lastBlankFrame = elapsed;
        bridgeRun.blankSamples.push(sample);
      }
      if (sample.readable) {
        bridgeRun.firstReadable ??= elapsed;
        bridgeRun.lastReadable = elapsed;
      }
      if (bridgeRun.firstReadable !== undefined && !sample.readable) bridgeRun.readableEnded ??= elapsed;
    }
    if (current && selectors[current.id] && !current.samplingFinished) {
      const elapsed = round(time - current.started);
      if (elapsed > 15000) current.samplingFinished = true;
      const canvas = one('.slide[data-active="true"]');
      if (canvas) {
        current.marks ??= {};
        for (const selector of selectors[current.id]) {
          const elements = [...canvas.querySelectorAll(selector)];
          const times = current.marks[selector] ??= elements.map(() => null);
          elements.forEach((node, i) => {
            if (times[i] === null && alpha(node) > .95) times[i] = elapsed;
          });
        }
        if (current.id === "preprocessing") {
          current.counts ??= [];
          const value = Number(canvas.querySelector(".pre-rows-value span")?.textContent.replaceAll(",", ""));
          if (Number.isFinite(value) && value !== current.counts.at(-1)?.value) current.counts.push({ value, elapsed });
        }
      }
    }
    requestAnimationFrame(frameSample);
  }
  requestAnimationFrame(frameSample);
}

function readLayout(canvas, ready) {
  const box = node => {
    const { left, top, right, bottom, width, height } = node.getBoundingClientRect();
    return { left, top, right, bottom, width, height };
  };
  const label = node => node?.id ? "#" + node.id : node?.getAttribute("class") || node?.tagName;
  const rect = ({ left, top, right, bottom }) => ({ left, top, right, bottom });
  const frame = canvas.closest(".frame");
  const frameBox = box(frame);
  const footer = canvas.querySelector("footer");
  const footerBox = footer ? box(footer) : null;
  const visible = node => {
    let opacity = 1;
    for (let item = node; item && item !== frame.parentElement; item = item.parentElement) {
      const style = getComputedStyle(item);
      if (item.matches('.sr-only, [class$="-sr-only"], [class*="-sr-only "], script, style') ||
          style.display === "none" || style.visibility !== "visible") return false;
      opacity *= Number(style.opacity);
      if (opacity < .12) return false;
    }
    return true;
  };
  const scroll = node => ({ x: node.scrollWidth - node.clientWidth, y: node.scrollHeight - node.clientHeight });
  const clipping = (node, line) => {
    const clipped = [];
    for (let outer = node; outer && outer !== frame; outer = outer.parentElement) {
      const style = getComputedStyle(outer);
      if (!/(hidden|clip|auto|scroll)/.test(style.overflowX + style.overflowY) || outer instanceof SVGElement) continue;
      const bounds = box(outer);
      if (style.overflowX !== "visible" && (line.left < bounds.left - 2 || line.right > bounds.right + 2) ||
          style.overflowY !== "visible" && (line.top < bounds.top - 2 || line.bottom > bounds.bottom + 2)) {
        clipped.push({ container: label(outer), bounds: rect(bounds) });
      }
    }
    return clipped;
  };
  const range = document.createRange();
  const text = [];
  const walker = document.createTreeWalker(canvas, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const value = node.textContent.trim();
    const element = node.parentElement;
    if (!value || !visible(element)) continue;
    if (element instanceof SVGElement && !element.closest("text")) continue;
    range.selectNodeContents(node);
    for (const bounds of range.getClientRects()) {
      if (!bounds.width || !bounds.height) continue;
      const inFooter = !!element.closest("footer");
      const owner = element.closest("h1,h2,h3,p,li,button,time,div,text");
      const outside = bounds.left < frameBox.left - 2 || bounds.right > frameBox.right + 2 ||
        bounds.top < frameBox.top - 2 || bounds.bottom > frameBox.bottom + 2;
      const byFooter = !inFooter && footerBox && bounds.bottom > footerBox.top + 2 && bounds.top < footerBox.bottom &&
        bounds.left < footerBox.right && bounds.right > footerBox.left;
      text.push({ name: label(element), owner: label(owner), type: element instanceof SVGElement ? "svg" : "html",
        text: value, ...rect(bounds), fontPx: Number.parseFloat(getComputedStyle(element).fontSize),
        inFooter, outside, byFooter: Boolean(byFooter), clippedBy: clipping(element, bounds) });
    }
  }
  const media = [...canvas.querySelectorAll("svg, img")].map(node => ({
    name: label(node), role: node.getAttribute("role"), visible: visible(node), ...box(node),
    ...(node instanceof HTMLImageElement ? { src: node.currentSrc, complete: node.complete, naturalWidth: node.naturalWidth } : {}),
  }));
  const regions = [...canvas.querySelectorAll(ready + ", .deck-title, .slide-figure, footer")].map(node => ({
    name: label(node), visible: visible(node), svg: node instanceof SVGElement, ...box(node), scroll: scroll(node),
  }));
  const collisions = [];
  for (const [i, a] of text.entries()) {
    if (a.inFooter) continue;
    for (const b of text.slice(i + 1)) {
      if (b.inFooter || a.text === b.text || a.owner === b.owner) continue;
      const overlapX = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const overlapY = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (overlapX >= 3 && overlapY >= 3) {
        collisions.push({ a: a.text, b: b.text, overlapX, overlapY });
      }
    }
  }
  const inset = (outer, inner) => Math.min(inner.left - outer.left, inner.top - outer.top,
    outer.right - inner.right, outer.bottom - inner.bottom);
  const clearance = (items, measure) => items.map(item => ({
    name: item.text || item.name, px: measure(item),
  })).sort((a, b) => a.px - b.px)[0] ?? null;
  const slideText = text.filter(line => !line.inFooter);
  const footerText = footerBox ? slideText.filter(line => line.left < footerBox.right && line.right > footerBox.left) : [];
  const contentRegions = regions.filter(region => region.visible && !region.svg &&
    !/^(deck-bar|pre-connector)$/.test(region.name) && region.width > 0 && region.height > 0);
  const role = canvas.querySelector(".xgb-role");
  return { frame: frameBox, canvas: box(canvas), footer: footerBox, viewport: [innerWidth, innerHeight],
    documentScroll: [document.scrollingElement.scrollWidth - innerWidth, document.scrollingElement.scrollHeight - innerHeight],
    fontStatus: document.fonts.status, regions, media, text, collisions,
    clearance: {
      frameText: clearance(text, line => inset(frameBox, line)),
      frameRegions: clearance(contentRegions, region => inset(frameBox, region)),
      footerText: footerBox && clearance(footerText, line => footerBox.top - line.bottom),
      footerRegions: footerBox && clearance(contentRegions, region => footerBox.top - region.bottom),
      footerXgbRole: footerBox && role ? footerBox.top - box(role).bottom : null,
    },
    actionableText: text.filter(line => line.outside || line.byFooter || line.clippedBy.length) };
}

const normalized = value => value.replace(/\s+/g, " ").trim();
const entered = (page, id) => page.locator(`.frame[data-slide="${id}"]`).waitFor();
const idle = page => page.locator('.frame[data-supervision="idle"]').waitFor();
const currentState = page => page.locator(".frame").evaluate(node => ({ ...node.dataset }));
const activeEntry = page => page.evaluate(() => window.__deckQA.entries.at(-1));
const sinceEntry = page => page.evaluate(() => Math.round(performance.now() - window.__deckQA.entries.at(-1).started));

async function waitAt(page, duration) {
  await page.waitForFunction(ms => performance.now() - window.__deckQA.entries.at(-1).started >= ms, duration);
}

async function capture(page, tag) {
  const beforeMs = await sinceEntry(page);
  const file = tag + ".png";
  await page.screenshot({ path: join(output, file), animations: "allow" });
  return { file, beforeMs, afterMs: await sinceEntry(page) };
}

async function waitSettled(page, spec, reduced) {
  if (spec.id === "opening") {
    await page.locator('.frame[data-opening-state="complete"]').waitFor();
    return;
  }
  if (spec.id === "team") {
    await idle(page);
    await page.waitForFunction(() => {
      const members = [...document.querySelectorAll('.team-cards .cyber-portrait[data-complete="true"]')];
      return members.length === 5 && members.every(node => {
        const photo = node.querySelector(".cp-photo");
        return photo?.complete && photo.naturalWidth > 0;
      });
    });
  }
  await waitAt(page, reduced ? 150 : spec.minimum ?? 800);
  await page.waitForFunction(({ id, reducedMotion }) => {
    const frame = document.querySelector(".frame");
    const canvas = frame.querySelector('.slide[data-active="true"]');
    if (frame.dataset.slide !== id || frame.dataset.motion === "transition" || !canvas) return false;
    const css = getComputedStyle(canvas);
    if (Number(css.opacity) < .995 || css.transform !== "none" && !new DOMMatrixReadOnly(css.transform).isIdentity) return false;
    if (reducedMotion) return true;
    return canvas.getAnimations({ subtree: true }).every(animation => {
      const timing = animation.effect?.getComputedTiming();
      return !timing || !Number.isFinite(timing.endTime) || animation.playState === "finished" || animation.playState === "idle";
    });
  }, { id: spec.id, reducedMotion: reduced }, { timeout: 15000 });
}

async function waitCounters(page, spec) {
  const expected = counters[spec.id];
  if (!expected) return null;
  const beforeMs = await sinceEntry(page);
  await page.waitForFunction(rows => rows.every(([selector, values]) => {
    const nodes = [...document.querySelector('.slide[data-active="true"]').querySelectorAll(selector)];
    return nodes.length === values.length && nodes.every((node, i) => node.textContent.trim() === values[i]);
  }), expected);
  return { beforeMs, settledMs: await sinceEntry(page), expected: Object.fromEntries(expected) };
}

async function checkContent(page, spec, reduced, actual) {
  const canvas = page.locator(active);
  actual.heading = normalized(await canvas.locator(spec.id === "opening" ? "h1" : "h2").first().innerText());
  assert.equal(actual.heading, spec.heading, "active slide heading");
  if (spec.id !== "opening") {
    actual.footer = normalized(await canvas.locator("time").innerText());
    assert.equal(actual.footer, spec.number + " / 24", "deck number");
  }
  actual.ready = await canvas.locator(spec.ready).evaluateAll(nodes => nodes.map(node => {
    const style = getComputedStyle(node);
    const bounds = node.getBoundingClientRect();
    return { name: node.getAttribute("class") || node.tagName, opacity: +style.opacity, display: style.display,
      width: bounds.width, height: bounds.height, dash: style.strokeDashoffset };
  }));
  assert.ok(actual.ready.length && actual.ready.every(node => node.display === "none" || node.opacity > .95),
    "key final elements visible " + JSON.stringify(actual.ready.filter(node => node.display !== "none" && node.opacity <= .95)));
  for (const [selector, expected] of content[spec.id] ?? []) {
    actual[selector] = (await canvas.locator(selector).allInnerTexts()).map(normalized);
    assert.deepEqual(actual[selector], expected, selector);
  }
  if (spec.id === "team") {
    actual.memberPortraits = await canvas.locator(".cp-photo").evaluateAll(images => images.map(image => ({
      src: image.currentSrc, ready: image.complete && image.naturalWidth > 0,
    })));
    assert.equal(actual.memberPortraits.length, 5);
    assert.ok(actual.memberPortraits.every(image => image.ready && !image.src.startsWith("data:")));
  }
  if (spec.id === "intro") {
    actual.scan = await page.locator(".traffic-stage .ml-scan").evaluate(node => +getComputedStyle(node).opacity);
    assert.ok(actual.scan < .05, "scan is clear in the final frame");
  }
  if (spec.id === "architecture") {
    actual.paths = await canvas.locator(".arch-wire").evaluateAll(nodes => nodes.map(node => ({
      opacity: +getComputedStyle(node).opacity, dash: parseFloat(getComputedStyle(node).strokeDashoffset),
    })));
    assert.deepEqual(actual.paths, Array.from({ length: 8 }, () => ({ opacity: 1, dash: 0 })), "eight fully drawn architecture paths");
  }
  if (spec.id === "xgb") {
    actual.scores = await canvas.locator(".xgb-score-point text").allTextContents();
    assert.deepEqual(actual.scores, ["−1.0", "−0.2", "+0.4", "+1.0"]);
    actual.center = await canvas.evaluate(node => {
      const center = element => {
        const box = element.getBoundingClientRect();
        return (box.left + box.right) / 2;
      };
      const frame = node.closest(".frame");
      const frameCenter = center(frame);
      return { railOffset: center(node.querySelector(".xgb-rail-back")) - frameCenter,
        detectedOffset: center(node.querySelector(".xgb-result")) - frameCenter,
        expectedRailOffset: frame.getBoundingClientRect().width * .015 };
    });
    assert.ok(Math.abs(actual.center.railOffset - actual.center.expectedRailOffset) <= 1 &&
      Math.abs(actual.center.detectedOffset) <= 1, "S14 retains the approved assembly shift and centered class result");
  }
  if (spec.id === "preprocessing") {
    assert.equal(actual.ready.filter(node => node.name === "pre-connector").length, 5, "five final preprocessing connections");
  }
  if (spec.id === "features") {
    actual.ring = await canvas.locator(".fx-seg").evaluateAll(nodes => nodes.map(node => parseFloat(getComputedStyle(node).strokeDashoffset)));
    assert.deepEqual(actual.ring, Array(9).fill(0), "nine fully drawn feature segments");
  }
  if (spec.id === "ml") {
    actual.wires = await canvas.locator(".ml-b-wire").evaluateAll(nodes => nodes.map(node => ({
      kind: node.dataset.kind, d: node.getAttribute("d"), opacity: Number(getComputedStyle(node).opacity),
    })));
    assert.equal(actual.wires.filter(node => node.kind === "test").length, 2);
    assert.equal(actual.wires.find(node => node.d === "M625 590H1242V506")?.kind, "test", "testing trunk");
  }
  if (spec.id === "rf") {
    actual.voteMeter = await canvas.locator(".rf-voting-meter span").evaluateAll(nodes => nodes.map(node => +getComputedStyle(node).opacity));
    assert.deepEqual(actual.voteMeter, Array(5).fill(1), "all five votes displayed");
    assert.match(await canvas.locator(".rf-demo-note").getAttribute("aria-label"), /not actual X-IDS predictions/);
  }
  if (teachingSelectors[spec.id]) {
    actual.teaching = await activeEntry(page);
    if (!reduced) {
      const { marks, counts } = actual.teaching;
      const ordered = values => values?.length && values.every((value, i) => Number.isFinite(value) && (!i || value >= values[i - 1]));
      for (const selector of teachingSelectors[spec.id]) assert.ok(ordered(marks[selector]), selector + " reveal timing");
      if (spec.id === "preprocessing") {
        assert.equal(counts[0]?.value, 2099976);
        assert.equal(counts.at(-2)?.value, 2084723);
        assert.equal(counts.at(-1)?.value, 2084722);
        assert.ok(counts.length > 8 && counts.every(({ value }, i) => !i || value <= counts[i - 1].value));
      }
      if (spec.id === "rf") {
        assert.ok(marks[".rf-voting-result"][0] >= marks[".rf-voting-meter span"].at(-1), "vote meter completes before result");
      }
    }
  }
}

async function captureBridge(page, tag) {
  const sample = () => page.evaluate(() => window.__deckQA.measureBridge());
  const before = await sample();
  const file = tag + ".png";
  await page.screenshot({ path: join(output, file), animations: "allow" });
  return { file, before, after: await sample() };
}

async function recordBridge(page, profile, tag) {
  const index = await page.evaluate(() => window.__deckQA.supervision.length);
  const prefix = profile.name + "-s01-supervision-" + tag;
  await page.keyboard.press("ArrowRight");
  const overlay = page.locator(".supervision-bridge");
  await page.waitForFunction(i => window.__deckQA.supervision[i]?.mount, index, { polling: "raf" });
  const earliest = await captureBridge(page, prefix + "-earliest-diagnostic");
  await page.keyboard.press("ArrowRight");
  assert.equal((await currentState(page)).slide, "opening", "navigation locks through supervision");
  await page.waitForFunction(i => window.__deckQA.supervision[i]?.firstReadable !== undefined, index);
  const decodeGate = await overlay.locator(".sup-portrait img").evaluateAll(async (images, i) => {
    const start = performance.now();
    const gate = await Promise.all(images.map(async image => {
      try {
        await image.decode();
        return { path: new URL(image.currentSrc).pathname, finished: performance.now(), width: image.naturalWidth, height: image.naturalHeight };
      } catch (error) {
        return { path: image.currentSrc ? new URL(image.currentSrc).pathname : "", error: String(error) };
      }
    }));
    // Let the compositor receive the decoded surfaces before the readable evidence.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const mount = window.__deckQA.supervision[i].started;
    return { startMs: start - mount, gates: gate.map(({ finished, ...item }) => ({ ...item, finishedMs: finished - mount })),
      afterTwoFrames: performance.now() - mount, sample: window.__deckQA.measureBridge() };
  }, index);
  const cards = await overlay.locator(".sup-card").evaluateAll(nodes => nodes.map(node => {
    const rect = element => {
      const { left, right, top, bottom } = element.getBoundingClientRect();
      return { left, right, top, bottom };
    };
    const img = node.querySelector("img");
    const name = node.querySelector("h3");
    const role = node.querySelector(".sup-role");
    return {
      name: name.textContent, role: role.textContent, asset: new URL(img.currentSrc).pathname, natural: [img.naturalWidth, img.naturalHeight],
      objectFit: getComputedStyle(img).objectFit, objectPosition: getComputedStyle(img).objectPosition,
      frame: rect(node.closest(".frame")), title: rect(node.closest(".supervision-bridge").querySelector(".sup-title")),
      card: rect(node), image: rect(img), nameBox: rect(name), roleBox: rect(role),
    };
  }));
  const readableReady = decodeGate.gates.length === 2 && decodeGate.gates.every(gate => gate.width > 0 && !gate.error) && decodeGate.sample.readable;
  const readableCapture = readableReady ? await captureBridge(page, prefix + "-decoded-readable") : null;
  await overlay.waitFor({ state: "detached" });
  await entered(page, "team");
  const run = await page.evaluate(i => {
    const { network, persistent, supervision, appDecodes } = window.__deckQA;
    const record = supervision[i];
    const resources = performance.getEntriesByType("resource")
      .map(entry => ({ entry, path: new URL(entry.name).pathname }))
      .filter(({ path }) => /\/(lamiaa-menshawy|aml-yasser)[^/]*\.webp$/.test(path))
      .map(({ entry, path }) => ({ asset: path, startMs: entry.startTime - record.started,
        requestMs: entry.requestStart ? entry.requestStart - record.started : null, responseEndMs: entry.responseEnd - record.started,
        status: entry.responseStatus ?? null, transferBytes: entry.transferSize,
        decodedBytes: entry.decodedBodySize, initiator: entry.initiatorType }));
    return { ...record, resources, appDecodes: appDecodes.map(({ start, end, ...decode }) => ({
      ...decode, startMs: start - record.started, endMs: end - record.started,
    })), persistent: Boolean(network && persistent) };
  }, index);
  const holdMs = (run.readableEnded ?? run.removed) - run.firstReadable;
  const details = { ...run, tag, cards, earliest, decodeGate, readableCapture, holdMs };
  profile.supervision.push(details);
  assert.deepEqual(cards.map(card => card.name), ["Dr. Lamiaa Menshawy", "Eng. Aml Yasser"]);
  assert.deepEqual(cards.map(card => card.role), ["Project Supervisor", "Teaching Assistant"]);
  assert.deepEqual(cards.map(card => card.natural), [[1064, 1600], [1194, 1585]]);
  assert.ok(run.appDecodes.length === 2 && run.appDecodes.every(decode => !decode.error && decode.startMs <= 0 &&
    Number.isFinite(decode.endMs)), "two application-issued preloads decoded");
  assert.ok(run.resources.length >= 2 && cards.every(card => run.resources.some(resource =>
    resource.asset === card.asset && resource.startMs <= 0 && resource.responseEndMs <= run.phase.bothVisible)),
  "both portrait transfers finished before they became visible");
  assert.ok(readableCapture?.before.readable && readableCapture?.after.readable, "decoded readable evidence remained visible throughout acquisition");
  assert.ok(cards.every(card => card.card.bottom <= card.frame.bottom && card.card.top > card.title.bottom &&
    card.image.bottom < card.nameBox.top && card.nameBox.bottom < card.roleBox.top && card.roleBox.bottom <= card.card.bottom),
  "supervision card layout");
  assert.ok(run.persistent && run.minOpacity > 0 && run.earlyTeamImages === 0, "continuous network and no early team portraits");
  if (run.blankFrames) {
    assert.ok(tag === "replay" && run.blankFrames === 1 && run.firstReadable <= 35,
      "portrait readiness beyond a single replay mount sample: " + JSON.stringify({
        frames: run.blankFrames, earliest: run.firstBlankFrame, latest: run.lastBlankFrame, firstReadable: run.firstReadable,
      }));
  }
  assert.equal(run.blankFrames, 0, "no visible missing portrait samples on entry or replay");
  const reduced = profile.motion === "reduce";
  if (reduced && tag === "replay") assert.ok(run.firstReadable <= 35, "reduced replay portrait readiness <=35ms: " + run.firstReadable);
  assert.ok(holdMs >= approval.holdMin && holdMs <= approval.holdMax, "supervision readable hold near five seconds: " + holdMs);
  assert.ok(run.team >= 0 && run.team <= run.removed + 30, "team handoff precedes overlay removal");
  if (reduced) {
    assert.ok(run.firstReadable < 150 && run.maxUnits === 0 &&
      run.removed >= approval.staticMountMin && run.removed <= approval.staticMountMax, "static reduced-motion bridge");
  } else {
    assert.ok(run.maxUnits === 5 && run.removed >= approval.regularMountMin && run.removed <= approval.regularMountMax,
      "animated bridge with five handoff units");
    assert.ok(run.firstReadable > 2200 && run.firstReadable < 2900 && run.removed - run.readableEnded > 1150 &&
      run.removed - run.readableEnded < 1950, "animated entry and handoff timing");
  }
}

async function measureViewport(page) {
  return page.evaluate(async () => {
    const frame = document.querySelector(".frame");
    const dimensions = () => {
      const box = frame.getBoundingClientRect();
      return { window: [innerWidth, innerHeight], document: [document.documentElement.clientWidth, document.documentElement.clientHeight],
        visual: [visualViewport.width, visualViewport.height, visualViewport.scale], screen: [screen.width, screen.height],
        frame: [box.x, box.y, box.width, box.height], devicePixelRatio,
        finePointer: matchMedia("(pointer: fine)").matches, coarsePointer: matchMedia("(pointer: coarse)").matches,
        enabled: document.fullscreenEnabled, element: document.fullscreenElement?.className ?? null, actual: !!document.fullscreenElement,
        scroll: [document.scrollingElement.scrollWidth - innerWidth, document.scrollingElement.scrollHeight - innerHeight],
        notice: document.querySelector(".notice")?.textContent };
    };
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return dimensions();
  });
}

async function fullscreen(page, profile) {
  const before = await measureViewport(page);
  assert.ok(!before.actual, "test begins outside fullscreen");
  await page.keyboard.press("f");
  await page.waitForFunction(() => document.fullscreenElement || document.querySelector(".notice"), null, { timeout: 3000 }).catch(() => {});
  const during = await measureViewport(page);
  profile.fullscreen = { before, during, hotkey: "F", status: during.actual ? "entered" : "blocked" };
  if (!during.actual) {
    profile.fullscreen.reason = during.notice ?? "Chromium did not enter fullscreen within 3000 ms";
    throw new Error(profile.fullscreen.reason);
  }
  const match = (a, b) => a.every((dimension, i) => Math.abs(dimension - b[i]) <= 1);
  assert.equal(during.element, "screen", "the presentation screen entered fullscreen");
  assert.ok(during.window.every(dimension => dimension > 0) && match(during.window, during.document) &&
    match(during.window, during.visual.slice(0, 2)) && during.scroll.every(delta => delta <= 1), "fullscreen viewport matches document and visual bounds");
  const [left, top, width, height] = during.frame;
  assert.ok(width > 0 && height > 0 && left >= -.5 && top >= -.5 &&
    left + width <= during.window[0] + .5 && top + height <= during.window[1] + .5, "entire deck is contained by the actual fullscreen viewport");
  const layout = await page.locator(active).evaluate(readLayout, slides.at(-1).ready);
  profile.fullscreen.layout = { clearance: layout.clearance, issues: layout.actionableText, collisions: layout.collisions };
  profile.fullscreen.capture = await capture(page, profile.name + "-s14-fullscreen");
  await page.keyboard.press("f");
  await page.waitForFunction(() => !document.fullscreenElement);
  profile.fullscreen.after = await measureViewport(page);
  assert.deepEqual(profile.fullscreen.after.window, before.window, "F exits fullscreen and restores the configured viewport");
  profile.fullscreen.status = "F entered and exited; actual viewport measured";
}

async function checkModeToggle(page, profile) {
  const opposite = profile.mode === "projector" ? "cinematic" : "projector";
  const activeCanvas = await page.locator(active).elementHandle();
  const tested = [];
  for (const mode of [opposite, profile.mode]) {
    await page.keyboard.press("p");
    await page.locator(`.frame[data-display-mode="${mode}"]`).waitFor();
    const status = await page.locator(".display-mode-status").innerText();
    const sameCanvas = await page.evaluate(node => node === document.querySelector('.slide[data-active="true"]'), activeCanvas);
    tested.push({ mode, status, sameCanvas });
    assert.equal(status.toLowerCase(), mode + " mode");
    assert.ok(sameCanvas && (await currentState(page)).slide === "xgb", "P changed display mode without resetting the slide");
  }
  profile.modeToggle = tested;
}

async function navigation(page, profile, reduced) {
  const check = async (trigger, target) => {
    await trigger();
    await entered(page, target);
    profile.navigation.push({ target, ...(await activeEntry(page)) });
  };
  const next = page.locator(active).getByRole("button", { name: "Next slide" });
  assert.ok(await next.isDisabled(), "last implemented slide disables Next");
  await page.keyboard.press("ArrowRight");
  assert.equal((await currentState(page)).slide, "xgb");
  try {
    await fullscreen(page, profile);
  } catch (error) {
    profile.failures.push({ step: "F fullscreen", error: error.message, blocked: profile.fullscreen?.status === "blocked" });
    await page.evaluate(() => document.fullscreenElement && document.exitFullscreen()).catch(() => {});
  }
  await checkModeToggle(page, profile);
  await check(() => page.locator(active).getByRole("button", { name: "Previous slide" }).click(), "rf");
  await check(() => page.keyboard.press("End"), "xgb");
  const replayOpacity = await page.locator(active).locator(".xgb-result").evaluate(node => +getComputedStyle(node).opacity);
  profile.navigation.push({ target: "xgb replay state", opacity: replayOpacity });
  assert.ok(reduced ? replayOpacity > .95 : replayOpacity < .2, "reentry resets normal animation and preserves reduced final state");
  await check(() => page.keyboard.press("Home"), "opening");
  assert.equal((await currentState(page)).openingState, "complete", "Home restores the completed opening");
  await page.locator('.frame[data-motion="ambient"]').waitFor();
  await waitAt(page, 175);
  await recordBridge(page, profile, "replay");
  await waitSettled(page, slides[1], reduced);
  await check(() => page.keyboard.press("ArrowRight"), "intro");
  await check(() => page.keyboard.press("ArrowLeft"), "team");
  const network = await page.evaluate(() => {
    const { network, persistent, lowestOpacity } = window.__deckQA;
    return { persistent: network?.isConnected && persistent, lowestOpacity };
  });
  profile.network = network;
  assert.ok(network.persistent && network.lowestOpacity > 0, "shared network remains mounted and visible");
}

async function runProfile(browser, [name, width, height, mode, motion]) {
  const profile = { name, width, height, mode, motion, slides: [], supervision: [], navigation: [], errors: [], failures: [] };
  report.profiles.push(profile);
  const reduced = motion === "reduce";
  const page = await browser.newPage({ viewport: { width, height }, screen: { width, height },
    reducedMotion: motion, hasTouch: false, deviceScaleFactor: 1 });
  page.setDefaultTimeout(17000);
  page.on("pageerror", error => profile.errors.push({ type: "pageerror", error: String(error) }));
  page.on("console", message => {
    if (message.type() === "error") profile.errors.push({ type: "console", error: message.text() });
  });
  page.on("requestfailed", request => profile.errors.push({ type: "requestfailed", url: request.url(), error: request.failure()?.errorText }));
  page.on("response", response => {
    if (response.status() >= 400) profile.errors.push({ type: "response", url: response.url(), status: response.status() });
  });
  await page.addInitScript(installAudit, teachingSelectors);
  try {
    const url = new URL(baseUrl);
    url.searchParams.set("mode", mode);
    await page.goto(url.href, { waitUntil: "load" });
    await page.locator(`.frame[data-opening-state="waiting"][data-display-mode="${mode}"]`).waitFor();
    await page.evaluate(() => document.fonts.ready.then(() => null));
    profile.initialViewport = await measureViewport(page);
    assert.deepEqual(profile.initialViewport.window, [width, height]);
    assert.ok(profile.initialViewport.finePointer && !profile.initialViewport.coarsePointer, "desktop fine-pointer media query");
    await page.keyboard.press("ArrowRight");
    if (!reduced) {
      await page.locator('.frame[data-opening-state="playing"]').waitFor();
      await page.keyboard.press("ArrowRight");
      assert.equal((await currentState(page)).slide, "opening", "opening playback gates navigation");
    }
    for (const [i, spec] of slides.entries()) {
      if (i > 0) {
        await idle(page);
        if (i === 1) {
          try {
            await recordBridge(page, profile, "entry");
          } catch (error) {
            profile.failures.push({ step: "supervision entry", error: error.message });
          }
        } else {
          await page.keyboard.press("ArrowRight");
        }
        await entered(page, spec.id);
      }
      const row = { number: spec.number, id: spec.id, entry: await activeEntry(page), content: {}, failures: [] };
      profile.slides.push(row);
      if (spec.mid && !reduced) {
        await waitAt(page, spec.mid);
        if (spec.id === "intro") {
          row.midScanVisible = await page.waitForFunction(() => {
            const scan = document.querySelector(".traffic-stage .ml-scan");
            return scan && +getComputedStyle(scan).opacity > .5;
          }, null, { timeout: 4500 }).then(() => true, () => false);
        }
        row.mid = await capture(page, name + "-s" + spec.number + "-mid");
      }
      if (spec.mid && reduced) row.mid = { status: "static final state; no intermediate motion" };
      try {
        await waitSettled(page, spec, reduced);
        row.counterWait = await waitCounters(page, spec);
        row.settled = true;
      } catch (error) {
        row.settled = false;
        row.failures.push({ step: "settled", error: error.message });
      }
      row[row.settled ? "final" : "unsettled"] = await capture(page, name + "-s" + spec.number + (row.settled ? "-final" : "-unsettled"));
      row.layout = await page.locator(active).evaluate(readLayout, spec.ready);
      try {
        await checkContent(page, spec, reduced, row.content);
        assert.ok(row.layout.documentScroll.every(offset => offset <= 1), "document does not scroll");
        assert.ok(row.layout.text.length && row.layout.regions.some(region => region.visible), "slide contains painted text and key content");
        assert.deepEqual(row.layout.actionableText, [], "painted text clipping or footer crossing");
        assert.deepEqual(row.layout.collisions, [], "text overlap");
      } catch (error) {
        row.failures.push({ step: "content", error: error.message });
      }
      if (row.layout.actionableText.length || row.layout.collisions.length) {
        row.review = { textClippingOrFooter: row.layout.actionableText.length, textOverlapCandidates: row.layout.collisions.length };
      }
      console.log(`${name} S${spec.number} ${row.failures.length ? "CHECK" : "captured"}`,
        JSON.stringify({ elapsed: row.final?.beforeMs ?? row.unsettled?.beforeMs, review: row.review, failures: row.failures }));
    }
    try {
      await navigation(page, profile, reduced);
    } catch (error) {
      profile.failures.push({ step: "navigation/replay", error: error.message });
    }
  } catch (error) {
    profile.failures.push({ step: "profile", error: error.message });
    await page.screenshot({ path: join(output, name + "-failure.png") }).catch(() => {});
  } finally {
    profile.pass = profile.slides.length === 14 && profile.slides.every(row => !row.failures.length) &&
      !profile.failures.length && !profile.errors.length;
    await page.close();
    await writeFile(join(output, "report.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify({
      profile: name, pass: profile.pass, finalCaptures: profile.slides.filter(row => row.final).length,
      supervisionHoldsMs: profile.supervision.map(row => row.holdMs), fullscreen: profile.fullscreen?.status,
      failures: profile.failures, errors: profile.errors,
    }));
  }
}

const configs = profiles.filter(([name]) => !selected || selected.includes(name));
assert.ok(configs.length, "E4B_PROFILE must name at least one profile");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath });
const report = {
  baseUrl, sourceSha: process.env.E4B_SOURCE_SHA || null, browser: browser.version(), platform: process.platform,
  createdAt: new Date().toISOString(), supervisionTiming: approval,
  notes: [
    "Desktop fine-pointer Chromium emulation only. Room projector performance, display scaling, physical laptop/GPU and mobile interaction were outside this runner.",
    "Screenshots use the real browser clock. Mid captures show timed samples; the report records bounds around screenshot acquisition.",
    "Signed clearance values are in CSS pixels. Text rectangles, media geometry and CSS clipping require visual review of reported findings; decorative SVG and container-only box geometry are diagnostic.",
    "Earliest supervision images are diagnostic snapshots bracketed with state samples. rAF observes readiness before paint; screenshots do not prove an exact first-paint timestamp.",
    "Readable supervision images require two successful DOM portrait decodes, visible readiness in the samples before and after the PNG, and two intervening animation frames. Entry and replay require zero visible missing-image samples; reduced-motion replay also retains the 35 ms readiness gate.",
    "Reduced motion profiles show static final states. They have no animated intermediate frame.",
  ],
  profiles: [],
};
try {
  for (const config of configs) await runProfile(browser, config);
} finally {
  await browser.close();
}
if (report.profiles.some(profile => !profile.pass)) process.exitCode = 1;
