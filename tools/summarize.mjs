import assert from "node:assert/strict";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.argv[2];
const names = (await readdir(root)).filter((name) => name.startsWith("s18-profile-")).sort();
assert.equal(names.length, 4);
const reports = await Promise.all(names.map(async (name) =>
  JSON.parse(await readFile(join(root, name, "summary.json"), "utf8"))));
const profiles = reports.flatMap((report) => report.profiles).map(
  ({ initial, replay, layout, ...profile }) => ({
    ...profile, layout: layout ? { clearance: layout.clearance, gaps: layout.gaps, status: layout.status } : null,
    initialEntry: initial?.entry, replayEntry: replay?.entry,
  }));
await writeFile(join(root, "summary.json"), JSON.stringify({
  sourceSha: process.env.SOURCE_SHA, baseSha: process.env.BASE_SHA, chromium: reports[0].chromium, profiles,
}, null, 2) + "\n");
assert.ok(reports.every((report) => report.sourceSha === process.env.SOURCE_SHA));
assert.ok(profiles.every((profile) => profile.passed));
