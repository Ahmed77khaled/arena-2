/* X-IDS readability-review regression — Slide 12 (Decision Tree).
   Covers the user-approved corrections:
     A. illustrative result moved up/right (905/580/27% design space),
        both disclaimer lines fully visible and clear of the final question;
     B. final question kept in its existing position (30% / 642 / 40%);
     C. Branches label aligned above its condition box; the condition box
        fits its text (max-content, no overflow) and clears the right-side
        explanatory panel.
   Plus: approved plain-language callouts/panel copy, containment at
   1440/1366/844×390, footer clearance, reduced-motion final state. */
const puppeteer = require("/tmp/pwtest/node_modules/puppeteer-core");

const URL = "http://localhost:5173/";
const results = [];
let failures = 0;

function check(name, cond, detail = "") {
  results.push(`${cond ? "PASS" : "FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`);
  if (!cond) failures++;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function gotoSlide12(page) {
  await page.keyboard.press("Home");
  await sleep(350);
  for (let i = 0; i < 11; i++) {
    await page.keyboard.press("ArrowRight");
    await sleep(90);
  }
}

const state = (page) =>
  page.evaluate(() => {
    const frame = document.querySelector(".frame").getBoundingClientRect();
    const foot = document.querySelector(".deck-bar").getBoundingClientRect();
    const rel = (r) => ({
      l: +(((r.left - frame.left) / frame.width) * 100).toFixed(3),
      t: +(((r.top - frame.top) / frame.height) * 100).toFixed(3),
      r: +(((r.right - frame.left) / frame.width) * 100).toFixed(3),
      b: +(((r.bottom - frame.top) / frame.height) * 100).toFixed(3),
      w: +((r.width / frame.width) * 100).toFixed(3),
      h: +((r.height / frame.height) * 100).toFixed(3),
      px: { l: r.left, t: r.top, r: r.right, b: r.bottom },
    });
    const grab = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        ...rel(r),
        op: +cs.opacity,
        text: (el.textContent || "").replace(/\s+/g, " ").trim(),
        scrollW: el.scrollWidth,
        clientW: el.clientWidth,
        fontSize: parseFloat(cs.fontSize),
      };
    };
    const callouts = [...document.querySelectorAll(".dt-slide .dt-callout")].map((el) => {
      const r = el.getBoundingClientRect();
      return { ...rel(r), op: +getComputedStyle(el).opacity,
        fontSize: parseFloat(getComputedStyle(el).fontSize),
        text: (el.textContent || "").trim() };
    });
    return {
      slide: document.querySelector(".frame").dataset.slide,
      num: document.querySelector(".slide[data-active=true] .deck-bar strong")?.textContent || "",
      footTop: foot.top,
      fr: { w: frame.width, h: frame.height },
      aspect: frame.width / frame.height,
      scrollX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollY: document.documentElement.scrollHeight > document.documentElement.clientHeight,
      callouts,
      cond1: grab(".dt-cond"),
      conds: [...document.querySelectorAll(".dt-cond")].map((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
          ...rel(r), op: +cs.opacity,
          text: (el.textContent || "").replace(/\s+/g, " ").trim(),
          scrollW: el.scrollWidth, clientW: el.clientWidth,
        };
      }),
      panel: grab(".dt-panel"),
      cls: grab(".dt-class"),
      q: grab(".dt-question"),
      framePx: { l: frame.left, t: frame.top, r: frame.right, b: frame.bottom },
    };
  });

const overlapPx = (a, b) =>
  a && b && a.t < b.b - 1 && b.t < a.b - 1 && a.l < b.r - 1 && b.l < a.r - 1;
const insidePx = (el, fr) =>
  el && el.l >= fr.l - 1 && el.r <= fr.r + 1 && el.t >= fr.t - 1 && el.b <= fr.b + 1;

