export function ControlIcon({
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
