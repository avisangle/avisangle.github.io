import { AbsoluteFill, interpolate } from "remotion";
import { useProgress, useSpringAt } from "../lib/motion";
import { useTheme } from "../kit/theme";
import { KineticText } from "../kit/text";
import { Icon, type IconName } from "../kit/fx";

export type HubNode = {
  label: string;
  icon?: IconName;
  color?: string;
  at: number;
  /** A packet runs from the hub to this node (access granted). */
  litAt?: number;
  /** Link turns red and an X lands (access blocked). */
  blockedAt?: number;
};

export type RadialHubProps = {
  title?: { text: string; at: number; emphasis?: string[] };
  center: { label: string; sub?: string; icon?: IconName; color?: string; at: number };
  nodes: HubNode[];
  /** Ring radius in px. */
  radius?: number;
  /** Hub centre y in scene px (canvas is 1080 × 1520). */
  cy?: number;
};

const CX = 540;

const Spoke: React.FC<{ n: HubNode; x: number; y: number; cy: number; color: string }> = ({ n, x, y, cy, color }) => {
  const t = useTheme();
  const draw = useProgress(n.at, n.at + 0.45);
  const dot = useProgress(n.litAt ?? 9999, (n.litAt ?? 9999) + 0.6);
  const block = useSpringAt(n.blockedAt ?? 9999, "bouncy");
  const ex = CX + (x - CX) * draw;
  const ey = cy + (y - cy) * draw;
  const stroke = block > 0.3 ? t.colors.red : color;
  const mx = (CX + x) / 2;
  const my = (cy + y) / 2;
  return (
    <g>
      <line x1={CX} y1={cy} x2={ex} y2={ey} stroke={stroke} strokeWidth={5} strokeLinecap="round" strokeDasharray={block > 0.3 ? "10 14" : undefined} opacity={0.75} />
      {dot > 0 && dot < 1 && <circle cx={CX + (x - CX) * dot} cy={cy + (y - cy) * dot} r={14} fill={t.colors.textPrimary} />}
      {block > 0 && (
        <g transform={`translate(${mx}, ${my}) scale(${block})`}>
          <circle r={34} fill={t.colors.bg} stroke={t.colors.red} strokeWidth={5} />
          <path d="M-13,-13 L13,13 M13,-13 L-13,13" stroke={t.colors.red} strokeWidth={6} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Hub and satellites: who can reach what. Packets for access, X for blocked. */
export const RadialHub: React.FC<RadialHubProps> = ({ title, center, nodes, radius = 360, cy = 820 }) => {
  const t = useTheme();
  const hub = useSpringAt(center.at, "bouncy");
  const hubColor = center.color ?? t.colors.accent;
  const pos = nodes.map((_, i) => {
    const a = -Math.PI / 2 + (i / nodes.length) * Math.PI * 2;
    return { x: CX + Math.cos(a) * radius, y: cy + Math.sin(a) * radius };
  });
  return (
    <AbsoluteFill>
      {title && (
        <div style={{ position: "absolute", top: 90, left: 60, right: 60 }}>
          <KineticText text={title.text} at={title.at} emphasis={title.emphasis} fontSize={74} lineHeight={1.08} />
        </div>
      )}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <circle cx={CX} cy={cy} r={radius} fill="none" stroke={`${t.colors.textPrimary}12`} strokeWidth={2} strokeDasharray="6 12" />
        {nodes.map((n, i) => (
          <Spoke key={n.label} n={n} x={pos[i].x} y={pos[i].y} cy={cy} color={n.color ?? t.colors.secondary} />
        ))}
      </svg>
      {nodes.map((n, i) => (
        <Satellite key={n.label} n={n} x={pos[i].x} y={pos[i].y} />
      ))}
      <div
        style={{
          position: "absolute",
          left: CX - 150,
          top: cy - 150,
          width: 300,
          height: 300,
          borderRadius: "50%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          background: `radial-gradient(circle, ${hubColor}33, ${t.colors.bgRaised} 70%)`,
          border: `4px solid ${hubColor}`,
          boxShadow: `0 0 ${100 * hub}px ${hubColor}55`,
          transform: `scale(${hub})`,
          color: hubColor,
          textAlign: "center",
        }}
      >
        {center.icon && <Icon name={center.icon} size={84} />}
        <div style={{ fontFamily: t.fonts.body, fontWeight: 800, fontSize: 40, color: t.colors.textPrimary, lineHeight: 1.05 }}>{center.label}</div>
        {center.sub && <div style={{ fontFamily: t.fonts.mono, fontSize: 24, color: t.colors.textMuted }}>{center.sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

const Satellite: React.FC<{ n: HubNode; x: number; y: number }> = ({ n, x, y }) => {
  const t = useTheme();
  const enter = useSpringAt(n.at, "bouncy");
  const lit = useSpringAt(n.litAt !== undefined ? n.litAt + 0.55 : 9999, "bouncy");
  const block = useSpringAt(n.blockedAt ?? 9999, "gentle");
  const color = n.color ?? t.colors.secondary;
  return (
    <div
      style={{
        position: "absolute",
        left: x - 95,
        top: y - 95,
        width: 190,
        height: 190,
        borderRadius: t.radius,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        background: `linear-gradient(160deg, ${color}30, ${t.colors.bgRaised} 75%)`,
        border: `3px solid ${lit > 0.3 ? color : `${color}77`}`,
        boxShadow: lit > 0 ? `0 0 ${60 * lit}px ${color}77` : "none",
        transform: `scale(${enter * (1 + lit * 0.08 * (1 - block))})`,
        opacity: 1 - block * 0.55,
        color,
        filter: block > 0 ? `grayscale(${block})` : undefined,
      }}
    >
      {n.icon && <Icon name={n.icon} size={64} />}
      <div style={{ fontFamily: t.fonts.body, fontWeight: 700, fontSize: 30, color: t.colors.textPrimary, opacity: interpolate(enter, [0.5, 1], [0, 1], { extrapolateLeft: "clamp" }) }}>
        {n.label}
      </div>
    </div>
  );
};
