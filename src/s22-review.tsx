import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ControlIcon } from "./shared/components/ControlIcon";
import { useDisplayMode } from "./shared/hooks/useDisplayMode";
import { useProjectorMotion } from "./shared/hooks/useProjectorMotion";
import { PersistentNetworkBackground } from "./shared/visuals/World";
import { LimitationsSlide } from "./slides/22-limitations/LimitationsSlide";
import "./shared/styles/identity.css";
import "./shared/styles/motion.css";
import "./shared/styles/navigation.css";
import "./shared/styles/display-modes.css";
import "./slides/22-limitations/styles.css";

function LimitationsReview() {
  const screen = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const network = useRef<SVGSVGElement>(null);
  const [sequence, setSequence] = useState(0);
  const [notice, setNotice] = useState("");
  const { toggleDisplayMode, statusRef } = useDisplayMode(frame);
  useProjectorMotion(frame);

  useLayoutEffect(() => {
    const world = network.current;
    if (!world) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    // Start with the shared network already drawn. Replaying the lesson keeps this world mounted.
    world.setCurrentTime(9);
    const sync = () => {
      if (reduced.matches) world.pauseAnimations();
      else world.unpauseAnimations();
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => reduced.removeEventListener("change", sync);
  }, []);

  const replay = useCallback(() => setSequence(previous => previous + 1), []);
  const fullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement === screen.current) await document.exitFullscreen();
      else await screen.current?.requestFullscreen();
      setNotice("");
    } catch {
      setNotice("Fullscreen is unavailable in this viewer.");
    }
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "r") replay();
      else if (key === "p") toggleDisplayMode();
      else if (key === "f") void fullscreen();
      else return;
      event.preventDefault();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen, replay, toggleDisplayMode]);

  return (
    <div className="screen s22-review" ref={screen}>
      <div className="frame" data-slide="limitations" data-motion="focus" ref={frame}>
        <div className="art" aria-hidden="true">
          <div className="network-layer"><PersistentNetworkBackground svgRef={network} /></div>
          <div className="focus-veil" />
        </div>
        <header className="s22-review-header">
          <span>Standalone draft review</span>
          <span className="edition">X-IDS <i /> <b>22</b></span>
        </header>
        <div ref={statusRef} className="display-mode-status" role="status" />
        <LimitationsSlide key={sequence} active />
        <footer className="deck-bar s22-review-bar">
          <button type="button" onClick={replay} aria-label="Replay animation" aria-keyshortcuts="R">
            <ControlIcon name="replay" /> <span>Replay</span>
          </button>
          <ol className="deck-progress" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => <li key={i} data-state={i === 21 ? "current" : "planned"} />)}
          </ol>
          <span className="s22-counter" aria-label="Slide 22 of 24">22 / 24</span>
          <button type="button" onClick={toggleDisplayMode} aria-label="Toggle display mode" aria-keyshortcuts="P">P<span> Mode</span></button>
          <button type="button" className="full" onClick={fullscreen} aria-label="Toggle fullscreen" aria-keyshortcuts="F">
            <ControlIcon name="full" />
          </button>
        </footer>
        {notice && <div className="notice" role="status">{notice}</div>}
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<LimitationsReview />);
