import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useSpringAt } from "../lib/motion";
import { useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Window } from "../kit/fx";

export type TerminalLine = {
  kind: "cmd" | "out" | "comment";
  text: string;
  at: number;
  tone?: "default" | "ok" | "err" | "warn" | "muted" | "accent";
  /** Typing time for commands. Defaults to ~28 chars/second. */
  typeSeconds?: number;
};

export type TerminalDemoProps = {
  title?: string;
  /** Window entrance. */
  at?: number;
  prompt?: string;
  lines: TerminalLine[];
  /** Glow bar behind one line (index into lines). */
  highlight?: { line: number; at: number; until?: number; color?: string };
  /** Headline above the window. */
  heading?: { text: string; at: number; emphasis?: string[] };
  /** Line under the window. */
  caption?: { text: string; at: number; emphasis?: string[] };
  fontSize?: number;
};

const Line: React.FC<{
  l: TerminalLine;
  prompt: string;
  fontSize: number;
  isLastCmd: boolean;
  glow: number;
  glowColor: string;
}> = ({ l, prompt, fontSize, isLastCmd, glow, glowColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = useTheme();
  const enter = useSpringAt(l.at, "snappy");
  // Lines are always laid out (invisible until due) so the window never
  // grows mid-scene and shifts everything around it.
  const due = frame >= l.at * fps;
  const toneColor = {
    default: "#e7e5e4",
    ok: t.colors.green,
    err: t.colors.red,
    warn: t.colors.yellow,
    muted: "#8a8580",
    accent: t.colors.accent,
  }[l.tone ?? (l.kind === "comment" ? "muted" : "default")];

  let text = l.text;
  let rest = "";
  let typing = false;
  if (l.kind === "cmd") {
    const secs = l.typeSeconds ?? Math.max(0.3, l.text.length / 28);
    const n = Math.floor(
      interpolate(frame, [l.at * fps, (l.at + secs) * fps], [0, l.text.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }),
    );
    text = l.text.slice(0, n);
    rest = l.text.slice(n);
    typing = due && n < l.text.length;
  }
  const caretOn = due && l.kind === "cmd" && isLastCmd && (typing || Math.floor(frame / 15) % 2 === 0);

  return (
    <div
      style={{
        position: "relative",
        whiteSpace: "pre-wrap",
        wordBreak: "break-all",
        color: toneColor,
        opacity: !due ? 0 : l.kind === "cmd" ? 1 : enter,
        transform: l.kind === "cmd" ? undefined : `translateY(${(1 - enter) * 12}px)`,
        padding: "4px 0",
      }}
    >
      {glow > 0 && (
        <div
          style={{
            position: "absolute",
            left: -20,
            right: -20,
            top: 0,
            bottom: 0,
            borderRadius: 10,
            background: `${glowColor}${Math.round(glow * 40).toString(16).padStart(2, "0")}`,
            borderLeft: `6px solid ${glowColor}`,
            opacity: glow,
          }}
        />
      )}
      <span style={{ position: "relative" }}>
        {l.kind === "cmd" && <span style={{ color: t.colors.accent }}>{prompt} </span>}
        {l.kind === "comment" ? `# ${text}` : text}
        {caretOn && (
          // Zero-width anchor so the caret never changes line wrapping.
          <span style={{ position: "relative", display: "inline-block", width: 0, height: fontSize }}>
            <span
              style={{
                position: "absolute",
                left: 2,
                top: fontSize * 0.1,
                width: fontSize * 0.55,
                height: fontSize * 1.05,
                background: t.colors.accent,
              }}
            />
          </span>
        )}
        {rest && <span style={{ opacity: 0 }}>{rest}</span>}
      </span>
    </div>
  );
};

/** Terminal window: commands type on, output lands line by line. */
export const TerminalDemo: React.FC<TerminalDemoProps> = ({
  title = "zsh",
  at = 0,
  prompt = "$",
  lines,
  highlight,
  heading,
  caption,
  fontSize = 34,
}) => {
  const t = useTheme();
  const hlOn = useSpringAt(highlight?.at ?? 9999, "gentle");
  const hlOff = useSpringAt(highlight?.until ?? 9999, "gentle");
  const lastCmd = lines.reduce((m, l, i) => (l.kind === "cmd" ? i : m), -1);
  return (
    <AbsoluteFill style={{ padding: "0 54px", justifyContent: "center", gap: 48 }}>
      {heading && (
        <KineticText text={heading.text} at={heading.at} emphasis={heading.emphasis} fontSize={76} lineHeight={1.08} />
      )}
      <Window title={title} at={at} tone="code">
        <div
          style={{
            padding: "34px 40px 40px",
            fontFamily: t.fonts.mono,
            fontSize,
            lineHeight: 1.45,
          }}
        >
          {lines.map((l, i) => (
            <Line
              key={i}
              l={l}
              prompt={prompt}
              fontSize={fontSize}
              isLastCmd={i === lastCmd}
              glow={highlight?.line === i ? hlOn * (1 - hlOff) : 0}
              glowColor={highlight?.color ?? t.colors.accent}
            />
          ))}
        </div>
      </Window>
      {caption && (
        <KineticText
          text={caption.text}
          at={caption.at}
          emphasis={caption.emphasis}
          fontSize={56}
          font="body"
          weight={700}
          lineHeight={1.15}
        />
      )}
    </AbsoluteFill>
  );
};
