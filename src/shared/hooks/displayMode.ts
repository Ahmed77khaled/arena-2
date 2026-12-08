export type DisplayMode = "projector" | "cinematic";
export function resolveDisplayMode(query: string | null, saved: string | null): DisplayMode {
  if (query === "projector" || query === "cinematic") return query;
  return saved === "cinematic" ? "cinematic" : "projector";
}
export const oppositeDisplayMode = (mode: DisplayMode): DisplayMode =>
  mode === "projector" ? "cinematic" : "projector";
