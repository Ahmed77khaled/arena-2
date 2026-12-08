import { motionMs, MOTION_RATE } from "./motionTiming";
import { useEffect, useRef } from "react";

/** Animates a number by writing to the DOM directly, so counting never re-renders React.
 *  `format` overrides the default toFixed rendering (e.g. thousands separators). */
export function useCountUp(
  active: boolean,
  target: number,
  decimals: number,
  delayMs: number,
  durationMs: number,
  format?: (n: number) => string,
  rate = MOTION_RATE,
) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const render = format ?? ((n: number) => n.toFixed(decimals));
    if (!active) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = render(target);
      return;
    }
    node.textContent = render(0);
    let frame = 0;
    const start = performance.now() + motionMs(delayMs) * MOTION_RATE / rate;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / (motionMs(durationMs) * MOTION_RATE / rate)));
      node.textContent = render(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target, decimals, delayMs, durationMs, format, rate]);
  return ref;
}
