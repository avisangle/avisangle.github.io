import { AbsoluteFill, interpolate } from "remotion";
import { useProgress, useSpringAt } from "../lib/motion";
import { surface, useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Icon, type IconName } from "../kit/fx";

export type TimelineEvent = {
  /** Date or step label shown on the rail. */
  label: string;
  title: string;
  sub?: string;
  at: number;
  color?: string;
  icon?: IconName;
};

export type TimelineProps = {
  title?: { text: string; at: number; emphasis?: string[] };
  events: TimelineEvent[];
  /** "You are here" marker: sits on event index `index` from `at`. */
  now?: { index: number; at: number; label?: string };
};

const Event: React.FC<{ e: TimelineEvent; isNow: number }> = ({ e, isNow }) => {
  const t = useTheme();
  const enter = useSpringAt(e.at, "snappy");
  const color = e.color ?? t.colors.accent;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 40, position: "relative" }}>
      <div style={{ width: 210, textAlign: "right", fontFamily: t.fonts.mono, fontWeight: 600, fontSize: 32, color, opacity: enter }}>
        {e.label}
      </div>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 28,
          flexShrink: 0,
          background: t.colors.bg,
          border: `5px solid ${color}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color,
          transform: `scale(${enter * (1 + isNow * 0.25)})`,
          boxShadow: isNow > 0 ? `0 0 0 ${14 * isNow}px ${color}33, 0 0 40px ${color}88` : "none",
          zIndex: 1,
        }}
      >
        {e.icon ? <Icon name={e.icon} size={28} /> : <div style={{ width: 16, height: 16, borderRadius: 8, background: color }} />}
      </div>
      <div
        style={{
          ...surface(t, isNow > 0.5 ? color : undefined),
          flex: 1,
          padding: "24px 30px",
          opacity: enter,
          transform: `translateX(${(1 - enter) * 50}px)`,
        }}
      >
        <div style={{ fontFamily: t.fonts.body, fontWeight: 700, fontSize: 42, color: t.colors.textPrimary, lineHeight: 1.15 }}>{e.title}</div>
        {e.sub && <div style={{ fontFamily: t.fonts.mono, fontSize: 28, color: t.colors.textMuted, marginTop: 6 }}>{e.sub}</div>}
      </div>
    </div>
  );
};

/** Vertical timeline; the rail draws down as events land. */
export const Timeline: React.FC<TimelineProps> = ({ title, events, now }) => {
  const t = useTheme();
  const first = events[0]?.at ?? 0;
  const lastAt = events[events.length - 1]?.at ?? 1;
  const rail = useProgress(first, lastAt + 0.4);
  const nowP = useSpringAt(now?.at ?? 9999, "bouncy");
  return (
    <AbsoluteFill style={{ padding: "0 56px", justifyContent: "center", gap: 56 }}>
      {title && <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={78} lineHeight={1.08} />}
      <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 44 }}>
        <div
          style={{
            position: "absolute",
            left: 210 + 40 + 26,
            top: 30,
            bottom: 30,
            width: 4,
            background: `${t.colors.textPrimary}14`,
          }}
        >
          <div style={{ height: `${rail * 100}%`, background: `linear-gradient(180deg, ${t.colors.accent}, ${t.colors.secondary})` }} />
        </div>
        {events.map((e, i) => (
          <Event key={i} e={e} isNow={now?.index === i ? nowP : 0} />
        ))}
        {now?.label && (
          <div
            style={{
              alignSelf: "center",
              opacity: nowP,
              transform: `translateY(${interpolate(nowP, [0, 1], [20, 0])}px)`,
              fontFamily: t.fonts.mono,
              fontSize: 30,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: t.colors.accent,
            }}
          >
            {now.label}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
