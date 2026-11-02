import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts, useTheme } from "../kit/theme";
import { useProgress, useSpringAt } from "../lib/motion";

export type MetricMorphProps = {
  /** Header line above the grid. */
  header?: { text: string; at: number };
  total: number;
  highlight: number;
  /** Dots fade in as a wave over this window. */
  gridAt: number;
  /** Count runs 0 → highlight over this window, lighting dots as it goes. */
  countFrom: number;
  countTo: number;
  totalLabelAt?: number;
  highlightColor?: string;
  /** Text under the counter, e.g. "came back with nothing new". */
  caption?: { text: string; at: number };
  /** Big payoff that replaces the counter, e.g. "1 in 3". */
  payoff?: { text: string; at: number };
  columns?: number;
  /** Seed for which dots light up. */
  seed?: string;
};

export const MetricMorph: React.FC<MetricMorphProps> = ({
  header,
  total,
  highlight,
  gridAt,
  countFrom,
  countTo,
  totalLabelAt,
  highlightColor: highlightColorProp,
  caption,
  payoff,
  columns = 13,
  seed = "metric",
}) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const highlightColor = highlightColorProp ?? COLORS.accent;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const headerP = useSpringAt(header?.at ?? 0, "gentle");
  const count = useProgress(countFrom, countTo);
  const lit = Math.round(highlight * (1 - Math.pow(1 - count, 2)));
  const totalP = useSpringAt(totalLabelAt ?? countFrom, "gentle");
  const capP = useSpringAt(caption?.at ?? 9999, "gentle");
  const payP = useSpringAt(payoff?.at ?? 9999, "bouncy");

  // Pick which dots light, spread across the grid, in a stable order.
  const order = Array.from({ length: total }, (_, i) => i).sort(
    (a, b) => random(`${seed}-${a}`) - random(`${seed}-${b}`),
  );
  const litRank = new Map(order.slice(0, highlight).map((idx, rank) => [idx, rank]));

  const size = 44;
  const gap = 16;
  const rows = Math.ceil(total / columns);

  return (
    <AbsoluteFill style={{ alignItems: "center", padding: "90px 60px", gap: 40 }}>
      {header && (
        <div
          style={{
            opacity: headerP,
            transform: `translateY(${(1 - headerP) * 30}px)`,
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 66,
            color: COLORS.textPrimary,
            letterSpacing: -1,
            textAlign: "center",
          }}
        >
          {header.text}
        </div>
      )}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${columns}, ${size}px)`,
          gap,
          transform: `scale(${1 - payP * 0.12})`,
          opacity: 1 - payP * 0.55,
        }}
      >
        {Array.from({ length: rows * columns }, (_, i) => {
          if (i >= total) return <div key={i} />;
          const col = i % columns;
          const row = Math.floor(i / columns);
          // Diagonal wave entrance.
          const delay = gridAt + (col + row) * 0.035;
          const e = interpolate(frame, [delay * fps, (delay + 0.35) * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const rank = litRank.get(i);
          const on = rank !== undefined && rank < lit;
          return (
            <div
              key={i}
              style={{
                width: size,
                height: size,
                borderRadius: size / 2,
                transform: `scale(${e * (on ? 1.08 : 1)})`,
                background: on ? highlightColor : COLORS.codeBorder,
                boxShadow: on ? `0 0 22px ${highlightColor}88` : "none",
              }}
            />
          );
        })}
      </div>
      <div style={{ position: "relative", height: 300, width: "100%" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: 1 - payP,
          }}
        >
          <div style={{ fontFamily: FONTS.sans, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>
            <span style={{ fontSize: 190, color: highlightColor }}>{lit}</span>
            <span style={{ fontSize: 96, color: COLORS.textMuted, opacity: totalP }}>
              {" "}/ {total}
            </span>
          </div>
          {caption && (
            <div
              style={{
                opacity: capP,
                transform: `translateY(${(1 - capP) * 20}px)`,
                fontFamily: FONTS.sans,
                fontWeight: 600,
                fontSize: 44,
                color: COLORS.textPrimary,
                marginTop: 12,
                textAlign: "center",
              }}
            >
              {caption.text}
            </div>
          )}
        </div>
        {payoff && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: payP,
              transform: `scale(${interpolate(payP, [0, 1], [1.6, 1])})`,
              fontFamily: FONTS.sans,
              fontWeight: 800,
              fontSize: 170,
              letterSpacing: -5,
              color: highlightColor,
            }}
          >
            {payoff.text}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
