import { useDisplayMode } from "./shared/hooks/useDisplayMode";
import { useProjectorMotion } from "./shared/hooks/useProjectorMotion";
import { motionMs } from "./shared/hooks/motionTiming";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type TouchEvent } from "react";
import { createRoot } from "react-dom/client";
import { Mark } from "./shared/visuals/Mark";
import { OpeningShieldSequence, PersistentNetworkBackground } from "./shared/visuals/World";
import { OpeningSlide } from "./slides/01-opening/OpeningSlide";
import { TeamSlide } from "./slides/02-team/TeamSlide";
import { SupervisionBridge, measureTeamTargets, preloadSupervisionPortraits, type TeamTarget } from "./slides/01-opening/SupervisionBridge";
import { SUPERVISION_TIMING } from "./slides/01-opening/supervisionTiming";
import { IntroSlide } from "./slides/03-introduction/IntroSlide";
import { ProblemSlide } from "./slides/04-problem/ProblemSlide";
import { TrafficStage } from "./shared/visuals/TrafficStage";
import { PipelineJourney } from "./shared/visuals/PipelineJourney";
import { ObjectivesSlide } from "./slides/05-objectives/ObjectivesSlide";
import { ArchitectureSlide } from "./slides/06-architecture/ArchitectureSlide";
import { DataFlow } from "./shared/visuals/DataFlow";
import { DatasetSlide } from "./slides/07-dataset/DatasetSlide";
import { PreprocessingSlide } from "./slides/08-preprocessing/PreprocessingSlide";
import { FeaturesSlide } from "./slides/09-features/FeaturesSlide";
import { ImbalanceSlide } from "./slides/10-imbalance/ImbalanceSlide";
import { MLApproachSlide } from "./slides/11-ml-approach/MLApproachSlide";
import { DecisionTreeSlide } from "./slides/12-decision-tree/DecisionTreeSlide";
import { RandomForestSlide } from "./slides/13-random-forest/RandomForestSlide";
import { XGBoostSlide } from "./slides/14-xgboost/XGBoostSlide";
import { ModelComparisonSlide } from "./slides/15-model-comparison/ModelComparisonSlide";
import { ConfusionMatrixSlide } from "./slides/16-confusion-matrix/ConfusionMatrixSlide";
import { FeatureImportanceSlide } from "./slides/17-feature-importance/FeatureImportanceSlide";
import { ModelIntegrationSlide } from "./slides/18-model-integration/ModelIntegrationSlide";
import { LimitationsSlide } from "./slides/22-limitations/LimitationsSlide";
import { ConclusionSlide } from "./slides/24-conclusion/ConclusionSlide";
import { FutureWorkSlide } from "./slides/23-future-work/FutureWorkSlide";
import { DemoSlide } from "./slides/21-system-demonstration/DemoSlide";
import { DashboardSlide } from "./slides/20-dashboard-interface/DashboardSlide";
import { ApiIntegrationSlide } from "./slides/19-api-integration/ApiIntegrationSlide";
import { FeatureFlow } from "./shared/visuals/FeatureFlow";
import { usePlayback } from "./shared/hooks/usePlayback";
import { openingAdvance, isOpeningTap } from "./shared/hooks/openingGate";
import { usePresentation } from "./shared/hooks/usePresentation";
import { swipeDirection } from "./shared/utils/touchNavigation";
import { ControlIcon } from "./shared/components/ControlIcon";
import { plannedSlideCount, slides, slideNumber, slideNumbers, closingPosition } from "./deck";
import "./shared/styles/identity.css";
import "./slides/01-opening/styles.css";
import "./shared/styles/presentation.css";
import "./slides.css";
import "./shared/styles/opening-wait.css";
import "./shared/styles/opening-identity.css";
import "./shared/styles/opening-typography.css";
import "./shared/styles/opening-visuals.css";
import "./shared/styles/projector-typography.css";
import "./shared/styles/projector-layout-a.css";
import "./shared/styles/projector-layout-b.css";
import "./shared/styles/projector-layout-c.css";
import "./shared/styles/projector-layout-d.css";
import "./shared/styles/projector-contrast.css";
import "./shared/styles/projector-diagrams.css";
import "./shared/styles/display-modes.css";
import "./shared/styles/objectives-readability.css";
import "./shared/styles/visual-review-followup.css";
import "./shared/styles/intro-scan-once.css";
import "./shared/styles/architecture-morph.css";
import "./shared/styles/preprocessing-connectors.css";
import "./shared/styles/analytical-polish.css";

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
              i + 1 === slideNumber(position)
                ? "current"
                : slideNumbers.includes(i + 1)
                  ? "built"
                  : "planned"
            }
          />
        ))}
      </ol>
      <time aria-live="polite">
        <strong>{pad(slideNumber(position))}</strong>{" "}
        <span>/ {plannedSlideCount}</span>
      </time>
      <button
        className="nav"
        aria-label="Next slide"
        disabled={position === closingPosition}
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
  const [supervision, setSupervision] = useState<TeamTarget[] | null>(null);
  useEffect(() => { preloadSupervisionPortraits(); }, []);
  const supervisionLock = useRef(false);
  const supervisionCue = useRef(false);
  const supervisionEnteredAt = useRef(0);
  const supervisionCueTimer = useRef<number | undefined>(undefined);
  const [supervisionExiting, setSupervisionExiting] = useState(false);
  useEffect(() => () => window.clearTimeout(supervisionCueTimer.current), []);
  function cueSupervisionHandoff() {
    if (supervisionCue.current) return;
    supervisionCue.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduced ? 0 : Math.max(0, motionMs(SUPERVISION_TIMING.fullReveal) - (performance.now() - supervisionEnteredAt.current));
    if (delay === 0) setSupervisionExiting(true);
    else supervisionCueTimer.current = window.setTimeout(() => setSupervisionExiting(true), delay);
  }
  const internalHandoff = useRef(false);
  const frameRef = useRef<HTMLDivElement>(null);
  useProjectorMotion(frameRef);
  const { toggleDisplayMode, statusRef } = useDisplayMode(frameRef);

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
  }, fullscreen, (target) => {
    if (internalHandoff.current) return true;
    if (supervisionLock.current) {
      if (target === 1) cueSupervisionHandoff();
      return false;
    }
    const action = openingAdvance(p.mode);
    if (action === "start") p.start();
    if (action === "advance" && target === 1 && frameRef.current) {
      supervisionLock.current = true;
      supervisionCue.current = false;
      supervisionEnteredAt.current = performance.now();
      setSupervisionExiting(false);
      setSupervision(measureTeamTargets(frameRef.current));
      return false;
    }
    return action === "advance";
  }, () => !supervisionLock.current || internalHandoff.current || !supervisionCue.current, toggleDisplayMode);

  const onOpening = deck.index === 0;
  const supervisionActive = supervision !== null;
  const navigateRef = useRef(deck.navigate);
  navigateRef.current = deck.navigate;
  useEffect(() => {
    if (!supervisionActive || !supervisionExiting) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const handoff = () => {
      internalHandoff.current = true;
      try { navigateRef.current(1); } finally { internalHandoff.current = false; }
    };
    const finish = () => {
      supervisionLock.current = false;
      supervisionCue.current = false;
      setSupervisionExiting(false);
      setSupervision(null);
    };
    const handoffTimer = window.setTimeout(handoff, reduced ? 0 : motionMs(SUPERVISION_TIMING.team - SUPERVISION_TIMING.clear));
    const finishTimer = window.setTimeout(finish, reduced ? 0 : motionMs(SUPERVISION_TIMING.scan - SUPERVISION_TIMING.clear));
    return () => {
      window.clearTimeout(handoffTimer);
      window.clearTimeout(finishTimer);
      supervisionLock.current = false;
    };
  }, [supervisionActive, supervisionExiting]);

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
    else if (onOpening && p.mode === "waiting" && isOpeningTap(start, { x: end.clientX, y: end.clientY })) p.start();
  }

  return (
    <div ref={screen} className="screen" onClick={releaseControlFocus}>
      <div
        ref={frameRef}
        className="frame"
        data-supervision={supervisionActive ? "active" : "idle"}
        data-supervision-phase={supervisionActive ? supervisionExiting ? "exiting" : "holding" : "idle"}
        data-slide={deck.slide.id}
        data-opening-state={p.mode}
        data-motion={deck.motion}
        data-architecture-morph={deck.architectureMorph ? "true" : "false"}
        data-transition={deck.slide.transition}
        onTouchStart={startSwipe}
        onTouchEnd={endSwipe}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchMove={event => { if (event.touches.length !== 1) touchStart.current = null; }}
      >
        <div ref={statusRef} className="display-mode-status" role="status" aria-live="polite" />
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
          <div className="edition">
            {deck.slide.id === "closing" ? "PRESENTATION COMPLETE" : "TECHNICAL PRESENTATION"} <i />
            {deck.slide.id !== "closing" && <b>
              {pad(slideNumber(deck.index))}
              <span className="sr-only"> of {plannedSlideCount}</span>
            </b>}
          </div>
        </header>

        <SlideCanvas active={onOpening && !supervisionActive} className="opening-slide">
          <OpeningSlide playback={p} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "team"} className="team-canvas">
          <TeamSlide active={deck.slide.id === "team"} scanActive={deck.slide.id === "team" && !supervisionActive} />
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
          <PreprocessingSlide active={deck.slide.id === "preprocessing"} phase={deck.preprocessingPhase} />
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

        <SlideCanvas active={deck.slide.id === "xgb"} className="xgb-canvas">
          <XGBoostSlide active={deck.slide.id === "xgb"} />
          <DeckBar position={13} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "comparison"} className="comparison-canvas">
          <ModelComparisonSlide active={deck.slide.id === "comparison"} />
          <DeckBar position={14} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "confusion"} className="confusion-canvas">
          <ConfusionMatrixSlide active={deck.slide.id === "confusion"} />
          <DeckBar position={15} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "importance"} className="importance-canvas">
          <FeatureImportanceSlide active={deck.slide.id === "importance"} />
          <DeckBar position={16} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "integration"} className="integration-canvas">
          <ModelIntegrationSlide active={deck.slide.id === "integration"} />
          <DeckBar position={17} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "api"} className="api-canvas">
          <ApiIntegrationSlide active={deck.slide.id === "api"} />
          <DeckBar position={18} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "dashboard"} className="portal-canvas">
          <DashboardSlide active={deck.slide.id === "dashboard"} />
          <DeckBar position={19} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "demo"} className="demo-canvas">
          <DemoSlide active={deck.slide.id === "demo"} />
          <DeckBar position={20} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "limitations"} className="limitations-canvas">
          <LimitationsSlide active={deck.slide.id === "limitations"} />
          <DeckBar position={21} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "future-work"} className="future-work-canvas">
          <FutureWorkSlide active={deck.slide.id === "future-work"} />
          <DeckBar position={22} navigate={deck.navigate} fullscreen={fullscreen} />
        </SlideCanvas>

        <SlideCanvas active={deck.slide.id === "conclusion" || deck.slide.id === "closing"} className="conclusion-canvas">
          <ConclusionSlide active={deck.slide.id === "conclusion" || deck.slide.id === "closing"} closing={deck.slide.id === "closing"} />
          <div className="cv-numbered-controls" inert={deck.slide.id === "closing"} aria-hidden={deck.slide.id === "closing"}>
            <DeckBar position={23} navigate={deck.navigate} fullscreen={fullscreen} />
          </div>
          <div className="cv-ending-controls" inert={deck.slide.id !== "closing"} aria-hidden={deck.slide.id !== "closing"}>
            <button className="nav" aria-label="Previous slide" onClick={()=>deck.navigate(closingPosition-1)}><ControlIcon name="back"/></button>
            <button className="full" aria-label="Toggle fullscreen" onClick={fullscreen}><ControlIcon name="full"/></button>
          </div>
        </SlideCanvas>

        {supervision && <SupervisionBridge targets={supervision} exiting={supervisionExiting} />}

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
