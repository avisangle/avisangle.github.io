import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useSpringAt } from "../lib/motion";
import { surface, useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Icon } from "../kit/fx";

export type ChatMessage = {
  from: "user" | "ai";
  text: string;
  /** When the bubble (or its typing indicator) appears. */
  at: number;
  /** Seconds of typing dots before the text lands. */
  typing?: number;
  /** Elapsed-time badge that counts to this many seconds while typing. */
  timerTo?: number;
  name?: string;
};

export type ChatThreadProps = {
  title?: { text: string; at: number; emphasis?: string[] };
  messages: ChatMessage[];
  aiName?: string;
  aiColor?: string;
};

const Dots: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 14, padding: "8px 4px" }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 20,
            height: 20,
            borderRadius: 10,
            background: color,
            opacity: 0.35 + 0.65 * Math.max(0, Math.sin(frame / 4 - i * 0.9)),
            transform: `translateY(${-Math.max(0, Math.sin(frame / 4 - i * 0.9)) * 8}px)`,
          }}
        />
      ))}
    </div>
  );
};

const Bubble: React.FC<{ m: ChatMessage; aiName: string; aiColor: string }> = ({ m, aiName, aiColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const enter = useSpringAt(m.at, "snappy");
  if (frame < m.at * fps) return null;
  const user = m.from === "user";
  const textAt = m.at + (m.typing ?? 0);
  const typing = frame < textAt * fps;
  const words = m.text.split(" ");
  const shown = Math.ceil(
    interpolate(frame, [textAt * fps, (textAt + Math.min(1.2, words.length * 0.06)) * fps], [0, words.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const timer =
    m.timerTo !== undefined
      ? Math.round(
          interpolate(frame, [m.at * fps, textAt * fps], [0, m.timerTo], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        )
      : null;
  const color = user ? t.colors.accent : aiColor;

  return (
    <div
      style={{
        alignSelf: user ? "flex-end" : "flex-start",
        maxWidth: "82%",
        display: "flex",
        flexDirection: "column",
        alignItems: user ? "flex-end" : "flex-start",
        gap: 12,
        opacity: enter,
        transform: `translateY(${(1 - enter) * 40}px) scale(${interpolate(enter, [0, 1], [0.9, 1])})`,
        transformOrigin: user ? "100% 100%" : "0% 100%",
      }}
    >
      {!user && (
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: t.fonts.mono, fontSize: 28, color: aiColor }}>
          <Icon name="Bot" size={34} />
          {m.name ?? aiName}
          {timer !== null && (
            <span
              style={{
                marginLeft: 8,
                padding: "4px 14px",
                borderRadius: 999,
                background: `${t.colors.red}22`,
                border: `2px solid ${t.colors.red}`,
                color: t.colors.red,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {timer}s
            </span>
          )}
        </div>
      )}
      <div
        style={{
          ...(user ? {} : surface(t)),
          background: user ? color : surface(t).background,
          color: user ? t.colors.bg : t.colors.textPrimary,
          borderRadius: 40,
          borderBottomRightRadius: user ? 10 : 40,
          borderBottomLeftRadius: user ? 40 : 10,
          padding: "28px 38px",
          fontFamily: t.fonts.body,
          fontWeight: 600,
          fontSize: 46,
          lineHeight: 1.3,
        }}
      >
        {typing ? <Dots color={t.colors.textMuted} /> : words.slice(0, shown).join(" ")}
      </div>
    </div>
  );
};

/** Chat transcript: user and AI bubbles, typing dots, optional wait timer. */
export const ChatThread: React.FC<ChatThreadProps> = ({ title, messages, aiName = "AI", aiColor }) => {
  const t = useTheme();
  return (
    // Top-anchored so the thread grows downward instead of re-centring.
    <AbsoluteFill style={{ padding: "230px 60px 0", justifyContent: "flex-start", gap: 60 }}>
      {title && <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={74} lineHeight={1.08} />}
      <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        {messages.map((m, i) => (
          <Bubble key={i} m={m} aiName={aiName} aiColor={aiColor ?? t.colors.secondary} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
