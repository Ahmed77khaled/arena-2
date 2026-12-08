/** Projector-first timing: author logical choreography once; scale real time. */
export const MOTION_RATE = 1.5;
export const motionMs = (logicalMs: number) => logicalMs / MOTION_RATE;
export const logicalSeconds = (start: number, elapsedMs: number) =>
  start + elapsedMs * MOTION_RATE / 1000;
