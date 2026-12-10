import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { PNG } from "pngjs";

const SOURCE = "44ee44adc49283b0a08ef391847aa2bd1d967f83";
const [target = "https://ahmed77khaled.github.io/arena-2-draft-preview/", output = "evidence"] = process.argv.slice(2);
const profiles = [
  { name: "projector-reduced", width: 1440, height: 810, mode: "projector", reducedMotion: "reduce" },
  { name: "cinematic-reduced", width: 1280, height: 720, mode: "cinematic", reducedMotion: "reduce" },
  { name: "projector-normal", width: 1440, height: 810, mode: "projector", reducedMotion: "no-preference" },
  { name: "cinematic-normal", width: 1280, height: 720, mode: "cinematic", reducedMotion: "no-preference" },
].filter((value) => !process.env.S17_PROFILE || value.name === process.env.S17_PROFILE);
const active = '.importance-canvas[data-active="true"]';
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const round = (value) => Number.isFinite(value) ? Math.round(value * 10) / 10 : null;
const activationWindow = 1600;
const normalWindow = 6500;

assert.ok(profiles.length, "known browser profile");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.S17_CHROMIUM || undefined });

function glyphs(reference, boxes) {
  return Object.entries(boxes).map(([name, rect]) => {
    const samples = [];
    for (let y = Math.max(0, Math.floor(rect.top)); y < Math.min(reference.height, Math.ceil(rect.bottom)); y++) {
      for (let x = Math.max(0, Math.floor(rect.left)); x < Math.min(reference.width, Math.ceil(rect.right)); x++) {
        const offset = (y * reference.width + x) * 4;
        const [r, g, b] = reference.data.subarray(offset, offset + 3);
        if (.213 * r + .715 * g + .072 * b >= 165 && Math.min(r, g, b) >= 85) samples.push(offset);
      }
    }
    assert.ok(samples.length >= 35, "high-contrast reference pixels for " + name);
    return { name, samples };
  });
}

function match(buffer, reference, masks) {
  const frame = PNG.sync.read(buffer, { checkCRC: true });
  assert.deepEqual([frame.width, frame.height], [reference.width, reference.height], "screencast uses device pixels without scaling");
  const parts = Object.fromEntries(masks.map(({ name, samples }) => {
    let bright = 0, near = 0;
    for (const i of samples) {
      const r = frame.data[i], g = frame.data[i + 1], b = frame.data[i + 2];
      const R = reference.data[i], G = reference.data[i + 1], B = reference.data[i + 2];
      if (.213 * r + .715 * g + .072 * b >= .52 * (.213 * R + .715 * G + .072 * B)) bright++;
      if (Math.max(Math.abs(r - R), Math.abs(g - G), Math.abs(b - B)) <= 35) near++;
    }
    return [name, { bright: bright / samples.length, near: near / samples.length }];
  }));
  const values = Object.values(parts);
  return {
    maxBright: Math.max(...values.map((x) => x.bright)),
    minNear: Math.min(...values.map((x) => x.near)),
    parts,
  };
}

