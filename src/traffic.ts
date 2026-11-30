import { clusterCenters } from "./deck";

/* Shared traffic geometry in the 1440×810 frame. Hosts keep their identity across
   Team → Introduction → Problem, so each slide reorganises the same network. */
export type HostKind = "benign" | "victim" | "attacker";
type Point = readonly [number, number];
export type Host = { id: string; kind: HostKind; from: Point; intro: Point; problem: Point };

const cluster = (i: number): Point => [clusterCenters[i].x, clusterCenters[i].y];

export const classifier: Point = [720, 322];

export const hosts: Host[] = [
  { id: "b0", kind: "benign", from: cluster(0), intro: [660, 252], problem: [160, 278] },
  { id: "b1", kind: "benign", from: cluster(1), intro: [792, 192], problem: [320, 278] },
  { id: "b2", kind: "benign", from: cluster(2), intro: [902, 300], problem: [480, 278] },
  { id: "b3", kind: "benign", from: cluster(3), intro: [702, 420], problem: [240, 372] },
  { id: "b4", kind: "benign", from: cluster(4), intro: [842, 470], problem: [400, 372] },
  { id: "b7", kind: "benign", from: cluster(3), intro: [762, 580], problem: [560, 372] },
  { id: "b5", kind: "victim", from: cluster(4), intro: [985, 430], problem: [918, 342] },
  { id: "b6", kind: "victim", from: cluster(2), intro: [1062, 252], problem: [1030, 282] },
  { id: "b8", kind: "victim", from: cluster(4), intro: [952, 580], problem: [1074, 386] },
  { id: "m0", kind: "attacker", from: [1360, 200], intro: [1272, 200], problem: [1298, 276] },
  { id: "m1", kind: "attacker", from: [1390, 400], intro: [1302, 400], problem: [1192, 356] },
  { id: "m2", kind: "attacker", from: [1330, 590], intro: [1242, 590], problem: [1318, 392] },
];

const at = (id: string, state: "intro" | "problem"): Point =>
  id === "clf" ? classifier : hosts.find((h) => h.id === id)![state];

export type Link = { x1: number; y1: number; x2: number; y2: number; hostile: boolean };
const link = (a: string, b: string, state: "intro" | "problem", hostile = false): Link => {
  const [x1, y1] = at(a, state);
  const [x2, y2] = at(b, state);
  return { x1, y1, x2, y2, hostile };
};

export const introLinks: Link[] = [
  ...[
    ["b0", "b1"], ["b0", "b3"], ["b1", "b2"], ["b2", "b3"], ["b2", "b6"], ["b3", "b4"],
    ["b4", "b5"], ["b2", "b5"], ["b4", "b7"], ["b7", "b8"], ["b5", "b8"], ["b6", "b5"], ["b1", "b6"],
  ].map(([a, b]) => link(a, b, "intro")),
  ...[["m0", "b6"], ["m1", "b5"], ["m1", "b6"], ["m2", "b8"], ["m2", "b5"], ["m2", "b4"]].map(([a, b]) =>
    link(a, b, "intro", true),
  ),
];

export const problemLinks: Link[] = [
  ...[
    ["b0", "b1"], ["b1", "b2"], ["b3", "b4"], ["b4", "b7"], ["b0", "b3"],
    ["b1", "b3"], ["b1", "b4"], ["b2", "b4"], ["b2", "b7"], ["b7", "clf"],
  ].map(([a, b]) => link(a, b, "problem")),
  ...[
    ["m0", "b6"], ["m1", "b6"], ["m1", "b8"], ["m2", "b8"], ["m1", "b5"],
    ["b6", "b5"], ["m0", "m1"], ["b5", "clf"],
  ].map(([a, b]) => link(a, b, "problem", true)),
];

/* Packet choreography: delays are measured from the moment the slide becomes active. */
export type Motion = "travel" | "burst" | "scan";
export type Packet = Link & { motion: Motion; duration: number; delay: number; slide: "intro" | "problem" };
const packet = (
  l: Link, slide: "intro" | "problem", motion: Motion, duration: number, delay: number,
): Packet => ({ ...l, slide, motion, duration, delay });

const introBenign = introLinks.filter((l) => !l.hostile);
const introHostile = introLinks.filter((l) => l.hostile);
const problemBenign = problemLinks.filter((l) => !l.hostile);
const problemHostile = problemLinks.filter((l) => l.hostile);

export const packets: Packet[] = [
  ...introBenign.map((l, i) => packet(l, "intro", "travel", 2.6 + (i % 4) * 0.35, 1.8 + (i % 6) * 0.16)),
  // Flood: a dense, fast stream into one host.
  ...[0, 1, 2, 3, 4, 5].map((j) => packet(introHostile[0], "intro", "travel", 0.95, 2.8 + j * 0.16)),
  // Bursts: tight clusters separated by silence.
  ...[0, 1, 2, 3].map((j) => packet(introHostile[1], "intro", "burst", 2.2, 2.85 + j * 0.07)),
  ...[0, 1, 2].map((j) => packet(introHostile[2], "intro", "burst", 2.9, 3.2 + j * 0.08)),
  // Scan: one source probing several hosts in sequence.
  ...[3, 4, 5].map((k, j) => packet(introHostile[k], "intro", "scan", 2.4, 2.9 + j * 0.5)),
  // Problem: organised, evenly paced benign flow.
  ...problemBenign.map((l, i) => packet(l, "problem", "travel", 3, 0.9 + (i % 5) * 0.6)),
  ...[0, 1, 2].map((j) => packet(problemBenign[problemBenign.length - 1], "problem", "travel", 2.4, 1 + j * 0.8)),
  // Problem: irregular hostile flow with uneven speeds and bursts.
  ...problemHostile.slice(0, -1).flatMap((l, i) =>
    i % 2
      ? [0, 1, 2].map((j) => packet(l, "problem", "burst", 1.7 + i * 0.23, 0.95 + i * 0.17 + j * 0.06))
      : [packet(l, "problem", "travel", 0.75 + i * 0.18, 0.9 + i * 0.21)],
  ),
  ...[0, 1, 2, 3].map((j) => packet(problemHostile[problemHostile.length - 1], "problem", "burst", 2.1, 1.1 + j * 0.09)),
];

export const attackCategories = ["DoS / DDoS", "Portscan", "Botnet", "Infiltration", "Brute force", "Web attacks"];

/** Converts frame coordinates to percentages for HTML overlays. */
export const pctX = (x: number) => `${(x / 1440) * 100}%`;
export const pctY = (y: number) => `${(y / 810) * 100}%`;
