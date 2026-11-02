import { AbsoluteFill, interpolate } from "remotion";
import { useSpringAt } from "../lib/motion";
import { useTheme } from "../kit/theme";
import { KineticText, type KineticMode } from "../kit/text";
import { Icon } from "../kit/fx";

export type EndCardProps = {
  /** Optional big payoff above the statement ("1 in 3", "2.5x"). */
  big?: { text: string; at: number; color?: string; size?: number };
  lines: Array<{ text: string; at: number; emphasis?: string[] }>;
  mode?: KineticMode;
  ctaAt: number;
  ctaLabel?: string;
  url?: string;
};

/** Themed outro: payoff, closing line, CTA pill and brand URL. */
export const EndCard: React.FC<EndCardProps> = ({
  big,
  lines,
  mode = "rise",
  ctaAt,
  ctaLabel = "link in description",
  url = "avinashsangle.com",
}) => {
  const t = useTheme();
  const b = useSpringAt(big?.at ?? 9999, "bouncy");
  const cta = useSpringAt(ctaAt, "snappy");
  const brand = useSpringAt(ctaAt + 0.4, "gentle");
  const bigSize = big?.size ?? 260;
  return (
    <AbsoluteFill style={{ padding: "0 70px", justifyContent: "center", alignItems: "center", gap: 40 }}>
      {big && (
        <div
          style={{
            fontFamily: t.fonts.display,
            fontWeight: t.fonts.displayWeight,
            fontSize: bigSize,
            letterSpacing: (t.fonts.displayTracking * bigSize) / 100,
            lineHeight: 0.95,
            color: big.color ?? t.colors.accent,
            transform: `scale(${interpolate(b, [0, 1], [0.4, 1])})`,
            opacity: Math.min(1, b * 1.5),
            textShadow: `0 0 80px ${big.color ?? t.colors.accent}55`,
          }}
        >
          {big.text}
        </div>
      )}
      {lines.map((l, i) => (
        <KineticText key={i} text={l.text} at={l.at} emphasis={l.emphasis} mode={mode} fontSize={72} lineHeight={1.1} />
      ))}
      <div
        style={{
          marginTop: 30,
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "22px 44px",
          borderRadius: 999,
          background: t.colors.accent,
          color: t.colors.bg,
          fontFamily: t.fonts.body,
          fontWeight: 800,
          fontSize: 44,
          opacity: cta,
          transform: `translateY(${(1 - cta) * 40}px) scale(${interpolate(cta, [0, 1], [0.8, 1])})`,
          boxShadow: `0 16px 50px ${t.colors.accent}55`,
        }}
      >
        <Icon name="ArrowDown" size={44} />
        {ctaLabel}
      </div>
      <div style={{ opacity: brand, fontFamily: t.fonts.mono, fontSize: 34, color: t.colors.textMuted, letterSpacing: 1 }}>{url}</div>
    </AbsoluteFill>
  );
};
