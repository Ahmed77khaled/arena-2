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
  // Finish the opening deterministically; S23 itself is still tested in both
  // normal and reduced-motion modes below.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(
    () => document.querySelector(".frame")?.dataset.openingState === "complete",
    null,
    { timeout: 5000 },
  );
  await page.emulateMedia({ reducedMotion: profile.reduced ? "reduce" : "no-preference" });
  // Follow the real opening hand-off to the team slide, then jump to S23.
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(
    () => document.querySelector(".frame")?.dataset.slide === "team",
    null,
    { timeout: 12000 },
  );
  // The opening-to-team portrait hand-off temporarily locks deck navigation.
  await page.waitForFunction(
    () => document.querySelector(".frame")?.dataset.supervision === "idle",
    null,
    { timeout: 12000 },
  );
  await page.keyboard.press("End");
  await page.waitForFunction(
    () => document.querySelector(".frame")?.dataset.slide === "future-work",
    null,
    { timeout: 10000 },
  );
  await page.waitForFunction(
    () => {
      const takeaway = document.querySelector(".fw-takeaway");
      return takeaway && Number.parseFloat(getComputedStyle(takeaway).opacity) > 0.98;
    },
    null,
    { timeout: profile.reduced ? 5000 : 16000 },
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
      slideStyle: { playing: document.querySelector(".fw-slide")?.dataset.playing, opacity: getComputedStyle(document.querySelector(".fw-slide")).opacity, zIndex: getComputedStyle(document.querySelector(".fw-slide")).zIndex },
      laneStyle: { opacity: getComputedStyle(lanes[0]).opacity, visibility: getComputedStyle(lanes[0]).visibility, color: getComputedStyle(lanes[0].querySelector("h3")).color, text: lanes[0].querySelector("h3")?.textContent },
      portraitDisplay: getComputedStyle(document.querySelector(".portrait")).display,
      overflowOffenders: [...frame.querySelectorAll("*")].map(el => {
        const r = el.getBoundingClientRect(), s = getComputedStyle(el);
        return { tag: el.tagName, className: typeof el.className === "string" ? el.className : "", left:r.left, top:r.top, right:r.right, bottom:r.bottom, scrollWidth:el.scrollWidth, clientWidth:el.clientWidth, scrollHeight:el.scrollHeight, clientHeight:el.clientHeight, overflowX:s.overflowX, overflowY:s.overflowY, position:s.position, transform:s.transform, opacity:s.opacity };
      }).filter(x => x.right > frame.getBoundingClientRect().right + 1 || x.bottom > frame.getBoundingClientRect().bottom + 1 || x.left < frame.getBoundingClientRect().left - 1 || x.top < frame.getBoundingClientRect().top - 1 || x.scrollWidth > x.clientWidth + 1 || x.scrollHeight > x.clientHeight + 1).sort((a,b) => (b.right-frame.getBoundingClientRect().right) - (a.right-frame.getBoundingClientRect().right)).slice(0,20),
      visualState: Object.fromEntries([
        ".screen", ".frame", ".art", ".focus-veil", ".future-work-canvas",
        ".fw-slide", ".fw-title", ".fw-meta", ".fw-origin", ".fw-lane", ".portrait",
      ].map(selector => {
        const el = document.querySelector(selector);
        if (!el) return [selector, null];
        const style = getComputedStyle(el);
        return [selector, {
          opacity: style.opacity, display: style.display, visibility: style.visibility,
          position: style.position, zIndex: style.zIndex, color: style.color,
          background: style.backgroundColor,
        }];
      })),
    };
  });

  const filename = `s23-${profile.name}.png`;
  await page.screenshot({ path: path.join(output, filename), fullPage: false, animations: "allow" });
  await fs.promises.writeFile(
    path.join(output, `s23-${profile.name}.json`),
    JSON.stringify({ profile, metrics, errors }, null, 2),
  );
  process.stdout.write(JSON.stringify({ profile: profile.name, origin: metrics.origin, body: metrics.body, lanes: metrics.lanes, ips: metrics.ips, takeaway: metrics.takeaway, footer: metrics.footer }) + "\\n");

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
  assert.ok(inside(metrics.origin, metrics.body), `current system boundary must remain inside body: ${JSON.stringify({ origin: metrics.origin, body: metrics.body })}`);
  assert.ok(metrics.lanes.every(lane => inside(lane.lane, metrics.body)), "all research paths must remain inside body");
  assert.ok(metrics.lanes.every(lane => lane.heading.bottom <= lane.caption.top + 2), "lane heading/caption reading order");
  assert.ok(metrics.lanes.every(lane => lane.heading.right < lane.glyph.left || lane.heading.bottom < lane.glyph.top || lane.heading.top > lane.glyph.bottom), "lane labels must not collide with glyphs");
  assert.ok(inside(metrics.ips, metrics.body), "conditional IPS endpoint must remain inside body");
  assert.ok(metrics.ips.bottom < metrics.takeaway.top, "IPS endpoint must clear the takeaway");
  assert.ok(metrics.takeaway.bottom < metrics.footer.top, "takeaway must clear the navigation footer");
  assert.ok(metrics.stageOpacities.every(value => value > 0.98), "all stages must settle to visible final state");
  assert.ok(metrics.routeOffsets.every(value => Math.abs(value) < 0.1), "all cyan routes must finish drawing");
  assert.deepEqual(metrics.documentOverflow, [0, 0], "document must not overflow");
  assert.deepEqual(errors, [], "browser must report no console/page errors");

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
