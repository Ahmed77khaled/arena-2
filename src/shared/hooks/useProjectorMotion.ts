import { useLayoutEffect, type RefObject } from "react";
import { presentationAnimationRate } from "./motionTiming";

/** Scale CSS animations and transitions together, including their delays.
 * The authored timing variables remain in logical seconds. No per-frame
 * DOM polling: discover new effects after React changes the slide or
 * inserts a portrait, and use native animation events as a fallback. */
export function useProjectorMotion(frame: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const root = frame.current;
    if (!root || typeof root.getAnimations !== "function") return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = (animations: Animation[] = root.getAnimations({ subtree: true })) => {
      for (const animation of animations) {
        // CSS transitions (including shared host repositioning) and the
        // persistent network are deliberately excluded from the slower clock.
        const target = animation.effect instanceof KeyframeEffect ? animation.effect.target : null;
        const teaching = "animationName" in animation && target instanceof Element &&
          !!target.closest(".intro-slide, .problem-slide, .traffic-stage");
        const rate = presentationAnimationRate(root.dataset.slide, teaching, reduced.matches);
        if (animation.playbackRate !== rate) animation.playbackRate = rate;
      }
    };
    const observer = new MutationObserver(records => {
      // Counters mutate text nodes on each frame; ignore those changes.
      if (records.some(record => record.type === "attributes" ||
        Array.from(record.addedNodes).some(node => node.nodeType === Node.ELEMENT_NODE) ||
        Array.from(record.removedNodes).some(node => node.nodeType === Node.ELEMENT_NODE))) sync();
    });
    observer.observe(root, { subtree: true, childList: true, attributes: true,
      attributeFilter: ["data-active", "data-slide", "data-architecture-morph", "data-motion", "data-supervision", "data-complete", "data-playing", "class"] });
    const syncTarget = (event: Event) => {
      const element = event.target;
      if (element instanceof Element && typeof element.getAnimations === "function") sync(element.getAnimations());
    };
    const syncAll = () => sync();
    root.addEventListener("animationstart", syncTarget);
    root.addEventListener("transitionrun", syncTarget);
    reduced.addEventListener("change", syncAll);
    sync();
    return () => {
      observer.disconnect();
      root.removeEventListener("animationstart", syncTarget);
      root.removeEventListener("transitionrun", syncTarget);
      reduced.removeEventListener("change", syncAll);
    };
  }, [frame]);
}
