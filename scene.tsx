import { useRef, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Mark } from "./Mark";
import { OpeningShieldSequence, PersistentNetworkBackground } from "./World";
import { TeamSlide } from "./TeamSlide";
import { usePlayback } from "./usePlayback";
import { usePresentation } from "./usePresentation";
import { plannedSlideCount, slides } from "./deck";
import "./identity.css";
import "./presentation.css";
import "./slides.css";
function ControlIcon({
  name,
}: {
  name: "play" | "pause" | "replay" | "full" | "skip" | "back";
}) {
  const paths = {
    play: "M7 4l12 8-12 8z",
    pause: "M8 5v14m8-14v14",
    replay: "M4 10a8 8 0 1 1 1.8 7M4 4v6h6",
    full: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
    skip: "M4 12h15m-6-6 6 6-6 6",
    back: "M20 12H5m6-6-6 6 6 6",
  };
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={paths[name]}
        fill={name === "play" ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
const pad = (n: number) => String(n).padStart(2, "0");
function SlideCanvas({
  active,
  className,
  children,
}: {
  active: boolean;
  className: string;
  children: ReactNode;
}) {
  return (
    <div className={`slide ${className}`} data-active={active} inert={!active}>
      {children}
    </div>
  );
}
function Scene() {
  const p = usePlayback(),
    screen = useRef<HTMLDivElement>(null),
    [notice, setNotice] = useState("");
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await screen.current!.requestFullscreen();
      setNotice("");
    } catch {
      setNotice(
        "Fullscreen is unavailable in this viewer. Open the presentation in its own tab.",
      );
    }
  }
  const deck = usePresentation(() => {
    if (p.mode !== "complete") p.finish();
  }, fullscreen);
  const done = p.mode === "complete",
    paused = p.mode === "paused",
    onOpening = deck.index === 0;
  return (
    <div ref={screen} className="screen">
      <div
        className="frame"
        data-slide={deck.slide.id}
        data-motion={deck.motion}
        data-transition={deck.slide.transition}
      >
        <div className="art">
          <div className="network-layer">
            <PersistentNetworkBackground svgRef={p.network} />
          </div>
          <div className="shield-wrap">
            <OpeningShieldSequence svgRef={p.svg} />
          </div>
          <div className="focus-veil" />
        </div>
        <header>
          <div className="brand">
            <Mark />
            <b>X-IDS</b>
            <i />
            <span>RESEARCH SYSTEMS</span>
          </div>
          <div className="edition">
            TECHNICAL PRESENTATION <i />
            <b>
              {pad(deck.index + 1)}
              <span className="sr-only"> of {plannedSlideCount}</span>
            </b>
          </div>
        </header>
        <SlideCanvas active={onOpening} className="opening-slide">
          <main ref={p.title}>
            <div className="eyebrow">
              <em /> CYBERSECURITY RESEARCH
            </div>
            <h1>X-IDS</h1>
            <h2>
              Network Intrusion Detection
              <br />
              System Using Machine Learning
            </h2>
            <p>
              Intelligent Network Traffic Classification
              <br />
              and Cyber Attack Detection
            </p>
          </main>
          <aside>
            <span className="dot" />
            <span ref={p.status} />
          </aside>
          <div className="caption">
            <span>FIG. 01</span> &nbsp;/&nbsp; NETWORK SHIELD
          </div>
          <footer>
            <button
              className="play"
              onClick={done ? p.replay : paused ? p.play : p.pause}
              aria-label={done ? "Replay intro" : paused ? "Resume" : "Pause"}
            >
              <ControlIcon name={done ? "replay" : paused ? "play" : "pause"} />
            </button>
            <div className="seq">OPENING SEQUENCE</div>
            <div className="track">
              <div ref={p.bar} />
            </div>
            <time>
              <strong ref={p.time} /> <span>/ 00:10</span>
            </time>
            <button className="skip" onClick={done ? p.replay : p.finish}>
              {done ? "Replay intro" : "Skip intro"}
              <ControlIcon name={done ? "replay" : "skip"} />
            </button>
            <button
              className="full"
              aria-label="Toggle fullscreen"
              onClick={fullscreen}
            >
              <ControlIcon name="full" />
            </button>
          </footer>
        </SlideCanvas>
        <SlideCanvas active={deck.slide.id === "team"} className="team-canvas">
          <TeamSlide active={deck.slide.id === "team"} />
          <footer className="deck-bar">
            <button
              className="nav"
              aria-label="Previous slide"
              onClick={() => deck.navigate(deck.index - 1)}
            >
              <ControlIcon name="back" />
            </button>
            <div className="seq">{deck.slide.title.toUpperCase()}</div>
            <ol className="deck-progress" aria-hidden="true">
              {Array.from({ length: plannedSlideCount }, (_, i) => (
                <li
                  key={i}
                  data-state={
                    i === deck.index
                      ? "current"
                      : i < slides.length
                        ? "built"
                        : "planned"
                  }
                />
              ))}
            </ol>
            <time aria-live="polite">
              <strong>{pad(deck.index + 1)}</strong>{" "}
              <span>/ {plannedSlideCount}</span>
            </time>
            <button
              className="nav"
              aria-label="Next slide"
              disabled={deck.index === slides.length - 1}
              onClick={() => deck.navigate(deck.index + 1)}
            >
              <ControlIcon name="skip" />
            </button>
            <button
              className="full"
              aria-label="Toggle fullscreen"
              onClick={fullscreen}
            >
              <ControlIcon name="full" />
            </button>
          </footer>
        </SlideCanvas>
        {notice && (
          <div className="notice" role="status">
            {notice}
          </div>
        )}
      </div>
      <section className="portrait">
        <Mark />
        <small>X-IDS / OPENING SEQUENCE</small>
        <h2>Turn to landscape</h2>
        <p>
          Rotate your device to view the network shield and title at
          presentation size.
        </p>
      </section>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<Scene />);
