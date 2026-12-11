const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { mkdir, writeFile } = require("node:fs/promises");
const { join } = require("node:path");
const { setTimeout: delay } = require("node:timers/promises");
const { chromium } = require("playwright");

const counts = [316514, 31813, 31694, 19029, 14354, 1514, 813, 794, 2, 1];
const labels = ["BENIGN", "Portscan", "DoS Hulk", "DDoS", "Infiltration - Portscan",
  "DoS GoldenEye", "Botnet - Attempted", "FTP-Patator", "Heartbleed", "SQLi - Attempted"];
const ticks = ["0.1", "1", "10", "100", "1K", "10K", "100K", "1M"];
const caption = "FIG. 10 / V4 HELD-OUT · 419,996";
const profiles = [
  { width: 1440, height: 810, display: "projector", motion: "no-preference" },
  { width: 1280, height: 720, display: "cinematic", motion: "no-preference" },
  { width: 844, height: 390, display: "projector", motion: "no-preference" },
  { width: 844, height: 390, display: "cinematic", motion: "no-preference" },
  { width: 1440, height: 810, display: "projector", motion: "reduce" },
  { width: 844, height: 390, display: "cinematic", motion: "reduce" },
];
const [address, output = "artifacts/s10-v4"] = process.argv.slice(2);
const port = process.env.PREVIEW_PORT ?? "4180";
const target = address || "http://127.0.0.1:" + port + "/";
const normalized = text => text.replace(/\s+/g, " ").trim();
const countLabels = counts.map(count => count.toLocaleString("en-US"));

async function waitForPreview() {
  for (let i = 0; i < 70; i++) {
    try {
      if ((await fetch(target)).ok) return;
    } catch {}
    await delay(250);
  }
  throw new Error("Preview server did not start");
}

function readChart() {
  const section = document.querySelector(".slide[data-active=true] .im-slide");
  const frame = section.closest(".frame").getBoundingClientRect();
  const footer = section.closest(".slide").querySelector(".deck-bar");
  const footerTop = footer.getBoundingClientRect().top;
  const list = selector => [...section.querySelectorAll(selector)];
  const text = selector => list(selector).map(element => element.textContent.trim());
  const textBounds = element => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getBoundingClientRect();
  };
  const frameClearance = r => Math.min(r.left - frame.left, frame.right - r.right,
    r.top - frame.top, frame.bottom - r.bottom);
  const measured = list(".im-stat,.im-take,.im-note,.im-cnote,.im-tick,.im-count,.im-rowlb,.im-count-heading")
    .filter(element => element.getClientRects().length > 0 && getComputedStyle(element).visibility === "visible")
    .map(element => ({ text: element.textContent.trim(), bounds: element.getBoundingClientRect() }));
  const legend = textBounds(section.querySelector(".slide-figure"));
  const heading = textBounds(section.querySelector("h2"));
  const captionTitleOverlap = Math.max(0, Math.min(legend.right, heading.right) - Math.max(legend.left, heading.left)) *
    Math.max(0, Math.min(legend.bottom, heading.bottom) - Math.max(legend.top, heading.top));
  const bars = list(".im-bar");
  const rowLabels = list(".im-rowlb");
  const rowCounts = list(".im-count");
  return {
    title: text("h2")[0],
    caption: text(".slide-figure")[0],
    labels: text(".im-rowlb"),
    counts: text(".im-count"),
    stats: text(".im-stat-value").map(s => s.replace(/\s/g, "")),
    ticks: text(".im-tick"),
    chartNote: text(".im-cnote")[0],
    countHeading: text(".im-count-heading")[0],
    text: section.textContent,
    barWidths: bars.map(bar => Number(bar.getAttribute("width"))),
    tickPositions: list(".im-tick").map(tick => Number(tick.getAttribute("x"))),
    footer: footer.querySelector("time").textContent.replace(/\s+/g, ""),
    footerClearance: Math.min(...measured.map(item => footerTop - item.bounds.bottom)),
    frameClearance: Math.min(frameClearance(legend), ...measured.map(item => frameClearance(item.bounds))),
    measuredLayoutElements: measured.length,
    captionTitleOverlap,
    labelBarGap: Math.min(...bars.map((bar, i) => bar.getBoundingClientRect().left - rowLabels[i].getBoundingClientRect().right)),
    barCountGap: Math.min(...bars.map((bar, i) => textBounds(rowCounts[i]).left - bar.getBoundingClientRect().right)),
    overflow: [document.documentElement.scrollWidth - innerWidth, document.documentElement.scrollHeight - innerHeight],
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    overlay: document.querySelectorAll('#draft-review-notice,script[src="./draft-review.js"],link[href="./draft-review.css"]').length,
  };
}

function checkChart(chart, profile) {
  assert.equal(chart.title, "Target Classes and Imbalance");
  assert.equal(normalized(chart.caption), caption);
  assert.equal(chart.countHeading, "TEST FLOWS");
  assert.equal(chart.chartNote, "10 example classes shown, not the full set of 27. Each axis step is ×10.");
  assert.deepEqual(chart.labels, labels);
  assert.deepEqual(chart.counts, countLabels);
  assert.deepEqual(chart.stats, ["75.4%", "10/27"]);
  assert.deepEqual(chart.ticks, ticks);
  assert.doesNotMatch(chart.text, /314,095|31,812|13,724|1,513|75\.3|prediction/i);
  assert.equal(chart.footer, "10/24");
  assert.equal(chart.reducedMotion, profile.motion === "reduce");
  assert.equal(chart.overlay, 0);
  assert.deepEqual(chart.overflow, [0, 0]);
  assert.equal(chart.captionTitleOverlap, 0);
  assert.ok(chart.measuredLayoutElements >= 33);
  assert.ok(chart.frameClearance >= 0 && chart.footerClearance > 0, JSON.stringify(chart));
  assert.ok(chart.labelBarGap >= 0 && chart.barCountGap >= 0, JSON.stringify(chart));
  const decade = chart.tickPositions[1] - chart.tickPositions[0];
  assert.ok(decade > 0);
  chart.tickPositions.forEach((position, index) =>
    assert.ok(Math.abs(position - chart.tickPositions[0] - index * decade) < .001));
  assert.equal(chart.barWidths.length, counts.length);
  counts.forEach((count, index) =>
    assert.ok(Math.abs(chart.barWidths[index] - decade * (Math.log10(count) + 1)) < .001, labels[index]));
}

