import { useDisplayMode } from "./shared/hooks/useDisplayMode";
import { useProjectorMotion } from "./shared/hooks/useProjectorMotion";
import { useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { createRoot } from "react-dom/client";
import { Mark } from "./shared/components/Mark";
import { OpeningShieldSequence, PersistentNetworkBackground } from "./shared/visuals/World";
import { OpeningSlide } from "./slides/01-opening/OpeningSlide";
import { TeamSlide } from "./slides/02-team/TeamSlide";
import { IntroSlide } from "./slides/03-intro/IntroSlide";
import { ProblemSlide } from "./slides/04-problem/ProblemSlide";
import { TrafficStage } from "./shared/components/TrafficStage";
import { PipelineJourney } from "./shared/components/PipelineJourney";
import { ObjectivesSlide } from "./slides/05-objectives/ObjectivesSlide";
import { ArchitectureSlide } from "./slides/06-architecture/ArchitectureSlide";
import { DataFlow } from "./slides/06-architecture/DataFlow";
import { DatasetSlide } from "./slides/07-dataset/DatasetSlide";
import { PreprocessingSlide } from "./slides/08-preprocessing/PreprocessingSlide";
import { FeaturesSlide } from "./slides/09-features/FeaturesSlide";
import { ImbalanceSlide } from "./slides/10-imbalance/ImbalanceSlide";
import { MLApproachSlide } from "./slides/11-ml/MLApproachSlide";
import { DecisionTreeSlide } from "./slides/12-dt/DecisionTreeSlide";
import { RandomForestSlide } from "./slides/13-rf/RandomForestSlide";
import { XGBoostSlide } from "./slides/14-xgb/XGBoostSlide";
import { FeatureFlow } from "./shared/components/FeatureFlow";
import { SlideCanvas } from "./shared/components/SlideCanvas";
import { DeckBar } from "./shared/components/DeckBar";
import { usePlayback } from "./shared/hooks/usePlayback";
import { openingAdvance, isOpeningTap } from "./shared/hooks/openingGate";
import { usePresentation } from "./shared/hooks/usePresentation";
import { swipeDirection } from "./shared/hooks/touchNavigation";
import { plannedSlideCount, slides } from "./deck";
import "./shared/styles/identity.css";
import "./shared/styles/presentation.css";
import "./shared/styles/slides.css";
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
import "./slides/14-xgb/xgboost.css";

const pad = (n: number) => String(n).padStart(2, "0");

function Scene() {
  const p = usePlayback(),
    screen = useRef<HTMLDivElement>(null),
    touchStart = useRef<{ x: number; y: number } | null>(null),
    [notice, setNotice] = useState("");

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
  }, fullscreen, () => {
    const action = openingAdvance(p.mode);
    if (action === "start") p.start();
    return action === "advance";
  }, toggleDisplayMode);

  const onOpening = deck.index === 0;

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
            TECHNICAL PRESENTATION <i />
            <b>
              {pad(deck.index + 1)}
              <span className="sr-only"> of {plannedSlideCount}</span>
            </b>
          </div>
        </header>

        <OpeningSlide
          active={onOpening}
          playback={p}
        />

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

        <SlideCanvas
          active={deck.slide.id === "xgb"}
          className="xgb-canvas"
        >
          <XGBoostSlide active={deck.slide.id === "xgb"} />
          <DeckBar
            position={13}
            navigate={deck.navigate}
            fullscreen={fullscreen}
          />
        </SlideCanvas>

        {/* Shared 09→10 classification pathway — sits above the slide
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
