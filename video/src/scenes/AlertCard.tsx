import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useSpringAt } from "../lib/motion";
import { surface, useTheme } from "../kit/theme";
import { Icon, useShake, type IconName } from "../kit/fx";

export type AlertCardProps = {
  icon?: IconName;
  kicker?: string;
  title: string;
  body?: string;
  at: number;
  color?: string;
  /** Lines that tick in under the card. */
  details?: Array<{ text: string; at: number; icon?: IconName }>;
};

/** Warning card: lands with a shake, icon pulses. Gotchas and risks. */
export const AlertCard: React.FC<AlertCardProps> = ({
  icon = "ShieldAlert",
  kicker = "heads up",
  title,
  body,
  at,
  color,
  details = [],
}) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = color ?? t.colors.red;
  const enter = useSpringAt(at, "bouncy");
  const shake = useShake(at + 0.25);
  const since = Math.max(0, frame / fps - at);
  const pulse = (since * 1.2) % 1;
  return (
    <AbsoluteFill style={{ padding: "0 60px", justifyContent: "center", gap: 34 }}>
      <div
        style={{
          ...surface(t, c),
          border: `4px solid ${c}`,
          padding: "60px 52px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
          textAlign: "center",
          opacity: Math.min(1, enter * 1.5),
          transform: `translateX(${shake}px) scale(${interpolate(enter, [0, 1], [0.7, 1])})`,
          boxShadow: `0 0 ${90 * enter}px ${c}40`,
        }}
      >
        <div style={{ position: "relative", width: 170, height: 170, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: `4px solid ${c}`,
              transform: `scale(${1 + pulse * 0.6})`,
              opacity: (1 - pulse) * enter,
            }}
          />
          <div style={{ width: 170, height: 170, borderRadius: "50%", background: `${c}22`, display: "flex", alignItems: "center", justifyContent: "center", color: c }}>
            <Icon name={icon} size={96} />
          </div>
        </div>
        <div style={{ fontFamily: t.fonts.mono, fontWeight: 600, fontSize: 30, letterSpacing: 5, textTransform: "uppercase", color: c }}>{kicker}</div>
        <div
          style={{
            fontFamily: t.fonts.display,
            fontWeight: t.fonts.displayWeight,
            fontSize: 80,
            lineHeight: 1.05,
            letterSpacing: (t.fonts.displayTracking * 80) / 100,
            color: t.colors.textPrimary,
          }}
        >
          {title}
        </div>
        {body && <div style={{ fontFamily: t.fonts.body, fontWeight: 500, fontSize: 40, lineHeight: 1.3, color: t.colors.textMuted }}>{body}</div>}
      </div>
      {details.map((d, i) => (
        <Detail key={i} d={d} color={c} />
      ))}
    </AbsoluteFill>
  );
};

const Detail: React.FC<{ d: { text: string; at: number; icon?: IconName }; color: string }> = ({ d, color }) => {
  const t = useTheme();
  const p = useSpringAt(d.at, "snappy");
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "0 20px",
        opacity: p,
        transform: `translateX(${(1 - p) * 40}px)`,
        fontFamily: t.fonts.mono,
        fontSize: 36,
        color: t.colors.textPrimary,
      }}
    >
      <Icon name={d.icon ?? "CircleAlert"} size={40} color={color} />
      {d.text}
    </div>
  );
};
