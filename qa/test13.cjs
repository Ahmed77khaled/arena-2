/* Phase 13 — Slide 13 (Random Forest) validation.
   Covers: mount contract, the five-stage animation timeline, geometry at
   1920×1080 / 1366×768, phone-landscape (≤950px) stack clearance, reduced
   motion, replay on revisit, no auto-advance, touch swipe navigation and
   console health. Prints PASS/FAIL lines. Requires the vite dev server
   on :5173 and puppeteer-core resolvable from the repo. */
const puppeteer = require("puppeteer-core");

const URL = "http://localhost:5173/";
const EXEC = process.env.CHROME_PATH || "/tmp/chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const results = [];
let failures = 0;
const check = (name, ok, detail = "") => {
  results.push(`${ok ? "PASS" : "FAIL"} | ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
};

async function goTo(page, index) {
  await page.keyboard.press("Home");
  await sleep(350);
  for (let i = 0; i < index; i++) {
    await page.keyboard.press("ArrowRight");
    await sleep(90);
  }
}

async function gotoSlide13(page) {
  await page.keyboard.press("Space"); // skip the opening beat
  await sleep(250);
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("ArrowRight");
    await sleep(90);
  }
}

const rfState = (page) =>
  page.evaluate(() => {
    const frame = document.querySelector(".frame");
    const rect = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { t: r.top, b: r.bottom, l: r.left, r: r.right, w: r.width, h: r.height };
    };
    const fr = frame.getBoundingClientRect();
    const foot = document.querySelector(".deck-bar").getBoundingClientRect();
    const caps = [...document.querySelectorAll(".rf-cap")].map(
      (c) => +getComputedStyle(c).opacity
    );
    return {
      slide: frame.dataset.slide,
      num: document.querySelector(".slide[data-active=true] .deck-bar strong")?.textContent || "",
      fr: { w: fr.width, h: fr.height, t: fr.top, b: fr.bottom },
      footTop: foot.top,
      trees: [...document.querySelectorAll(".rf-tree")].map(
        (t) => +getComputedStyle(t).opacity
      ),
      caps,
      chips: [...document.querySelectorAll(".rf-chip")].map(
        (c) => +getComputedStyle(c).opacity
      ),
      tallyOp: +getComputedStyle(document.querySelector(".rf-tally")).opacity,
      meterT: [...document.querySelectorAll(".rf-meter span")].map(
        (m) => getComputedStyle(m).transform
      ),
      result: +getComputedStyle(document.querySelector(".rf-result")).opacity,
      strong: +getComputedStyle(document.querySelector(".rf-result strong")).opacity,
      strongText: document.querySelector(".rf-result strong").textContent,
      resultLabel:
        document.querySelector(".rf-result span")?.textContent || "",
      votes: document.querySelector(".rf-result small")?.textContent || "",
      note: +getComputedStyle(document.querySelector(".rf-demo-note")).opacity,
      capPx: parseFloat(getComputedStyle(document.querySelector(".rf-cap")).fontSize),
      railPPx: parseFloat(getComputedStyle(document.querySelector(".rf-note p")).fontSize),
      notePx: parseFloat(getComputedStyle(document.querySelector(".rf-demo-note")).fontSize),
      noteText: document.querySelector(".rf-demo-note")?.textContent || "",
      question: +getComputedStyle(document.querySelector(".rf-question")).opacity,
      questionPx: parseFloat(
        getComputedStyle(document.querySelector(".rf-question p")).fontSize
      ),
      questionText: document.querySelector(".rf-question p")?.textContent || "",
      packetOp: +getComputedStyle(document.querySelector(".rf-input-packet")).opacity,
      railNotes: document.querySelectorAll(".rf-note").length,
      railLit: [...document.querySelectorAll(".rf-note")].filter(
        (n) => +getComputedStyle(n).opacity > 0.5
      ).length,
      rects: {
        narration: rect(".rf-narration"),
        chips: rect(".rf-chips"),
        tally: rect(".rf-tally"),
        note: rect(".rf-demo-note"),
        question: rect(".rf-question"),
        rail: rect(".rf-rail"),
        railLast: rect(".rf-note:last-child"),
        title: rect(".rf-slide .deck-title"),
      },
      questionRectText: document.querySelector(".rf-question")?.textContent || "",
    };
  });

const overlap = (a, b) => a && b && a.t < b.b - 1 && b.t < a.b - 1 && a.l < b.r - 1 && b.l < a.r - 1;

(async () => {
  const pageErrors = [];
  const notFound = [];
  const browser = await puppeteer.launch({
    executablePath: EXEC,
    headless: "shell",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--font-render-hinting=none"],
    defaultViewport: { width: 1440, height: 810 },
  });
  const page = await browser.newPage();
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") pageErrors.push("console: " + m.text());
  });
  page.on("response", (r) => {
    if (r.status() === 404) notFound.push(r.url());
  });

  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  await page.waitForSelector(".frame", { timeout: 15000 });
  await sleep(600);

  /* ── 1. Mount contract ─────────────────────────────────────────────── */
  const mount = await page.evaluate(() => {
    const bar = document.querySelector(".deck-progress");
    return {
      planned: bar ? bar.children.length : 0,
      built: bar
        ? [...bar.children].filter((li) =>
            ["built", "current"].includes(li.dataset.state)
          ).length
        : 0,
      active: document.querySelector(".frame")?.dataset.slide || "",
    };
  });
  check(
    "mount: deck 13/24, opening active",
    mount.planned === 24 && mount.built === 13 && mount.active === "opening",
    JSON.stringify(mount)
  );

  /* ── 2. Five-stage timeline ───────────────────────────────────────── */
  await gotoSlide13(page);
  await sleep(1300); // stage 1 — bus + packet, forest still hidden
  const s1 = await rfState(page);
  check("stage 1: on Slide 13 (rf/13)", s1.slide === "rf" && s1.num === "13", `${s1.slide}/${s1.num}`);
  check(
    "stage 1: forest hidden, packet lit",
    s1.trees.every((t) => t < 0.05) && s1.packetOp > 0.3,
    `trees=${s1.trees.map((t) => t.toFixed(2))} packet=${s1.packetOp}`
  );
  check(
    "stage 1: narration line 01 visible",
    s1.caps[0] > 0.5,
    `caps=${s1.caps.map((c) => c.toFixed(2))}`
  );

  await sleep(2000); // ~3.3s — forest bloom under way
  const s2 = await rfState(page);
  check(
    "stage 2: forest bloom under way (staggered growth)",
    s2.trees.length === 5 && Math.max(...s2.trees) > 0.5,
    `trees=${s2.trees.map((t) => t.toFixed(2))}`
  );
  check(
    "stage 2: narration on line 02",
    s2.caps[1] >= 0.4,
    `caps=${s2.caps.map((c) => c.toFixed(2))}`
  );

  await sleep(1500); // ~4.8s — bloom finished, first chips landing
  const s3 = await rfState(page);
  check(
    "stage 2/3: all five trees grown before the votes land",
    s3.trees.every((t) => t > 0.9),
    `trees=${s3.trees.map((t) => t.toFixed(2))}`
  );
  const chipsUp = s3.chips.filter((c) => c > 0.9).length;
  check(
    "stage 3: prediction chips revealing in order",
    chipsUp >= 1 && chipsUp <= 4 && s3.chips[0] > 0.9,
    `chips=${s3.chips.map((c) => c.toFixed(2))}`
  );
  // Timing contract change (documented): the tally — which carries the
  // illustrative disclaimer — now opens with the first votes at 4.35s so
  // the disclaimer is on screen before/with the predictions, instead of
  // hiding until 7.2s after the result.
  check(
    "stage 3: tally + disclaimer open with the first votes",
    s3.tallyOp > 0.5,
    `tally=${s3.tallyOp}`
  );

  await sleep(700); // ~5.5s — votes landing, result not yet stamped
  const s3b = await rfState(page);
  check(
    "stage 3: disclaimer fully visible with the votes, before the stamped result",
    s3b.note > 0.9 && s3b.chips[0] > 0.9 && s3b.strong < 0.5,
    `note=${s3b.note} chip0=${s3b.chips[0]} strong=${s3b.strong}`
  );

  await sleep(2900); // ~8.4s — meter fully risen, result stamped
  const s4 = await rfState(page);
  const metersUp = s4.meterT.filter((t) => {
    if (t === "none" || /matrix\(1, 0, 0, 1,/.test(t)) return true;
    const sy = parseFloat((t.match(/matrix\([^,]+, [^,]+, [^,]+, ([^,]+)/) || [])[1]);
    return Number.isFinite(sy) && sy > 0.5;
  }).length;
  check(
    "stage 4: all five meter segments risen or rising past half",
    metersUp === 5,
    `meter=${JSON.stringify(s4.meterT)}`
  );
  check(
    "stage 4: result reads BENIGN, 3 of 5",
    s4.strong > 0.9 &&
      s4.strongText === "BENIGN" &&
      /3 of 5/.test(s4.votes) &&
      /FINAL CLASS/i.test(s4.resultLabel),
    `${s4.strongText} | ${s4.votes}`
  );
  check(
    "stage 4: narration holds line 04",
    s4.caps[3] > 0.5 && s4.caps.slice(0, 3).every((c) => c < 0.1),
    `caps=${s4.caps.map((c) => c.toFixed(2))}`
  );

  await sleep(1600); // ~9.3s — closing question in
  const s5 = await rfState(page);
  check(
    "stage 5: closing question shown, exact copy",
    s5.question > 0.9 &&
      s5.questionText === "What if the next tree could learn from previous mistakes?",
    `q=${s5.question} "${s5.questionText}"`
  );
  check(
    "stage 5: illustrative disclaimer shown",
    s5.note > 0.9 &&
      /Illustrative Example/.test(s5.noteText) &&
      /not actual X-IDS predictions/.test(s5.noteText),
    `note=${s5.note} "${s5.noteText}"`
  );
  check(
    "stage 5: question text ≥ 20px",
    s5.questionPx >= 20,
    `${s5.questionPx}px`
  );
  check(
    "stage 5: all eight rail notes lit",
    s5.railNotes === 8 && s5.railLit === 8,
    `notes=${s5.railNotes} lit=${s5.railLit}`
  );
  check(
    "stage 5: narration, rail and disclaimer readable (≥18/13/13px @1440)",
    s5.capPx >= 18 && s5.railPPx >= 13 && s5.notePx >= 13,
    `cap=${s5.capPx} rail=${s5.railPPx} note=${s5.notePx}`
  );

  /* ── 3. No auto-advance — the slide holds its final frame ─────────── */
  await sleep(2500);
  const hold = await rfState(page);
  check(
    "no auto-advance: still on rf with final state",
    hold.slide === "rf" &&
      hold.question > 0.9 &&
      hold.strongText === "BENIGN",
    `${hold.slide} q=${hold.question}`
  );

  /* ── 4. Geometry at 1920×1080 and 1366×768 ───────────────────────── */
  for (const vp of [
    { w: 1920, h: 1080 },
    { w: 1366, h: 768 },
  ]) {
    await page.setViewport({ width: vp.w, height: vp.h });
    await sleep(600);
    const g = await rfState(page);
    const aspect = Math.abs(g.fr.w / g.fr.h - 16 / 9) < 0.02;
    const inside =
      g.rects.question.b <= g.footTop + 1 &&
      g.rects.tally.b <= g.footTop + 1 &&
      g.rects.rail.b <= g.footTop + 1;
    const noOverlap =
      !overlap(g.rects.narration, g.rects.title) &&
      !overlap(g.rects.chips, g.rects.tally) &&
      !overlap(g.rects.tally, g.rects.question) &&
      !overlap(g.rects.rail, g.rects.question) &&
      !overlap(g.rects.railLast, g.rects.question);
    const railFits = g.rects.railLast && g.rects.rail && g.rects.railLast.b <= g.rects.rail.b + 1;
    const scrollX = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    const scrollY = await page.evaluate(
      () => document.documentElement.scrollHeight > document.documentElement.clientHeight
    );
    check(
      `${vp.w}×${vp.h}: 16:9 frame, no scroll, stack clears footer, no overlaps`,
      aspect && inside && noOverlap && railFits && !scrollX && !scrollY,
      JSON.stringify({
        aspect: +(g.fr.w / g.fr.h).toFixed(4),
        qB: +g.rects.question.b.toFixed(1),
        foot: +g.footTop.toFixed(1),
        railLastB: g.rects.railLast ? +g.rects.railLast.b.toFixed(1) : null,
        railB: g.rects.rail ? +g.rects.rail.b.toFixed(1) : null,
        scrollX,
        scrollY,
      })
    );
  }
  await page.setViewport({ width: 1440, height: 810 });
  await sleep(400);

  /* ── 5. Replay on revisit ─────────────────────────────────────────── */
  await page.keyboard.press("ArrowLeft");
  await sleep(1400);
  const away = await page.evaluate(() => document.querySelector(".frame").dataset.slide);
  check("revisit: leave Slide 13 → dt", away === "dt", away);
  await page.keyboard.press("ArrowRight");
  await sleep(800);
  await page.keyboard.press("ArrowRight");
  await sleep(1400);
  const back = await rfState(page);
  check(
    "revisit: returns to rf and restarts (forest regrows, question resets)",
    back.slide === "rf" &&
      back.question < 0.5 &&
      back.trees.some((t) => t < 0.9),
    `slide=${back.slide} q=${back.question} trees=${back.trees.map((t) => t.toFixed(2))}`
  );
  await sleep(8200); // let the timeline finish again
  const again = await rfState(page);
  check(
    "revisit: timeline completes again to BENIGN",
    again.slide === "rf" &&
      again.question > 0.9 &&
      again.strongText === "BENIGN",
    `${again.slide} q=${again.question} ${again.strongText}`
  );

  /* ── 6. Reduced motion — finished state, instantly ────────────────── */
  const rm = await browser.newPage();
  rm.on("pageerror", (e) => pageErrors.push("rm: " + String(e)));
  await rm.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await rm.setViewport({ width: 1440, height: 810 });
  await rm.goto(URL, { waitUntil: "networkidle0" });
  await sleep(500);
  await gotoSlide13(rm);
  await sleep(700);
  const r = await rm.evaluate(() => {
    const g = (sel) => document.querySelector(sel);
    const cs = (sel) => getComputedStyle(g(sel));
    return {
      slide: document.querySelector(".frame").dataset.slide,
      trees: [...document.querySelectorAll(".rf-tree")].map(
        (t) => +getComputedStyle(t).opacity
      ),
      caps: [...document.querySelectorAll(".rf-cap")].map(
        (c) => +getComputedStyle(c).opacity
      ),
      chips: [...document.querySelectorAll(".rf-chip")].map(
        (c) => +getComputedStyle(c).opacity
      ),
      tally: +cs(".rf-tally").opacity,
      meter: [...document.querySelectorAll(".rf-meter span")].map((m) =>
        getComputedStyle(m).transform
      ),
      result: +cs(".rf-result").opacity,
      strong: +cs(".rf-result strong").opacity,
      note: +cs(".rf-demo-note").opacity,
      question: +cs(".rf-question").opacity,
      packet: +cs(".rf-input-packet").opacity,
      seedcap: cs(".rf-seedcap").animationName,
      railLit: [...document.querySelectorAll(".rf-note")].filter(
        (n) => +getComputedStyle(n).opacity > 0.5
      ).length,
    };
  });
  const rmMeterDone = r.meter.every(
    (t) => t === "none" || /matrix\(1, 0, 0, 1,/.test(t)
  );
  check(
    "reduced motion: finished state shown instantly",
    r.slide === "rf" &&
      r.trees.every((t) => t > 0.9) &&
      r.chips.every((c) => c > 0.9) &&
      r.tally > 0.9 &&
      rmMeterDone &&
      r.result > 0.9 &&
      r.strong > 0.9 &&
      r.note > 0.9 &&
      r.question > 0.9,
    JSON.stringify({
      trees: r.trees,
      meter: r.meter,
      q: r.question,
      note: r.note,
    })
  );
  check(
    "reduced motion: last narration line only, transients off",
    r.caps[3] > 0.9 &&
      r.caps.slice(0, 3).every((c) => c < 0.1) &&
      r.packet < 0.1 &&
      r.seedcap === "none",
    `caps=${r.caps} packet=${r.packet} seed=${r.seedcap}`
  );
  check(
    "reduced motion: all rail notes lit",
    r.railLit === 8,
    `lit=${r.railLit}`
  );
  await rm.close();

  /* ── 7. Touch: swipe navigation on phone landscape ────────────────── */
  await page.setViewport({
    width: 844,
    height: 390,
    hasTouch: true,
    isMobile: true,
  });
  await sleep(500);
  // Land on rf first (we may be anywhere after the viewport change).
  await goTo(page, 12);
  await sleep(900);
  const swipe = async (fromX, toX) => {
    await page.touchscreen.touchStart(fromX, 195);
    for (let x = fromX; toX > fromX ? x <= toX : x >= toX; x += toX > fromX ? 40 : -40) {
      await page.touchscreen.touchMove(x, 195);
      await sleep(16);
    }
    await page.touchscreen.touchEnd();
    await sleep(700);
    return page.evaluate(() => document.querySelector(".frame").dataset.slide);
  };
  let s = await swipe(700, 240);
  check("touch: swipe left on last slide stays put", s === "rf", s);
  s = await swipe(240, 700);
  check("touch: swipe right returns to Decision Tree", s === "dt", s);
  s = await swipe(700, 240);
  check("touch: swipe left returns to Random Forest", s === "rf", s);

  /* Phone-landscape stack clearance (the ≤950px rules). */
  await sleep(9200); // let the timeline finish at this size
  const mob = await rfState(page);
  const mobClear =
    mob.rects.question.b < mob.footTop - 2 &&
    mob.rects.tally.b < mob.rects.question.t &&
    mob.rects.chips.b < mob.rects.tally.t &&
    (!mob.rects.railLast || mob.rects.railLast.b < mob.rects.question.t) &&
    (!mob.rects.railLast || !mob.rects.rail || mob.rects.railLast.b <= mob.rects.rail.b + 1);
  check(
    "844×390: stack clears footer, rail fits its box",
    mobClear,
    JSON.stringify({
      qB: +mob.rects.question.b.toFixed(1),
      foot: +mob.footTop.toFixed(1),
      tallyB: +mob.rects.tally.b.toFixed(1),
      railLastB: mob.rects.railLast ? +mob.rects.railLast.b.toFixed(1) : null,
      railB: mob.rects.rail ? +mob.rects.rail.b.toFixed(1) : null,
    })
  );
  await page.screenshot({ path: "/home/user/shots/touch-landscape.png" });

  /* ── 8. Console health ────────────────────────────────────────────── */
  const realErrors = pageErrors.filter((e) => !e.includes("Failed to load resource"));
  const real404 = notFound.filter((u) => !u.endsWith("/favicon.ico"));
  check(
    "No page/console errors (favicon 404 tolerated)",
    realErrors.length === 0 && real404.length === 0,
    [...realErrors, ...real404].slice(0, 4).join(" | ")
  );

  await browser.close();

  console.log(results.join("\n"));
  console.log(
    `\n${failures === 0 ? "ALL PASS" : "FAILURES"}: ${results.length - failures}/${results.length}`
  );
  process.exit(failures === 0 ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
