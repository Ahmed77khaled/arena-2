import { useLayoutEffect, useRef, useState } from "react";
import type { OpeningMode } from "./openingGate";
import { openingPhaseAt } from "./openingPhase";
import { logicalSeconds } from "./motionTiming";
const END = 10;
export function usePlayback() {
  const svg = useRef<SVGSVGElement>(null),
    network = useRef<SVGSVGElement>(null),
    title = useRef<HTMLElement>(null),
    status = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<OpeningMode>("waiting");
  const currentMode = useRef<OpeningMode>("waiting");
  function changeMode(next: OpeningMode) {
    currentMode.current = next;
    setMode(next);
  }
  function paint(t: number) {
    if (title.current) {
      for (const [index, child] of Array.from(
        title.current.children,
      ).entries()) {
        const progress = Math.max(
          0,
          Math.min(1, (t - (8.15 + index * 0.25)) / 0.92),
        );
        const eased = t >= END ? 1 : progress * progress * (3 - 2 * progress);
        const element = child as HTMLElement;
        if (Number(element.style.opacity) !== eased || !element.style.opacity) {
          element.style.opacity = String(eased);
          element.style.transform = `translateY(${(1 - eased) * 8}px)`;
        }
      }
    }
    const phase = openingPhaseAt(t);
    if (status.current && status.current.textContent !== phase)
      status.current.textContent = phase;
  }
  function finish() {
    const s = svg.current!;
    s.pauseAnimations();
    s.setCurrentTime(END);
    network.current!.pauseAnimations();
    network.current!.setCurrentTime(END);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) network.current!.unpauseAnimations();
    paint(END);
    changeMode("complete");
  }
  function pause() {
    const s = svg.current!;
    s.pauseAnimations();
    network.current!.pauseAnimations();
    paint(Math.min(END, s.getCurrentTime()));
    changeMode("paused");
  }
  function play() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    // Drive both paused SMIL clocks from the same accelerated logical time.
    network.current!.pauseAnimations();
    svg.current!.pauseAnimations();
    changeMode("playing");
  }
  function start() {
    if (currentMode.current !== "waiting") return;
    play();
  }
  useLayoutEffect(() => {
    const s = svg.current!,
      reduce = matchMedia("(prefers-reduced-motion: reduce)");
    // Freeze the actual initial SVG frame, including the persistent network.
    s.pauseAnimations();
    network.current!.pauseAnimations();
    s.setCurrentTime(0);
    network.current!.setCurrentTime(0);
    paint(0);
    const changed = () => {
      if (reduce.matches && currentMode.current !== "waiting") finish();
    };
    reduce.addEventListener("change", changed);
    return () => reduce.removeEventListener("change", changed);
  }, []);
  useLayoutEffect(() => {
    const portrait = matchMedia(
      "(orientation: portrait) and (max-width:900px)",
    );
    let resumeOnRotate = false;
    const rotate = () => {
      const s = svg.current!;
      if (portrait.matches && currentMode.current === "playing") {
        pause();
        resumeOnRotate = true;
      } else if (!portrait.matches && resumeOnRotate) {
        resumeOnRotate = false;
        if (currentMode.current === "paused" && s.getCurrentTime() < END) play();
      }
    };
    rotate();
    portrait.addEventListener("change", rotate);
    return () => portrait.removeEventListener("change", rotate);
  }, []);
  useLayoutEffect(() => {
    if (mode !== "playing") return;
    let id = 0;
    const base = svg.current!.getCurrentTime();
    const start = performance.now();
    const update = (now: number) => {
      const t = Math.min(END, logicalSeconds(base, now - start));
      svg.current!.setCurrentTime(t);
      network.current!.setCurrentTime(t);
      if (t >= END) {
        finish();
        return;
      }
      paint(t);
      id = requestAnimationFrame(update);
    };
    id = requestAnimationFrame(update);
    return () => cancelAnimationFrame(id);
  }, [mode]);
  return { svg, network, title, status, mode, start, finish };
}
