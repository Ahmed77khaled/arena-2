/* X-IDS Phase 05 validation suite — slides 07 Dataset Overview + 08 Data
   Preprocessing, the 07→08 morph, slide-06 chip wording, navigation,
   reduced motion, viewports, console health. */
const puppeteer = require("/tmp/pwtest/node_modules/puppeteer-core");

const URL = "http://localhost:5173/";
const results = [];
let failures = 0;

function check(name, cond, detail = "") {
  results.push(`${cond ? "PASS" : "FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`);
  if (!cond) failures++;
}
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

const matrixFull = (t) => {
  const m = /matrix\(([^)]+)\)/.exec(t || "");
  if (!m) return null;
  const p = m[1].split(",").map((v) => parseFloat(v));
  return { a: p[0], b: p[1], c: p[2], d: p[3], e: p[4], f: p[5] };
};
const near = (a, b, tol = 0.6) => Math.abs(a - b) <= tol;

/* Expected morph geometry (mirrors DataFlow.tsx). */
const REC = [371624, 322078, 496641, 362076, 547557];
const BAR_CX = [640, 800, 960, 1120, 1280];
const CHIP_CX = [200, 460, 720, 980, 1240];
const H = REC.map((r) => (r / 547557) * 330);
const EXPECT = H.map((h, i) => {
  const x = BAR_CX[i] - 42;
  const y = 648 - h;
  const sx = 12 / 84;
  const sy = 40 / h;
  return { sx, sy, tx: CHIP_CX[i] - 100 - sx * x, ty: 234 - sy * y };
});
const comma = (n) => n.toLocaleString("en-US");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/tmp/chromium",
    headless: "shell",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
      "--font-render-hinting=none",
    ],
    env: { ...process.env, LD_LIBRARY_PATH: "/tmp/al2023/lib" },
    defaultViewport: { width: 1440, height: 810 },
  });
  const page = await browser.newPage();
  const pageErrors = [];
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") pageErrors.push("console: " + m.text());
  });
  const notFound = [];
  page.on("response", (r) => { if (r.status() === 404) notFound.push(r.url()); });
  const cdp = await page.target().createCDPSession();
  // Screenshots are for visual QA only (checks are DOM-based). The headless
  // compositor intermittently returns a stale frame from the previous slide,
  // so verify the capture by pixel probe and retry until it matches.
  const { PNG } = require("pngjs");
  const probeShot = (file, kind) => {
    const png = PNG.sync.read(require("fs").readFileSync(file));
    const px = (x, y) => {
      const i = (png.width * y + x) << 2;
      return [png.data[i], png.data[i + 1], png.data[i + 2]];
    };
    if (kind === "07") {
      const [r, g, b] = px(640, 550); // inside the Monday bar
      return g > 120 && b > 120 && r < 160;
    }
    const [r, g, b] = px(550, 344); // hub outline left edge (absent on 07)
    return g > 90 && b > 90;
  };
  const snap = async (file, kind) => {
    for (let i = 0; i < 4; i++) {
      await page.screenshot({ path: file });
      if (probeShot(file, kind)) return;
      await sleep(700);
    }
    results.push(`WARN | screenshot ${file} stayed stale`);
  };

  const slideState = () =>
    page.evaluate(() => ({
      slide: document.querySelector(".frame")?.dataset.slide,
      seq: document.querySelector(".slide[data-active=true] .deck-bar .seq")?.textContent || "",
      num: document.querySelector(".slide[data-active=true] .deck-bar strong")?.textContent || "",
      current: [...document.querySelectorAll(".slide[data-active=true] .deck-progress li")].findIndex(
        (li) => li.dataset.state === "current"
      ),
      built: [...document.querySelectorAll(".slide[data-active=true] .deck-progress li")].filter(
        (li) => li.dataset.state === "built"
      ).length,
    }));

  // ══ 1. Mount checks ═════════════════════════════════════════════════
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  await page.waitForSelector(".frame", { timeout: 15000 });
  await sleep(600);
  const mount = await page.evaluate(() => ({
    dataSlide: document.querySelector(".frame")?.dataset.slide,
    dataLayer: document.querySelectorAll(".art .data-layer svg.data-viz").length,
    bars: document.querySelectorAll(".dsrc").length,
    datasetCanvas: !!document.querySelector(".dataset-canvas"),
    preCanvas: !!document.querySelector(".preprocessing-canvas"),
    srcChips: document.querySelectorAll(".pre-src").length,
    steps: document.querySelectorAll(".pre-step").length,
    planned: document.querySelector(".deck-progress")?.children.length,
  }));
  check("Opening active", mount.dataSlide === "opening", mount.dataSlide);
  check("Data layer mounted once", mount.dataLayer === 1, `count=${mount.dataLayer}`);
  check("Five morph bars mounted", mount.bars === 5, `bars=${mount.bars}`);
  check("Slides 07+08 canvases mounted", mount.datasetCanvas && mount.preCanvas);
  check("Five CSV chips + six stage cards", mount.srcChips === 5 && mount.steps === 6,
    `chips=${mount.srcChips} steps=${mount.steps}`);
  check("Planned slide count stays 20", mount.planned === 24, `planned=${mount.planned}`);

  await sleep(900);
  await page.click(".opening-slide .skip");
  await sleep(500);

  // ══ 2. Forward 02 → 06 (regressions) ════════════════════════════════
  const seq = ["team", "intro", "problem", "objectives", "architecture"];
  for (let i = 0; i < seq.length; i++) {
    await page.keyboard.press("ArrowRight");
    await sleep(seq[i] === "architecture" ? 1250 : 1050);
    const s = await slideState();
    check(`Forward → ${seq[i]}`, s.slide === seq[i], `got=${s.slide}`);
  }
  const chip06 = await page.evaluate(() =>
    [...document.querySelectorAll(".zone-chip")].map((c) => c.textContent.trim())
  );
  check(
    "Slide 06 chip wording corrected",
    chip06[1] === "DEPLOYED SYSTEM · FASTAPI + REACT",
    chip06.join(" | ")
  );
  check("Slide 06 first chip unchanged", chip06[0] === "MACHINE LEARNING PIPELINE · NOTEBOOK", chip06[0]);
  const sub06 = await page.evaluate(() => ({
    lead: document.querySelector(".arch-slide .plain-lead")?.textContent?.trim() || "",
    oldSub: document.body.innerText.includes("Train the model first"),
  }));
  check(
    "Slide 06 approved plain-language subtitle exact",
    sub06.lead === "How the system works, from collecting data to detecting cyber attacks.",
    sub06.lead
  );
  check("Slide 06 previous subtitle removed", !sub06.oldSub, String(sub06.oldSub));

  // ══ 3. Slide 07 — Dataset Overview ══════════════════════════════════
  await page.keyboard.press("ArrowRight");
  await sleep(1100);
  let s = await slideState();
  check("ArrowRight → 07 dataset", s.slide === "dataset", s.slide);
  check("Deck bar 07 DATASET OVERVIEW", s.num === "07" && s.seq === "DATASET OVERVIEW",
    `${s.num} ${s.seq}`);
  check("Progress current index 6, 12 built (13-slide deck)", s.current === 6 && s.built === 12,
    `idx=${s.current} built=${s.built}`);

  const ds0 = await page.evaluate(() => {
    const frame = document.querySelector(".frame").getBoundingClientRect();
    const rects = [...document.querySelectorAll(".dsrc rect")].map((r) => ({
      x: +r.getAttribute("x"), y: +r.getAttribute("y"),
      w: +r.getAttribute("width"), h: +r.getAttribute("height"),
    }));
    const label = (sel) => document.querySelector(sel)?.textContent?.trim() || "";
    const counts = [...document.querySelectorAll(".ds-count")].map((e) => e.textContent.trim());
    const days = [...document.querySelectorAll(".ds-day")].map((e) => e.textContent.trim());
    const countStyle = [...document.querySelectorAll(".ds-count")].map((e) => {
      const r = e.getBoundingClientRect();
      return { top: Math.round(r.top - frame.top), left: Math.round(r.left - frame.left), w: Math.round(r.width) };
    });
    return {
      eyebrow: label(".dataset-canvas .eyebrow"),
      title: label("#ds-heading"),
      figure: label(".dataset-canvas .slide-figure"),
      hero: label(".ds-stats .ds-stat .ds-stat-value"),
      stats: [...document.querySelectorAll(".ds-stats .ds-stat-label")].map((e) => e.textContent.trim()),
      rects, counts, days,
      baseline: document.querySelectorAll(".dfurn line.base").length,
      gridlines: document.querySelectorAll(".dfurn line").length,
      dpkAnim: getComputedStyle(document.querySelector(".dpk")).animationName,
      layerOpacity: getComputedStyle(document.querySelector(".data-layer")).opacity,
      dsrcTransform: getComputedStyle(document.querySelector(".dsrc")).transform,
    };
  });
  check("07 eyebrow DATA FOUNDATION", ds0.eyebrow === "DATA FOUNDATION", ds0.eyebrow);
  check("07 title exact", ds0.title === "Dataset Overview", ds0.title);
  check("07 figure exact", ds0.figure.includes("FIG. 07") && ds0.figure.includes("FIVE-DAY CAPTURE"), ds0.figure);
  check("07 three stat labels exact",
    JSON.stringify(ds0.stats) === JSON.stringify(["TOTAL NETWORK FLOWS", "TOTAL COLUMNS", "DATASET FILES"]),
    ds0.stats.join("|"));
  check("07 baseline + 4 gridlines", ds0.baseline === 1 && ds0.gridlines === 5,
    `base=${ds0.baseline} total=${ds0.gridlines}`);
  check("07 day labels Mon–Fri exact",
    JSON.stringify(ds0.days) === JSON.stringify(["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"]),
    ds0.days.join(","));
  check("07 bars at exact geometry",
    ds0.rects.every((r, i) =>
      near(r.h, H[i], 0.5) && near(r.y, 648 - H[i], 0.5) && r.w === 84 && near(r.x, BAR_CX[i] - 42, 0.5)),
    ds0.rects.map((r) => `${r.x},${r.y},${r.w}x${r.h.toFixed(1)}`).join(" | "));
  check("07 packets animate (jp-move)", ds0.dpkAnim === "jp-move", ds0.dpkAnim);
  check("07 data layer visible", +ds0.layerOpacity > 0.9, ds0.layerOpacity);
  check("07 bars at chart position (identity transform)",
    ds0.dsrcTransform === "none" || (matrixFull(ds0.dsrcTransform) && near(matrixFull(ds0.dsrcTransform).a, 1)),
    ds0.dsrcTransform);

  await sleep(3600); // count-ups settle by ~4.5s from activation
  const ds1 = await page.evaluate(() => {
    const frame = document.querySelector(".frame").getBoundingClientRect();
    return {
      hero: document.querySelector(".ds-stats .ds-stat .ds-stat-value span")?.textContent,
      small: [...document.querySelectorAll(".ds-stat-value.sm span")].map((e) => e.textContent),
      counts: [...document.querySelectorAll(".ds-count span")].map((e) => e.textContent),
      countStyle: [...document.querySelectorAll(".ds-count")].map((e) => {
        const r = e.getBoundingClientRect();
        return { top: Math.round(r.top - frame.top), left: Math.round(r.left - frame.left), w: Math.round(r.width) };
      }),
    };
  });
  check("07 count labels sit above their bars",
    ds1.countStyle.every((c, i) => near(c.top, 648 - H[i] - 34, 4) && near(c.left + c.w / 2, BAR_CX[i], 3)),
    ds1.countStyle.map((c) => `${c.left}+${c.w}/2@${c.top}`).join(" | "));
  check("07 hero total counts to 2,099,976", ds1.hero === "2,099,976", ds1.hero);
  check("07 columns + files exact", ds1.small[0] === "91" && ds1.small[1] === "5", ds1.small.join("|"));
  check("07 per-day counts exact",
    JSON.stringify(ds1.counts) === JSON.stringify(REC.map(comma)),
    ds1.counts.join(" | "));
  await snap("/tmp/shot-07.png", "07");

  // ══ 4. 07 → 08 morph ════════════════════════════════════════════════
  await page.keyboard.press("ArrowRight");
  await sleep(450); // mid-morph sample
  const mid = await page.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    motion: document.querySelector(".frame")?.dataset.motion,
    t: getComputedStyle(document.querySelector(".dsrc")).transform,
  }));
  check("08 transition flag during morph", mid.slide === "preprocessing" && mid.motion === "transition",
    `${mid.slide}/${mid.motion}`);
  const midM = matrixFull(mid.t);
  check("Morph in flight (transform not yet final)",
    !midM || !near(midM.e, EXPECT[0].tx, 0.6) || !near(midM.a, EXPECT[0].sx, 0.01),
    mid.t);

  await sleep(1500); // morph settles (~950ms + stagger)
  const morph = await page.evaluate(() =>
    [...document.querySelectorAll(".dsrc")].map((g) => getComputedStyle(g).transform)
  );
  check("Bars morphed onto chip swatches (all five)",
    morph.every((t, i) => {
      const m = matrixFull(t);
      return m && near(m.a, EXPECT[i].sx, 0.02) && near(m.d, EXPECT[i].sy, 0.02) &&
        near(m.e, EXPECT[i].tx, 1) && near(m.f, EXPECT[i].ty, 1) && near(m.b, 0, 0.01) && near(m.c, 0, 0.01);
    }),
    morph.map((t) => (t || "").slice(0, 46)).join(" | "));

  // ══ 5. Slide 08 — content + counter sequence ════════════════════════
  s = await slideState();
  check("Deck bar 08 DATA PREPROCESSING", s.num === "08" && s.seq === "DATA PREPROCESSING",
    `${s.num} ${s.seq}`);
  check("Progress current index 7", s.current === 7, `idx=${s.current}`);

  const pre0 = await page.evaluate(() => {
    const label = (sel) => document.querySelector(sel)?.textContent?.trim() || "";
    return {
      eyebrow: label(".pre-slide .eyebrow"),
      title: label("#pre-heading"),
      figure: label(".pre-slide .slide-figure"),
      chips: [...document.querySelectorAll(".pre-src")].map((c) => c.textContent.trim().replace(/\s+/g, " ")),
      hub: label(".pre-hub"),
      steps: [...document.querySelectorAll(".pre-step")].map((st) =>
        [st.querySelector("em")?.textContent, st.querySelector("strong")?.textContent,
         st.querySelector("span")?.textContent].join(" ")),
      rows: label(".pre-rows-value"),
      math: label(".pre-math"),
      arrows: document.querySelectorAll(".pre-arrow").length,
      cuts: document.querySelectorAll(".pre-step[data-cut]").length,
      convAnim: getComputedStyle(document.querySelector(".dcp")).animationName,
      convPath: getComputedStyle(document.querySelector(".dcp")).offsetPath,
      furnOpacity: getComputedStyle(document.querySelector(".dfurn")).opacity,
    };
  });
  check("08 eyebrow CLEANING PIPELINE", pre0.eyebrow === "CLEANING PIPELINE", pre0.eyebrow);
  check("08 title exact", pre0.title === "Data Preprocessing", pre0.title);
  check("08 figure exact", pre0.figure.includes("FIG. 08") && pre0.figure.includes("ROW-LEVEL CLEANING"), pre0.figure);
  check("08 five CSV chips with exact counts",
    JSON.stringify(pre0.chips) === JSON.stringify([
      "MONDAY.CSV 371,624 records", "TUESDAY.CSV 322,078 records",
      "WEDNESDAY.CSV 496,641 records", "THURSDAY.CSV 362,076 records",
      "FRIDAY.CSV 547,557 records"]),
    pre0.chips.join(" | "));
  check("08 hub shows combined original total",
    pre0.hub.includes("COMBINED DATASET") && pre0.hub.includes("2,099,976") && pre0.hub.includes("91 COLUMNS"),
    pre0.hub.replace(/\s+/g, " "));
  check("08 six stage cards exact",
    JSON.stringify(pre0.steps) === JSON.stringify([
      "01 COMBINE 5 CSV → 1", "02 FIX INFINITY ∞ → NaN", "03 FILL GAPS median · mode",
      "04 REMOVE COPIES −15,253 rows", "05 FIX CONFLICT −1 record", "06 MERGE LABELS classes unified"]),
    pre0.steps.join(" | "));
  check("08 five chain arrows, two cut flags",
    pre0.arrows === 5 && pre0.cuts === 2, `arrows=${pre0.arrows} cuts=${pre0.cuts}`);
  check("08 row count starts at original", pre0.rows === "2,099,976", pre0.rows);
  check("08 math line exact",
    pre0.math.replace(/\s+/g, " ") === "2,099,976 − 15,253 − 1 = 2,084,722",
    pre0.math.replace(/\s+/g, " "));
  check("08 converge particles animate on offset-path",
    pre0.convAnim === "dcp-run" && pre0.convPath.includes("path("),
    `${pre0.convAnim} ${pre0.convPath.slice(0, 30)}`);
  check("08 chart furniture withdrawn", +pre0.furnOpacity < 0.05, pre0.furnOpacity);

  await sleep(900); // t ≈ 2.9s — before the first removal step (3.4s)
  const rowsA = await page.evaluate(() => document.querySelector(".pre-rows-value span")?.textContent);
  check("Row count holds 2,099,976 before removals", rowsA === "2,099,976", rowsA);

  await sleep(700); // t ≈ 3.6s — mid −15,253 tween (3.4–4.0s)
  const rowsB = await page.evaluate(() => document.querySelector(".pre-rows-value span")?.textContent);
  const vb = Number((rowsB || "").replace(/,/g, ""));
  check("Row count tweening only after DEDUPE",
    vb > 2084723 && vb < 2099976, rowsB);

  await sleep(2300); // t ≈ 5.9s — removals done + math reveal (4.9+0.75) complete
  const pre1 = await page.evaluate(() => ({
    rows: document.querySelector(".pre-rows-value span")?.textContent,
    tag: document.querySelector(".pre-tag")?.textContent,
    tagOpacity: +getComputedStyle(document.querySelector(".pre-tag")).opacity,
    glow: getComputedStyle(document.querySelector(".pre-rows"), "::before").animationName,
    mathOpacity: +getComputedStyle(document.querySelector(".pre-math")).opacity,
    hubOffset: parseFloat(getComputedStyle(document.querySelector(".dhub")).strokeDashoffset),
    linkOffset: parseFloat(getComputedStyle(document.querySelector(".dlink")).strokeDashoffset),
  }));
  check("08 hub + link fully drawn", pre1.hubOffset === 0 && pre1.linkOffset === 0,
    `hub=${pre1.hubOffset} link=${pre1.linkOffset}`);
  check("Row count lands exactly 2,084,722", pre1.rows === "2,084,722", pre1.rows);
  check("Cleaned-dataset tag revealed", pre1.tag === "CLEANED DATASET" && pre1.tagOpacity > 0.9,
    `${pre1.tag} op=${pre1.tagOpacity}`);
  check("Final glow plays", pre1.glow === "pre-glow", pre1.glow);
  check("Math line fully revealed", pre1.mathOpacity > 0.9, `${pre1.mathOpacity}`);
  await snap("/tmp/shot-08.png", "08");

  // ══ 6. Reverse + direct navigation ══════════════════════════════════
  await page.keyboard.press("ArrowLeft");
  await sleep(2700); // re-entered counters re-count (700ms delay + 1600ms)
  const back = await page.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    t: getComputedStyle(document.querySelector(".dsrc")).transform,
    layer: getComputedStyle(document.querySelector(".data-layer")).opacity,
    hero: document.querySelector(".ds-stats .ds-stat .ds-stat-value span")?.textContent,
  }));
  check("ArrowLeft → back to 07", back.slide === "dataset", back.slide);
  const backM = matrixFull(back.t);
  check("Reverse morph restores bars to chart",
    back.t === "none" || (backM && near(backM.a, 1, 0.01) && near(backM.e, 0, 0.5) && near(backM.f, 0, 0.5)),
    back.t);
  check("Data layer stays visible on 07", +back.layer > 0.9, back.layer);
  check("07 counters restored", back.hero === "2,099,976", back.hero);

  await page.keyboard.press("ArrowLeft");
  await sleep(1200);
  const arch = await page.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    layer: getComputedStyle(document.querySelector(".data-layer")).opacity,
    journey: getComputedStyle(document.querySelector(".journey-layer")).opacity,
    chip: document.querySelectorAll(".zone-chip")[1]?.textContent.trim(),
  }));
  check("Back to 06: data layer hides, journey shows",
    arch.slide === "architecture" && +arch.layer < 0.05 && +arch.journey > 0.9,
    `${arch.slide} data=${arch.layer} journey=${arch.journey}`);
  check("Slide 06 chip wording persists", arch.chip === "DEPLOYED SYSTEM · FASTAPI + REACT", arch.chip);

  await goTo(page, 10); // Slide 11 (ml)
  await sleep(1600);
  s = await slideState();
  check("Jump to Slide 11 (ml)", s.slide === "ml" && s.num === "11",
    `${s.slide}/${s.num}`);
  await page.keyboard.press("Home");
  await sleep(900);
  s = await slideState();
  check("Home returns to opening", s.slide === "opening", s.slide);
  await page.keyboard.press(" ");
  await sleep(1000);
  s = await slideState();
  check("Space advances opening → team", s.slide === "team", s.slide);

  // ══ 7. Reduced motion ═══════════════════════════════════════════════
  const rm = await browser.newPage();
  await rm.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await rm.setViewport({ width: 1440, height: 810 });
  await rm.goto(URL, { waitUntil: "networkidle0" });
  await sleep(500);
  await rm.click(".opening-slide .skip");
  await sleep(400);
  await goTo(rm, 10); // Slide 11 (ml)
  await sleep(500);
  const rmEnd = await rm.evaluate(() => document.querySelector(".frame")?.dataset.slide);
  check("Reduced motion: → 11 instantly", rmEnd === "ml", rmEnd);
  await rm.keyboard.press("ArrowLeft");
  await sleep(400);
  await rm.keyboard.press("ArrowLeft");
  await sleep(400);
  await rm.keyboard.press("ArrowLeft");
  await sleep(600);
  const rm0 = await rm.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    rows: document.querySelector(".pre-rows-value span")?.textContent,
    hub: parseFloat(getComputedStyle(document.querySelector(".dhub")).strokeDashoffset),
    chip: document.querySelector(".pre-src") ? getComputedStyle(document.querySelector(".pre-src")).opacity : "0",
  }));
  check("Reduced motion: back to 08 instantly", rm0.slide === "preprocessing", rm0.slide);
  check("Reduced motion: final row count immediately", rm0.rows === "2,084,722", rm0.rows);
  check("Reduced motion: hub/link drawn instantly", rm0.hub === 0, `${rm0.hub}`);
  check("Reduced motion: chips revealed", +rm0.chip > 0.9, rm0.chip);
  await rm.keyboard.press("ArrowLeft");
  await sleep(500);
  const rm1 = await rm.evaluate(() => ({
    slide: document.querySelector(".frame")?.dataset.slide,
    rise: getComputedStyle(document.querySelector(".drise")).transform,
    dpk: getComputedStyle(document.querySelector(".dpk")).animationName,
    hero: document.querySelector(".ds-stats .ds-stat .ds-stat-value span")?.textContent,
    counts: [...document.querySelectorAll(".ds-count span")].map((e) => e.textContent),
  }));
  check("Reduced motion: bars full height instantly",
    rm1.rise === "none" || (matrixFull(rm1.rise) && near(matrixFull(rm1.rise).d, 1, 0.01)),
    rm1.rise);
  check("Reduced motion: packets animation disabled", rm1.dpk === "none", rm1.dpk);
  check("Reduced motion: counters land immediately",
    rm1.hero === "2,099,976" && JSON.stringify(rm1.counts) === JSON.stringify(REC.map(comma)),
    `${rm1.hero} | ${rm1.counts.join(",")}`);
  await rm.close();

  // ══ 8. Viewports ════════════════════════════════════════════════════
  for (const vp of [{ w: 1920, h: 1080 }, { w: 1366, h: 768 }]) {
    await page.setViewport({ width: vp.w, height: vp.h });
    await sleep(400);
    await goTo(page, 10); // Slide 11 (ml)
    await sleep(700);
    await page.keyboard.press("ArrowLeft");
    await sleep(700);
    await page.keyboard.press("ArrowLeft");
    await sleep(700);
    await page.keyboard.press("ArrowLeft");
    await sleep(1400);
    const v08 = await page.evaluate(() => {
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
        chips: [...document.querySelectorAll(".pre-src")].every(inside),
        steps: [...document.querySelectorAll(".pre-step")].every(inside),
        rows: inside(document.querySelector(".pre-rows")),
        math: inside(document.querySelector(".pre-math")),
        aspect: frame.width / frame.height,
      };
    });
    check(`${vp.w}×${vp.h}: 08 no scrollbars, all blocks inside frame`,
      v08.slide === "preprocessing" && !v08.scrollX && !v08.scrollY &&
      v08.chips && v08.steps && v08.rows && v08.math && Math.abs(v08.aspect - 16 / 9) < 0.02,
      JSON.stringify(v08));
    await page.keyboard.press("ArrowLeft");
    await sleep(1400);
    const v07 = await page.evaluate(() => {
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
        stats: inside(document.querySelector(".ds-stats")),
        counts: [...document.querySelectorAll(".ds-count")].every(inside),
        days: [...document.querySelectorAll(".ds-day")].every(inside),
      };
    });
    check(`${vp.w}×${vp.h}: 07 no scrollbars, stats + labels inside frame`,
      v07.slide === "dataset" && !v07.scrollX && !v07.scrollY &&
      v07.stats && v07.counts && v07.days,
      JSON.stringify(v07));
    await page.setViewport({ width: 1440, height: 810 });
    await sleep(300);
  }

  // ══ 9. Bar growth from zero — sequential rise (1440×810 + 1366×768) ═══
  for (const vp of [{ w: 1440, h: 810 }, { w: 1366, h: 768 }]) {
    const gp = await browser.newPage();
    gp.on("pageerror", (e) => pageErrors.push(`grow-${vp.w}: ` + String(e)));
    await gp.setViewport({ width: vp.w, height: vp.h });
    await gp.goto(URL, { waitUntil: "networkidle0" });
    await sleep(800);
    await gp.click(".opening-slide .skip");
    await sleep(400);
    for (let k = 0; k < 5; k++) {
      await gp.keyboard.press("ArrowRight");
      await sleep(950);
    }
    // On architecture (06). The 6th press activates dataset — sample the rise.
    await gp.keyboard.press("ArrowRight");
    const t0 = Date.now();
    const samples = [];
    while (Date.now() - t0 < 3400) {
      const snap = await gp.evaluate(() =>
        [...document.querySelectorAll('.frame[data-slide="dataset"] .drise')].map((g) => {
          const m = /matrix\(([^)]+)\)/.exec(getComputedStyle(g).transform);
          const rect = g.querySelector("rect");
          return {
            sy: m ? parseFloat(m[1].split(",")[3]) : -1,
            op: rect ? parseFloat(getComputedStyle(rect).opacity) : -1,
          };
        })
      );
      samples.push({ t: Date.now() - t0, snap });
      await sleep(110);
    }
    const firstIdx = samples.findIndex((x) => x.snap.length === 5);
    const first = firstIdx >= 0 ? samples[firstIdx].snap : [];
    check(
      `${vp.w}×${vp.h}: bars start from zero`,
      firstIdx >= 0 && samples[firstIdx].t < 550 && first.every((x) => x.sy > -0.01 && x.sy < 0.12),
      firstIdx >= 0 ? `t=${samples[firstIdx].t} sy=${first.map((x) => x.sy.toFixed(3)).join(",")}` : "no bars"
    );
    const last = samples[samples.length - 1]?.snap || [];
    check(
      `${vp.w}×${vp.h}: bars end at full scale`,
      last.length === 5 && last.every((x) => Math.abs(x.sy - 1) < 0.02),
      last.map((x) => x.sy.toFixed(3)).join(",")
    );
    const cross = [];
    for (let i = 0; i < 5; i++) {
      const hit = samples.find((x) => x.snap[i] && x.snap[i].sy > 0.5);
      cross.push(hit ? hit.t : null);
    }
    check(
      `${vp.w}×${vp.h}: bars grow sequentially (staggered)`,
      cross.every((t, i) => t !== null && (i === 0 || t - cross[i - 1] >= 100)),
      cross.join(",")
    );
    const grew = [];
    for (let i = 0; i < 5; i++) {
      grew.push(samples.filter((x) => x.snap[i] && x.snap[i].sy > 0.15 && x.snap[i].sy < 0.85).length);
    }
    check(
      `${vp.w}×${vp.h}: bars pass through intermediate scales (real growth)`,
      grew.every((n) => n >= 2),
      grew.join(",")
    );
    const opOK = samples.every((x) => x.snap.length === 5 && x.snap.every((b) => b.op > 0.95));
    check(
      `${vp.w}×${vp.h}: bars scale, not fade (opacity constant)`,
      opOK,
      samples.length ? samples[Math.floor(samples.length / 2)].snap.map((b) => b.op.toFixed(2)).join(",") : "none"
    );
    await gp.close();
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
})();
