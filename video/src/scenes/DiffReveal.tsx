import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useFonts, useTheme } from "../kit/theme";
import { useSpringAt } from "../lib/motion";

export type DiffToken = {
  text: string;
  /** Seconds when the token appears (sync to the spoken word). */
  at: number;
  /** `drop` tokens get struck through at strikeAt. */
  drop?: boolean;
};

export type DiffResultSegment = {
  text: string;
  /** Highlight the fix (capital letter, punctuation, kept word). */
  fix?: boolean;
};

export type DiffRevealProps = {
  rawLabel?: string;
  resultLabel?: string;
  tokens: DiffToken[];
  /** When drop tokens start striking. */
  strikeAt: number;
  strikeStaggerSeconds?: number;
  result: DiffResultSegment[];
  resultAt: number;
  fontSize?: number;
};

const Token: React.FC<{
  t: DiffToken;
  strikeAt: number;
  fontSize: number;
}> = ({ t, strikeAt, fontSize }) => {
  const COLORS = useTheme().colors;
  const enter = useSpringAt(t.at, "snappy");
  const strike = useSpringAt(strikeAt, "gentle");
  const struck = t.drop ? strike : 0;
  return (
    <span
      style={{
        display: "inline-block",
        position: "relative",
        marginRight: fontSize * 0.28,
        opacity: enter * (1 - struck * 0.45),
        transform: `translateY(${(1 - enter) * 22}px) scale(${interpolate(enter, [0, 1], [0.8, 1])})`,
        color: t.drop
          ? interpolate(struck, [0, 1], [0, 1]) > 0.5
            ? COLORS.red
            : COLORS.textPrimary
          : COLORS.textPrimary,
      }}
    >
      {t.text}
      {t.drop && (
        <span
          style={{
            position: "absolute",
            left: -4,
            top: "54%",
            height: 6,
            borderRadius: 3,
            width: `calc(${struck * 100}% + ${struck * 8}px)`,
            background: COLORS.red,
          }}
        />
      )}
    </span>
  );
};

const Label: React.FC<{ text: string; color: string; at: number }> = ({
  text,
  color,
  at,
}) => {
  const FONTS = useFonts();
  const p = useSpringAt(at, "gentle");
  return (
    <div
      style={{
        opacity: p,
        transform: `translateX(${(1 - p) * -30}px)`,
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontFamily: FONTS.mono,
        fontSize: 32,
        letterSpacing: 3,
        textTransform: "uppercase",
        color,
      }}
    >
      <div style={{ width: 18, height: 18, borderRadius: 9, background: color }} />
      {text}
    </div>
  );
};

export const DiffReveal: React.FC<DiffRevealProps> = ({
  rawLabel = "what you said",
  resultLabel = "what you meant",
  tokens,
  strikeAt,
  strikeStaggerSeconds = 0.18,
  result,
  resultAt,
  fontSize = 60,
}) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const res = useSpringAt(resultAt, "gentle");
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Blinking caret until the first word lands, so the box never sits empty.
  const showCaret = frame < tokens[0].at * fps && Math.floor(frame / 15) % 2 === 0;
  let dropIndex = 0;

  return (
    <AbsoluteFill
      style={{ padding: "110px 70px", justifyContent: "center", gap: 36 }}
    >
      <Label text={rawLabel} color={COLORS.textMuted} at={Math.max(0, tokens[0].at - 0.6)} />
      <div
        style={{
          background: `${COLORS.bgRaised}e6`,
          border: `2px solid ${COLORS.codeBorder}`,
          borderRadius: 32,
          padding: "48px 48px",
          fontFamily: FONTS.mono,
          fontSize,
          lineHeight: 1.45,
          minHeight: fontSize * 1.45 * 4 + 96,
          position: "relative",
        }}
      >
        {showCaret && (
          <div
            style={{
              position: "absolute",
              left: 48,
              top: 48 + fontSize * 0.2,
              width: fontSize * 0.55,
              height: fontSize * 1.05,
              background: COLORS.accent,
              borderRadius: 4,
            }}
          />
        )}
        {tokens.map((t, i) => {
          const at = t.drop ? strikeAt + dropIndex++ * strikeStaggerSeconds : strikeAt;
          return <Token key={i} t={t} strikeAt={at} fontSize={fontSize} />;
        })}
      </div>

      <div
        style={{
          opacity: res,
          transform: `translateY(${(1 - res) * 60}px)`,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          marginTop: 24,
        }}
      >
        <Label text={resultLabel} color={COLORS.green} at={resultAt} />
        <div
          style={{
            background: `linear-gradient(160deg, ${COLORS.green}22 0%, ${COLORS.bgRaised} 70%)`,
            border: `3px solid ${COLORS.green}`,
            borderRadius: 32,
            padding: "44px 48px",
            fontFamily: FONTS.sans,
            fontWeight: 700,
            fontSize: fontSize + 6,
            lineHeight: 1.3,
            color: COLORS.textPrimary,
            boxShadow: `0 0 ${60 * res}px ${COLORS.green}33`,
          }}
        >
          {result.map((s, i) => (
            <span
              key={i}
              style={
                s.fix
                  ? {
                      color: COLORS.green,
                      textDecoration: "underline",
                      textDecorationThickness: 5,
                      textUnderlineOffset: 10,
                    }
                  : undefined
              }
            >
              {s.text}
            </span>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