async function measure(page, profile, name, key, mesh) {
  const prefix = profile.name + "-" + name;
  const client = await page.context().newCDPSession(page);
  const frames = [];
  const onFrame = (event) => {
    void client.send("Page.screencastFrameAck", { sessionId: event.sessionId }).catch(() => {});
    if (Number.isFinite(event.metadata.timestamp)) {
      frames.push({ time: event.metadata.timestamp * 1000, source: "compositor", png: Buffer.from(event.data, "base64") });
    }
  };
  client.on("Page.screencastFrame", onFrame);
  await page.evaluate(() => {
    const pane = document.querySelector(".importance-canvas");
    const frame = document.querySelector(".frame");
    const title = pane.querySelector(".deck-title");
    const stages = [...pane.querySelectorAll(".fi-stage")];
    const now = () => performance.timeOrigin + performance.now();
    const elementData = (element) => {
      const s = getComputedStyle(element);
      return { opacity: +s.opacity, visibility: s.visibility, display: s.display, transform: s.transform };
    };
    const sample = () => {
      const data = elementData(pane);
      const stageOpacities = stages.map((node) => +getComputedStyle(node).opacity);
      return { time: now(), active: pane.dataset.active === "true", slide: frame.dataset.slide, motion: frame.dataset.motion,
        pane: data, title: elementData(title), childMin: Math.min(...stageOpacities),
        childMax: Math.max(...stageOpacities), deckFooter: elementData(pane.querySelector(".deck-bar")) };
    };
    const timeline = { frames: [], transitions: [], activated: null, input: null };
    const observer = new MutationObserver(() => {
      if (pane.dataset.active === "true" && !timeline.activated) {
        timeline.activated = now();
        timeline.atActivation = sample();
      }
    });
    observer.observe(pane, { attributes: true, attributeFilter: ["data-active"] });
    const onInput = (event) => {
      if (event.key === "End" || event.key === "ArrowRight") timeline.input ??= now();
    };
    const onTransition = (event) => {
      if (event.target === pane) timeline.transitions.push({ time: now(), type: event.type, property: event.propertyName, elapsed: event.elapsedTime });
    };
    window.addEventListener("keydown", onInput, true);
    const transitionEvents = ["transitionrun", "transitionstart", "transitionend", "transitioncancel"];
    for (const event of transitionEvents) pane.addEventListener(event, onTransition);
    let handle;
    const loop = () => {
      timeline.frames.push(sample());
      handle = requestAnimationFrame(loop);
    };
    handle = requestAnimationFrame(loop);
    window.__s17VisibilityProbe = {
      gate() {
        return {
          time: now(),
          pane: elementData(pane),
          transition: getComputedStyle(pane).transition,
          childMin: Math.min(...stages.map((el) => +getComputedStyle(el).opacity)),
          ancestors: Array.from((function* () { for (let el = pane.querySelector(".fi-row"); el; el = el.parentElement) yield el; })())
            .map((el) => ({ selector: (el.getAttribute("class") || el.tagName).split(" ").slice(0, 3).join(" "), ...elementData(el) })),
        };
      },
      stop() {
        observer.disconnect();
        cancelAnimationFrame(handle);
        window.removeEventListener("keydown", onInput, true);
        for (const event of transitionEvents) pane.removeEventListener(event, onTransition);
        delete window.__s17VisibilityProbe;
        return timeline;
      },
    };
  });
  await client.send("Page.startScreencast", { format: "png", everyNthFrame: 1, maxWidth: profile.width, maxHeight: profile.height });
  await page.keyboard.press(key);
  await page.locator(active).waitFor({ state: "attached", timeout: 10000 });
  await page.waitForFunction(() => {
    const pane = document.querySelector('.importance-canvas[data-active="true"]');
    return pane && [...pane.querySelectorAll(".fi-stage")].every((el) => +getComputedStyle(el).opacity >= .99)
      && document.querySelector(".frame").dataset.motion !== "transition";
  }, null, { timeout: 12000 });
  const gate = await page.evaluate(() => window.__s17VisibilityProbe.gate());
  const snapshot = async (label) => {
    const before = await page.evaluate(() => performance.timeOrigin + performance.now());
    const { data } = await client.send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
    const after = await page.evaluate(() => performance.timeOrigin + performance.now());
    const png = Buffer.from(data, "base64");
    frames.push({ time: (before + after) / 2, before, after, source: label, png });
    return png;
  };
  const windowMs = profile.reducedMotion === "reduce" ? activationWindow : normalWindow;
  await wait(profile.reducedMotion === "reduce" ? 720 : 360);
  await snapshot("settled-surface");
  await wait(180);
  await client.send("Page.stopScreencast");
  client.off("Page.screencastFrame", onFrame);
  await client.detach();
  const timeline = await page.evaluate(() => window.__s17VisibilityProbe.stop());
  const layout = await page.locator(active).evaluate((pane) => {
    const select = (selector) => pane.querySelector(selector);
    const text = (selector) => select(selector)?.textContent.trim();
    const rect = (selector) => {
      const el = select(selector);
      const { top, left, bottom, right } = el.getBoundingClientRect();
      return { top, left, bottom, right };
    };
    return {
      marker: text("time"),
      pending: [...pane.querySelectorAll(".fi-score")].map((el) => el.textContent.trim()),
      status: text(".fi-status"),
      regions: {
        title: rect("#fi-heading"),
        context: rect(".fi-context strong"),
        flow: rect(".fi-schematic"),
        firstRank: rect(".fi-row:first-child .fi-row-title strong"),
        lastRank: rect(".fi-row:last-child .fi-row-title strong"),
        takeaway: rect(".fi-take strong"),
      },
    };
  });
  assert.match(layout.marker, /17\s*\/\s*24/);
  assert.deepEqual(layout.pending, Array(4).fill("Pending"));
  assert.match(layout.status, /DRAFT.*DATA PENDING/);
  assert.ok(await page.evaluate((el) => el === document.querySelector(".network-mesh"), mesh), "persistent mesh");
  const reference = PNG.sync.read(await page.screenshot({ path: join(output, prefix + "-reference.png") }));
  const masks = glyphs(reference, layout.regions);
  const origin = timeline.activated;
  assert.ok(origin > 0, "observed active attribute change");
  const rendered = frames.filter((frame) => frame.time >= origin && (frame.time < origin + windowMs || frame.source === "settled-surface"))
    .map((frame) => {
      const t = frame.time - origin;
      const nearest = timeline.frames.reduce((prev, value) => Math.abs(value.time - frame.time) < Math.abs(prev.time - frame.time) ? value : prev);
      return { ...frame, t, matching: match(frame.png, reference, masks), nearestRaf: { t: round(nearest.time - origin), opacity: nearest.pane.opacity } };
    }).sort((a, b) => a.t - b.t);
  assert.ok(rendered.length, "received actual compositor frames after navigation");
  const firstVisible = rendered.find((frame) => frame.matching.parts.title.bright >= .45
    && frame.matching.parts.firstRank.bright >= .45);
  const firstFull = rendered.find((frame) => frame.matching.minNear >= .9);
  const gateFrame = rendered.find((frame) => frame.source === "compositor" && frame.time >= gate.time);
  const picked = new Map();
  const retain = (frame, role) => {
    if (!frame) return;
    if (!picked.has(frame.t)) picked.set(frame.t, { frame, roles: [] });
    picked.get(frame.t).roles.push(role);
  };
  retain(rendered.find((frame) => frame.source === "compositor"), "first-compositor-frame");
  retain(gateFrame, "at-or-after-dom-gate");
  retain(firstVisible, "first-visible");
  retain(rendered[rendered.indexOf(firstFull) - 1], "before-fully-readable");
  retain(firstFull, "first-fully-readable");
  const captures = [];
  for (const { frame, roles } of picked.values()) {
    const file = prefix + "-" + roles.join("_") + ".png";
    await writeFile(join(output, file), frame.png);
    captures.push({ file, roles, source: frame.source, sinceActiveMs: round(frame.t) });
  }
  const offset = (item) => item ? { ...item, time: undefined, sinceActiveMs: round(item.time - origin) } : null;
  return {
    name, navigationKey: key, experimentalParentTransitionBypass: name.endsWith("probe"), meshPreserved: true,
    activationAfterInputMs: round(origin - timeline.input), firstCompositorMs: round(rendered[0].t),
    firstVisibleMs: round(firstVisible?.t), firstFullyReadableMs: round(firstFull?.t),
    firstFullyReadableSource: firstFull?.source ?? null,
    firstFullyReadableBracketMs: firstFull?.before ? [round(firstFull.before - origin), round(firstFull.after - origin)] : null,
    fullAfterInputMs: round(firstFull?.time - timeline.input),
    frameBeforeFullyReadableMs: round(rendered[rendered.indexOf(firstFull) - 1]?.t),
    rawScreencastFrames: frames.length, comparedFrames: rendered.length,
    gate: { before: offset(gate), nextCompositorMs: round(gateFrame?.t), pixels: gateFrame?.matching ?? null },
    atActivation: offset(timeline.atActivation),
    transitions: timeline.transitions.map(offset),
    raf: timeline.frames.map(offset),
    compositor: rendered.map(({ t, source, matching, nearestRaf }) => ({ sinceActiveMs: round(t), source, nearestRaf, ...matching })),
    masks: masks.map(({ name, samples }) => ({ name, referencePixels: samples.length })),
    layout, captures,
  };
}

