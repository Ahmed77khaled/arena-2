/** Projector-first timing: author logical choreography once; scale real time. */
export const MOTION_RATE = 1.5;
export const motionMs = (logicalMs: number) => logicalMs / MOTION_RATE;
export const logicalSeconds = (start: number, elapsedMs: number) =>
  start + elapsedMs * MOTION_RATE / 1000;

/** Only in-slide teaching animation in S03/S04 runs at this calmer rate. */
export const TEACHING_MOTION_RATE = 0.75;
export function presentationAnimationRate(slide: string | undefined, teachingAnimation: boolean, reduced: boolean) {
  if (reduced) return 1;
  return teachingAnimation && (slide === "intro" || slide === "problem") ? TEACHING_MOTION_RATE : MOTION_RATE;
}

/** Shared S05/S06 transition: 2.1s transform + 0.36s max stagger.
 * Leave a short settling margin (2.8 logical seconds / 1.5 = 1.87s). */
export const ARCHITECTURE_MORPH_MS = 2800;
export function isArchitectureMorph(from: string, to: string) {
  return (from === "objectives" && to === "architecture") || (from === "architecture" && to === "objectives");
}
