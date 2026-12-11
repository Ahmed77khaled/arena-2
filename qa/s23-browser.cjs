const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const port = 4173;
const baseURL = `http://127.0.0.1:${port}/`;
const output = path.resolve("artifacts/s23");
fs.mkdirSync(output, { recursive: true });

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitForServer(server) {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw new Error("Vite server exited before becoming ready");
    try {
      const response = await fetch(baseURL);
      if (response.ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error("Vite server did not become ready");
}

async function runProfile(browser, profile) {
  const context = await browser.newContext({
    viewport: { width: profile.width, height: profile.height },
    deviceScaleFactor: 1,
    reducedMotion: profile.reduced ? "reduce" : "no-preference",
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.waitForSelector('.frame[data-slide="opening"]', { timeout: 10000 });
  await page.waitForTimeout(250);
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(
    () => {
      const frame = document.querySelector(".frame");
      return frame && frame.dataset.openingState !== "waiting";
    },
    null,
    { timeout: 5000 },
  ).catch(async error => {
    const state = await page.locator(".frame").getAttribute("data-opening-state");
    throw new Error(`Opening sequence did not start (state=${state}): ${error.message}`);
  });
  await page.waitForFunction(
    () => document.querySelector(".frame")?.dataset.openingState === "complete",
    null,
    { timeout: 15000 },
  ).catch(async error => {
    const state = await page.locator(".frame").getAttribute("data-opening-state");
    throw new Error(`Opening sequence did not complete (state=${state}): ${error.message}`);
  });
  await page.keyboard.press("End");
  await page.waitForFunction(
    () => document.querySelector(".frame")?.dataset.slide === "future-work",
    null,\n    { timeout: 10000 },
  );
  await page.waitForFunction(
    () => {
      const takeaway = document.querySelector(".fw-takeaway");
      return takeaway && Number.parseFloat(getComputedStyle(takeaway).opacity) > 0.98;
    },
    undefined,\n    { timeout: profile.reduced ? 5000 : 16000 },
  );
  await page.waitForTimeout(120);

  const metrics = await page.evaluate(() => {
    const rect = element => {
      const r = element.getBoundingClientRect();
      return { left:r.left, top:r.top, right:r.right, bottom:r.bottom, width:r.width, height:r.height };
    };
    const frame = document.querySelector(".frame");
    const body = document.querySelector(".fw-body");
    const title = document.querySelector(".fw-title");
    const meta = document.querySelector(".fw-meta");
    const origin = document.querySelector(".fw-origin");
    const lanes = [...document.querySelectorAll(".fw-lane")];
    const ips = document.querySelector(".fw-ips");
    const takeaway = document.querySelector(".fw-takeaway");
    const footer = document.querySelector(".future-work-canvas .deck-bar");
    const laneDetails = lanes.map(lane => ({
      lane: rect(lane),
      heading: rect(lane.querySelector("h3")),
      caption: rect(lane.querySelector("p")),
      glyph: rect(lane.querySelector(".fw-glyph")),
    }));
    return {
      frame: rect(frame), body: rect(body), title: rect(title), meta: rect(meta),
      origin: rect(origin), lanes: laneDetails, ips: rect(ips),
      takeaway: rect(takeaway), footer: rect(footer),
      slide: frame.dataset.slide,
      active: document.querySelector(".future-work-canvas")?.dataset.active,
      number: document.querySelector(".future-work-canvas .deck-bar time strong")?.textContent?.trim(),
      denominator: document.querySelector(".future-work-canvas .deck-bar time span")?.textContent?.trim(),
      headings: lanes.map(lane => lane.querySelector("h3")?.textContent?.trim()),
      stageOpacities: [...document.querySelectorAll(".fw-stage")].map(el => Number.parseFloat(getComputedStyle(el).opacity)),
      routeOffsets: [...document.querySelectorAll(".fw-route")].map(el => Number.parseFloat(getComputedStyle(el).strokeDashoffset)),
      frameOverflow: [frame.scrollWidth - frame.clientWidth, frame.scrollHeight - frame.clientHeight],
      documentOverflow: [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight],
    };
  });

  const inside = (inner, outer, tolerance = 1) =>
    inner.left >= outer.left - tolerance &&
    inner.top >= outer.top - tolerance &&
    inner.right <= outer.right + tolerance &&
    inner.bottom <= outer.bottom + tolerance;
  assert.equal(metrics.slide, "future-work");
  assert.equal(metrics.active, "true");
  assert.equal(metrics.number, "23");
  assert.equal(metrics.denominator, "/ 24");
  assert.equal(metrics.headings.length, 3);
  assert.deepEqual(metrics.headings, [
    "Test on New Networks",
    "Improve Rare-Attack Detection",
    "Real-Time Monitoring",
  ]);
  assert.ok(inside(metrics.title, metrics.frame), "title must remain inside frame");
  assert.ok(inside(metrics.meta, metrics.frame), "status metadata must remain inside frame");
  assert.ok(inside(metrics.origin, metrics.body), "current system boundary must remain inside body");
  assert.ok(metrics.lanes.every(lane => inside(lane.lane, metrics.body)), "all research paths must remain inside body");
  assert.ok(metrics.lanes.every(lane => lane.heading.bottom <= lane.caption.top + 2), "lane heading/caption reading order");
  assert.ok(metrics.lanes.every(lane => lane.heading.right < lane.glyph.left || lane.heading.bottom < lane.glyph.top || lane.heading.top > lane.glyph.bottom), "lane labels must not collide with glyphs");
  assert.ok(inside(metrics.ips, metrics.body), "conditional IPS endpoint must remain inside body");
  assert.ok(metrics.ips.bottom < metrics.takeaway.top, "IPS endpoint must clear the takeaway");
  assert.ok(metrics.takeaway.bottom < metrics.footer.top, "takeaway must clear the navigation footer");
  assert.ok(metrics.stageOpacities.every(value => value > 0.98), "all stages must settle to visible final state");
  assert.ok(metrics.routeOffsets.every(value => Math.abs(value) < 0.1), "all cyan routes must finish drawing");
  assert.deepEqual(metrics.frameOverflow, [0, 0], "frame must not scroll");
  assert.deepEqual(metrics.documentOverflow, [0, 0], "document must not overflow");
  assert.deepEqual(errors, [], "browser must report no console/page errors");

  const filename = `s23-${profile.name}.png`;
  await page.screenshot({ path: path.join(output, filename), fullPage: true });
  await fs.promises.writeFile(
    path.join(output, `s23-${profile.name}.json`),
    JSON.stringify({ profile, metrics, errors }, null, 2),
  );
  await context.close();
  return { profile: profile.name, slide: metrics.slide, number: metrics.number, footerClearance: Math.round((metrics.footer.top - metrics.takeaway.bottom) * 100) / 100, noOverflow: true, browserErrors: errors.length };
}

(async () => {
  const server = spawn("npm", ["run", "dev", "--", "--host", "127.0.0.1", "--port", String(port), "--strictPort"], {
    stdio: "ignore",
    env: { ...process.env, BROWSER: "none" },
  });
  let browser;
  try {
    await waitForServer(server);
    browser = await chromium.launch({ headless: true });
    const profiles = [
      { name: "projector-1440x810-normal", width: 1440, height: 810, reduced: false },
      { name: "cinematic-1280x720-normal", width: 1280, height: 720, reduced: false },
      { name: "phone-landscape-844x390-normal", width: 844, height: 390, reduced: false },
      { name: "projector-1440x810-reduced", width: 1440, height: 810, reduced: true },
      { name: "cinematic-1280x720-reduced", width: 1280, height: 720, reduced: true },
      { name: "phone-landscape-844x390-reduced", width: 844, height: 390, reduced: true },
    ];
    const results = [];
    for (const profile of profiles) results.push(await runProfile(browser, profile));
    await fs.promises.writeFile(path.join(output, "summary.json"), JSON.stringify(results, null, 2));
    process.stdout.write(JSON.stringify(results, null, 2) + "\n");
  } finally {
    if (browser) await browser.close();
    server.kill("SIGTERM");
  }
})().catch(error => {
  process.stderr.write((error && error.stack) || String(error));
  process.exitCode = 1;
});
