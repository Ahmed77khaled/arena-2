/* X-IDS Phase 07 validation suite — real Chromium against the dev server.
   Covers Slide 11 (Machine Learning Approach): roadmap count, content & exact
   counters, the 10→11 shared-element transition, model symbols, proportional
   80/20 split, takeaway/question, reduced motion, and projector viewports.
   Also spot-checks that slides 01–10 are unchanged.

   Adapted for the 13-slide review deck (Slides 12–13 landed after Phase 07):
   navigation now targets Slide 11 explicitly instead of pressing End, the
   roadmap expects 13 built slides, and Chrome's automatic favicon.ico 404 is
   no longer treated as an application error. */

const puppeteer = require("/tmp/pwtest/node_modules/puppeteer-core");

const URL = "http://localhost:5173/";
const results = [];
let failures = 0;

function check(name, cond, detail = "") {
  results.push(`${cond ? "PASS" : "FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`);
  if (!cond) failures++;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* Jump to a 0-based slide index regardless of how many slides exist now. */
async function goTo(page, index) {
  await page.keyboard.press("Home");
  await sleep(350);
  for (let i = 0; i < index; i++) {
    await page.keyboard.press("ArrowRight");
    await sleep(90);
  }
}

const LAUNCH = {
  executablePath: "/tmp/chromium",
  headless: "shell",
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--font-render-hinting=none"],
  env: { ...process.env, LD_LIBRARY_PATH: "/tmp/al2023/lib" },
  defaultViewport: { width: 1440, height: 810 },
};

(async () => {
  const browser = await puppeteer.launch(LAUNCH);
  const page = await browser.newPage();
  const pageErrors = [];
  const notFound = [];
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") pageErrors.push("console: " + m.text()); });
  page.on("response", (r) => { if (r.status() === 404) notFound.push(r.url()); });

  await page.goto(URL, { waitUntil: "networkidle0" });
  await sleep(700);

  // ══ 1. Roadmap count ════════════════════════════════════════════════
  const mount = await page.evaluate(() => {
    const bar = document.querySelector(".deck-progress");
    return {
      planned: bar?.children.length ?? 0,
      built: bar ? [...bar.children].filter((li) => ["built", "current"].includes(li.dataset.state)).length : 0,
    };
  });
  check("Roadmap: planned 24 slides", mount.planned === 24, JSON.stringify(mount));
  check("Roadmap: 13 implemented slides", mount.built === 13, JSON.stringify(mount));

  // ══ 2. Home / End navigation ════════════════════════════════════════
  await page.keyboard.press("Home");
  await sleep(900);
  let s = await page.evaluate(() => document.querySelector(".frame")?.dataset.slide);
  check("Home → opening (01)", s === "opening", s);

  await goTo(page, 10); // Slide 11 (ml) — the deck now continues to 13
  await sleep(7000); // entrance choreography ends ≈ 6s
  s = await page.evaluate(() => document.querySelector(".frame")?.dataset.slide);
  check("Home + 10× → Slide 11 (ml)", s === "ml", s);

  // ══ 3. Slide 11 exact content ═══════════════════════════════════════
  const ml = await page.evaluate(() => {
    const txt = (sel) => document.querySelector(sel)?.textContent?.trim();
    const sym = (cls) => {
      const el = document.querySelector(cls);
      if (!el) return { present: false };
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return { present: true, visible: r.width > 0 && r.height > 0 && +cs.opacity > 0.05,
        drawn: [...el.querySelectorAll("path,circle")].every((p) => parseFloat(getComputedStyle(p).strokeDashoffset) < 0.02) };
    };
    const trainW = parseFloat(getComputedStyle(document.querySelector(".ml-stream-train")).strokeWidth);
    const testW = parseFloat(getComputedStyle(document.querySelector(".ml-stream-test")).strokeWidth);
    return {
      flows: txt(".ml-count-main"),
      train: txt(".ml-split-count.ml-train span"),
      test: txt(".ml-split-count.ml-test span"),
      takeaway: txt(".ml-take"),
      question: txt(".ml-question"),
      baseline: txt(".ml-baseline"),
      cards: document.querySelectorAll(".ml-card").length,
      dt: sym(".ml-sym-dt"),
      rf: sym(".ml-sym-rf"),
      xgb: sym(".ml-sym-xgb"),
      streams: document.querySelectorAll(".ml-stream").length,
      evalVis: (() => { const e = document.querySelector(".ml-eval"); const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; })(),
      trainW, testW,
      node: getComputedStyle(document.querySelector(".ffnode-pos")).transform,
    };
  });
  check("11 counter: 2,084,722 FLOWS", ml.flows === "2,084,722", ml.flows);
  check("11 counter: 1,667,777 train rows", ml.train === "1,667,777", ml.train);
  check("11 counter: 416,945 test rows", ml.test === "416,945", ml.test);
  check("11 takeaway exact", ml.takeaway === "Same Data Split. Fair Model Comparison.", ml.takeaway);
  check("11 cinematic question exact", ml.question === "How does a machine make a decision?", ml.question);
  check("11 baseline note exact", ml.baseline === "Start with one balanced Decision Tree, then compare it with Random Forest and XGBoost.", ml.baseline);
  check("11 three model cards", ml.cards === 3, String(ml.cards));
  check("11 DT symbol visible + drawn", ml.dt.present && ml.dt.visible && ml.dt.drawn, JSON.stringify(ml.dt));
  check("11 RF symbol visible + drawn", ml.rf.present && ml.rf.visible && ml.rf.drawn, JSON.stringify(ml.rf));
  check("11 XGB symbol visible + drawn", ml.xgb.present && ml.xgb.visible && ml.xgb.drawn, JSON.stringify(ml.xgb));
  check("11 pipeline streams drawn", ml.streams === 5, String(ml.streams));
  check("11 evaluation stage visible", ml.evalVis, String(ml.evalVis));
  check("11 split proportional (train ≈ 4× test width)", ml.trainW > ml.testW * 3 && ml.trainW < ml.testW * 5,
    `train=${ml.trainW} test=${ml.testW}`);
  check("11 node parked at ml coords (translate -527,-68)", ml.node.includes("-527") && ml.node.includes("-68"), ml.node);

  // User-requested layout correction: all concluding copy lives in one
  // dedicated band below the diagram — never over the train/test paths,
  // never over the footer, never floating as unrelated fragments.
  const band = await page.evaluate(() => {
    const fr = document.querySelector(".frame").getBoundingClientRect();
    const foot = document.querySelector(".deck-bar").getBoundingClientRect();
    const b = document.querySelector(".ml-summary-band");
    if (!b) return { present: false };
    const raw = b.getBoundingClientRect();
    const br = { t: raw.top, b: raw.bottom, l: raw.left, r: raw.right,
      top: raw.top, bottom: raw.bottom, left: raw.left, right: raw.right };
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { t: r.top, b: r.bottom, l: r.left, r: r.right };
    };
    const take = rect(".ml-take"), base = rect(".ml-baseline"), q = rect(".ml-question");
    const contains = (el, box) => el && el.l >= box.l - 1 && el.r <= box.r + 1 &&
      el.t >= box.t - 1 && el.b <= box.b + 1;
    const overlap = (a, c) => a && c && a.t < c.b - 1 && c.t < a.b - 1 &&
      a.l < c.r - 1 && c.l < a.r - 1;
    const bandBox = { t: br.top, b: br.bottom, l: br.left, r: br.right };
    const onDiagram = [...document.querySelectorAll(
      ".ml-split-count, .ml-card, .ml-chip, .ml-eval, .ml-stream-train, .ml-stream-test"
    )].some((el) => {
      const r = el.getBoundingClientRect();
      return overlap(bandBox, { t: r.top, b: r.bottom, l: r.left, r: r.right });
    });
    return {
      present: true,
      contains: contains(take, br) && contains(base, br) && contains(q, br),
      inFrame: br.left >= fr.left - 1 && br.right <= fr.right + 1 &&
        br.top >= fr.top - 1 && br.bottom <= fr.bottom + 1,
      clearsFooter: br.bottom <= foot.top - 1,
      belowDiagram: br.top >= fr.top + 0.78 * fr.height,
      textsApart: !overlap(take, base) && !overlap(take, q) && !overlap(base, q),
      onDiagram,
    };
  });
  check(
    "11 summary band groups all concluding copy below the diagram",
    band.present && band.contains && band.inFrame && band.clearsFooter &&
      band.belowDiagram && band.textsApart && !band.onDiagram,
    JSON.stringify(band)
  );

  // Mid-animation: counters must be whole numbers (no fractional flicker).
  // Force a replay of the 11 entrance, then sample while counters are animating.
  await page.keyboard.press("ArrowLeft"); // → 10 imbalance
  await sleep(1600);
  await page.keyboard.press("ArrowRight"); // → 11 ml (replay entrance)
  await sleep(1400); // mid entrance, counters animating
  const midCounters = await page.evaluate(() => {
    const grab = (sel) => document.querySelector(sel)?.textContent?.trim() ?? "";
    return [grab(".ml-count-main"), grab(".ml-split-count.ml-train span"), grab(".ml-split-count.ml-test span")];
  });
  const allIntegers = midCounters.every((c) => /^[0-9,]+$/.test(c) && !c.includes(".") && !c.includes("e"));
  check("Counters show integers mid-animation (no decimals)", allIntegers, JSON.stringify(midCounters));
  await sleep(5500); // let the entrance settle to final values

  await page.screenshot({ path: "/tmp/pwtest/ml-final.png" });

  // ══ 4. Slides 01–10 unchanged (spot checks) ══════════════════════════
  await page.keyboard.press("ArrowLeft"); // → 10 imbalance
  await sleep(4500);
  s = await page.evaluate(() => document.querySelector(".frame")?.dataset.slide);
  check("Reverse: 11 → 10 imbalance", s === "imbalance", s);
  const im = await page.evaluate(() => ({
    bars: document.querySelectorAll(".im-bar").length,
    count: document.querySelector(".im-count")?.textContent?.trim(),
  }));
  check("10 unchanged: 10 class bars + 314,095 first count", im.bars === 10 && im.count === "314,095", JSON.stringify(im));
  await page.keyboard.press("ArrowLeft"); // → 09 features
  await sleep(4600);
  s = await page.evaluate(() => document.querySelector(".frame")?.dataset.slide);
  check("Reverse: 10 → 09 features", s === "features", s);
  const fx = await page.evaluate(() => document.querySelector(".fx-center strong")?.textContent?.trim());
  check("09 unchanged: centre value 84", fx === "84", fx);
  await goTo(page, 10); // back to 11
  await sleep(7000);
  s = await page.evaluate(() => document.querySelector(".frame")?.dataset.slide);
  check("Forward: → 11 again", s === "ml", s);

  // ══ 5. Reduced motion ═══════════════════════════════════════════════
  const rm = await browser.newPage();
  rm.on("pageerror", (e) => pageErrors.push("rm: " + String(e)));
  await rm.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await rm.setViewport({ width: 1440, height: 810 });
  await rm.goto(URL, { waitUntil: "networkidle0" });
  await sleep(500);
  await rm.click(".opening-slide .skip");
  await sleep(400);
  await goTo(rm, 10); // Slide 11
  await sleep(800);
  const rm11 = await rm.evaluate(() => {
    const txt = (sel) => document.querySelector(sel)?.textContent?.trim();
    const symDrawn = (cls) => {
      const el = document.querySelector(cls);
      if (!el) return false;
      return [...el.querySelectorAll("path,circle")].every((p) => parseFloat(getComputedStyle(p).strokeDashoffset) < 0.02);
    };
    return {
      slide: document.querySelector(".frame")?.dataset.slide,
      flows: txt(".ml-count-main"),
      train: txt(".ml-split-count.ml-train span"),
      test: txt(".ml-split-count.ml-test span"),
      takeaway: txt(".ml-take"),
      question: txt(".ml-question"),
      dt: symDrawn(".ml-sym-dt"), rf: symDrawn(".ml-sym-rf"), xgb: symDrawn(".ml-sym-xgb"),
      node: getComputedStyle(document.querySelector(".ffnode-pos")).transform,
      cards: document.querySelectorAll(".ml-card").length,
    };
  });
  check("RM: → 11 instantly", rm11.slide === "ml", rm11.slide);
  check("RM: counters land immediately (2,084,722 / 1,667,777 / 416,945)",
    rm11.flows === "2,084,722" && rm11.train === "1,667,777" && rm11.test === "416,945", JSON.stringify(rm11));
  check("RM: takeaway + question shown", rm11.takeaway?.length > 10 && rm11.question?.length > 10, JSON.stringify(rm11));
  check("RM: all three symbols drawn", rm11.dt && rm11.rf && rm11.xgb, JSON.stringify(rm11));
  check("RM: 11 parked node at ml coords", rm11.node.includes("-527") && rm11.node.includes("-68"), rm11.node);
  check("RM: three model cards present", rm11.cards === 3, String(rm11.cards));
  await rm.close();

  // ══ 6. Projector viewports ══════════════════════════════════════════
  for (const vp of [{ w: 1920, h: 1080 }, { w: 1440, h: 810 }, { w: 1366, h: 768 }]) {
    await page.setViewport({ width: vp.w, height: vp.h });
    await sleep(400);
    await goTo(page, 10);
    await sleep(2200);
    const v = await page.evaluate(() => {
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
        cards: document.querySelectorAll(".ml-card").length,
        // Slide 12 seeds a ModelSymbol too — count only Slide 11's own set.
        sym: document.querySelectorAll(".ml-canvas .ml-sym").length,
        overlays: [...document.querySelectorAll(".ml-take, .ml-question, .ml-baseline, .ml-core-count, .ml-chip, .ml-classlabel")].every(inside),
        aspect: frame.width / frame.height,
      };
    });
    check(`${vp.w}×${vp.h}: 11 renders, no scroll, 3 cards + 3 symbols + overlays inside frame`,
      v.slide === "ml" && !v.scrollX && !v.scrollY && v.cards === 3 && v.sym === 3 &&
      v.overlays && Math.abs(v.aspect - 16 / 9) < 0.02,
      JSON.stringify(v));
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
})().catch((e) => { console.error("TEST07 FAILED:", e); process.exit(1); });
