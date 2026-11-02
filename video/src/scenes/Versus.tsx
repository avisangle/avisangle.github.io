import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts, useTheme } from "../kit/theme";
import { useSpringAt } from "../lib/motion";

export type VersusContender = {
  label: string;
  sub?: string;
  color: string;
  /** Scene-relative seconds when the card slides in. */
  at: number;
};

export type VersusRow = {
  label: string;
  winner: "left" | "right";
  /** Seconds when the row appears. */
  at: number;
  /** Seconds when the check lands on the winner. Defaults to at + 0.6. */
  checkAt?: number;
};

export type VersusProps = {
  kicker?: { text: string; at: number };
  left: VersusContender;
  right: VersusContender;
  vsAt?: number;
  /** Stamp the winner: the winning card grows and the loser dims. */
  winner?: { side: "left" | "right"; at: number; stamp?: string };
  /** Scoreboard variant: category rows with a check moving to the winner. */
  rows?: VersusRow[];
};

const Card: React.FC<{
  c: VersusContender;
  from: "left" | "right";
  win: number;
  lose: number;
  stamp?: string;
  compact: boolean;
}> = ({ c, from, win, lose, stamp, compact }) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const enter = useSpringAt(c.at, "snappy");
  const tx = interpolate(enter, [0, 1], [from === "left" ? -520 : 520, 0]);
  const scale = 1 + win * 0.06 - lose * 0.06;
  const opacity = interpolate(enter, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  }) * (1 - lose * 0.6);

  return (
    <div
      style={{
        flex: 1,
        transform: `translateX(${tx}px) scale(${scale})`,
        opacity,
        background: `linear-gradient(160deg, ${c.color}26 0%, ${COLORS.bgRaised} 60%)`,
        border: `3px solid ${win > 0.5 ? c.color : COLORS.codeBorder}`,
        borderRadius: 36,
        padding: compact ? "40px 32px" : "64px 36px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        position: "relative",
        boxShadow: win > 0 ? `0 0 ${80 * win}px ${c.color}55` : "none",
      }}
    >
      <div
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 800,
          fontSize: compact ? 64 : 80,
          color: c.color,
          letterSpacing: -1.5,
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        {c.label}
      </div>
      {c.sub && (
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 28,
            color: COLORS.textMuted,
            textAlign: "center",
            letterSpacing: 1,
          }}
        >
          {c.sub}
        </div>
      )}
      {stamp && win > 0 && (
        <div
          style={{
            position: "absolute",
            top: -34,
            transform: `scale(${interpolate(win, [0, 1], [2.2, 1])}) rotate(-6deg)`,
            opacity: Math.min(1, win * 1.5),
            background: c.color,
            color: COLORS.bg,
            fontFamily: FONTS.mono,
            fontWeight: 600,
            fontSize: 30,
            letterSpacing: 4,
            padding: "10px 26px",
            borderRadius: 12,
          }}
        >
          {stamp}
        </div>
      )}
    </div>
  );
};

const Row: React.FC<{ row: VersusRow; left: VersusContender; right: VersusContender }> = ({
  row,
  left,
  right,
}) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const enter = useSpringAt(row.at, "gentle");
  const check = useSpringAt(row.checkAt ?? row.at + 0.6, "bouncy");
  const winColor = row.winner === "left" ? left.color : right.color;
  const cell = (side: "left" | "right") => (
    <div
      style={{
        width: 120,
        height: 120,
        borderRadius: 60,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: `3px solid ${row.winner === side && check > 0.5 ? winColor : COLORS.codeBorder}`,
        background: row.winner === side ? `${winColor}${check > 0.5 ? "33" : "00"}` : "transparent",
      }}
    >
      {row.winner === side && (
        <svg width="64" height="64" viewBox="0 0 24 24">
          <path
            d="M4 12.5l5 5L20 6.5"
            fill="none"
            stroke={winColor}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - check}
          />
        </svg>
      )}
    </div>
  );
  return (
    <div
      style={{
        opacity: enter,
        transform: `translateY(${(1 - enter) * 40}px)`,
        display: "flex",
        alignItems: "center",
        gap: 28,
        background: `${COLORS.bgRaised}cc`,
        border: `2px solid ${COLORS.codeBorder}`,
        borderRadius: 28,
        padding: "22px 28px",
      }}
    >
      {cell("left")}
      <div
        style={{
          flex: 1,
          textAlign: "center",
          fontFamily: FONTS.sans,
          fontWeight: 700,
          fontSize: 50,
          color: COLORS.textPrimary,
          letterSpacing: -0.5,
        }}
      >
        {row.label}
      </div>
      {cell("right")}
    </div>
  );
};

export const Versus: React.FC<VersusProps> = ({
  kicker,
  left,
  right,
  vsAt,
  winner,
  rows,
}) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const vs = useSpringAt(vsAt ?? Math.max(left.at, right.at) - 0.3, "bouncy");
  const winP = useSpringAt(winner?.at ?? 9999, "bouncy");
  const kick = useSpringAt(kicker?.at ?? 9999, "gentle");
  const compact = Boolean(rows?.length);

  // Idle float on the VS badge so it never sits dead still.
  const bob = Math.sin((frame / fps) * 2.4) * 6;

  return (
    <AbsoluteFill
      style={{
        padding: "0 60px",
        justifyContent: "center",
        gap: compact ? 48 : 56,
      }}
    >
      {kicker && (
        <div
          style={{
            opacity: kick,
            transform: `translateY(${(1 - kick) * 24}px)`,
            alignSelf: "center",
            fontFamily: FONTS.mono,
            fontSize: 34,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: COLORS.textMuted,
            border: `2px solid ${COLORS.codeBorder}`,
            borderRadius: 999,
            padding: "12px 30px",
          }}
        >
          {kicker.text}
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 24, position: "relative" }}>
        <Card
          c={left}
          from="left"
          win={winner?.side === "left" ? winP : 0}
          lose={winner?.side === "right" ? winP : 0}
          stamp={winner?.side === "left" ? winner.stamp : undefined}
          compact={compact}
        />
        <Card
          c={right}
          from="right"
          win={winner?.side === "right" ? winP : 0}
          lose={winner?.side === "left" ? winP : 0}
          stamp={winner?.side === "right" ? winner.stamp : undefined}
          compact={compact}
        />
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, calc(-50% + ${bob}px)) scale(${vs})`,
            width: 112,
            height: 112,
            borderRadius: 56,
            background: COLORS.bg,
            border: `3px solid ${COLORS.textPrimary}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONTS.mono,
            fontWeight: 600,
            fontSize: 38,
            color: COLORS.textPrimary,
            opacity: 1 - winP * 0.8,
          }}
        >
          VS
        </div>
      </div>
      {rows && (
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {rows.map((r) => (
            <Row key={r.label} row={r} left={left} right={right} />
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};
