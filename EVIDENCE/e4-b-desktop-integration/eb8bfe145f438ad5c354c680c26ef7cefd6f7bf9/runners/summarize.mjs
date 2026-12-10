import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const [directory, output] = process.argv.slice(2);
if (!directory || !output) throw new Error("Usage: node summarize.mjs <QA directory> <summary JSON>");
const root = resolve(directory);
const load = async (...parts) => JSON.parse((await readFile(join(root, ...parts), "utf8")).replace(/^\uFEFF/, ""));
const countWhere = (items, condition) => items.filter(condition).length;

function deckSummary(reports) {
  const profiles = reports.flatMap(report => report.profiles).map(profile => ({
    name: profile.name,
    width: profile.width,
    height: profile.height,
    mode: profile.mode,
    motion: profile.motion,
    pass: profile.pass,
    slideCases: profile.slides.length,
    passedSlideCases: countWhere(profile.slides, slide => !slide.failures.length),
    failedSlideCases: profile.slides.filter(slide => slide.failures.length)
      .map(slide => ({ slide: slide.number, failures: slide.failures })),
    errors: profile.errors,
    failures: profile.failures,
    fullscreen: {
      status: profile.fullscreen?.status,
      window: profile.fullscreen?.during?.window,
      visual: profile.fullscreen?.during?.visual,
      document: profile.fullscreen?.during?.document,
      actual: profile.fullscreen?.during?.actual,
    },
    modeToggle: profile.modeToggle,
    fridayCounter: profile.slides.find(slide => Number(slide.number) === 7)?.counterWait,
    minFooterTextClearance: Math.min(...profile.slides
      .map(slide => slide.layout?.clearance.footerText?.px).filter(Number.isFinite)),
    minFooterRegionClearance: Math.min(...profile.slides
      .map(slide => slide.layout?.clearance.footerRegions?.px).filter(Number.isFinite)),
    s14RoleClearance: profile.slides.find(slide => Number(slide.number) === 14)?.layout.clearance.footerXgbRole,
    s06Morph: profile.slides.find(slide => Number(slide.number) === 6)?.entry?.morph,
    supervision: profile.supervision.map(entry => ({
      tag: entry.tag,
      titleMs: entry.phase?.title,
      bothCompleteMs: entry.phase?.bothImagesComplete,
      firstReadableMs: entry.firstReadable,
      lastReadableMs: entry.lastReadable,
      holdMs: entry.holdMs,
      handoffUnitsMs: entry.phase?.fiveUnits,
      releaseMs: entry.removed,
      teamReadyMs: entry.team,
      earlyTeamImages: entry.earlyTeamImages,
      maxUnits: entry.maxUnits,
      blankFrames: entry.blankFrames,
      blankAtMs: entry.blankSamples?.map(sample => sample.at),
      earliestDiagnostic: entry.earliest?.file,
      decodedReadable: entry.readableCapture?.file,
    })),
  }));
  return {
    browser: reports[0].browser,
    platform: reports[0].platform,
    sourceSha: reports[0].sourceSha,
    profiles,
    passedProfiles: countWhere(profiles, profile => profile.pass),
    passedSlideCases: profiles.reduce((sum, profile) => sum + profile.passedSlideCases, 0),
    finalSlideCases: profiles.reduce((sum, profile) => sum + profile.slideCases, 0),
    browserErrors: profiles.reduce((sum, profile) => sum + profile.errors.length, 0),
  };
}

function temporalSummary(reports) {
  const profiles = reports.flatMap(report => report.profiles).map(profile => ({
    name: profile.name,
    pass: profile.pass,
    errors: profile.errors,
    predictionAtMs: profile.timeline?.phaseCues?.firstPrediction,
    flowAtMs: profile.timeline?.phaseCues?.firstFlow,
    conflictingFrames: profile.timeline?.phaseCues?.conflictingFrames,
    legs: profile.timeline?.legs,
    reentry: profile.reentry,
    roleClearance: profile.geometry?.footerGap,
    classificationCenterOffset: profile.geometry?.resultCenterError,
    railCenterOffset: profile.geometry?.railCenterError,
  }));
  return { profiles, passedProfiles: countWhere(profiles, profile => profile.pass) };
}

function copySummary(reports) {
  const profiles = reports.flat().map(profile => ({
    name: profile.name,
    errors: profile.errors,
    cases: profile.cases.map(test => ({
      slide: test.number,
      pass: test.pass,
      clearance: test.geometry.clearance,
    })),
  }));
  const cases = profiles.flatMap(profile => profile.cases);
  return { profiles, cases: cases.length, passedCases: countWhere(cases, test => test.pass) };
}

function centerSummary(report) {
  return report.profiles.map(profile => ({
    name: profile.name,
    pass: profile.pass,
    centerBefore: profile.baseline.contentOffset,
    centerAfter: profile.candidate.contentOffset,
    resultCenterOffset: profile.candidate.resultOffset,
    railCenterOffset: profile.candidate.railOffset,
    roleClearance: profile.candidate.footerGap,
    change: profile.change,
  }));
}

const ciRoot = "ci-aggregate";
const ciProfiles = (await readdir(join(root, ciRoot))).filter(name => name.startsWith("desktop-qa-browser-")).sort();
const allCi = async (test) => Promise.all(ciProfiles.map(name => load(ciRoot, name, test, "report.json")));
const summary = {
  local: {
    deck: deckSummary([await load("browser-local", "report.json")]),
    temporal: temporalSummary([await load("s14-final", "report.json")]),
    copy: copySummary([await load("copy-final", "report.json")]),
    centering: centerSummary(await load("center-smoke", "measurements.json")),
  },
  actions: {
    deck: deckSummary(await allCi("deck")),
    temporal: temporalSummary(await allCi("s14")),
    copy: copySummary(await allCi("copy")),
    centering: centerSummary(await load(ciRoot, "desktop-qa-centering", "centering", "measurements.json")),
  },
};
await writeFile(output, JSON.stringify(summary, null, 2) + "\n");
