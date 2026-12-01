import { useRef, useState, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import { createRoot } from "react-dom/client";
import { Mark } from "./Mark";
import { OpeningShieldSequence, PersistentNetworkBackground } from "./World";
import { TeamSlide } from "./TeamSlide";
import { IntroSlide } from "./IntroSlide";
import { ProblemSlide } from "./ProblemSlide";
import { TrafficStage } from "./TrafficStage";
import { PipelineJourney } from "./PipelineJourney";
import { ObjectivesSlide } from "./ObjectivesSlide";
import { ArchitectureSlide } from "./ArchitectureSlide";
import { DataFlow } from "./DataFlow";
import { DatasetSlide } from "./DatasetSlide";
import { PreprocessingSlide } from "./PreprocessingSlide";
import { FeaturesSlide } from "./FeaturesSlide";
import { ImbalanceSlide } from "./ImbalanceSlide";
import { MLApproachSlide } from "./MLApproachSlide";
import { DecisionTreeSlide } from "./DecisionTreeSlide";
import { RandomForestSlide } from "./RandomForestSlide";
import { FeatureFlow } from "./FeatureFlow";
import { usePlayback } from "./usePlayback";
import { usePresentation } from "./usePresentation";
import { swipeDirection } from "./touchNavigation";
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

// Shared footer for every content slide (02–20). `position` is this canvas's
// own fixed slide number, so an outgoing slide never flashes the incoming
// slide's title or number while the deck index has already advanced.
function DeckBar({
  position,
  navigate,
  fullscreen,
}: {
  position: number;
  navigate: (target: number) => void;
  fullscreen: () => void;
}) {
  return (
    <footer className="deck-bar">
      <button
        className="nav"
        aria-label="Previous slide"
        onClick={() => navigate(position - 1)}
      >
        <ControlIcon name="back" />
      </button>
      <div className="seq">{slides[position].title.toUpperCase()}</div>
      <ol className="deck-progress" aria-hidden="true">
        {Array.from({ length: plannedSlideCount }, (_, i) => (
          <li
            key={i}
            data-state={
              i === position
                ? "current"
                : i < slides.length
                  ? "built"
                  : "planned"
            }
          />
        ))}
      </ol>
      <time aria-live="polite">
        <strong>{pad(position + 1)}</strong>{" "}
        <span>/ {plannedSlideCount}</span>
      </time>
      <button
        className="nav"
        aria-label="Next slide"
        disabled={position === slides.length - 1}
        onClick={() => navigate(position + 1)}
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
  );
}

function Scene() {
  const p = usePlayback(),
    screen = useRef<HTMLDivElement>(null),
    touchStart = useRef<{ x: number; y: number } | null>(null),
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

  // A pointer click on a control should not leave it focused: otherwise the
  // next Space would re-trigger the control instead of advancing the deck.
  // Keyboard activation (detail 0) keeps its focus for assistive tech.
  function releaseControlFocus(event: MouseEvent<HTMLDivElement>) {
    if (event.detail === 0) return;
    const button = (event.target as HTMLElement | null)?.closest?.("button");
    if (button instanceof HTMLButtonElement) button.blur();
  }

  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    const target = event.target;
    // Buttons keep their normal tap behavior; two-finger gestures are ignored.
    if (event.touches.length !== 1 || (target instanceof Element && target.closest('button, a, input, select, textarea'))) {
      touchStart.current = null;
      return;
    }
    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }

  function endSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const end = event.changedTouches[0];
    const direction = swipeDirection(start, { x: end.clientX, y: end.clientY });
    if (direction) deck.navigate(deck.index + direction);
  }

  return (
    <div ref={screen} className="screen" onClick={releaseControlFocus}>
      <div
        className="frame"
        data-slide={deck.slide.id}
        data-motion={deck.motion}
        data-transition={deck.slide.transition}
        onTouchStart={startSwipe}
        onTouchEnd={endSwipe}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchMove={event => { if (event.touches.length !== 1) touchStart.current = null; }}
      >
        <div className="art">
          <div className="network-layer">
            <PersistentNetworkBackground svgRef={p.network} />
          </div>
          <div className="shield-wrap">
            <OpeningShieldSequence svgRef={p.svg} />
          </div>
          <div className="focus-veil" />
          <div className="traffic-layer">
            <TrafficStage />
          </div>
          <div className="journey-layer">
            <PipelineJourney />
          </div>
          <div className="data-layer">
            <DataFlow />
          </div>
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
            <div className="opening-credit">
              <span>Supervisor: Dr. Lamiaa Elmenshawy</span>
              <span>
                Higher Institute for Engineering and Technology at Manzala
                &nbsp;·&nbsp; Academic Year: 2025–2026
              </span>
            </div>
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
            <button className="touch-next" aria-label="Next slide" onClick={() => deck.navigate(1)}>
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

        <SlideCanvas active={deck.slide.id === "team"} className="team-canvas">
          <TeamSlide active={deck.slide.id === "team"} />
          <DeckBar
            position={1}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "intro"} className="intro-canvas">
          <IntroSlide />
          <DeckBar
            position={2}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "problem"}
          className="problem-canvas"
        >
          <ProblemSlide active={deck.slide.id === "problem"} />
          <DeckBar
            position={3}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "objectives"}
          className="objectives-canvas"
        >
          <ObjectivesSlide />
          <DeckBar
            position={4}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "architecture"}
          className="architecture-canvas"
        >
          <ArchitectureSlide />
          <DeckBar
            position={5}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "dataset"}
          className="dataset-canvas"
        >
          <DatasetSlide active={deck.slide.id === "dataset"} />
          <DeckBar
            position={6}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "preprocessing"}
          className="preprocessing-canvas"
        >
          <PreprocessingSlide active={deck.slide.id === "preprocessing"} />
          <DeckBar
            position={7}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "features"}
          className="features-canvas"
        >
          <FeaturesSlide active={deck.slide.id === "features"} />
          <DeckBar
            position={8}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "imbalance"}
          className="imbalance-canvas"
        >
          <ImbalanceSlide active={deck.slide.id === "imbalance"} />
          <DeckBar
            position={9}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "ml"}
          className="ml-canvas"
        >
          <MLApproachSlide active={deck.slide.id === "ml"} />
          <DeckBar
            position={10}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "dt"}
          className="dt-canvas"
        >
          <DecisionTreeSlide active={deck.slide.id === "dt"} />
          <DeckBar
            position={11}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        <SlideCanvas
          active={deck.slide.id === "rf"}
          className="rf-canvas"
        >
          <RandomForestSlide active={deck.slide.id === "rf"} />
          <DeckBar
            position={12}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        {/* Shared09→10 classification pathway — sits above the slide
            canvases so the travelling node can overlap the donut ring. */}
        <FeatureFlow />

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
