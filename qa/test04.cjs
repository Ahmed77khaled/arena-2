/* X-IDS Phase 04 validation suite — real Chromium against the dev server.
   Covers slides 01–06: content, choreography, 05→06 morph, navigation,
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

const OBJ_X = [198, 459, 721, 984, 1246];
const fx = (s) => (typeof s === "string" ? s : String(s));
const matrixXY = (t) => {
  const m = /matrix\(([^)]+)\)/.exec(t || "");
  if (!m) return null;
  const p = m[1].split(",").map((v) => parseFloat(v));
  return { a: p[0], d: p[3], x: p[4], y: p[5] };
};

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

  const slideState = () =>
    page.evaluate(() => ({
      slide: document.querySelector(".frame")?.dataset.slide,
      motion: document.querySelector(".frame")?.dataset.motion,
      transition: document.querySelector(".frame")?.dataset.transition,
      seq: document.querySelector(".slide[data-active=true] .deck-bar .seq")?.textContent || "",
      num: document.querySelector(".slide[data-active=true] .deck-bar strong")?.textContent || "",
      current: [...document.querySelectorAll(".slide[data-active=true] .deck-progress li")].findIndex(
        (li) => li.dataset.state === "current"
      ),
    }));

  // ══ 1. Opening ══════════════════════════════════════════════════════
  await page.goto(URL, { waitUntil: "networkidle0", timeout: 30000 });
  await sleep(600);
  const opening = await page.evaluate(() => {
    const frame = document.querySelector(".frame");
    return {
      dataSlide: frame?.dataset.slide,
      h1: document.querySelector("h1")?.textContent,
      journeyMounted: document.querySelectorAll(".journey-layer svg.journey").length,
      objCanvas: !!document.querySelector(".objectives-canvas"),
      archCanvas: !!document.querySelector(".architecture-canvas"),
      stageCount: document.querySelectorAll(".obj-stage").length,
      archNodeCount: document.querySelectorAll(".arch-node").length,
      creditSpans: [...document.querySelectorAll(".opening-credit span")].map((s) => s.textContent),
      aspect: frame ? frame.getBoundingClientRect().width / frame.getBoundingClientRect().height : 0,
    };
  });
  check("Opening slide active", opening.dataSlide === "opening", `data-slide=${opening.dataSlide}`);
  check("Opening title X-IDS", opening.h1 === "X-IDS");
  check("Journey layer mounted once (no duplicate timeline)", opening.journeyMounted === 1, `count=${opening.journeyMounted}`);
  check("Slide 05 canvas + 5 stage items mounted", opening.objCanvas && opening.stageCount === 5, `stages=${opening.stageCount}`);
  check("Slide 06 canvas + 9 architecture nodes mounted", opening.archCanvas && opening.archNodeCount === 9, `nodes=${opening.archNodeCount}`);
  check(
    "Academic credit content exact",
    opening.creditSpans[0] === "Supervisor: Dr. Lamiaa Elmenshawy" &&
      (opening.creditSpans[1] || "").includes("Higher Institute for Engineering and Technology at Manzala") &&
      (opening.creditSpans[1] || "").includes("Academic Year: 2025–2026"),
    opening.creditSpans.join(" | ")
  );
  check("16:9 composition", Math.abs(opening.aspect - 16 / 9) < 0.02, `ratio=${opening.aspect.toFixed(3)}`);

  await sleep(1000);
  await page.click(".opening-slide .skip");
  await sleep(600);
  const credit = await page.evaluate(() => {
    const c = document.querySelector(".opening-credit");
    const aside = document.querySelector(".opening-slide aside");
    const cr = c?.getBoundingClientRect();
    const ar = aside?.getBoundingClientRect();
    return {
      status: document.querySelector(".opening-slide aside span:last-child")?.textContent,
      opacity: c ? parseFloat(getComputedStyle(c).opacity) : 0,
      borderTop: c ? getComputedStyle(c).borderTopWidth : "",
      fitsAboveAside: cr && ar ? cr.bottom <= ar.top + 1 : false,
      creditBottom: cr ? Math.round(cr.bottom) : -1,
      asideTop: ar ? Math.round(ar.top) : -1,
    };
  });
  check("Opening completes via Skip", credit.status === "System online", credit.status);
  check("Academic credit fully revealed after opening", credit.opacity > 0.9, `opacity=${credit.opacity}`);
  check("Academic credit has divider border", credit.borderTop === "1px", credit.borderTop);
  check("Credit fits above aside (no overlap)", credit.fitsAboveAside, `credit.bottom=${credit.creditBottom} aside.top=${credit.asideTop}`);
  await page.screenshot({ path: "/tmp/shot-01-credit.png" });

  // ══ 2. Forward through 02–04 (Phase 03 regressions) ═════════════════
  await page.keyboard.press("ArrowRight");
  await sleep(1100);
  let s = await slideState();
  check("ArrowRight → 02 team", s.slide === "team", s.slide);
  const team = await page.evaluate(() => ({
    names: [...document.querySelectorAll(".member-body h3")].map((n) => n.textContent),
    roles: [...document.querySelectorAll(".member-body span")].map((n) => n.textContent),
    badges: document.querySelectorAll(".presenter-badge").length,
  }));
  const expNames = [
    "Abdul Rahman Nasr Aboelhamayel",
    "Ahmed Khaled Elfalah",
    "Amr Yasser Elrefaiy",
    "Amr Hossam Elmowafy",
    "Aya Ahmed Mosleh",
  ];
  const expRoles = [
    "Team Lead: Introduction, Problem & Architecture",
    "Data Engineering & ML Strategy Lead",
    "ML Models & Evaluation Specialist",
    "FastAPI Backend & Future Work / IPS",
    "React Frontend & Dashboard Demo",
  ];
  check("Team names exact (5)", JSON.stringify(team.names) === JSON.stringify(expNames), team.names.join(" / "));
  check("Team roles exact (5)", JSON.stringify(team.roles) === JSON.stringify(expRoles), team.roles.join(" / "));
  check("Four presenter badges", team.badges === 4, `badges=${team.badges}`);
  check("Deck bar on 02 shows own title (stability)", s.seq === "OUR TEAM" && s.num === "02", `${s.num} ${s.seq}`);

  await page.keyboard.press("ArrowRight");
  await sleep(4900);
  s = await slideState();
  check("ArrowRight → 03 intro", s.slide === "intro", s.slide);
  const introOk = await page.evaluate(() => ({
    pts: document.querySelectorAll(".intro-points li").length,
    visible: [...document.querySelectorAll(".intro-points li")].every((li) => parseFloat(getComputedStyle(li).opacity) > 0.9),
    ml: parseFloat(getComputedStyle(document.querySelector(".ml-layer")).opacity),
    take: parseFloat(getComputedStyle(document.querySelector(".intro-takeaway")).opacity),
    takeText: document.querySelector(".intro-takeaway p")?.textContent || "",
  }));
  check("Intro renders + reveals", introOk.pts === 3 && introOk.visible && introOk.ml > 0.9, JSON.stringify(introOk));
  // Readability review: plain-language key message under the cards.
  check(
    "Intro takeaway banner visible with key message",
    introOk.take > 0.9 && /watches this traffic/.test(introOk.takeText) && /flags\s+the attacks/.test(introOk.takeText.replace(/\s+/g, " ")),
    `take=${introOk.take} "${introOk.takeText.replace(/\s+/g, " ")}"`
  );

  await page.keyboard.press("ArrowRight");
  await sleep(3300);
  s = await slideState();
  check("ArrowRight → 04 problem", s.slide === "problem", s.slide);
  const prob = await page.evaluate(() => ({
    benign: document.querySelector(".traffic-panel.benign .stat-value span")?.textContent,
    attacks: document.querySelector(".traffic-panel.hostile .stat-value span")?.textContent,
    chips: document.querySelectorAll(".attack-chips li").length,
  }));
  check("Problem counters land 75.3 / 26", prob.benign === "75.3" && prob.attacks === "26", `${prob.benill ?? prob.benign} / ${prob.attacks}`);
  check("6 attack chips", prob.chips === 6, `${prob.chips}`);

  // ══ 3. Slide 05 — Project Objectives ════════════════════════════════
  await page.keyboard.press("ArrowRight");
  await sleep(5700); // last stage reveal 3.5s + 0.75s, takeaway 4.55s + 0.75s
  s = await slideState();
  check("ArrowRight → 05 objectives", s.slide === "objectives", s.slide);
  check("Deck bar on 05 shows PROJECT OBJECTIVES / 05", s.seq === "PROJECT OBJECTIVES" && s.num === "05", `${s.num} ${s.seq}`);
  check("Progress dot 5 current on 05", s.current === 4, `index=${s.current}`);
  check("data-transition=expand on 05", s.transition === "expand", s.transition);

  const obj = await page.evaluate(() => {
    const OBJ_X = [198, 459, 721, 984, 1246];
    const stages = [...document.querySelectorAll(".obj-stage")];
    const frames = document.querySelector(".frame").getBoundingClientRect();
    return {
      titles: stages.map((el) => el.querySelector("h3")?.textContent),
      purposes: stages.map((el) => el.querySelector(".obj-purpose")?.textContent),
      details: stages.map((el) => el.querySelector(".obj-detail")?.textContent),
      take: parseFloat(getComputedStyle(document.querySelector(".obj-takeaway")).opacity),
      takeText: document.querySelector(".obj-takeaway p")?.textContent || "",
      pills: stages.map((el) => el.querySelector(".stage-pill")?.textContent),
      meta: [...document.querySelectorAll(".obj-meta span")].map((el) => el.textContent),
      reveals: stages.map((el) => parseFloat(getComputedStyle(el).opacity)),
      iconCenters: stages.map((el) => {
        const r = el.querySelector(".stage-icon").getBoundingClientRect();
        return [Math.round(r.left + r.width / 2 - frames.left), Math.round(r.top + r.height / 2 - frames.top)];
      }),
      journeyOpacity: getComputedStyle(document.querySelector(".journey-layer")).opacity,
      meshOpacity: getComputedStyle(document.querySelector(".network-mesh")).opacity,
      objLineOffsets: [...document.querySelectorAll(".jline.obj")].map((l) => getComputedStyle(l).strokeDashoffset),
      archLineOpacities: [...document.querySelectorAll(".jline.arch")].map((l) => parseFloat(getComputedStyle(l).opacity)),
      jpAnim: getComputedStyle(document.querySelector(".jp.obj")).animationName,
      glowAnim: getComputedStyle(document.querySelector(".jglow")).animationName,
      jnodes: document.querySelectorAll(".jnode").length,
      jlines: document.querySelectorAll(".jline").length,
      hostTransform: getComputedStyle(document.querySelector(".traffic-stage .host")).transform,
      scrollbars: document.scrollingElement.scrollWidth > document.scrollingElement.clientWidth ||
        document.scrollingElement.scrollHeight > document.scrollingElement.clientHeight,
      titleVisible: parseFloat(getComputedStyle(document.querySelector(".objectives-canvas .deck-title")).opacity) > 0.9,
      metaVisible: parseFloat(getComputedStyle(document.querySelector(".obj-meta")).opacity) > 0.9,
    };
  });
  check(
    "05 five stage titles exact",
    JSON.stringify(obj.titles) === JSON.stringify(["Analyze", "Extract", "Train", "Detect", "Deliver"]),
    obj.titles.join(", ")
  );
  // Readability review: purpose (plain language) first, technical detail
  // second. Replaces the legacy single-line descriptions — all technical
  // facts (CIC-IDS2017, 84 features, three models, BENIGN + 26, the
  // dashboard stack) are preserved in the detail line.
  check(
    "05 five purposes exact (plain language first)",
    JSON.stringify(obj.purposes) === JSON.stringify([
      "Understand the traffic",
      "Find the useful clues",
      "Train and compare models",
      "Tell normal from attacks",
      "Explain results clearly",
    ]),
    obj.purposes.join(" / ")
  );
  check(
    "05 five technical details exact (facts preserved)",
    JSON.stringify(obj.details) === JSON.stringify([
      "CIC-IDS2017 flow records",
      "84 numeric flow features",
      "Decision Tree · Random Forest · XGBoost",
      "BENIGN + 26 attack classes",
      "CSV upload → FastAPI → React dashboard",
    ]),
    obj.details.join(" / ")
  );
  check(
    "05 central takeaway visible with objective summary",
    obj.take > 0.9 && /clear, trustworthy answers/.test(obj.takeText) && /Turn millions of network flows/.test(obj.takeText.replace(/\s+/g, " ")),
    `take=${obj.take} "${obj.takeText.replace(/\s+/g, " ")}"`
  );
  check("05 pills 01–05", JSON.stringify(obj.pills) === JSON.stringify(["01", "02", "03", "04", "05"]), obj.pills.join(","));
  check(
    "05 domain + category chips exact",
    obj.meta[0] === "DOMAIN: ARTIFICIAL INTELLIGENCE & CYBERSECURITY" &&
      obj.meta[1] === "CATEGORY: MACHINE LEARNING – CLASSIFICATION",
    obj.meta.join(" | ")
  );
  check("05 all stages revealed", obj.reveals.every((o) => o > 0.9), obj.reveals.join(","));
  check("05 deck title + meta visible", obj.titleVisible && obj.metaVisible);
  const iconErr = obj.iconCenters.map((c, i) => Math.abs(c[0] - OBJ_X[i]) + Math.abs(c[1] - 323));
  check("05 stage icons centred on journey rings (±3px)", iconErr.every((e) => e <= 6), `errors=${iconErr.join(",")}`);
  check("05 journey layer visible", parseFloat(obj.journeyOpacity) === 1, obj.journeyOpacity);
  check("05 mesh dimmed to 0.3", Math.abs(parseFloat(obj.meshOpacity) - 0.3) < 0.02, obj.meshOpacity);
  check("05 objective lines fully drawn", obj.objLineOffsets.every((v) => parseFloat(v) === 0), obj.objLineOffsets.join(","));
  check("05 architecture lines still hidden", obj.archLineOpacities.every((v) => v < 0.05), obj.archLineOpacities.join(","));
  check("05 data pulses animating", obj.jpAnim === "jp-move", obj.jpAnim);
  check("05 node glow pulsing (obj schedule)", obj.glowAnim === "jglow-obj", obj.glowAnim);
  check("05 has 9 node groups / 8 connector lines", obj.jnodes === 9 && obj.jlines === 8, `nodes=${obj.jnodes} lines=${obj.jlines}`);
  check("05 hosts moved to stage rings", obj.hostTransform.includes("matrix"), obj.hostTransform.slice(0, 40));
  check("05 no scrollbars", !obj.scrollbars);
  await page.screenshot({ path: "/tmp/shot-05-objectives.png" });

  // ══ 4. Mid-animation advance + Slide 06 — System Architecture ═══════
  // Re-enter 05, then advance while its reveal choreography is running.
  await page.keyboard.press("ArrowLeft");
  await sleep(1200); // back to 04
  await page.keyboard.press("ArrowRight"); // 04 → 05
  await sleep(600); // mid-transition / early reveals on 05
  await page.keyboard.press("ArrowRight"); // must not be blocked by animations
  await sleep(1300);
  s = await slideState();
  check("Advance works mid-animation (05 → 06)", s.slide === "architecture", s.slide);
  await sleep(4300); // full arch entrance: last label 4.26s + 0.75s
  s = await slideState();
  check("Deck bar on 06 shows SYSTEM ARCHITECTURE / 06", s.seq === "SYSTEM ARCHITECTURE" && s.num === "06", `${s.num} ${s.seq}`);
  check("Progress dot 6 current on 06", s.current === 5, `index=${s.current}`);
  check("data-transition=morph on 06", s.transition === "morph", s.transition);

  const arch = await page.evaluate(() => {
    const cx = [134, 634, 1134, 134, 634, 1134, 134, 634, 1134];
    const cy = [310, 310, 310, 465, 465, 465, 620, 620, 620];
    const frames = document.querySelector(".frame").getBoundingClientRect();
    const nodes = [...document.querySelectorAll(".arch-node")];
    const visible = (el) => parseFloat(getComputedStyle(el).opacity);
    return {
      names: nodes.map((n) => n.querySelector("strong")?.textContent),
      nums: nodes.map((n) => n.querySelector("em")?.textContent),
      zones: nodes.map((n) => n.dataset.zone),
      labelLefts: nodes.map((n) => Math.round(n.querySelector(".arch-label").getBoundingClientRect().left - frames.left)),
      iconCenters: nodes.map((n) => {
        const r = n.querySelector(".arch-icon").getBoundingClientRect();
        return [Math.round(r.left + r.width / 2 - frames.left), Math.round(r.top + r.height / 2 - frames.top)];
      }),
      labelVisible: nodes.map((n) => visible(n)),
      chips: [...document.querySelectorAll(".zone-chip")].map((c) => ({
        text: c.textContent.trim(),
        opacity: visible(c),
      })),
      figure: document.querySelector(".architecture-canvas .slide-figure")?.textContent.replace(/\s+/g, " ").trim(),
      zoneMl: {
        offset: getComputedStyle(document.querySelector(".jzone.ml")).strokeDashoffset,
        fill: getComputedStyle(document.querySelector(".jzone.ml")).fillOpacity,
        color: getComputedStyle(document.querySelector(".jzone.ml")).color,
      },
      zoneApp: {
        offset: getComputedStyle(document.querySelector(".jzone.app")).strokeDashoffset,
        fill: getComputedStyle(document.querySelector(".jzone.app")).fillOpacity,
        color: getComputedStyle(document.querySelector(".jzone.app")).color,
      },
      linesVisible: [...document.querySelectorAll(".jline")].map((l) => visible(l)),
      morphDash: getComputedStyle(document.querySelector(".jline.obj")).strokeDasharray,
      arrowsVisible: [...document.querySelectorAll(".jarrow")].map((a) => visible(a)),
      arrowCount: document.querySelectorAll(".jarrow").length,
      jpArchAnim: getComputedStyle(document.querySelector(".jp.arch")).animationName,
      jpObjAnim: getComputedStyle(document.querySelector(".jp.obj")).animationName,
      glowAnim: getComputedStyle(document.querySelector(".jglow")).animationName,
      ringMl: getComputedStyle(document.querySelector('.jnode[data-zone="ml"] .jring')).stroke,
      ringApp: getComputedStyle(document.querySelector('.jnode[data-zone="app"] .jring')).stroke,
      nodeTransforms: [...document.querySelectorAll(".jnode")].map((n) => getComputedStyle(n).transform),
      journeyOpacity: getComputedStyle(document.querySelector(".journey-layer")).opacity,
      meshOpacity: getComputedStyle(document.querySelector(".network-mesh")).opacity,
      scrollbars: document.scrollingElement.scrollWidth > document.scrollingElement.clientWidth ||
        document.scrollingElement.scrollHeight > document.scrollingElement.clientHeight,
      titleVisible: visible(document.querySelector(".architecture-canvas .deck-title")),
    };
  });
  check(
    "06 nine component names exact + in order",
    JSON.stringify(arch.names) === JSON.stringify([
      "CIC-IDS2017 Dataset",
      "Data Preprocessing",
      "Feature Selection",
      "Model Training",
      "Model Evaluation",
      "Saved Model (.pkl)",
      "FastAPI Backend",
      "React Frontend",
      "Prediction Results",
    ]),
    arch.names.join(", ")
  );
  check("06 stage numbers 1–9", JSON.stringify(arch.nums) === JSON.stringify(["1", "2", "3", "4", "5", "6", "7", "8", "9"]), arch.nums.join(","));
  check("06 zone split 6 ML / 3 app", arch.zones.every((z, i) => z === (i < 6 ? "ml" : "app")), arch.zones.join(","));
  check("06 all nine labels revealed", arch.labelVisible.every((o) => o > 0.9), arch.labelVisible.join(","));
  const iconErr6 = arch.iconCenters.map((c, i) => Math.abs(c[0] - cx(i)) + Math.abs(c[1] - cy(i)));
  function cx(i) {
    return [134, 634, 1134][i % 3];
  }
  function cy(i) {
    return [310, 310, 310, 465, 465, 465, 620, 620, 620][i];
  }
  check("06 node icons centred on rings (±3px)", iconErr6.every((e) => e <= 6), `errors=${iconErr6.join(",")}`);
  const labelOffsets = arch.labelLefts.map((l, i) => l - (cx(i) + 50));
  check("06 labels sit 50px right of node centres", labelOffsets.every((d) => Math.abs(d) <= 3), labelOffsets.join(","));
  check(
    "06 zone chips exact text + revealed",
    arch.chips[0].text === "MACHINE LEARNING PIPELINE · NOTEBOOK" &&
      arch.chips[1].text === "DEPLOYED SYSTEM · FASTAPI + REACT" &&
      arch.chips.every((c) => c.opacity > 0.9),
    arch.chips.map((c) => `${c.text}(${c.opacity})`).join(" | ")
  );
  check("06 figure caption present", /FIG\. 06/.test(arch.figure || ""), arch.figure);
  check(
    "06 zones drawn + tinted distinctly",
    parseFloat(arch.zoneMl.offset) === 0 && parseFloat(arch.zoneApp.offset) === 0 &&
      parseFloat(arch.zoneMl.fill) > 0.04 && parseFloat(arch.zoneApp.fill) > 0.04 &&
      arch.zoneMl.color !== arch.zoneApp.color,
    `ml=${arch.zoneMl.color} off=${arch.zoneMl.offset} app=${arch.zoneApp.color} off=${arch.zoneApp.offset}`
  );
  check("06 all 8 connector lines visible", arch.linesVisible.length === 8 && arch.linesVisible.every((o) => o > 0.9), arch.linesVisible.join(","));
  check("06 morph lines dash-free (no scaled dashing)", arch.morphDash === "none", arch.morphDash);
  check("06 all 8 directional arrows visible", arch.arrowCount === 8 && arch.arrowsVisible.every((o) => o > 0.9), `count=${arch.arrowCount} ops=${arch.arrowsVisible.join(",")}`);
  check("06 data pulses animating (arch schedule)", arch.jpArchAnim === "jp-move", arch.jpArchAnim);
  check("06 objective packets parked", arch.jpObjAnim === "none", arch.jpObjAnim);
  check("06 glow pulsing on arch schedule", arch.glowAnim === "jglow-arch", arch.glowAnim);
  check("06 ML nodes blue / app nodes purple", arch.ringMl === "rgb(108, 184, 255)" && arch.ringApp === "rgb(180, 140, 255)", `${arch.ringMl} / ${arch.ringApp}`);
  const archPosOk = arch.nodeTransforms.every((t, i) => {
    const m = matrixXY(t);
    return m && Math.abs(m.x - cx(i)) < 1 && Math.abs(m.y - cy(i)) < 1 && Math.abs(m.a - 1) < 0.01;
  });
  check("06 all nine nodes settled at architecture coordinates", archPosOk, arch.nodeTransforms.join(" | ").slice(0, 120));
  check("06 journey layer stays visible (morph continuity)", parseFloat(arch.journeyOpacity) === 1, arch.journeyOpacity);
  check("06 mesh dimmed to 0.3", Math.abs(parseFloat(arch.meshOpacity) - 0.3) < 0.02, arch.meshOpacity);
  check("06 deck title revealed", arch.titleVisible > 0.9, `${arch.titleVisible}`);
  check("06 no scrollbars", !arch.scrollbars);
  await page.screenshot({ path: "/tmp/shot-06-architecture.png" });

  // ══ 5. MORPH 05 → 06 (key requirement) ══════════════════════════════
  await page.keyboard.press("ArrowLeft");
  await sleep(4700); // full 05 choreography
  const preMorph = await page.evaluate(() => ({
    slide: document.querySelector(".frame").dataset.slide,
    n0: getComputedStyle(document.querySelector(".jnode")).transform,
    g0: getComputedStyle(document.querySelector(".jseg.obj")).transform,
    layer: getComputedStyle(document.querySelector(".journey-layer")).opacity,
  }));
  check("Pre-morph on 05 with nodes at objective coords", preMorph.slide === "objectives" && preMorph.n0.includes("198"), preMorph.n0);

  await page.keyboard.press("ArrowRight");
  const samples = [];
  for (const t of [150, 350, 600, 900]) {
    await sleep(t - (samples.length ? [150, 350, 600, 900][samples.length - 1] : 0));
    samples.push(
      await page.evaluate(() => ({
        slide: document.querySelector(".frame").dataset.slide,
        motion: document.querySelector(".frame").dataset.motion,
        layer: getComputedStyle(document.querySelector(".journey-layer")).opacity,
        n0: getComputedStyle(document.querySelector(".jnode")).transform,
        g0: getComputedStyle(document.querySelector(".jseg.obj")).transform,
      }))
    );
  }
  check(
    "Morph: journey layer never fades (opacity 1 throughout)",
    samples.every((x) => parseFloat(x.layer) === 1),
    samples.map((x) => x.layer).join(",")
  );
  check(
    "Morph: data-slide flips to architecture immediately",
    samples.every((x) => x.slide === "architecture"),
    samples.map((x) => x.slide).join(",")
  );
  const n0m = matrixXY(samples[1].n0);
  check(
    "Morph: node 0 mid-flight between 198 and 134",
    n0m && n0m.x > 134.5 && n0m.x < 197.5,
    `x=${n0m ? n0m.x.toFixed(1) : samples[1].n0}`
  );
  const g0m = samples[1].g0;
  check(
    "Morph: connection line transform animates (matrix, not none)",
    g0m !== "none" && g0m.includes("matrix"),
    g0m.slice(0, 60)
  );
  await sleep(1400);
  const postMorph = await page.evaluate(() => ({
    n0: getComputedStyle(document.querySelector(".jnode")).transform,
    n5: getComputedStyle(document.querySelectorAll(".jnode")[5]).transform,
    g0: getComputedStyle(document.querySelector(".jseg.obj")).transform,
    slide: document.querySelector(".frame").dataset.slide,
  }));
  const n0End = matrixXY(postMorph.n0);
  const n5End = matrixXY(postMorph.n5);
  check(
    "Morph: nodes land on architecture coordinates",
    postMorph.slide === "architecture" && n0End && Math.abs(n0End.x - 134) < 1 && Math.abs(n0End.y - 310) < 1,
    postMorph.n0
  );
  check(
    "Morph: new nodes (5–8) scaled in at their positions",
    n5End && Math.abs(n5End.x - 1134) < 1 && Math.abs(n5End.a - 1) < 0.01,
    postMorph.n5
  );
  check(
    "Morph: line 0 ends on its architecture geometry",
    postMorph.g0 !== "none" && !postMorph.g0.includes("198"),
    postMorph.g0.slice(0, 70)
  );

  // ══ 6. Direct entry + Home/End ══════════════════════════════════════
  await page.keyboard.press("Home");
  await sleep(900);
  s = await slideState();
  check("Home → first slide (opening)", s.slide === "opening", s.slide);
  await goTo(page, 10); // Slide 11 (ml) — the deck now continues to 14
  await sleep(6500); // entrance animations end ≈ 4.2s
  s = await slideState();
  check("→ last implemented slide (11, ml)", s.slide === "ml", s.slide);
  await page.keyboard.press("ArrowLeft"); // → 10 imbalance
  await sleep(2200);
  const direct10 = await page.evaluate(() => ({
    bars: document.querySelectorAll(".im-bar").length,
    axis: [...document.querySelectorAll(".im-tick")].map((t) => t.textContent).join(","),
    count: document.querySelector(".im-count")?.textContent?.trim(),
  }));
  check(
    "Direct 01→10: ten bars + log axis + first count",
    direct10.bars === 10 &&
      direct10.axis === "0.1,1,10,100,1K,10K,100K,1M" &&
      direct10.count === "314,095",
    JSON.stringify(direct10)
  );
  await page.keyboard.press("ArrowLeft"); // → 09 features
  await sleep(4600);
  s = await slideState();
  check("ArrowLeft → 09 features", s.slide === "features", s.slide);
  const direct09 = await page.evaluate(() => ({
    segs: document.querySelectorAll(".fx-seg").length,
    center: document.querySelector(".fx-center strong")?.textContent?.trim(),
    chips: [...document.querySelectorAll(".fx-chip")].map((c) => c.textContent.trim()),
  }));
  check(
    "Direct → 09: nine segments, centre 84, six exclusions",
    direct09.segs === 9 &&
      direct09.center === "84" &&
      JSON.stringify(direct09.chips) ===
        JSON.stringify(["id", "Flow ID", "Src IP", "Dst IP", "Timestamp", "Attempted Category"]),
    JSON.stringify(direct09)
  );
  await page.keyboard.press("ArrowLeft"); // → 08 preprocessing
  await sleep(6500);
  const direct08 = await page.evaluate(() => ({
    steps: [...document.querySelectorAll(".pre-step")].every((el) => parseFloat(getComputedStyle(el).opacity) > 0.9),
    rows: document.querySelector(".pre-rows-value span")?.textContent,
    chips: [...document.querySelectorAll(".pre-src")].every((c) => parseFloat(getComputedStyle(c).opacity) > 0.9),
    math: parseFloat(getComputedStyle(document.querySelector(".pre-math")).opacity) > 0.9,
  }));
  check(
    "Direct 01→08: steps + chips revealed, rows final, math visible",
    direct08.steps && direct08.chips && direct08.rows === "2,084,722" && direct08.math,
    JSON.stringify(direct08)
  );
  await page.keyboard.press("ArrowLeft"); // → 07 dataset
  await sleep(5000);
  s = await slideState();
  check("ArrowLeft → 07 dataset", s.slide === "dataset", s.slide);
  const back07 = await page.evaluate(() => ({
    rise: [...document.querySelectorAll(".drise")].map((g) => {
      const m = /matrix\(([^)]+)\)/.exec(getComputedStyle(g).transform);
      return m ? parseFloat(m[1].split(",")[3]) : -1;
    }),
    hero: document.querySelector(".ds-stats .ds-stat .ds-stat-value")?.textContent,
  }));
  check("07 bars at full scale after return", back07.rise.length === 5 && back07.rise.every((d) => Math.abs(d - 1) < 0.01), back07.rise.join(","));
  check("07 hero total present after return", back07.hero === "2,099,976", back07.hero);
  await page.keyboard.press("ArrowLeft"); // → 06 architecture
  await sleep(5400); // reverse morph + entrance replay
  const direct = await page.evaluate(() => ({
    lines: [...document.querySelectorAll(".jline")].map((l) => parseFloat(getComputedStyle(l).opacity)),
    nodes: [...document.querySelectorAll(".jnode")].map((n) => {
      const m = /matrix\(([^)]+)\)/.exec(getComputedStyle(n).transform);
      return m ? parseFloat(m[1].split(",")[0]) : 0;
    }),
    labels: [...document.querySelectorAll(".arch-node")].every((n) => parseFloat(getComputedStyle(n).opacity) > 0.9),
  }));
  check("Back-nav → 06: all lines drawn", direct.lines.length === 8 && direct.lines.every((o) => o > 0.9), direct.lines.join(","));
  check("Back-nav → 06: all nodes scaled to 1", direct.nodes.every((a) => Math.abs(a - 1) < 0.01), direct.nodes.join(","));
  check("Back-nav → 06: all labels revealed", direct.labels);
  await page.keyboard.press("ArrowLeft");
  await sleep(4700);
  s = await slideState();
  check("ArrowLeft → back to 05 (reverse morph)", s.slide === "objectives", s.slide);
  const backObj = await page.evaluate(() => ({
    n0: getComputedStyle(document.querySelector(".jnode")).transform,
    n5: getComputedStyle(document.querySelectorAll(".jnode")[5]).transform,
    stages: [...document.querySelectorAll(".obj-stage")].every((el) => parseFloat(getComputedStyle(el).opacity) > 0.9),
    archLines: [...document.querySelectorAll(".jline.arch")].every((l) => parseFloat(getComputedStyle(l).opacity) < 0.05),
    lines: [...document.querySelectorAll(".jline.obj")].every((l) => parseFloat(getComputedStyle(l).strokeDashoffset) === 0),
  }));
  check("Reverse morph: node 0 back at objective x", backObj.n0.includes("198"), backObj.n0);
  check("Reverse morph: new nodes scaled back out", /matrix\(0, |matrix\(0\./.test(backObj.n5) || matrixXY(backObj.n5)?.a < 0.01, backObj.n5);
  check("Reverse morph: stages re-revealed + lines intact", backObj.stages && backObj.lines);
  check("Reverse morph: new connections withdrawn", backObj.archLines);
  await page.keyboard.press("ArrowLeft");
  await sleep(1300);
  s = await slideState();
  check("ArrowLeft → 04 problem", s.slide === "problem", s.slide);

  // Backward all the way
  await page.keyboard.press("ArrowLeft");
  await sleep(1400);
  await page.keyboard.press("ArrowLeft");
  await sleep(1300);
  await page.keyboard.press("ArrowLeft");
  await sleep(1100);
  await page.keyboard.press("ArrowLeft");
  await sleep(900);
  s = await slideState();
  check("ArrowLeft chain returns to opening", s.slide === "opening", s.slide);

  // Space + fullscreen
  await page.keyboard.press("Space");
  await sleep(900);
  s = await slideState();
  check("Space (no focus) advances to team", s.slide === "team", s.slide);
  await page.keyboard.press("f");
  await sleep(600);
  const fsState = await page.evaluate(() => ({
    fs: !!document.fullscreenElement,
    notice: document.querySelector(".notice")?.textContent || "",
  }));
  check("F key requests fullscreen (or recovery notice)", fsState.fs || fsState.notice.length > 10, JSON.stringify(fsState));
  if (fsState.fs) {
    await page.keyboard.press("Escape");
    await sleep(500);
  }

  // ══ 7. Reduced motion ═══════════════════════════════════════════════
  const page2 = await browser.newPage();
  page2.on("pageerror", (e) => pageErrors.push("rm: " + String(e)));
  await page2.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page2.setViewport({ width: 1440, height: 810 });
  await page2.goto(URL, { waitUntil: "networkidle0" });
  await sleep(700);
  const rm0 = await page2.evaluate(() => ({
    status: document.querySelector(".opening-slide aside span:last-child")?.textContent,
    credit: parseFloat(getComputedStyle(document.querySelector(".opening-credit")).opacity),
  }));
  check("Reduced motion: opening completes immediately + credit visible", rm0.status === "System online" && rm0.credit > 0.9, JSON.stringify(rm0));
  await goTo(page2, 10); // Slide 11 (ml)
  await sleep(2000);
  const rm10 = await page2.evaluate(() => ({
    slide: document.querySelector(".frame").dataset.slide,
    bars: document.querySelectorAll(".im-bar").length,
    count: document.querySelector(".im-count")?.textContent?.trim(),
  }));
  check(
    "Reduced motion: jumps to 11 instantly",
    rm10.slide === "ml" && rm10.bars === 10 && rm10.count === "314,095",
    JSON.stringify(rm10)
  );
  await page2.keyboard.press("ArrowLeft"); // → 10 imbalance
  await sleep(1500);
  await page2.keyboard.press("ArrowLeft");
  await sleep(1300);
  const rm09 = await page2.evaluate(() => ({
    slide: document.querySelector(".frame").dataset.slide,
    center: document.querySelector(".fx-center strong")?.textContent?.trim(),
    chips: document.querySelectorAll(".fx-chip").length,
  }));
  check(
    "Reduced motion: back to 09 instantly",
    rm09.slide === "features" && rm09.center === "84" && rm09.chips === 6,
    JSON.stringify(rm09)
  );
  await page2.keyboard.press("ArrowLeft");
  await sleep(1500);
  const rm08 = await page2.evaluate(() => ({
    slide: document.querySelector(".frame").dataset.slide,
    rows: document.querySelector(".pre-rows-value span")?.textContent,
    steps: [...document.querySelectorAll(".pre-step")].every((el) => parseFloat(getComputedStyle(el).opacity) > 0.9),
  }));
  check("Reduced motion: back to 08 instantly", rm08.slide === "preprocessing", rm08.slide);
  check("Reduced motion: 08 rows final + steps visible", rm08.rows === "2,084,722" && rm08.steps, JSON.stringify(rm08));
  await page2.keyboard.press("ArrowLeft");
  await sleep(1800);
  const rm07 = await page2.evaluate(() => {
    const g = document.querySelector(".drise");
    const t = g ? getComputedStyle(g).transform : "none";
    const m = /matrix\(([^)]+)\)/.exec(t);
    return {
      slide: document.querySelector(".frame").dataset.slide,
      rise: t,
      d: m ? parseFloat(m[1].split(",")[3]) : -1,
    };
  });
  check(
    "Reduced motion: back to 07, bars full instantly",
    rm07.slide === "dataset" && (rm07.rise === "none" || Math.abs(rm07.d - 1) < 0.01),
    `${rm07.slide} ${rm07.rise}`
  );
  await page2.keyboard.press("ArrowLeft");
  await sleep(2200);
  const rmArch = await page2.evaluate(() => ({
    slide: document.querySelector(".frame").dataset.slide,
    motion: document.querySelector(".frame").dataset.motion,
    nodes: [...document.querySelectorAll(".jnode")].map((n) => {
      const m = /matrix\(([^)]+)\)/.exec(getComputedStyle(n).transform);
      return m ? parseFloat(m[1].split(",")[4]) : 0; // e = translate x
    }),
    lines: [...document.querySelectorAll(".jline")].map((l) => parseFloat(getComputedStyle(l).opacity)),
    zoneOffset: getComputedStyle(document.querySelector(".jzone.ml")).strokeDashoffset,
    labels: [...document.querySelectorAll(".arch-node")].every((n) => parseFloat(getComputedStyle(n).opacity) > 0.9),
    glowAnim: getComputedStyle(document.querySelector(".jglow")).animationName,
    jpAnim: getComputedStyle(document.querySelector(".jp.arch")).animationName,
    journey: getComputedStyle(document.querySelector(".journey-layer")).opacity,
  }));
  check("Reduced motion: back to 06 for journey checks", rmArch.slide === "architecture", rmArch.slide);
  check("Reduced motion: no transition surge", rmArch.motion !== "transition", rmArch.motion);
  check("Reduced motion: nodes resolve to final coordinates", rmArch.nodes.every((x) => x > 100), rmArch.nodes.join(","));
  check("Reduced motion: all lines + zones + labels instantly visible", rmArch.lines.every((o) => o > 0.9) && parseFloat(rmArch.zoneOffset) === 0 && rmArch.labels, `lines=${rmArch.lines.join(",")} zone=${rmArch.zoneOffset}`);
  check("Reduced motion: glow + packets animations disabled", rmArch.glowAnim === "none" && rmArch.jpAnim === "none", `${rmArch.glowAnim} / ${rmArch.jpAnim}`);
  check("Reduced motion: journey layer visible", parseFloat(rmArch.journey) === 1, rmArch.journey);
  await page2.keyboard.press("ArrowLeft");
  await sleep(1500);
  const rmObj = await page2.evaluate(() => ({
    slide: document.querySelector(".frame").dataset.slide,
    stages: [...document.querySelectorAll(".obj-stage")].every((el) => parseFloat(getComputedStyle(el).opacity) > 0.9),
    lines: [...document.querySelectorAll(".jline.obj")].every((l) => parseFloat(getComputedStyle(l).strokeDashoffset) === 0),
    glow: getComputedStyle(document.querySelector(".jglow")).animationName,
  }));
  check("Reduced motion: 05 stages + lines instant", rmObj.slide === "objectives" && rmObj.stages && rmObj.lines && rmObj.glow === "none", JSON.stringify(rmObj));
  await page2.keyboard.press("ArrowLeft");
  await sleep(2600);
  const rmProb = await page2.evaluate(() => ({
    slide: document.querySelector(".frame").dataset.slide,
    benign: document.querySelector(".traffic-panel.benign .stat-value span")?.textContent,
    attacks: document.querySelector(".traffic-panel.hostile .stat-value span")?.textContent,
  }));
  check("Reduced motion: back to problem with exact counters", rmProb.slide === "problem" && rmProb.benign === "75.3" && rmProb.attacks === "26", JSON.stringify(rmProb));
  await page2.close();

  // ══ 8. Viewport spot checks (1920×1080, 1366×768) ══════════════════
  for (const [w, h] of [
    [1920, 1080],
    [1366, 768],
  ]) {
    await page.setViewport({ width: w, height: h });
    await page.goto(URL, { waitUntil: "networkidle0" });
    await sleep(500);
    await page.click(".opening-slide .skip");
    await sleep(400);
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("ArrowRight");
      await sleep(i === 3 ? 4700 : 1100);
    }
    const vp = await page.evaluate(() => {
      const fr = document.querySelector(".frame").getBoundingClientRect();
      const inside = (el) => {
        const r = el.getBoundingClientRect();
        return r.left >= fr.left - 1 && r.right <= fr.right + 1 && r.top >= fr.top - 1 && r.bottom <= fr.bottom + 1;
      };
      return {
        slide: document.querySelector(".frame").dataset.slide,
        scrollX: document.scrollingElement.scrollWidth > document.scrollingElement.clientWidth,
        scrollY: document.scrollingElement.scrollHeight > document.scrollingElement.clientHeight,
        stagesInside: [...document.querySelectorAll(".obj-stage")].every(inside),
        pillsInside: [...document.querySelectorAll(".stage-pill")].every(inside),
        aspect: fr.width / fr.height,
      };
    });
    check(`${w}×${h}: on 05, no scrollbars, stages inside frame`, vp.slide === "objectives" && !vp.scrollX && !vp.scrollY && vp.stagesInside && vp.pillsInside && Math.abs(vp.aspect - 16 / 9) < 0.02, JSON.stringify(vp));
    await page.screenshot({ path: `/tmp/shot-05-${w}.png` });
    await page.keyboard.press("ArrowRight");
    await sleep(5400);
    const vp6 = await page.evaluate(() => {
      const fr = document.querySelector(".frame").getBoundingClientRect();
      const inside = (el) => {
        const r = el.getBoundingClientRect();
        return r.left >= fr.left - 1 && r.right <= fr.right + 1 && r.top >= fr.top - 1 && r.bottom <= fr.bottom + 1;
      };
      return {
        slide: document.querySelector(".frame").dataset.slide,
        scrollX: document.scrollingElement.scrollWidth > document.scrollingElement.clientWidth,
        labelsInside: [...document.querySelectorAll(".arch-label")].every(inside),
        chipsInside: [...document.querySelectorAll(".zone-chip")].every(inside),
        nodesVisible: [...document.querySelectorAll(".arch-node")].every((n) => parseFloat(getComputedStyle(n).opacity) > 0.9),
      };
    });
    check(`${w}×${h}: on 06, no scrollbars, labels/chips inside frame`, vp6.slide === "architecture" && !vp6.scrollX && vp6.labelsInside && vp6.chipsInside && vp6.nodesVisible, JSON.stringify(vp6));
    await page.screenshot({ path: `/tmp/shot-06-${w}.png` });
  }

  // ══ 9. Errors + summary ═════════════════════════════════════════════
  // Chrome always probes /favicon.ico; only real 404s or JS errors count.
  const realErrors = pageErrors.filter((e) => !e.includes("Failed to load resource"));
  const real404 = notFound.filter((u) => !u.endsWith("/favicon.ico"));
  check("No page/console errors",
    realErrors.length === 0 && real404.length === 0,
    [...realErrors, ...real404].slice(0, 4).join(" | "));

  await browser.close();
  console.log("\n===== PHASE 04 RESULTS =====");
  for (const r of results) console.log(r);
  console.log(`\n${results.length - failures}/${results.length} passed`);
  process.exit(failures ? 1 : 0);
})().catch((e) => {
  console.error("SUITE CRASH:", e);
  process.exit(2);
});