async function run(profile) {
  const context = await browser.newContext({ viewport: { width: profile.width, height: profile.height },
    screen: { width: profile.width, height: profile.height }, deviceScaleFactor: 1, reducedMotion: profile.reducedMotion });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("requestfailed", (r) => errors.push(r.failure()?.errorText + " " + r.url()));
  page.on("response", (r) => { if (r.status() >= 400) errors.push(r.status() + " " + r.url()); });
  const cases = [];
  const open = async () => {
    const url = new URL(target);
    url.searchParams.set("mode", profile.mode);
    await page.goto(url.href);
    await page.locator('.frame[data-opening-state="waiting"]').waitFor();
    assert.equal(await page.locator('meta[name="x-ids-source-sha"]').getAttribute("content"), SOURCE, "exact hosted source");
    await page.keyboard.press("ArrowRight");
    await page.locator('.frame[data-opening-state="complete"]').waitFor({ timeout: 35000 });
    await page.keyboard.press("ArrowRight");
    await page.locator('.frame[data-slide="team"]').waitFor({ timeout: 25000 });
    await page.locator(".supervision-bridge").waitFor({ state: "detached", timeout: 25000 });
    return page.locator(".network-mesh").elementHandle();
  };
  const goTo16 = async () => {
    await page.keyboard.press("ArrowLeft");
    await page.locator('.frame[data-slide="confusion"]').waitFor();
    await page.waitForFunction(() => +getComputedStyle(document.querySelector(".importance-canvas")).opacity < .01);
    await wait(250);
  };
  try {
    const mesh = await open();
    cases.push(await measure(page, profile, "opening-end", "End", mesh));
    await goTo16();
    cases.push(await measure(page, profile, "s16-next", "ArrowRight", mesh));
    await goTo16();
    cases.push(await measure(page, profile, "replay", "ArrowRight", mesh));
    if (profile.reducedMotion === "reduce" && process.env.S17_NO_PROBE !== "1") {
      await goTo16();
      // Browser-context causal probe. This stylesheet is never written to the application.
      await page.addStyleTag({ content: ".slide.importance-canvas { transition: none !important; }" });
      cases.push(await measure(page, profile, "parent-transition-probe", "ArrowRight", mesh));
    }
    assert.ok(cases.every((item) => item.firstFullyReadableMs !== null), "every case reached near-final painted pixels");
    assert.deepEqual(errors, [], "no browser or network errors");
    return { ...profile, cases, errors, passed: true };
  } catch (error) {
    await page.screenshot({ path: join(output, profile.name + "-failure.png") }).catch(() => {});
    return { ...profile, cases, errors, passed: false, failure: String(error) };
  } finally {
    await context.close();
  }
}

