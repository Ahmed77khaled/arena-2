import { SlideCanvas } from "../../shared/components/SlideCanvas";
import { ControlIcon } from "../../shared/components/ControlIcon";
import type { usePlayback } from "../../shared/hooks/usePlayback";

type Playback = ReturnType<typeof usePlayback>;

// Slide 01 — cinematic opening: title, credits and the shield sequence.
export function OpeningSlide({
  active,
  playback: p,
  done,
  paused,
  onNext,
  fullscreen,
}: {
  active: boolean;
  playback: Playback;
  done: boolean;
  paused: boolean;
  onNext: () => void;
  fullscreen: () => void;
}) {
  return (
    <SlideCanvas active={active} className="opening-slide">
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
        <button className="touch-next" aria-label="Next slide" onClick={onNext}>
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
  );
}
