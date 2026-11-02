import { AbsoluteFill, interpolate } from "remotion";
import { useSpringAt } from "../lib/motion";
import { surface, useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Cursor, Icon, type CursorKey, type IconName } from "../kit/fx";

export type ToggleRow = {
  name: string;
  icon?: IconName;
  iconColor?: string;
  on: boolean;
  at: number;
  /** Toggle flips at this time (a cursor clicks it if `cursor` is set). */
  flipAt?: number;
  /** Red outline from this time: "this one is the problem". */
  flagAt?: number;
  note?: string;
};

export type SettingsTogglesProps = {
  /** Breadcrumb in the window title bar. */
  windowTitle?: string;
  at?: number;
  header: { title: string; sub?: string };
  rows: ToggleRow[];
  /** Animate a mouse pointer that clicks each flipping toggle. */
  cursor?: boolean;
  caption?: { text: string; at: number; emphasis?: string[] };
};

// Fixed geometry so the cursor can find the toggles.
const W = 960;
const LEFT = 60;
const TITLEBAR = 72;
const HEADER = 210;
const ROW = 128;

const Switch: React.FC<{ on: boolean; flipAt?: number }> = ({ on, flipAt }) => {
  const t = useTheme();
  const f = useSpringAt(flipAt ?? 9999, "snappy");
  const state = on ? 1 - f : f;
  const green = t.colors.green;
  return (
    <div
      style={{
        width: 116,
        height: 66,
        borderRadius: 33,
        padding: 6,
        background: `color-mix(in srgb, ${green} ${state * 100}%, ${t.colors.textDim})`,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 27,
          background: "#ffffff",
          transform: `translateX(${state * 50}px)`,
          boxShadow: "0 3px 8px rgba(0,0,0,0.35)",
        }}
      />
    </div>
  );
};

const Row: React.FC<{ r: ToggleRow; last: boolean }> = ({ r, last }) => {
  const t = useTheme();
  const enter = useSpringAt(r.at, "snappy");
  const flag = useSpringAt(r.flagAt ?? 9999, "bouncy");
  const ic = r.iconColor ?? t.colors.secondary;
  return (
    <div
      style={{
        height: ROW,
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "0 40px",
        borderBottom: last ? "none" : `2px solid ${t.colors.codeBorder}`,
        opacity: enter,
        transform: `translateX(${(1 - enter) * 40}px)`,
        position: "relative",
      }}
    >
      {flag > 0 && (
        <div
          style={{
            position: "absolute",
            inset: "8px 14px",
            borderRadius: 18,
            border: `4px solid ${t.colors.red}`,
            background: `${t.colors.red}14`,
            opacity: Math.min(1, flag),
            transform: `scale(${interpolate(flag, [0, 1], [1.08, 1])})`,
          }}
        />
      )}
      <div
        style={{
          width: 76,
          height: 76,
          borderRadius: 18,
          background: `linear-gradient(160deg, ${ic}, ${ic}99)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          flexShrink: 0,
        }}
      >
        {r.icon ? <Icon name={r.icon} size={44} /> : <span style={{ fontFamily: t.fonts.body, fontWeight: 800, fontSize: 38 }}>{r.name[0]}</span>}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontFamily: t.fonts.body, fontWeight: 700, fontSize: 42, color: t.colors.textPrimary }}>{r.name}</div>
        {r.note && <div style={{ fontFamily: t.fonts.mono, fontSize: 26, color: flag > 0.5 ? t.colors.red : t.colors.textMuted }}>{r.note}</div>}
      </div>
      <Switch on={r.on} flipAt={r.flipAt} />
    </div>
  );
};

/** macOS-style settings pane with app rows and switches that flip. */
export const SettingsToggles: React.FC<SettingsTogglesProps> = ({
  windowTitle = "Privacy & Security",
  at = 0,
  header,
  rows,
  cursor = false,
  caption,
}) => {
  const t = useTheme();
  const win = useSpringAt(at, "gentle");
  const height = TITLEBAR + HEADER + rows.length * ROW;
  const top = Math.max(80, (1520 - height - (caption ? 220 : 0)) / 2);

  const clicks = rows
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => r.flipAt !== undefined)
    .sort((a, b) => a.r.flipAt! - b.r.flipAt!);
  const toggleX = LEFT + W - 40 - 58;
  const rowY = (i: number) => top + TITLEBAR + HEADER + i * ROW + ROW / 2;
  const keys: CursorKey[] = [];
  if (cursor && clicks.length) {
    keys.push({ at: clicks[0].r.flipAt! - 0.9, x: 760, y: top + height + 160 });
    clicks.forEach(({ r, i }) => {
      keys.push({ at: r.flipAt! - 0.12, x: toggleX, y: rowY(i) });
      keys.push({ at: r.flipAt!, x: toggleX, y: rowY(i), click: true });
    });
  }

  return (
    <AbsoluteFill>
      <div
        style={{
          ...surface(t),
          position: "absolute",
          left: LEFT,
          top,
          width: W,
          overflow: "hidden",
          opacity: win,
          transform: `translateY(${(1 - win) * 80}px) scale(${interpolate(win, [0, 1], [0.94, 1])})`,
        }}
      >
        <div
          style={{
            height: TITLEBAR,
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "0 28px",
            borderBottom: `2px solid ${t.colors.codeBorder}`,
            background: `${t.colors.textPrimary}06`,
          }}
        >
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />
          ))}
          <div style={{ marginLeft: 24, display: "flex", alignItems: "center", gap: 10, fontFamily: t.fonts.body, fontWeight: 600, fontSize: 28, color: t.colors.textMuted }}>
            <Icon name="ChevronLeft" size={30} />
            {windowTitle}
          </div>
        </div>
        <div style={{ height: HEADER, padding: "36px 40px 0", display: "flex", flexDirection: "column", gap: 14, borderBottom: `2px solid ${t.colors.codeBorder}` }}>
          <div style={{ fontFamily: t.fonts.body, fontWeight: 800, fontSize: 54, color: t.colors.textPrimary, letterSpacing: -1 }}>{header.title}</div>
          {header.sub && <div style={{ fontFamily: t.fonts.body, fontWeight: 500, fontSize: 30, lineHeight: 1.35, color: t.colors.textMuted }}>{header.sub}</div>}
        </div>
        {rows.map((r, i) => (
          <Row key={r.name} r={r} last={i === rows.length - 1} />
        ))}
      </div>
      {caption && (
        <div style={{ position: "absolute", left: 60, right: 60, top: top + height + 60 }}>
          <KineticText text={caption.text} at={caption.at} emphasis={caption.emphasis} fontSize={58} font="body" weight={800} lineHeight={1.15} />
        </div>
      )}
      {keys.length > 0 && <Cursor keys={keys} />}
    </AbsoluteFill>
  );
};