async function profileCheck(browser, profile, source) {
  const { width, height, display, motion } = profile;
  const name = width + "x" + height + "-" + display + "-" + motion;
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  page.on("requestfailed", request => errors.push(request.failure()?.errorText + " " + request.url()));
  page.on("response", response => { if (response.status() >= 400) errors.push(response.status() + " " + response.url()); });
  const shot = step => page.screenshot({ path: join(output, name + "-" + step + ".png") });
  const slide = id => page.waitForFunction(id => document.querySelector(".frame")?.dataset.slide === id, id);
  const go = async (id, key = "ArrowRight") => {
    await page.keyboard.press(key);
    await slide(id);
  };
  const final = async () => {
    await page.waitForFunction(counts => {
      const section = document.querySelector(".slide[data-active=true] .im-slide");
      if (!section) return false;
      const counterNodes = [...section.querySelectorAll(".im-count")];
      const ready = element => Number(getComputedStyle(element).opacity) > .98;
      return ready(section.closest(".slide")) && ready(section.querySelector(".im-cnote")) &&
        ready(section.querySelector(".slide-figure")) &&
        counterNodes.length === counts.length &&
        counterNodes.every((counter, i) => counter.textContent === counts[i] && ready(counter)) &&
        [...section.querySelectorAll(".im-bar")].every(bar => bar.getAnimations().every(a => a.playState === "finished"));
    }, countLabels);
    const result = await page.evaluate(readChart);
    checkChart(result, profile);
    return result;
  };
  try {
    const url = new URL(target);
    url.searchParams.set("mode", display);
    assert.equal((await page.goto(url.href, { waitUntil: "networkidle" })).status(), 200);
    await page.waitForFunction(expected => document.querySelector(".frame")?.dataset.displayMode === expected, display);
    if (source) {
      assert.equal(await page.locator('meta[name="x-ids-source-sha"]').getAttribute("content"), source);
      const response = await page.request.get(new URL("draft-source.json", url).href);
      assert.equal(response.status(), 200);
      assert.equal((await response.json()).sha, source);
    }
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(() => document.querySelector(".frame")?.dataset.openingState === "complete");
    await page.waitForTimeout(140);
    await page.keyboard.press("ArrowRight");
    await page.waitForFunction(() => document.querySelector(".supervision-bridge h3")?.textContent === "Dr. Lamiaa Elmenshawy");
    await slide("team");
    await page.waitForFunction(() => document.querySelector(".frame")?.dataset.supervision === "idle");
    await go("intro");
    await page.emulateMedia({ reducedMotion: motion });
    for (const id of ["problem", "objectives", "architecture", "dataset", "preprocessing", "features"]) {
      await go(id);
    }
    await go("imbalance");
    let during = null;
    if (motion !== "reduce") {
      await page.waitForFunction(() => {
        const count = Number(document.querySelector(".im-count-benign").textContent.replace(/,/g, ""));
        return count > 0 && count < 316514;
      });
      during = await page.locator(".im-count-benign").textContent();
      await shot("counting");
    }
    const settled = await final();
    await shot("final");
    await go("features", "ArrowLeft");
    await go("imbalance");
    if (motion !== "reduce") {
      await page.waitForFunction(() => document.querySelector(".im-count-benign").textContent !== "316,514");
    }
    const replay = await final();
    await shot("replay");
    if (profile === profiles[0]) {
      await page.keyboard.press("f");
      await page.waitForFunction(() => document.fullscreenElement?.classList.contains("screen"));
      assert.equal(await page.locator("#draft-review-notice").count(), 0);
      await shot("fullscreen");
      await page.keyboard.press("f");
      await page.waitForFunction(() => !document.fullscreenElement);
    }
    assert.deepEqual(errors, []);
    return { profile, during, settled, replay, errors };
  } catch (error) {
    await shot("failure").catch(() => {});
    throw new Error(name + ": " + error.message, { cause: error });
  } finally {
    await page.close();
  }
}

async function main() {
  await mkdir(output, { recursive: true });
  const source = address ? process.env.SOURCE_SHA : undefined;
  if (address) assert.match(source ?? "", /^[a-f0-9]{40}$/);
  const server = address ? undefined :
    spawn("npm", ["run", "preview", "--", "--host", "127.0.0.1", "--port", port, "--strictPort"], { stdio: "ignore" });
  let browser;
  try {
    await waitForPreview();
    browser = await chromium.launch();
    const results = [];
    for (const profile of (process.env.S10_SMOKE_ONLY === "1" ? profiles.slice(0, 1) : profiles)) {
      const result = await profileCheck(browser, profile, source);
      results.push(result);
      console.log(JSON.stringify({ profile, footerClearance: result.settled.footerClearance,
        barCountGap: result.settled.barCountGap, during: result.during }));
      await writeFile(join(output, "summary.json"), JSON.stringify({ source, chromium: browser.version(), target, results }, null, 2) + "\n");
    }
  } finally {
    await browser?.close();
    server?.kill();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