try {
  const markerResponse = await fetch(new URL("draft-source.json", target));
  assert.ok(markerResponse.ok, "draft source marker is served");
  const marker = await markerResponse.json();
  assert.equal(marker.sha, SOURCE);
  assert.equal(marker.rebuiltResults, "pending");
  assert.equal(marker.lastSlide, 17);
  const results = [];
  for (const profile of profiles) {
    const result = await run(profile);
    results.push(result);
    await writeFile(join(output, "visibility-report.json"), JSON.stringify({ sourceSha: SOURCE, target, chromium: browser.version(),
      method: "CDP compositor PNG screencast; full means ≥90% of final high-contrast pixels per region within RGB ±35", profiles: results }, null, 2) + "\n");
    console.log(JSON.stringify({
      name: result.name, passed: result.passed, errors: result.errors, failure: result.failure,
      cases: result.cases.map((value) => ({ name: value.name, gateOpacity: value.gate.before.pane.opacity,
        gatePixels: round(value.gate.pixels?.minNear), firstVisibleMs: value.firstVisibleMs, firstFullyReadableMs: value.firstFullyReadableMs,
        frames: value.comparedFrames })),
    }));
  }
  assert.ok(results.every((result) => result.passed), "completed all selected recordings");
} finally {
  await browser.close();
}
