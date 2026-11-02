import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { useSpringAt } from "../lib/motion";
import { surface, useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Icon } from "../kit/fx";

export type TreeRow = {
  name: string;
  depth: number;
  kind?: "dir" | "file" | "key" | "lock";
  at: number;
  tone?: "default" | "danger" | "ok" | "muted";
  /** Pill on the right, e.g. "readable" / "blocked". */
  tag?: { text: string; at: number; tone?: "danger" | "ok" | "muted" };
};

export type FileTreeProps = {
  title?: { text: string; at: number; emphasis?: string[] };
  rows: TreeRow[];
  /** A read-head sweeps down the rows, one per `perRow` seconds. */
  scan?: { at: number; perRow?: number; label?: string };
};

const ROW_H = 92;

/** Folder tree with an optional "agent is reading" sweep and status tags. */
export const FileTree: React.FC<FileTreeProps> = ({ title, rows, scan }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const per = scan?.perRow ?? 0.32;
  const scanPos = scan ? (frame / fps - scan.at) / per : -1;
  const scanVisible = scan && scanPos >= 0 && scanPos <= rows.length;
  const box = useSpringAt(rows[0]?.at ?? 0, "gentle");
  const toneColor = (tone?: string) =>
    tone === "danger" ? t.colors.red : tone === "ok" ? t.colors.green : tone === "muted" ? t.colors.textMuted : t.colors.textPrimary;

  return (
    <AbsoluteFill style={{ padding: "0 60px", justifyContent: "center", gap: 48 }}>
      {title && <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={76} lineHeight={1.08} />}
      <div
        style={{
          ...surface(t),
          position: "relative",
          padding: "26px 0",
          opacity: box,
          transform: `translateY(${(1 - box) * 50}px)`,
        }}
      >
        {scanVisible && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 26 + Math.min(scanPos, rows.length - 1) * ROW_H,
              height: ROW_H,
              background: `linear-gradient(90deg, ${t.colors.accent}00, ${t.colors.accent}33, ${t.colors.accent}00)`,
              borderTop: `2px solid ${t.colors.accent}88`,
              borderBottom: `2px solid ${t.colors.accent}88`,
            }}
          />
        )}
        {rows.map((r, i) => {
          const enter = interpolate(frame, [r.at * fps, (r.at + 0.3) * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const tagFrame = r.tag ? frame - r.tag.at * fps : -1;
          const tagP = r.tag ? Math.min(1, Math.max(0, tagFrame / (0.25 * fps))) : 0;
          const scanned = scan && scanPos >= i + 0.5;
          const color = toneColor(r.tone);
          const icon = r.kind === "file" ? "File" : r.kind === "key" ? "KeyRound" : r.kind === "lock" ? "FolderLock" : "Folder";
          return (
            <div
              key={i}
              style={{
                height: ROW_H,
                display: "flex",
                alignItems: "center",
                gap: 18,
                paddingLeft: 40 + r.depth * 54,
                paddingRight: 34,
                opacity: enter,
                transform: `translateX(${(1 - enter) * -24}px)`,
                fontFamily: t.fonts.mono,
                fontSize: 36,
                color,
                position: "relative",
              }}
            >
              <Icon name={icon} size={38} color={r.tone ? color : t.colors.secondary} />
              <span style={{ flex: 1 }}>{r.name}</span>
              {scan && scanned && !r.tag && <Icon name="Eye" size={34} color={t.colors.accent} />}
              {r.tag && tagP > 0 && (
                <span
                  style={{
                    transform: `scale(${interpolate(tagP, [0, 1], [1.6, 1])})`,
                    opacity: tagP,
                    padding: "6px 18px",
                    borderRadius: 999,
                    fontSize: 25,
                    fontWeight: 600,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    border: `2px solid ${toneColor(r.tag.tone)}`,
                    color: toneColor(r.tag.tone),
                    background: `${toneColor(r.tag.tone)}1a`,
                  }}
                >
                  {r.tag.text}
                </span>
              )}
            </div>
          );
        })}
        {scan?.label && scanVisible && (
          <div
            style={{
              position: "absolute",
              right: 30,
              top: -26,
              padding: "6px 18px",
              borderRadius: 999,
              background: t.colors.accent,
              color: t.colors.bg,
              fontFamily: t.fonts.mono,
              fontWeight: 600,
              fontSize: 26,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {scan.label}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
