/* ═══ Reusable model symbols (Slide 11 → future12–14) ═════════════════
   Stable line-art glyphs with the approved colour identities:
     Decision Tree  → electric cyan   Random Forest → blue   XGBoost → purple
   These are visual identifiers, not performance rankings. Each shape carries
   pathLength={1} so the stroke-draw entrance (ff-draw) can be replayed by
   future shared-element transitions between the three models. */

export type ModelKind = "dt" | "rf" | "xgb";

const COLORS: Record<ModelKind, string> = {
  dt: "#4bdcf5",
  rf: "#6b8af0",
  xgb: "#b48cff",
};

/** Small node ring — stroke-only so the whole glyph draws in one pass. */
function Node({ x, y, r }: { x: number; y: number; r: number }) {
  return <circle cx={x} cy={y} r={r} pathLength={1} />;
}

function Branch({ d }: { d: string }) {
  return <path d={d} pathLength={1} />;
}

export function ModelSymbol({
  kind,
  className,
}: {
  kind: ModelKind;
  className?: string;
}) {
  const color = COLORS[kind];
  return (
    <svg
      className={className ? `ml-sym ml-sym-${kind} ${className}` : `ml-sym ml-sym-${kind}`}
      viewBox="0 0 56 44"
      aria-hidden="true"
      focusable="false"
      stroke={color}
      strokeWidth={1.6}
      strokeLinecap="round"
      fill="none"
    >
      {kind === "dt" && (
        /* A single branching tree: root → split → asymmetric leaves. */
        <g>
          <Branch d="M28 8 L15 21" />
          <Branch d="M28 8 L41 21" />
          <Branch d="M15 21 L8 35" />
          <Branch d="M15 21 L22 35" />
          <Branch d="M41 21 L41 35" />
          <Node x={28} y={8} r={3.2} />
          <Node x={15} y={21} r={2.8} />
          <Node x={41} y={21} r={2.8} />
          <Node x={8} y={35} r={2.4} />
          <Node x={22} y={35} r={2.4} />
          <Node x={41} y={35} r={2.4} />
        </g>
      )}

      {kind === "rf" && (
        /* Multiple parallel trees standing on a shared floor. */
        <g>
          {[10, 28, 46].map((cx) => (
            <g key={cx}>
              <Branch d={`M${cx} 9 L${cx - 5} 21`} />
              <Branch d={`M${cx} 9 L${cx + 5} 21`} />
              <Node x={cx} y={9} r={2.6} />
              <Node x={cx - 5} y={21} r={2.2} />
              <Node x={cx + 5} y={21} r={2.2} />
            </g>
          ))}
          <path d="M4 32 H52" pathLength={1} opacity={0.55} strokeWidth={1.3} />
        </g>
      )}

      {kind === "xgb" && (
        /* A sequence of connected trees — boosting rounds left → right. */
        <g>
          {[8, 28, 48].map((cx, i) => (
            <g key={cx}>
              <Branch d={`M${cx} 9 L${cx - 5} 21`} />
              <Branch d={`M${cx} 9 L${cx + 5} 21`} />
              <Node x={cx} y={9} r={2.5} />
              <Node x={cx - 5} y={21} r={2.1} />
              <Node x={cx + 5} y={21} r={2.1} />
              {i < 2 && (
                <g>
                  <path
                    d={`M${cx + 8} 15 H${cx + 16}`}
                    pathLength={1}
                    strokeWidth={1.4}
                  />
                  <path
                    d={`M${cx + 13.5} 12 L${cx + 16.5} 15 L${cx + 13.5} 18`}
                    pathLength={1}
                    strokeWidth={1.4}
                  />
                </g>
              )}
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
