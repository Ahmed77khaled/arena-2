export type OpeningMode = "waiting" | "playing" | "paused" | "complete";
type Point = { x: number; y: number };

/** The first forward command starts the intro; further commands wait until it ends. */
export function openingAdvance(mode: OpeningMode): "start" | "hold" | "advance" {
  return mode === "waiting" ? "start" : mode === "complete" ? "advance" : "hold";
}

/** A deliberate single-finger tap on the waiting canvas starts playback. */
export function isOpeningTap(start: Point, end: Point): boolean {
  return Math.hypot(end.x - start.x, end.y - start.y) <= 12;
}
