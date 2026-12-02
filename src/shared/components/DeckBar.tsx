import { ControlIcon } from "./ControlIcon";
import { plannedSlideCount, slides } from "../../deck";

const pad = (n: number) => String(n).padStart(2, "0");

// Shared footer for every content slide (02–20). `position` is this canvas's
// own fixed slide number, so an outgoing slide never flashes the incoming
// slide's title or number while the deck index has already advanced.
export function DeckBar({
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
