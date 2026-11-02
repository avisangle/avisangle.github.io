import { AbsoluteFill, interpolate } from "remotion";
import { useProgress, useSpringAt } from "../lib/motion";
import { surface, useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Icon, type IconName } from "../kit/fx";

export type Step = {
  text: string;
  sub?: string;
  at: number;
  /** Badge content: step number (default), an icon, or a status mark. */
  icon?: IconName;
  status?: "num" | "check" | "cross" | "warn";
  /** Badge turns into a drawn check at this time. */
  doneAt?: number;
  color?: string;
};

export type StepListProps = {
  title?: { text: string; at: number; emphasis?: string[] };
  steps: Step[];
};

const Badge: React.FC<{ s: Step; n: number; color: string }> = ({ s, n, color }) => {
  const t = useTheme();
  const enter = useSpringAt(s.at, "bouncy");
  const done = useSpringAt(s.doneAt ?? 9999, "bouncy");
  const status = s.doneAt !== undefined && done > 0.05 ? "check" : (s.status ?? "num");
  const c = status === "cross" ? t.colors.red : status === "warn" ? t.colors.yellow : color;
  const filled = status === "check" ? Math.max(done, s.doneAt === undefined ? 1 : 0) : 0;
  const path =
    status === "check" ? "M5 12.5l4.5 4.5L19 7.5" : status === "cross" ? "M6.5 6.5l11 11M17.5 6.5l-11 11" : null;
  return (
    <div
      style={{
        width: 96,
        height: 96,
        borderRadius: 48,
        flexShrink: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        border: `4px solid ${c}`,
        background: filled > 0 ? c : t.colors.bg,
        color: filled > 0.5 ? t.colors.bg : c,
        transform: `scale(${enter * (1 + done * 0.08 * (1 - done))})`,
        fontFamily: t.fonts.display,
        fontWeight: t.fonts.displayWeight,
        fontSize: 48,
        boxShadow: filled > 0 ? `0 0 ${30 * filled}px ${c}88` : "none",
        position: "relative",
        zIndex: 1,
      }}
    >
      {path ? (
        <svg width="56" height="56" viewBox="0 0 24 24">
          <path
            d={path}
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - (s.doneAt !== undefined ? done : enter)}
          />
        </svg>
      ) : status === "warn" ? (
        <Icon name="TriangleAlert" size={50} />
      ) : s.icon ? (
        <Icon name={s.icon} size={50} />
      ) : (
        n
      )}
    </div>
  );
};

const Row: React.FC<{ s: Step; n: number; last: boolean; nextAt?: number }> = ({ s, n, last, nextAt }) => {
  const t = useTheme();
  const enter = useSpringAt(s.at, "snappy");
  const rail = useProgress(s.at + 0.2, (nextAt ?? s.at + 1) + 0.1);
  const color = s.color ?? t.colors.accent;
  return (
    <div style={{ display: "flex", gap: 34, position: "relative", alignItems: "flex-start" }}>
      {!last && (
        <div
          style={{
            position: "absolute",
            left: 46,
            top: 96,
            width: 4,
            height: `calc(100% - 96px + 34px)`,
            background: `${t.colors.textPrimary}18`,
          }}
        >
          <div style={{ width: "100%", height: `${rail * 100}%`, background: color }} />
        </div>
      )}
      <Badge s={s} n={n} color={color} />
      <div
        style={{
          ...surface(t),
          flex: 1,
          padding: "26px 34px",
          opacity: enter,
          transform: `translateX(${(1 - enter) * 60}px)`,
          minHeight: 96,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <div style={{ fontFamily: t.fonts.body, fontWeight: 700, fontSize: 44, color: t.colors.textPrimary, lineHeight: 1.15 }}>{s.text}</div>
        {s.sub && (
          <div style={{ fontFamily: t.fonts.mono, fontSize: 29, color: t.colors.textMuted, lineHeight: 1.3, opacity: interpolate(enter, [0.5, 1], [0, 1], { extrapolateLeft: "clamp" }) }}>
            {s.sub}
          </div>
        )}
      </div>
    </div>
  );
};

/** Numbered steps on a rail that fills as you go; badges can tick off. */
export const StepList: React.FC<StepListProps> = ({ title, steps }) => (
  <AbsoluteFill style={{ padding: "0 60px", justifyContent: "center", gap: 52 }}>
    {title && <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={78} lineHeight={1.08} />}
    <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
      {steps.map((s, i) => (
        <Row key={i} s={s} n={i + 1} last={i === steps.length - 1} nextAt={steps[i + 1]?.at} />
      ))}
    </div>
  </AbsoluteFill>
);
