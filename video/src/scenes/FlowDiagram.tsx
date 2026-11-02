import { AbsoluteFill, interpolate } from "remotion";
import { useFonts, useTheme } from "../kit/theme";
import { useProgress, useSpringAt } from "../lib/motion";

export type FlowNode = {
  id: string;
  /** Center position in scene pixels (scene canvas is 1080 × 1520 on Shorts). */
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  color?: string;
  shape?: "box" | "diamond";
  /** Seconds when the node pops in. */
  at: number;
  /** Seconds when the node dims (path not taken). */
  dimAt?: number;
  /** Seconds when the node lights up (dot arrives). */
  glowAt?: number;
  /** Monospace label, for transcripts and code-like text. */
  mono?: boolean;
};

export type FlowEdge = {
  from: string;
  to: string;
  at: number;
  drawSeconds?: number;
  color?: string;
  label?: string;
  /** A dot travels along the edge starting at this time. */
  dotAt?: number;
  dotSeconds?: number;
  dimAt?: number;
};

export type FlowDiagramProps = {
  title?: { text: string; at: number };
  nodes: FlowNode[];
  edges: FlowEdge[];
};

// Point where the ray from the node center towards (tx, ty) leaves the node.
const anchor = (n: FlowNode, tx: number, ty: number) => {
  const dx = tx - n.x;
  const dy = ty - n.y;
  if (dx === 0 && dy === 0) return { x: n.x, y: n.y };
  const hw = n.w / 2 + 14;
  const hh = n.h / 2 + 14;
  const s =
    n.shape === "diamond"
      ? 1 / (Math.abs(dx) / hw + Math.abs(dy) / hh)
      : Math.min(hw / Math.abs(dx || 1e-6), hh / Math.abs(dy || 1e-6));
  return { x: n.x + dx * s, y: n.y + dy * s };
};

const Edge: React.FC<{ e: FlowEdge; a: FlowNode; b: FlowNode }> = ({ e, a, b }) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const draw = useProgress(e.at, e.at + (e.drawSeconds ?? 0.6));
  const dot = useProgress(e.dotAt ?? 9999, (e.dotAt ?? 9999) + (e.dotSeconds ?? 0.9));
  const dim = useProgress(e.dimAt ?? 9999, (e.dimAt ?? 9999) + 0.4);
  const p1 = anchor(a, b.x, b.y);
  const p2 = anchor(b, a.x, a.y);
  const color = e.color ?? COLORS.textMuted;
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const d = ease(draw);
  const ex = p1.x + (p2.x - p1.x) * d;
  const ey = p1.y + (p2.y - p1.y) * d;
  const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
  const dp = ease(dot);
  const dx = p1.x + (p2.x - p1.x) * dp;
  const dy = p1.y + (p2.y - p1.y) * dp;
  const showDot = dot > 0 && dot < 1;

  return (
    <g opacity={1 - dim * 0.75}>
      <line
        x1={p1.x}
        y1={p1.y}
        x2={ex}
        y2={ey}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={e.dimAt !== undefined && dim > 0 ? "4 16" : undefined}
      />
      {draw > 0.95 && (
        <polygon
          points="0,-14 26,0 0,14"
          fill={color}
          transform={`translate(${p2.x - Math.cos(ang) * 20}, ${p2.y - Math.sin(ang) * 20}) rotate(${(ang * 180) / Math.PI})`}
        />
      )}
      {e.label && draw > 0.5 && (
        <text
          x={(p1.x + p2.x) / 2 + (Math.abs(p2.y - p1.y) > Math.abs(p2.x - p1.x) ? 28 : 0)}
          y={(p1.y + p2.y) / 2 - (Math.abs(p2.y - p1.y) > Math.abs(p2.x - p1.x) ? 0 : 22)}
          fill={color}
          fontFamily={FONTS.mono}
          fontSize={30}
          fontWeight={600}
          textAnchor={Math.abs(p2.y - p1.y) > Math.abs(p2.x - p1.x) ? "start" : "middle"}
          opacity={interpolate(draw, [0.5, 1], [0, 1])}
        >
          {e.label}
        </text>
      )}
      {showDot && (
        <>
          <circle cx={dx} cy={dy} r={26} fill={color} opacity={0.25} />
          <circle cx={dx} cy={dy} r={14} fill={COLORS.textPrimary} />
        </>
      )}
    </g>
  );
};

const Node: React.FC<{ n: FlowNode }> = ({ n }) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const enter = useSpringAt(n.at, "bouncy");
  const dim = useProgress(n.dimAt ?? 9999, (n.dimAt ?? 9999) + 0.4);
  const glow = useSpringAt(n.glowAt ?? 9999, "bouncy");
  const color = n.color ?? COLORS.textPrimary;
  const diamond = n.shape === "diamond";
  return (
    <div
      style={{
        position: "absolute",
        left: n.x - n.w / 2,
        top: n.y - n.h / 2,
        width: n.w,
        height: n.h,
        transform: `scale(${enter * (1 + glow * 0.06)})`,
        opacity: Math.min(1, enter * 2) * (1 - dim * 0.7),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: diamond ? "14.6%" : 0,
          transform: diamond ? "rotate(45deg)" : undefined,
          background: `linear-gradient(160deg, ${color}2b 0%, ${COLORS.bgRaised} 75%)`,
          border: `3px solid ${glow > 0.3 ? color : `${color}99`}`,
          borderRadius: diamond ? 18 : 28,
          boxShadow: glow > 0 ? `0 0 ${70 * glow}px ${color}66` : "none",
        }}
      />
      <div
        style={{
          position: "relative",
          textAlign: "center",
          padding: "0 22px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <div
          style={{
            fontFamily: n.mono ? FONTS.mono : FONTS.sans,
            fontWeight: n.mono ? 600 : 800,
            fontSize: n.mono ? 36 : 46,
            color,
            lineHeight: 1.15,
            letterSpacing: n.mono ? 0 : -0.5,
          }}
        >
          {n.label}
        </div>
        {n.sub && (
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 31,
              color: COLORS.textMuted,
              letterSpacing: 0.5,
            }}
          >
            {n.sub}
          </div>
        )}
      </div>
    </div>
  );
};

export const FlowDiagram: React.FC<FlowDiagramProps> = ({ title, nodes, edges }) => {
  const COLORS = useTheme().colors;
  const FONTS = useFonts();
  const t = useSpringAt(title?.at ?? 0, "gentle");
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <AbsoluteFill>
      {title && (
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 60,
            right: 60,
            textAlign: "center",
            opacity: t,
            transform: `translateY(${(1 - t) * 30}px)`,
            fontFamily: FONTS.sans,
            fontWeight: 800,
            fontSize: 68,
            letterSpacing: -1,
            color: COLORS.textPrimary,
            lineHeight: 1.1,
          }}
        >
          {title.text}
        </div>
      )}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {edges.map((e) => (
          <Edge key={`${e.from}-${e.to}`} e={e} a={byId[e.from]} b={byId[e.to]} />
        ))}
      </svg>
      {nodes.map((n) => (
        <Node key={n.id} n={n} />
      ))}
    </AbsoluteFill>
  );
};