(async () => {
  const pageErrors = [];
  const browser = await puppeteer.launch({
    executablePath: "/tmp/chromium",
    headless: "shell",
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--font-render-hinting=none"],
    env: { ...process.env, LD_LIBRARY_PATH: "/tmp/al2023/lib" },
    defaultViewport: { width: 1440, height: 810 },
  });
  const page = await browser.newPage();
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  const notFound = [];
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    if (/Failed to load resource/.test(m.text())) return; // tracked via responses
    pageErrors.push("console: " + m.text());
  });
  page.on("response", (r) => {
    if (r.status() === 404 && !/favicon\.ico/.test(r.url())) notFound.push(r.url());
  });

  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  await page.waitForSelector(".frame", { timeout: 15000 });
  await sleep(600);

  /* ── 1. Full animation state @1440×810 ─────────────────────────────── */
  await gotoSlide12(page);
  await sleep(10500); // last reveal 9.4s + 0.75s
  const s = await state(page);
  check("on Slide 12 (dt/12)", s.slide === "dt" && s.num === "12", `${s.slide}/${s.num}`);
  check("16:9, no scrollbars", Math.abs(s.aspect - 16 / 9) < 0.02 && !s.scrollX && !s.scrollY,
    JSON.stringify({ aspect: +s.aspect.toFixed(4), sx: s.scrollX, sy: s.scrollY }));

  const CO = ["Root Node — first question.", "Decision Nodes — ask yes/no questions.",
    "Branches — possible answers.", "Leaf Nodes — final class."];
  check("12 four plain-language callouts exact",
    s.callouts.length === 4 && s.callouts.every((c, i) => c.text === CO[i] && c.op > 0.9),
    s.callouts.map((c) => `${c.text}(${c.op})`).join(" | "));

  check("12 explanatory panel copy + position (1136/180/17.5%)",
    s.panel && s.panel.op > 0.9 &&
      /A tree asks simple questions about traffic/.test(s.panel.text) &&
      /Easy to follow/.test(s.panel.text) &&
      /Can memorise training data \(overfit\)/.test(s.panel.text) &&
      /Role in X-IDS: baseline model/.test(s.panel.text) &&
      Math.abs(s.panel.l - (1136 / 1440) * 100) < 1 &&
      Math.abs(s.panel.w - 17.5) < 1,
    JSON.stringify({ l: s.panel?.l, w: s.panel?.w, op: s.panel?.op }));

  /* ── Correction C: branches label above a condition box that fits ──── */
  const branches = s.callouts.find((c) => /Branches/.test(c.text));
  const cond2 = s.conds[1];
  check("12 condition box text containment (scrollWidth ≤ clientWidth)",
    s.conds.length === 2 && s.conds.every((c) => c.scrollW <= c.clientW + 1 && c.op > 0.9),
    JSON.stringify(s.conds.map((c) => ({ t: c.text, sw: c.scrollW, cw: c.clientW, op: c.op }))));
  check("12 condition box fitted at approved position (790/266, max-content)",
    cond2 && Math.abs(cond2.l - (790 / 1440) * 100) < 1 &&
      Math.abs(cond2.t - (266 / 810) * 100) < 1.2 && cond2.scrollW <= cond2.clientW + 1,
    JSON.stringify({ l: cond2?.l, t: cond2?.t, sw: cond2?.scrollW, cw: cond2?.clientW }));
  check("12 Branches label sits neatly above its condition",
    branches && cond2 && branches.b <= cond2.t + 1.5,
    `branches.b=${branches?.b} cond2.t=${cond2?.t}`);
  check("12 branches/condition clear the right-side panel (no collision)",
    branches && cond2 && s.panel &&
      !overlapPx(branches.px, s.panel.px) && !overlapPx(cond2.px, s.panel.px),
    `branches.r=${branches?.r} cond2.r=${cond2?.r} panel.l=${s.panel?.l}`);

  /* ── Corrections A + B: illustrative result vs final question ──────── */
  check("12 illustrative disclaimer visible with both lines at approved spot",
    s.cls && s.cls.op > 0.9 &&
      /Illustrative Example → BENIGN/.test(s.cls.text) &&
      /Illustrative path — not an actual model prediction./.test(s.cls.text) &&
      Math.abs(s.cls.l - (905 / 1440) * 100) < 1 &&
      Math.abs(s.cls.t - (580 / 810) * 100) < 1.2 &&
      Math.abs(s.cls.w - 27) < 1,
    JSON.stringify({ op: s.cls?.op, l: s.cls?.l, t: s.cls?.t, w: s.cls?.w }));
  check("12 disclaimer fully inside frame and clear of the final question",
    s.cls && insidePx(s.cls.px, s.framePx) && !overlapPx(s.cls.px, s.q.px),
    `cls.b=${s.cls?.b} q.t=${s.q?.t}`);
  check("12 final question unchanged (30% / 642 / 40%) with exact copy",
    s.q && s.q.op > 0.9 &&
      Math.abs(s.q.l - 30) < 0.6 &&
      Math.abs(s.q.t - (642 / 810) * 100) < 0.6 &&
      Math.abs(s.q.w - 40) < 0.6 &&
      s.q.text === "What if one tree isn't enough?",
    JSON.stringify({ l: s.q?.l, t: s.q?.t, w: s.q?.w, text: s.q?.text }));
  check("12 question clears the footer",
    s.q && s.q.px.b <= s.footTop + 1, `q.b=${s.q?.px.b} foot=${s.footTop}`);
  check("12 narrative font sizes (callout ≥15px, panel ≥15px, question ≥24px @1440)",
    s.callouts.every((c) => c.fontSize >= 15) && s.panel.fontSize >= 15 && s.q.fontSize >= 24,
    JSON.stringify({ co: s.callouts.map((c) => c.fontSize), panel: s.panel?.fontSize, q: s.q?.fontSize }));

  /* ── 2. Replay on revisit (before any mobile-viewport emulation) ───── */
  await page.keyboard.press("ArrowLeft");
  await sleep(1400);
  const away = await page.evaluate(() => document.querySelector(".frame").dataset.slide);
  check("revisit: leave Slide 12 → ml", away === "ml", away);
  await page.keyboard.press("ArrowRight");
  await sleep(2000);
  const back = await state(page);
  check("revisit: returns to dt and restarts (callouts reset)",
    back.slide === "dt" && back.callouts.every((c) => c.op < 0.5),
    `slide=${back.slide} ops=${back.callouts.map((c) => c.op).join(",")}`);
  await sleep(10500);
  const again = await state(page);
  check("revisit: timeline completes again (disclaimer + question visible)",
    again.slide === "dt" && again.cls.op > 0.9 && again.q.op > 0.9,
    `cls=${again.cls?.op} q=${again.q?.op}`);

  /* ── 3. Containment sweep: 1366×768 + 844×390 ─────────────────────── */
  for (const vp of [{ w: 1366, h: 768 }, { w: 844, h: 390, touch: true }]) {
    await page.setViewport({ width: vp.w, height: vp.h, hasTouch: !!vp.touch, isMobile: !!vp.touch });
    // Toggling isMobile reloads the page (deck resets to the opening) —
    // re-navigate to Slide 12 and let the timeline finish before measuring.
    if (vp.touch) {
      await page.waitForSelector(".frame", { timeout: 15000 });
      await sleep(500);
      await gotoSlide12(page);
      await sleep(10500);
    } else {
      await sleep(600);
    }
    const v = await state(page);
    const all = [...v.callouts, v.cond1, ...v.conds, v.panel, v.cls, v.q].filter(Boolean);
    const contained = all.every((el) => insidePx(el.px, v.framePx));
    const noOverlap =
      !overlapPx(v.cls.px, v.q.px) &&
      !overlapPx(v.panel.px, v.conds[1]?.px) &&
      !overlapPx(v.panel.px, v.callouts[2]?.px);
    const fits = v.conds.every((c) => c.scrollW <= c.clientW + 1);
    check(`${vp.w}×${vp.h}: slide 12 contained, no collisions, condition fits, clears footer`,
      v.slide === "dt" && contained && noOverlap && fits && !v.scrollX && !v.scrollY &&
        v.q.px.b <= v.footTop + 1 && v.cls.px.b <= v.footTop + 1,
      JSON.stringify({ contained, noOverlap, fits, scroll: [v.scrollX, v.scrollY],
        clsB: +v.cls.b.toFixed(1), qB: +v.q.b.toFixed(1) }));
  }
  /* ── 4. Reduced motion — finished state instantly ──────────────────── */
  const rm = await browser.newPage();
  rm.on("pageerror", (e) => pageErrors.push("rm: " + String(e)));
  await rm.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await rm.setViewport({ width: 1440, height: 810 });
  await rm.goto(URL, { waitUntil: "networkidle0" });
  await sleep(500);
  await gotoSlide12(rm);
  await sleep(700);
  const r = await rm.evaluate(() => {
    const op = (sel) => +getComputedStyle(document.querySelector(sel)).opacity;
    return {
      slide: document.querySelector(".frame").dataset.slide,
      callouts: [...document.querySelectorAll(".dt-slide .dt-callout")].map(
        (el) => +getComputedStyle(el).opacity),
      panel: op(".dt-panel"), cls: op(".dt-class"), q: op(".dt-question"),
      conds: [...document.querySelectorAll(".dt-cond")].map((el) => +getComputedStyle(el).opacity),
    };
  });
  check("RM: slide 12 resolves instantly to final state",
    r.slide === "dt" && r.callouts.every((o) => o > 0.9) && r.panel > 0.9 &&
      r.cls > 0.9 && r.q > 0.9 && r.conds.every((o) => o > 0.9),
    JSON.stringify(r));
  await rm.close();

  check("no page/console errors, no non-favicon 404s",
    pageErrors.length === 0 && notFound.length === 0,
    [...pageErrors.slice(0, 2), ...notFound.slice(0, 2)].join(" || "));

  await browser.close();
  console.log(results.join("\n"));
  console.log(`\n${failures === 0 ? "ALL PASS" : "FAILURES"}: ${results.length - failures}/${results.length}`);
  process.exit(failures ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
