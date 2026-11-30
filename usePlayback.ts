import { useLayoutEffect, useRef, useState } from "react";
const END = 10;
export function usePlayback() {
  const svg = useRef<SVGSVGElement>(null),
    network = useRef<SVGSVGElement>(null),
    title = useRef<HTMLElement>(null),
    bar = useRef<HTMLDivElement>(null),
    time = useRef<HTMLSpanElement>(null),
    status = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<"playing" | "paused" | "complete">(
    "playing",
  );
  function paint(t: number) {
    if (title.current) {
      for (const [index, child] of Array.from(
        title.current.children,
      ).entries()) {
        const progress = Math.max(
          0,
          Math.min(1, (t - (8.15 + index * 0.25)) / 0.92),
        );
        const eased = progress * progress * (3 - 2 * progress);
        const element = child as HTMLElement;
        if (Number(element.style.opacity) !== eased || !element.style.opacity) {
          element.style.opacity = String(eased);
          element.style.transform = `translateY(${(1 - eased) * 8}px)`;
        }
      }
    }
    if (bar.current) bar.current.style.transform = `scaleX(${t / END})`;
    const stamp = `00:${String(Math.floor(t)).padStart(2, "0")}`,
      phase =
        t < 1
          ? "Initializing network"
          : t < 2.5
            ? "Linking nodes"
            : t < 3.6
              ? "Classifying traffic"
              : t < 5
                ? "Gathering particles"
                : t < 6.4
                  ? "Tracing perimeter"
                  : t < 7.6
                    ? "Assembling facets"
                    : t < 9
                      ? "Securing network"
                      : "System online";
    if (time.current && time.current.textContent !== stamp)
      time.current.textContent = stamp;
    if (status.current && status.current.textContent !== phase)
      status.current.textContent = phase;
  }
  function finish() {
    const s = svg.current!;
    s.pauseAnimations();
    s.setCurrentTime(END);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { network.current!.pauseAnimations(); network.current!.setCurrentTime(END); }
    else network.current!.unpauseAnimations();
    paint(END);
    setMode("complete");
  }
  function pause() {
    const s = svg.current!;
    s.pauseAnimations();
    network.current!.pauseAnimations();
    paint(Math.min(END, s.getCurrentTime()));
    setMode("paused");
  }
  function play() {
    network.current!.unpauseAnimations();
    svg.current!.unpauseAnimations();
    setMode("playing");
  }
  function replay() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    network.current!.setCurrentTime(0);
    svg.current!.setCurrentTime(0);
    paint(0);
    play();
  }
  useLayoutEffect(() => {
    const s = svg.current!,
      reduce = matchMedia("(prefers-reduced-motion: reduce)");
    s.setCurrentTime(0);
    paint(0);
    const changed = () => {
      if (reduce.matches) finish();
    };
    changed();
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
      if (portrait.matches && !s.animationsPaused()) {
        pause();
        resumeOnRotate = true;
      } else if (!portrait.matches && resumeOnRotate) {
        resumeOnRotate = false;
        if (s.getCurrentTime() < END) play();
      }
    };
    rotate();
    portrait.addEventListener("change", rotate);
    return () => portrait.removeEventListener("change", rotate);
  }, []);
  useLayoutEffect(() => {
    if (mode !== "playing") return;
    let id = 0;
    const update = () => {
      const t = svg.current!.getCurrentTime();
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
  return { svg, network, title, bar, time, status, mode, finish, pause, play, replay };
}
