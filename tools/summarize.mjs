import assert from "node:assert/strict";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
const root = process.argv[2];
const names = (await readdir(root)).filter((name) => name.startsWith("s17-profile-")).sort();
assert.equal(names.length, 4);
const reports = await Promise.all(names.map(async (name) =>
  JSON.parse(await readFile(join(root, name, "visibility-report.json"), "utf8"))));
const profiles = reports.flatMap((report) => report.profiles).map((profile) => ({
  ...profile, cases: profile.cases.map((item) => ({
    name: item.name, navigationKey: item.navigationKey, firstCompositorMs: item.firstCompositorMs,
    firstVisibleMs: item.firstVisibleMs, firstFullyReadableMs: item.firstFullyReadableMs,
    firstFullyReadableSource: item.firstFullyReadableSource, firstFullyReadableBracketMs: item.firstFullyReadableBracketMs,
    previousSampleMs: item.frameBeforeFullyReadableMs, meshPreserved: item.meshPreserved, captures: item.captures,
    transition: item.gate.before.transition, atActivation: item.atActivation, gate: item.gate,
    firstFullyMatchingDom: item.raf.find((sample) => sample.active && sample.pane.opacity >= .999
      && sample.pane.visibility === "visible" && sample.childMin >= .99 && sample.title.opacity >= .99),
    opacityEvents: item.transitions.filter((event) => event.property === "opacity"),
    comparedFrames: item.comparedFrames,
  })),
}));
const summary = {
  sourceSha: reports[0].sourceSha, chromium: reports[0].chromium, profiles,
  nativeCases: profiles.flatMap((profile) => profile.cases).filter((item) => !item.name.endsWith("probe")).length,
  controlledCases: profiles.flatMap((profile) => profile.cases).filter((item) => item.name.endsWith("probe")).length,
};
await writeFile(join(root, "summary.json"), JSON.stringify(summary, null, 2) + "\n");
assert.ok(reports.every((report) => report.sourceSha === process.env.SOURCE_SHA));
assert.ok(profiles.every((profile) => profile.passed), "all four Chromium recordings completed");
assert.equal(summary.nativeCases, 12);
assert.equal(summary.controlledCases, 2);
