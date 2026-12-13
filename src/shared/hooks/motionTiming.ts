/** Projector-first timing: author logical choreography once; scale real time. */
export const MOTION_RATE = 1.5;
export const motionMs = (logicalMs: number) => logicalMs / MOTION_RATE;
export const logicalSeconds = (start: number, elapsedMs: number) =>
  start + elapsedMs * MOTION_RATE / 1000;

/** Only in-slide teaching animation in S03/S04 runs at this calmer rate. */
export const TEACHING_MOTION_RATE = 0.75;
/** A modest 10% slower clock for the explanatory S05/S06 build only. */
export const ROADMAP_MOTION_RATE = 1.35;
/** S12 only: shorten the complete authored sequence by about one real second. */
export const DECISION_TREE_MOTION_RATE = 1.75;
export function presentationAnimationRate(slide: string | undefined, teachingAnimation: boolean, reduced: boolean, roadmapAnimation = false, decisionTreeAnimation = false) {
  if (reduced) return 1;
  if (slide === "dt" && decisionTreeAnimation) return DECISION_TREE_MOTION_RATE;
  if (roadmapAnimation && (slide === "objectives" || slide === "architecture")) return ROADMAP_MOTION_RATE;
  return teachingAnimation && (slide === "intro" || slide === "problem") ? TEACHING_MOTION_RATE : MOTION_RATE;
}

/** Shared S05/S06 handoff: 1 second at the 1.5x navigation clock. */
export const ARCHITECTURE_MORPH_MS = 1500;
export function isArchitectureMorph(from: string, to: string) {
  return (from === "objectives" && to === "architecture") || (from === "architecture" && to === "objectives");
}
