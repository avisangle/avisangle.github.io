import { AbsoluteFill, interpolate } from "remotion";
import { useProgress, useSpringAt } from "../lib/motion";
import { surface, useTheme } from "../kit/theme";
import { CountUp, KineticText } from "../kit/text";
import { Icon, type IconName } from "../kit/fx";

export type StatCard = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  sub?: string;
  color?: string;
  at: number;
  countSeconds?: number;
  icon?: IconName;
  /** Progress ring 0..1 drawn around the number (single-column layout). */
  ring?: number;
};

export type StatCardsProps = {
  title?: { text: string; at: number; emphasis?: string[] };
  cards: StatCard[];
  columns?: 1 | 2;
};

const Ring: React.FC<{ value: number; at: number; color: string; size: number }> = ({ value, at, color, size }) => {
  const t = useTheme();
  const p = useProgress(at, at + 1.2);
  const e = 1 - Math.pow(1 - p, 3);
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={t.colors.codeBorder} strokeWidth={14} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - value * e)}
      />
    </svg>
  );
};

const Card: React.FC<{ c: StatCard; wide: boolean }> = ({ c, wide }) => {
  const t = useTheme();
  const enter = useSpringAt(c.at, "bouncy");
  const color = c.color ?? t.colors.accent;
  const numSize = wide ? 150 : 120;
  const number = (
    <div
      style={{
        fontFamily: t.fonts.display,
        fontWeight: t.fonts.displayWeight,
        fontSize: numSize,
        letterSpacing: (t.fonts.displayTracking * numSize) / 100,
        lineHeight: 1,
        color,
      }}
    >
      <CountUp to={c.value} at={c.at + 0.1} seconds={c.countSeconds ?? 1.1} decimals={c.decimals} prefix={c.prefix} suffix={c.suffix} />
    </div>
  );
  return (
    <div
      style={{
        ...surface(t, color),
        padding: wide ? "40px 48px" : "40px 36px",
        display: "flex",
        flexDirection: wide ? "row" : "column",
        alignItems: wide ? "center" : "flex-start",
        gap: wide ? 44 : 18,
        opacity: Math.min(1, enter * 1.5),
        transform: `translateY(${(1 - enter) * 60}px) scale(${interpolate(enter, [0, 1], [0.85, 1])})`,
      }}
    >
      {c.ring !== undefined && wide ? (
        <div style={{ position: "relative", width: 260, height: 260, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Ring value={c.ring} at={c.at + 0.1} color={color} size={260} />
          <div style={{ transform: "scale(0.62)" }}>{number}</div>
        </div>
      ) : (
        number
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: t.fonts.body,
            fontWeight: 700,
            fontSize: wide ? 48 : 40,
            color: t.colors.textPrimary,
            lineHeight: 1.15,
          }}
        >
          {c.icon && <Icon name={c.icon} size={wide ? 46 : 38} color={color} />}
          {c.label}
        </div>
        {c.sub && (
          <div style={{ fontFamily: t.fonts.mono, fontSize: wide ? 30 : 27, color: t.colors.textMuted, lineHeight: 1.3 }}>{c.sub}</div>
        )}
      </div>
    </div>
  );
};

/** 1–4 headline numbers that pop in and count up. */
export const StatCards: React.FC<StatCardsProps> = ({ title, cards, columns }) => {
  const cols = columns ?? (cards.length > 2 ? 2 : 1);
  return (
    <AbsoluteFill style={{ padding: "0 60px", justifyContent: "center", gap: 48 }}>
      {title && <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={78} lineHeight={1.08} />}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 30 }}>
        {cards.map((c, i) => (
          <Card key={i} c={c} wide={cols === 1} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
