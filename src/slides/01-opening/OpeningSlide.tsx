import type { usePlayback } from "../../shared/hooks/usePlayback";

type OpeningSlideProps = {
  playback: ReturnType<typeof usePlayback>;
};

export function OpeningSlide({ playback: p }: OpeningSlideProps) {

  return (
    <>
      <main ref={p.title}>
        <div className="eyebrow">
          <em /> CYBERSECURITY RESEARCH
        </div>
        <h1>X-<span className="opening-title-ids">IDS</span></h1>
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
          <span className="opening-supervision">
            <span className="opening-supervision-label">Supervisor:</span>{" "}
            <strong className="opening-supervisor-name">Dr. Lamiaa Elmenshawy</strong>
          </span>
          <span>
            Higher Institute for Engineering and Technology at Manzala
            &nbsp;·&nbsp; Academic Year: 2025–2026
          </span>
        </div>
      </main>
      <aside className="opening-phase">
        <span className="dot" />
        <span ref={p.status} />
      </aside>
    </>
  );
}
