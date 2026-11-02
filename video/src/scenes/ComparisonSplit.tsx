import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, EASING, FONTS } from "../lib/theme";

export type ComparisonSide = {
  label: string;
  body: string;
  color?: string;
  badge?: string;
  /** Example line with one marked span (stacked layout). */
  example?: {
    before?: string;
    mark: string;
    after?: string;
    /** `missing`: dashed gap marker. `wrong`: red strike + replacement note. */
    markStyle: "missing" | "wrong";
    note?: string;
  };
};

export type ComparisonSplitProps = {
  header?: string;
  left?: ComparisonSide;
  right?: ComparisonSide;
  verdict?: { text: string; color?: string };
  /** `row` (default): side by side. `stacked`: top/bottom, suits 9:16. */
  layout?: "row" | "stacked";
  /** Scene-relative reveal times in seconds, to sync with the VO. */
  delays?: { left?: number; right?: number; verdict?: number };
};

const DEFAULT_LEFT: ComparisonSide = {
  label: "Before",
  body: "Eight bugs slipped through",
  color: COLORS.red,
};
const DEFAULT_RIGHT: ComparisonSide = {
  label: "After",
  body: "Zero hit production",
  color: COLORS.green,
};

const Example: React.FC<{
  ex: NonNullable<ComparisonSide["example"]>;
  local: number;
  accent: string;
}> = ({ ex, local, accent }) => {
  const { fps } = useVideoConfig();
  const mark = interpolate(local, [0.8 * fps, 1.3 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        fontFamily: FONTS.mono,
        fontSize: 40,
        lineHeight: 1.5,
        color: COLORS.textPrimary,
        background: COLORS.codeBg,
        border: `2px solid ${COLORS.codeBorder}`,
        borderRadius: 20,
        padding: "24px 28px",
      }}
    >
      {ex.before}
      <span style={{ position: "relative", display: "inline-block" }}>
        <span
          style={{
            color: ex.markStyle === "wrong" && mark > 0.5 ? COLORS.red : COLORS.textPrimary,
            outline:
              ex.markStyle === "missing" && mark > 0
                ? `3px dashed ${accent}`
                : undefined,
            outlineOffset: 4,
            borderRadius: 6,
            padding: ex.markStyle === "missing" ? "0 6px" : undefined,
          }}
        >
          {ex.mark}
        </span>
        {ex.markStyle === "wrong" && (
          <span
            style={{
              position: "absolute",
              left: -4,
              top: "55%",
              height: 5,
              width: `calc(${mark * 100}% + 8px)`,
              background: COLORS.red,
              borderRadius: 3,
            }}
          />
        )}
      </span>
      {ex.after}
      {ex.note && (
        <div
          style={{
            opacity: mark,
            fontSize: 30,
            color: accent,
            marginTop: 8,
          }}
        >
          {ex.note}
        </div>
      )}
    </div>
  );
};

const SideCard: React.FC<{
  side: ComparisonSide;
  delay: number;
  from: "left" | "right";
  stacked?: boolean;
}> = ({ side, delay, from, stacked = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - delay;

  const opacity = interpolate(local, [0, 0.5 * fps], [0, 1], {
    easing: Easing.bezier(...EASING.enter),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tx = interpolate(local, [0, 0.6 * fps], [from === "left" ? -80 : 80, 0], {
    easing: Easing.bezier(...EASING.smooth),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accent = side.color ?? COLORS.accent;

  return (
    <div
      style={{
        opacity,
        transform: `translateX(${tx}px)`,
        flex: 1,
        background: COLORS.bgRaised,
        border: `2px solid ${COLORS.codeBorder}`,
        borderRadius: 28,
        padding: stacked ? "40px 44px 40px 52px" : "56px 48px",
        display: "flex",
        flexDirection: "column",
        gap: stacked ? 22 : 32,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 8,
          background: accent,
        }}
      />
      <div
        style={{
          fontFamily: FONTS.mono,
          fontWeight: 600,
          fontSize: 28,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: accent,
        }}
      >
        {side.label}
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 700,
          fontSize: stacked ? 54 : 56,
          color: COLORS.textPrimary,
          lineHeight: 1.2,
          letterSpacing: -0.5,
        }}
      >
        {side.body}
      </div>
      {side.example && <Example ex={side.example} local={local} accent={accent} />}
      {side.badge && (
        <div
          style={{
            alignSelf: "flex-start",
            marginTop: "auto",
            fontFamily: FONTS.mono,
            fontSize: 32,
            color: accent,
            padding: "10px 20px",
            border: `2px solid ${accent}`,
            borderRadius: 999,
          }}
        >
          {side.badge}
        </div>
      )}
    </div>
  );
};

export const ComparisonSplit: React.FC<ComparisonSplitProps> = ({
  header,
  left = DEFAULT_LEFT,
  right = DEFAULT_RIGHT,
  verdict,
  layout = "row",
  delays,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stacked = layout === "stacked";

  const headerOpacity = interpolate(frame, [0, 0.5 * fps], [0, 1], {
    easing: Easing.bezier(...EASING.enter),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const verdictDelay = (delays?.verdict ?? 1.6) * fps;
  const verdictOpacity = interpolate(
    frame,
    [verdictDelay, verdictDelay + 0.5 * fps],
    [0, 1],
    {
      easing: Easing.bezier(...EASING.pop),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const verdictScale = interpolate(
    frame,
    [verdictDelay, verdictDelay + 0.5 * fps],
    [0.7, 1],
    {
      easing: Easing.bezier(...EASING.pop),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill
      style={{
        padding: "100px 100px 80px",
        gap: 48,
      }}
    >
      {header && (
        <div
          style={{
            opacity: headerOpacity,
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 84,
            color: COLORS.textPrimary,
            letterSpacing: -1,
            lineHeight: 1.1,
          }}
        >
          {header}
        </div>
      )}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: stacked ? "column" : "row",
          gap: 32,
          alignItems: "stretch",
        }}
      >
        <SideCard side={left} delay={(delays?.left ?? 0.3) * fps} from="left" stacked={stacked} />
        <SideCard side={right} delay={(delays?.right ?? 0.9) * fps} from="right" stacked={stacked} />
      </div>
      {verdict && (
        <div
          style={{
            opacity: verdictOpacity,
            transform: `scale(${verdictScale})`,
            alignSelf: "center",
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 64,
            color: verdict.color ?? COLORS.accent,
            padding: "20px 48px",
            border: `4px solid ${verdict.color ?? COLORS.accent}`,
            borderRadius: 999,
            letterSpacing: -0.5,
          }}
        >
          {verdict.text}
        </div>
      )}
    </AbsoluteFill>
  );
};
