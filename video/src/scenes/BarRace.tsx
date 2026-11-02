import { AbsoluteFill, interpolate } from "remotion";
import { useProgress, useSpringAt } from "../lib/motion";
import { useTheme } from "../kit/theme";
import { CountUp, KineticText } from "../kit/text";

export type Bar = {
  label: string;
  value: number;
  color?: string;
  /** Stays bright when the group's winnerAt fires; others dim. */
  highlight?: boolean;
};

export type BarGroup = {
  label?: string;
  /** Group heading + bars start growing. */
  at: number;
  bars: Bar[];
  winnerAt?: number;
  /** Small tag after the heading, e.g. "Argon wins". */
  tag?: { text: string; color?: string };
};

export type BarRaceProps = {
  title?: { text: string; at: number; emphasis?: string[] };
  groups: BarGroup[];
  /** Value that maps to a full-width bar. Defaults to the largest value. */
  max?: number;
  min?: number;
  unit?: string;
  decimals?: number;
  stagger?: number;
  source?: { text: string; at: number };
};

const Row: React.FC<{
  b: Bar;
  at: number;
  max: number;
  min: number;
  unit: string;
  decimals: number;
  win: number;
}> = ({ b, at, max, min, unit, decimals, win }) => {
  const t = useTheme();
  const enter = useSpringAt(at, "snappy");
  const grow = useProgress(at, at + 1.0);
  const e = 1 - Math.pow(1 - grow, 3);
  const color = b.color ?? t.colors.accent;
  const frac = Math.max(0.04, (b.value - min) / (max - min));
  const dim = b.highlight ? 0 : win;
  return (
    <div style={{ opacity: enter * (1 - dim * 0.55), display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontFamily: t.fonts.body,
          fontWeight: 700,
          fontSize: 40,
          color: t.colors.textPrimary,
        }}
      >
        <span>{b.label}</span>
        <span style={{ color, fontFamily: t.fonts.mono }}>
          <CountUp to={b.value} at={at} seconds={1.0} decimals={decimals} suffix={unit} />
        </span>
      </div>
      <div style={{ height: 46, borderRadius: 23, background: `${t.colors.textPrimary}10`, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${frac * e * 100}%`,
            borderRadius: 23,
            background: `linear-gradient(90deg, ${color}aa, ${color})`,
            boxShadow: b.highlight && win > 0 ? `0 0 ${40 * win}px ${color}aa` : "none",
          }}
        />
      </div>
    </div>
  );
};

const Group: React.FC<{ g: BarGroup; props: Required<Pick<BarRaceProps, "unit" | "decimals" | "stagger">> & { max: number; min: number } }> = ({
  g,
  props,
}) => {
  const t = useTheme();
  const head = useSpringAt(g.at, "gentle");
  const win = useSpringAt(g.winnerAt ?? 9999, "gentle");
  const tag = useSpringAt(g.winnerAt ?? 9999, "bouncy");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {g.label && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            opacity: head,
            transform: `translateX(${(1 - head) * -30}px)`,
            fontFamily: t.fonts.mono,
            fontSize: 32,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: t.colors.textMuted,
          }}
        >
          {g.label}
          {g.tag && (
            <span
              style={{
                transform: `scale(${tag})`,
                padding: "6px 18px",
                borderRadius: 999,
                background: g.tag.color ?? t.colors.accent,
                color: t.colors.bg,
                fontWeight: 600,
                letterSpacing: 2,
                fontSize: 26,
              }}
            >
              {g.tag.text}
            </span>
          )}
        </div>
      )}
      {g.bars.map((b, i) => (
        <Row
          key={b.label}
          b={b}
          at={g.at + 0.25 + i * props.stagger}
          max={props.max}
          min={props.min}
          unit={props.unit}
          decimals={props.decimals}
          win={win}
        />
      ))}
    </div>
  );
};

/** Animated horizontal bars, optionally grouped (benchmark A vs B per test). */
export const BarRace: React.FC<BarRaceProps> = ({
  title,
  groups,
  max,
  min = 0,
  unit = "",
  decimals = 0,
  stagger = 0.18,
  source,
}) => {
  const t = useTheme();
  const top = max ?? Math.max(...groups.flatMap((g) => g.bars.map((b) => b.value)));
  const src = useSpringAt(source?.at ?? 9999, "gentle");
  return (
    <AbsoluteFill style={{ padding: "0 70px", justifyContent: "center", gap: 56 }}>
      {title && <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={76} lineHeight={1.08} />}
      <div style={{ display: "flex", flexDirection: "column", gap: 60 }}>
        {groups.map((g, i) => (
          <Group key={i} g={g} props={{ unit, decimals, stagger, max: top, min }} />
        ))}
      </div>
      {source && (
        <div
          style={{
            opacity: src,
            fontFamily: t.fonts.mono,
            fontSize: 26,
            color: t.colors.textMuted,
            textAlign: "center",
            transform: `translateY(${interpolate(src, [0, 1], [10, 0])}px)`,
          }}
        >
          {source.text}
        </div>
      )}
    </AbsoluteFill>
  );
};
