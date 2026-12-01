/* Phase 06 — Slides 09 (Features) & 10 (Imbalance) validation.
   Covers: exact stats, log-scale math, animation start/mid/end,
   navigation (08→09→10 + reverse), Home/End/Arrows/Space/fullscreen,
   reduced motion, three projector viewports, console health. */
const puppeteer = require("puppeteer-core");

const URL = "http://localhost:5173/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/* Jump to a 0-based slide index. The deck now ends at Slide 13 (Random
   Forest), so End no longer lands on Slide 11. */
async function goTo(page, index) {
  await page.keyboard.press("Home");
  await sleep(350);
  for (let i = 0; i < index; i++) {
    await page.keyboard.press("ArrowRight");
    await sleep(90);
  }
}

const results = [];
let failures = 0;
const check = (name, ok, detail = "") => {
  results.push(`${ok ? "PASS" : "FAIL"} | ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
};

const GROUPS = [
  ["Ports & protocol", 3], ["IAT", 14], ["TCP flags", 14], ["Bulk", 6],
  ["Rates /s", 4], ["Active/idle", 8], ["Volume", 8], ["Packet length", 16],
  ["Other", 11],
];
const EXCLUDED = ["id", "Flow ID", "Src IP", "Dst IP", "Timestamp", "Attempted Category"];
const CLASSES = [
  ["BENIGN", 314095], ["Portscan", 31812], ["DoS Hulk", 31694], ["DDoS", 19029],
  ["Infiltration - Portscan", 13724], ["DoS GoldenEye", 1513],
  ["Botnet - Attempted", 813], ["FTP-Patator", 794], ["Heartbleed", 2],
  ["SQLi - Attempted", 1],
];
const TICKS = ["0.1", "1", "10", "100", "1K", "10K", "100K", "1M"];
const X0 = 775, PXDEC = (1270 - 775) / 7;
const comma = (n) => n.toLocaleString("en-US");
const logW = (n) => (Math.log10(n) + 1) * PXDEC;

const pageErrors = [];

async function slideState(page) {
  return page.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    num: document.querySelector(".slide[data-active=true] .deck-bar strong")?.textContent || "",
    seq: document.querySelector(".slide[data-active=true] .deck-bar .seq")?.textContent || "",
  }));
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/tmp/chromium",
    headless: "new",
    env: { ...process.env, LD_LIBRARY_PATH: "/tmp/al2023/lib" },
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
  });
  const page = await browser.newPage();
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") pageErrors.push(m.text()); });
  const notFound = [];
  page.on("response", (r) => { if (r.status() === 404) notFound.push(r.url()); });
  await page.setViewport({ width: 1440, height: 810 });
  await page.goto(URL, { waitUntil: "networkidle0" });
  await sleep(700);

  // ══ 0. Deck registration ═════════════════════════════════════════════
  await page.click(".opening-slide .skip");
  await sleep(400);
  const mount = await page.evaluate(() => {
    const bar = document.querySelector(".deck-progress");
    return {
      planned: bar?.children.length ?? 0,
      built: bar ? [...bar.children].filter((li) =>
        ["built", "current"].includes(li.dataset.state)).length : 0,
    };
  });
  check("Deck: planned 24, thirteen built slides", mount.planned === 24 && mount.built === 13, JSON.stringify(mount));

  // Forward walk: opening → … → features (09)
  for (let i = 0; i < 8; i++) { await page.keyboard.press("ArrowRight"); await sleep(950); }
  await sleep(4600); // features entrance ends ≈ 3.95s
  let s = await slideState(page);
  check("Forward walk lands on 09 features", s.slide === "features" && s.num === "09", `${s.slide}/${s.num}`);

  // ══ 1. Slide 09 exact content ═══════════════════════════════════════
  const f09 = await page.evaluate(() => {
    const label = (sel) => document.querySelector(sel)?.textContent?.trim() || "";
    const gpos = [...document.querySelectorAll(".fx-gpos")].map((el) => ({
      text: el.textContent.trim(),
      r: el.getBoundingClientRect(),
    }));
    const frame = document.querySelector(".frame").getBoundingClientRect();
    const inside = (r) => r.left >= frame.left - 1 && r.right <= frame.right + 1 &&
      r.top >= frame.top - 1 && r.bottom <= frame.bottom + 1;
    return {
      title: label("#fx-heading"),
      eyebrow: label(".features-canvas .eyebrow"),
      figure: label(".features-canvas .slide-figure"),
      center: label(".fx-center strong"),
      lanes: [...document.querySelectorAll(".fx-lane")].map((e) => e.textContent.replace(/\s+/g, " ").trim()),
      chips: [...document.querySelectorAll(".fx-chip")].map((c) => c.textContent.trim()),
      note: label(".fx-note"),
      take: label(".fx-take"),
      constraint: label(".fx-constraint"),
      groups: gpos.map((g) => g.text),
      segs: document.querySelectorAll(".fx-seg").length,
      ticks: document.querySelectorAll(".fx-tick").length,
      labelsInside: gpos.every((g) => inside(g.r)),
      allInside: [...document.querySelectorAll(".fx-chip, .fx-note, .fx-take, .fx-constraint, .fx-lane, .fx-center")]
        .every((el) => inside(el.getBoundingClientRect())),
    };
  });
  check("09 title exact", f09.title === "Features (X) and Target (y)", f09.title);
  check("09 eyebrow + figure", f09.eyebrow.includes("MODEL INPUTS") && f09.figure.includes("FIG. 09"), `${f09.eyebrow} | ${f09.figure}`);
  check("09 centre total 84 FEATURES", f09.center === "84", f09.center);
  check("09 nine group labels exact",
    JSON.stringify(f09.groups) === JSON.stringify(GROUPS.map(([n, v]) => `${n} ${v}`)),
    f09.groups.join(" | "));
  const groupSum = f09.groups.reduce((acc, t) => acc + parseInt(t.split(" ").pop(), 10), 0);
  check("09 group counts sum to exactly 84", groupSum === 84, `sum=${groupSum}`);
  check("09 nine segments + 91 stream ticks", f09.segs === 9 && f09.ticks === 91, `segs=${f09.segs} ticks=${f09.ticks}`);
  check("09 three lanes (84 / 6 / 1 Label)",
    f09.lanes.some((l) => l.includes("84") && l.includes("NUMERIC INPUTS (X)")) &&
    f09.lanes.some((l) => l.includes("6") && l.includes("EXCLUDED IDENTIFIERS")) &&
    f09.lanes.some((l) => l.includes("1") && l.includes("TARGET · Label")),
    f09.lanes.join(" || "));
  check("09 six excluded identifiers exact",
    JSON.stringify(f09.chips) === JSON.stringify(EXCLUDED), f09.chips.join(","));
  check("09 memorisation explanation exact",
    f09.note === "Identifiers would let the model memorise hosts, not behaviour.", f09.note);
  check("09 takeaway exact",
    f09.take === "Prevents Data Leakage & Host-Memorisation Overfitting", f09.take);
  check("09 no-feature-selection constraint stated",
    f09.constraint.includes("No model-based feature selection was applied"), f09.constraint);
  check("09 all blocks inside frame", f09.allInside && f09.labelsInside, `labels=${f09.labelsInside} all=${f09.allInside}`);

  // chips pairwise non-overlap
  const chipOverlap = await page.evaluate(() => {
    const boxes = [...document.querySelectorAll(".fx-chip")].map((c) => c.getBoundingClientRect());
    let hits = 0;
    for (let i = 0; i < boxes.length; i++)
      for (let j = i + 1; j < boxes.length; j++)
        if (boxes[i].left < boxes[j].right && boxes[j].left < boxes[i].right &&
            boxes[i].top < boxes[j].bottom && boxes[j].top < boxes[i].bottom) hits++;
    return hits;
  });
  check("09 excluded chips do not overlap", chipOverlap === 0, `overlaps=${chipOverlap}`);

  // ══ 2. Slide 09 animation start / mid / end ═════════════════════════
  // Re-enter 09 fresh from 08 to sample the choreography from t=0.
  await page.keyboard.press("ArrowLeft"); await sleep(6800); // → 08
  s = await slideState(page);
  check("Reverse: 09 → 08 preprocessing", s.slide === "preprocessing", s.slide);
  await page.keyboard.press("ArrowRight"); // → 09, entrance restarts
  const segSamples = [];
  const t0 = Date.now();
  while (Date.now() - t0 < 4600) {
    const snap = await page.evaluate(() => ({
      slide: document.querySelector(".frame")?.dataset.slide,
      off: [...document.querySelectorAll(".fx-seg")].map((p) => parseFloat(getComputedStyle(p).strokeDashoffset)),
      tick: getComputedStyle(document.querySelector(".fx-tick")).transform,
      center: document.querySelector(".fx-center strong")?.textContent,
    }));
    segSamples.push({ t: Date.now() - t0, ...snap });
    await sleep(200);
  }
  const early = segSamples.find((x) => x.slide === "features") || segSamples[0];
  check("09 start: segments undrawn, ticks offset, count at 0",
    early.slide === "features" &&
    early.off.every((o) => Math.abs(o - 1) < 0.05) && early.tick !== "none" && early.center === "0",
    `t=${early.t} off=${early.off[0]} tick=${early.tick.slice(0, 24)} c=${early.center}`);
  const mid = segSamples.find((x) => x.slide === "features" && x.t >= 2000 && x.t <= 2600);
  const midDrawn = mid ? mid.off.filter((o) => o < 0.02).length : -1;
  const midPartial = mid ? mid.off.filter((o) => o > 0.02 && o < 0.98).length : -1;
  check("09 mid: some segments drawn, some drawing, rest pending",
    midDrawn >= 1 && midDrawn <= 7 && midPartial >= 1,
    `t=${mid && mid.t} drawn=${midDrawn} partial=${midPartial}`);
  const final = segSamples[segSamples.length - 1];
  check("09 end: all segments drawn, ticks seated, count final",
    final.off.every((o) => Math.abs(o) < 0.02) && final.tick === "none" && final.center === "84",
    `off=${final.off.map((o) => o.toFixed(2)).join(",")} tick=${final.tick} c=${final.center}`);

  // ══ 3. 09 → 10 transition: node travels, chart incoming ═════════════
  await page.keyboard.press("ArrowRight");
  await sleep(430);
  const morph = await page.evaluate(() => ({
    node: getComputedStyle(document.querySelector(".ffnode-pos")).transform,
    path: getComputedStyle(document.querySelector(".ffpath")).opacity,
    slide: document.querySelector(".frame").dataset.slide,
  }));
  const nm = /matrix\(([^)]+)\)/.exec(morph.node);
  const ne = nm ? parseFloat(nm[1].split(",")[4]) : 0;
  const nf = nm ? parseFloat(nm[1].split(",")[5]) : 0;
  check("09→10 node in transit (between anchors)",
    morph.slide === "imbalance" && ne < -1 && ne > -131 && nf < -1 && nf > -331,
    `slide=${morph.slide} tx=${ne} ty=${nf} path=${morph.path}`);
  await sleep(4300);

  // ══ 4. Slide 10 exact content + log math ════════════════════════════
  const f10 = await page.evaluate(() => {
    const label = (sel) => document.querySelector(sel)?.textContent?.trim() || "";
    const frame = document.querySelector(".frame").getBoundingClientRect();
    const inside = (el) => {
      const r = el.getBoundingClientRect();
      return r.left >= frame.left - 1 && r.right <= frame.right + 1 &&
        r.top >= frame.top - 1 && r.bottom <= frame.bottom + 1;
    };
    return {
      title: label("#im-heading"),
      figure: label(".im-viz") && label(".imbalance-canvas .slide-figure"),
      rows: [...document.querySelectorAll(".im-rowlb")].map((t) => t.textContent),
      counts: [...document.querySelectorAll(".im-count")].map((e) => e.textContent.trim()),
      bars: [...document.querySelectorAll(".im-bar")].map((b) => ({
        x: parseFloat(b.getAttribute("x")),
        w: parseFloat(b.getAttribute("width")),
      })),
      ticks: [...document.querySelectorAll(".im-tick")].map((t) => t.textContent),
      tickX: [...document.querySelectorAll(".im-tick")].map((t) => parseFloat(t.getAttribute("x"))),
      stat1: label(".im-stat:nth-of-type(1) .im-stat-value"),
      stat1sub: label(".im-stat .im-stat-sub"),
      stats: [...document.querySelectorAll(".im-stat-value")].map((e) => e.textContent.trim()),
      subs: [...document.querySelectorAll(".im-stat-sub")].map((e) => e.textContent.trim()),
      take: label(".im-take"),
      note: label(".im-note"),
      cnote: label(".im-cnote"),
      hlBenign: document.querySelectorAll(".im-hl-benign").length,
      hlRare: document.querySelectorAll(".im-hl-rare").length,
      node: getComputedStyle(document.querySelector(".ffnode-pos")).transform,
      spine: parseFloat(getComputedStyle(document.querySelector(".ffspine")).strokeDashoffset),
      everythingInside: [...document.querySelectorAll(".im-stat, .im-take, .im-note, .im-cnote, .im-count, #im-heading")]
        .every(inside),
    };
  });
  check("10 title exact", f10.title === "Target Classes and Imbalance", f10.title);
  check("10 figure present", f10.figure.includes("FIG. 10"), f10.figure);
  check("10 ten row labels exact",
    JSON.stringify(f10.rows) === JSON.stringify(CLASSES.map(([n]) => n)), f10.rows.join(" | "));
  check("10 ten counts exact",
    JSON.stringify(f10.counts) === JSON.stringify(CLASSES.map(([, v]) => comma(v))),
    f10.counts.join(", "));
  check("10 axis ticks exact (positive decades)",
    JSON.stringify(f10.ticks) === JSON.stringify(TICKS), f10.ticks.join(","));
  // Logarithmic accuracy: x = 775 + k·70.714, w = (log10 v + 1)·70.714
  const tickErr = f10.tickX.reduce((m, x, k) => Math.max(m, Math.abs(x - (X0 + k * PXDEC))), 0);
  check("10 tick positions match log decades", tickErr < 0.6, `maxErr=${tickErr.toFixed(3)}px`);
  const wErr = f10.bars.reduce((m, b, i) => Math.max(m, Math.abs(b.w - logW(CLASSES[i][1]))), 0);
  const allPositive = f10.bars.every((b) => b.w > 0 && b.x === X0);
  const monotonic = f10.bars.every((b, i) => i === 0 || b.w <= f10.bars[i - 1].w + 0.01);
  check("10 bar widths = exact log10 mapping, never zero, descending",
    wErr < 0.6 && allPositive && monotonic,
    `maxErr=${wErr.toFixed(3)}px min=${Math.min(...f10.bars.map((b) => b.w)).toFixed(1)}`);
  // Never linear: BENIGN (314,095) must not be ~10× the smallest bar.
  const ratio = f10.bars[0].w / f10.bars[9].w;
  check("10 widths are logarithmic, not linear", ratio < 7 && ratio > 4, `ratio=${ratio.toFixed(2)}`);
  check("10 stats: 75.3% BENIGN + 10 / 27 rare",
    f10.stats[0].replace(/\s/g, "") === "75.3%" && f10.stats[1].replace(/\s/g, "") === "10/27",
    f10.stats.join(" | "));
  check("10 stat subtitles exact",
    f10.subs[0] === "of test flows are BENIGN" &&
    f10.subs[1] === "classes have fewer than 20 test samples",
    f10.subs.join(" | "));
  check("10 scientific takeaway exact",
    f10.take === "Accuracy alone can hide poor detection of rare attacks.", f10.take);
  check("10 macro-metrics motivation present",
    f10.note.includes("macro-averaged evaluation metrics"), f10.note);
  check("10 chart honesty note (ten of 27)",
    f10.cnote.includes("not the") && f10.cnote.includes("27"), f10.cnote);
  check("10 BENIGN + two rare highlights", f10.hlBenign === 1 && f10.hlRare === 2,
    `benign=${f10.hlBenign} rare=${f10.hlRare}`);
  check("10 node parked at spine head + spine drawn",
    f10.node.includes("-131") && f10.spine === 0, `node=${f10.node} spine=${f10.spine}`);
  check("10 all blocks inside frame", f10.everythingInside, `${f10.everythingInside}`);

  // Row labels sit left of the bars; counts stay inside the frame
  const geom = await page.evaluate(() => {
    const labels = [...document.querySelectorAll(".im-rowlb")].map((t) => t.getBoundingClientRect().right);
    const barXs = [...document.querySelectorAll(".im-bar")].map((b) => b.getBoundingClientRect().left);
    return { maxLabel: Math.max(...labels), minBar: Math.min(...barXs) };
  });
  check("10 labels clear the bar origin", geom.maxLabel <= geom.minBar + 1,
    `labelRight=${geom.maxLabel.toFixed(1)} barLeft=${geom.minBar.toFixed(1)}`);

  // ══ 5. Slide 10 animation start / mid / end ═════════════════════════
  await page.keyboard.press("ArrowLeft"); await sleep(4600); // → 09
  await page.keyboard.press("ArrowRight"); // → 10, restart
  const barSamples = [];
  const t1 = Date.now();
  while (Date.now() - t1 < 4600) {
    const snap = await page.evaluate(() => ({
      slide: document.querySelector(".frame")?.dataset.slide,
      a: [...document.querySelectorAll(".im-bar")].map((b) => {
        const m = /matrix\(([^)]+)\)/.exec(getComputedStyle(b).transform);
        return m ? parseFloat(m[1].split(",")[0]) : 1;
      }),
      counts: [...document.querySelectorAll(".im-count")].map((e) => e.textContent.trim())[0],
      hl: parseFloat(getComputedStyle(document.querySelector(".im-hl-benign")).opacity),
    }));
    barSamples.push({ t: Date.now() - t1, ...snap });
    await sleep(180);
  }
  const be = barSamples.find((x) => x.slide === "imbalance") || barSamples[0];
  check("10 start: all bars at zero, first count at 0, glow hidden",
    be.slide === "imbalance" &&
    be.a.every((v) => v < 0.06) && be.counts === "0" && be.hl < 0.05,
    `t=${be.t} a0=${be.a[0]} c=${be.counts} hl=${be.hl}`);
  const bm = barSamples.find((x) => x.slide === "imbalance" && x.t >= 2000 && x.t <= 2700);
  const bmDone = bm ? bm.a.filter((v) => v > 0.97).length : -1;
  const bmGrow = bm ? bm.a.filter((v) => v > 0.06 && v < 0.97).length : -1;
  check("10 mid: earlier bars full, later bars growing, tail idle",
    bmDone >= 2 && bmGrow >= 2 && bmDone <= 8,
    `t=${bm && bm.t} done=${bmDone} growing=${bmGrow}`);
  const bf = barSamples[barSamples.length - 1];
  check("10 end: all bars full, count final, glow lit",
    bf.a.every((v) => v > 0.99) && bf.counts === "314,095" && bf.hl > 0.3,
    `a0=${bf.a[0].toFixed(3)} c=${bf.counts} hl=${bf.hl}`);

  // ══ 6. Navigation: 08 → 09 → 10 and reverse ═════════════════════════
  const seq = [];
  await page.keyboard.press("ArrowLeft"); await sleep(1400);
  seq.push((await slideState(page)).slide);
  await page.keyboard.press("ArrowLeft"); await sleep(6800);
  seq.push((await slideState(page)).slide);
  await page.keyboard.press("ArrowRight"); await sleep(4600);
  seq.push((await slideState(page)).slide);
  await page.keyboard.press("ArrowRight"); await sleep(4600);
  seq.push((await slideState(page)).slide);
  check("Nav: 10 → 09 → 08 → 09 → 10",
    JSON.stringify(seq) === JSON.stringify(["features", "preprocessing", "features", "imbalance"]),
    seq.join(" → "));

  await page.keyboard.press("Home"); await sleep(900);
  s = await slideState(page);
  check("Home → opening", s.slide === "opening", s.slide);
  await goTo(page, 10); await sleep(1800); // Slide 11 (ml)
  s = await slideState(page);
  check("→ slide 11", s.slide === "ml" && s.num === "11", `${s.slide}/${s.num}`);
  await page.keyboard.press("Home"); await sleep(900);
  await page.keyboard.press(" "); await sleep(1000);
  s = await slideState(page);
  check("Space advances opening → team", s.slide === "team", s.slide);
  await page.keyboard.press("f"); await sleep(600);
  const fsState = await page.evaluate(() => ({
    fs: !!document.fullscreenElement,
    notice: document.querySelector(".notice")?.textContent || "",
  }));
  check("F key fullscreen (or recovery notice)", fsState.fs || fsState.notice.length > 10, JSON.stringify(fsState));
  if (fsState.fs) { await page.keyboard.press("Escape"); await sleep(500); }

  // ══ 7. Reduced motion ═══════════════════════════════════════════════
  const rm = await browser.newPage();
  rm.on("pageerror", (e) => pageErrors.push("rm: " + String(e)));
  await rm.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await rm.setViewport({ width: 1440, height: 810 });
  await rm.goto(URL, { waitUntil: "networkidle0" });
  await sleep(500);
  await rm.click(".opening-slide .skip");
  await sleep(400);
  await goTo(rm, 10); // Slide 11 (ml)
  await sleep(900);
  await rm.keyboard.press("ArrowLeft"); // → 10 imbalance (RM resolves instantly)
  await sleep(900);
  const rm10 = await rm.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    a: [...document.querySelectorAll(".im-bar")].map((b) => {
      const t = getComputedStyle(b).transform;
      if (t === "none") return 1;
      const m = /matrix\(([^)]+)\)/.exec(t);
      return m ? parseFloat(m[1].split(",")[0]) : -1;
    }),
    counts: [...document.querySelectorAll(".im-count")].map((e) => e.textContent.trim()),
    hl: parseFloat(getComputedStyle(document.querySelector(".im-hl-benign")).opacity),
    spine: parseFloat(getComputedStyle(document.querySelector(".ffspine")).strokeDashoffset),
    node: getComputedStyle(document.querySelector(".ffnode-pos")).transform,
  }));
  check("RM: → 11 then 10 instant final bars + counts",
    rm10.slide === "imbalance" && rm10.a.every((v) => v === 1) &&
    rm10.counts[0] === "314,095" && rm10.counts[9] === "1",
    `${rm10.slide} a=${rm10.a[0]} c=${rm10.counts[0]}/${rm10.counts[9]}`);
  check("RM: 10 glow + spine + node resolved",
    rm10.hl > 0.3 && rm10.spine === 0 && rm10.node.includes("-131"),
    `hl=${rm10.hl} spine=${rm10.spine} node=${rm10.node}`);
  await rm.keyboard.press("ArrowLeft");
  await sleep(900);
  const rm09 = await rm.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    off: [...document.querySelectorAll(".fx-seg")].map((p) => parseFloat(getComputedStyle(p).strokeDashoffset)),
    tick: getComputedStyle(document.querySelector(".fx-tick")).transform,
    center: document.querySelector(".fx-center strong")?.textContent,
    path: parseFloat(getComputedStyle(document.querySelector(".ffpath")).strokeDashoffset),
    chips: [...document.querySelectorAll(".fx-chip")].every((c) => parseFloat(getComputedStyle(c).opacity) > 0.9),
  }));
  check("RM: back to 09 — segments drawn, ticks seated, count final",
    rm09.slide === "features" && rm09.off.every((o) => Math.abs(o) < 0.02) &&
    rm09.tick === "none" && rm09.center === "84",
    `${rm09.slide} off0=${rm09.off[0]} tick=${rm09.tick} c=${rm09.center}`);
  check("RM: 09 pathway + chips resolved",
    rm09.path === 0 && rm09.chips, `path=${rm09.path} chips=${rm09.chips}`);
  await rm.close();

  // ══ 8. Projector viewports: 1920×1080, 1440×810, 1366×768 ═══════════
  for (const vp of [{ w: 1920, h: 1080 }, { w: 1440, h: 810 }, { w: 1366, h: 768 }]) {
    await page.setViewport({ width: vp.w, height: vp.h });
    await sleep(400);
    await goTo(page, 10); // → 11 (ml) from wherever
    await sleep(1900);
    const v11 = await page.evaluate(() => {
      const frame = document.querySelector(".frame").getBoundingClientRect();
      const inside = (el) => {
        const r = el.getBoundingClientRect();
        return r.left >= frame.left - 1 && r.right <= frame.right + 1 &&
          r.top >= frame.top - 1 && r.bottom <= frame.bottom + 1;
      };
      return {
        slide: document.querySelector(".frame")?.dataset.slide,
        scrollX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollY: document.documentElement.scrollHeight > document.documentElement.clientHeight,
        cards: [...document.querySelectorAll(".ml-card")].length,
        // Slide 12 seeds a ModelSymbol too — count only Slide 11's own set.
        sym: [...document.querySelectorAll(".ml-canvas .ml-sym")].length,
        take: [...document.querySelectorAll(".ml-take, .ml-question, .ml-baseline")].every(inside),
        aspect: frame.width / frame.height,
      };
    });
    check(`${vp.w}×${vp.h}: 11 no scrollbars, cards + takeaway inside frame`,
      v11.slide === "ml" && !v11.scrollX && !v11.scrollY &&
      v11.cards === 3 && v11.sym === 3 && v11.take && Math.abs(v11.aspect - 16 / 9) < 0.02,
      JSON.stringify(v11));
    await page.keyboard.press("ArrowLeft"); // → 10 imbalance
    await sleep(1900);
    const v10 = await page.evaluate(() => {
      const frame = document.querySelector(".frame").getBoundingClientRect();
      const inside = (el) => {
        const r = el.getBoundingClientRect();
        return r.left >= frame.left - 1 && r.right <= frame.right + 1 &&
          r.top >= frame.top - 1 && r.bottom <= frame.bottom + 1;
      };
      return {
        slide: document.querySelector(".frame")?.dataset.slide,
        scrollX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollY: document.documentElement.scrollHeight > document.documentElement.clientHeight,
        stats: [...document.querySelectorAll(".im-stat, .im-take, .im-note")].every(inside),
        chart: [...document.querySelectorAll(".im-count, .im-cnote")].every(inside),
      };
    });
    check(`${vp.w}×${vp.h}: 10 no scrollbars, blocks inside frame`,
      v10.slide === "imbalance" && !v10.scrollX && !v10.scrollY && v10.stats && v10.chart,
      JSON.stringify(v10));
    await page.keyboard.press("ArrowLeft"); // → 09 features
    await sleep(4900);
    const v09 = await page.evaluate(() => {
      const frame = document.querySelector(".frame").getBoundingClientRect();
      const inside = (el) => {
        const r = el.getBoundingClientRect();
        return r.left >= frame.left - 1 && r.right <= frame.right + 1 &&
          r.top >= frame.top - 1 && r.bottom <= frame.bottom + 1;
      };
      return {
        slide: document.querySelector(".frame")?.dataset.slide,
        scrollX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        scrollY: document.documentElement.scrollHeight > document.documentElement.clientHeight,
        labels: [...document.querySelectorAll(".fx-gpos, .fx-center")].every(inside),
        blocks: [...document.querySelectorAll(".fx-chip, .fx-note, .fx-take, .fx-constraint, .fx-lane")].every(inside),
      };
    });
    check(`${vp.w}×${vp.h}: 09 no scrollbars, labels + blocks inside frame`,
      v09.slide === "features" && !v09.scrollX && !v09.scrollY && v09.labels && v09.blocks,
      JSON.stringify(v09));
    await page.setViewport({ width: 1440, height: 810 });
    await sleep(300);
  }

  // Chrome always probes /favicon.ico; only real 404s or JS errors count.
  const realErrors = pageErrors.filter((e) => !e.includes("Failed to load resource"));
  const real404 = notFound.filter((u) => !u.endsWith("/favicon.ico"));
  check("No page/console errors",
    realErrors.length === 0 && real404.length === 0,
    [...realErrors, ...real404].slice(0, 4).join(" | "));

  console.log(results.join("\n"));
  console.log(`\n${failures === 0 ? "ALL PASS" : "FAILURES"}: ${results.length - failures}/${results.length}`);
  await browser.close();
  process.exit(failures === 0 ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(2); });
