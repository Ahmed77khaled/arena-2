import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const directory = process.argv[2] ?? "s14-center";
const urls = {
  baseline: process.env.E4B_BASELINE_URL ?? "http://127.0.0.1:8791/",
  candidate: process.env.E4B_URL ?? "http://127.0.0.1:8790/",
};
const modes = ["projector", "cinematic"];
const profiles = [
  ...[[1920, 1080], [1440, 810], [1366, 768], [1280, 720]].flatMap(([width, height]) =>
    modes.map(mode => [`${width}x${height}-${mode}`, width, height, mode])),
  ["1440x810-projector-reduced", 1440, 810, "projector"],
  ["1280x720-cinematic-reduced", 1280, 720, "cinematic"],
].filter(([name]) => process.env.E4B_PROFILES
  ? process.env.E4B_PROFILES.split(",").includes(name)
  : !name.endsWith("-reduced"));
assert.ok(profiles.length, "no matching desktop profiles");
const browser = await chromium.launch({
  executablePath: process.env.E4B_CHROMIUM,
});
await mkdir(directory, { recursive: true });
const results = [];

async function measure(name, width, height, mode, variant, errors) {
  // Reduced motion isolates final SVG geometry. The temporal runner checks settled natural playback.
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  page.setDefaultTimeout(16000);
  page.on("pageerror", error => errors.push(String(error)));
  page.on("console", entry => { if (entry.type() === "error") errors.push(entry.text()); });
  page.on("requestfailed", request => errors.push(request.url() + " " + request.failure()?.errorText));
  page.on("response", response => { if (response.status() >= 400) errors.push(response.status() + " " + response.url()); });
  try {
    const url = new URL(urls[variant]);
    url.searchParams.set("mode", mode);
    await page.goto(url.href);
    await page.locator('.frame[data-display-mode="' + mode + '"]').waitFor();
    const viewport = await page.evaluate(() => ({
      width: innerWidth, height: innerHeight, finePointer: matchMedia("(pointer: fine)").matches,
      coarsePointer: matchMedia("(pointer: coarse)").matches,
    }));
    assert.deepEqual(viewport, { width, height, finePointer: true, coarsePointer: false });
    await page.locator('.frame[data-opening-state="waiting"]').waitFor();
    await page.keyboard.press("ArrowRight");
    await page.locator('.frame[data-opening-state="complete"]').waitFor();
    await page.keyboard.press("End");
    await page.locator('.xgb-canvas[data-active="true"]').waitFor();
    await page.waitForFunction(() => {
      const title = document.querySelector(".xgb-slide .deck-title");
      return getComputedStyle(title).opacity === "1";
    });
    const geometry = await page.locator(".xgb-slide").evaluate(slide => {
      const svg = slide.querySelector(".xgb-training-viz");
      const box = node => {
        const { left, right, top, bottom } = node.getBoundingClientRect();
        return { left, right, top, bottom };
      };
      const painted = [...svg.querySelectorAll("text,line,path,circle,rect")].filter(node => {
        for (let current = node; current && current !== svg; current = current.parentElement) {
          const style = getComputedStyle(current);
          if (Number(style.opacity) <= .02 || style.visibility === "hidden" || style.display === "none") return false;
        }
        return true;
      }).map(node => {
        const r = box(node);
        const style = getComputedStyle(node);
        const scale = Math.hypot(svg.getScreenCTM().a, svg.getScreenCTM().b);
        const stroke = style.stroke === "none" ? 0 : parseFloat(style.strokeWidth) * scale / 2;
        return { left: r.left - stroke, right: r.right + stroke, top: r.top - stroke, bottom: r.bottom + stroke };
      });
      const frame = box(slide.closest(".frame"));
      const content = {
        left: Math.min(...painted.map(r => r.left)), right: Math.max(...painted.map(r => r.right)),
        top: Math.min(...painted.map(r => r.top)), bottom: Math.max(...painted.map(r => r.bottom)),
      };
      const middle = r => (r.left + r.right) / 2;
      const center = middle(frame);
      const rail = box(slide.querySelector(".xgb-rail-back"));
      const result = box(slide.querySelector(".xgb-result"));
      const role = box(slide.querySelector(".xgb-role"));
      const footer = box(slide.closest(".xgb-canvas").querySelector(".deck-bar"));
      return { frame, content, collection: painted.length, svg: box(svg), rail, result, role, footer,
        contentOffset: middle(content) - center, railOffset: middle(rail) - center,
        resultOffset: middle(result) - center, leftMargin: content.left - frame.left,
        rightMargin: frame.right - content.right, footerGap: footer.top - role.bottom };
    });
    assert.ok(geometry.collection > 40);
    await page.screenshot({ path: join(directory, name + "-" + variant + ".png") });
    return geometry;
  } finally {
    await page.close();
  }
}

try {
  for (const [name, width, height, mode] of profiles) {
    const row = { name, width, height, mode, motion: "reduce", errors: [] };
    results.push(row);
    try {
      row.baseline = await measure(name, width, height, mode, "baseline", row.errors);
      row.candidate = await measure(name, width, height, mode, "candidate", row.errors);
      const { baseline, candidate } = row;
      row.change = {
        centerErrorReduction: Math.abs(baseline.contentOffset) - Math.abs(candidate.contentOffset),
        svgShift: candidate.svg.left - baseline.svg.left,
        railShift: candidate.railOffset - baseline.railOffset,
        footerGapChange: candidate.footerGap - baseline.footerGap,
        resultCenterChange: candidate.resultOffset - baseline.resultOffset,
      };
      assert.ok(row.change.centerErrorReduction > 0, "painted content moved closer to slide center");
      const expectedShift = (candidate.frame.right - candidate.frame.left) * .015;
      assert.ok(Math.abs(row.change.svgShift - expectedShift) < .1, "whole SVG shift");
      assert.ok(Math.abs(row.change.svgShift - row.change.railShift) < .1, "rail travels with SVG");
      assert.ok(Math.abs(row.change.svgShift - row.change.centerErrorReduction) < .1, "painted elements travel with SVG");
      assert.ok(candidate.leftMargin > 0 && candidate.rightMargin > 0, "painted content is contained horizontally");
      assert.ok(candidate.content.top >= candidate.frame.top && candidate.content.bottom < candidate.footer.top,
        "painted content is contained vertically");
      assert.ok(candidate.footerGap > 0 && Math.abs(row.change.footerGapChange) < 1, "role clears footer");
      assert.ok(Math.abs(row.change.resultCenterChange) < .1 && Math.abs(candidate.resultOffset) < 1, "result stays centered");
      assert.deepEqual(row.errors, []);
      row.pass = true;
    } catch (error) {
      row.pass = false;
      row.failure = String(error);
    }
    console.log(JSON.stringify(row));
  }
} finally {
  const report = { browser: "Chromium " + browser.version(), profiles: results };
  await browser.close();
  await writeFile(join(directory, "measurements.json"), JSON.stringify(report, null, 2));
}
if (results.some(row => !row.pass)) process.exitCode = 1;
