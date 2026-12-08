import { useCallback, useLayoutEffect, useRef, type RefObject } from "react";
import { oppositeDisplayMode, resolveDisplayMode, type DisplayMode } from "./displayMode";

const STORAGE_KEY = "xids-display-mode";

/** Presentation-only preference. Mutate the root attribute rather than
 * rerendering the deck, so a mode switch cannot remount a slide or reset
 * its animation/counter effects. Storage failures must never block presenting. */
export function useDisplayMode(frame: RefObject<HTMLDivElement | null>) {
  const mode = useRef<DisplayMode>("projector");
  const statusRef = useRef<HTMLDivElement>(null);
  const timeout = useRef<number | undefined>(undefined);

  useLayoutEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch { /* optional preference */ }
    mode.current = resolveDisplayMode(new URLSearchParams(location.search).get("mode"), saved);
    if (frame.current) frame.current.dataset.displayMode = mode.current;
    return () => window.clearTimeout(timeout.current);
  }, [frame]);

  const toggleDisplayMode = useCallback(() => {
    if (!frame.current) return;
    mode.current = oppositeDisplayMode(mode.current);
    frame.current.dataset.displayMode = mode.current;
    try { localStorage.setItem(STORAGE_KEY, mode.current); } catch { /* still switch */ }
    const status = statusRef.current;
    if (status) {
      status.textContent = mode.current === "projector" ? "Projector mode" : "Cinematic mode";
      status.dataset.visible = "true";
      window.clearTimeout(timeout.current);
      timeout.current = window.setTimeout(() => { status.dataset.visible = "false"; }, 1400);
    }
  }, [frame]);

  return { toggleDisplayMode, statusRef };
}
