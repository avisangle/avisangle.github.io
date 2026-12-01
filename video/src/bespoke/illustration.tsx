// Nested-layer zoom engine for illustration Shorts (D-STYLE-02). Ported from
// ~/AI/ai-news-hindi/video/src/samples/s5-light-explore/ (index.tsx engine, art.tsx helpers); the Hindi artwork stays there.
import { AbsoluteFill, Easing } from "remotion";
import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { FPS } from "./cues";

export const BALOO = loadBaloo("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] }).fontFamily;

export const W = 1080;
export const H = 1920;
const CX = W / 2;
const CY = H / 2;

// Light palette.
export const INK = "#1d1b2e";
export const PAPER = "#fdf6ec";
export const CARD = "rgba(255,253,247,0.95)";
export const ACCENT = "#e8590c";
export const SHADOW = "rgba(120,80,40,0.14)";

export const EASE = Easing.bezier(0.65, 0, 0.35, 1);
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
/** Small overshoot, for pops only. */
export const BACK = Easing.bezier(0.34, 1.5, 0.64, 1);
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Eased 0..1 progress of t through [t0, t1]. */
export const seg = (t: number, t0: number, t1: number, e: (x: number) => number = EASE) => e(clamp01((t - t0) / (t1 - t0)));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};
/** Fade in over [a, a+d], out over [b-d, b]. */
export const window01 = (t: number, a: number, b: number, d = 0.3) => Math.min(seg(t, a, a + d, OUT), 1 - seg(t, b - d, b));
/** Time stepped to twos (12 fps) for drawn pieces, while the camera runs at 30 fps. */
export const twos = (t: number) => Math.floor(t * FPS / 2) * 2 / FPS;

export type ArtProps = { t: number; z: number };

export type Layer = {
  art: (p: ArtProps) => React.ReactNode;
  /** Child layer sits at `a` in this layer, scaled down by `k`. */
  k: number;
  a: [number, number];
  opaque?: boolean;
  feather?: boolean;
  /** Clip radius (layer px) while the layer is small; squares off as it fills the screen. */
  round?: number;
  circle?: number;
  /** Fade in between these screen scales. */
  ramp?: [number, number];
  over?: (p: ArtProps) => React.ReactNode;
};

/** [seconds, zoom level, easing into this key]. Integer zoom n means layer n fills the screen. */
export type ZoomKey = [number, number, ((x: number) => number)?];

export const makeZoom = (keys: ZoomKey[]) => {
  const K = keys.filter(([t]) => t >= 0).sort((a, b) => a[0] - b[0]);
  return (t: number) => {
    for (let i = 0; i < K.length - 1; i++) {
      const [t0, z0] = K[i];
      const [t1, z1, e] = K[i + 1];
      if (t <= t1) return lerp(z0, z1, seg(t, t0, t1, e));
    }
    return K[K.length - 1][1];
  };
};

type Aff = { s: number; x: number; y: number };
const comp = (A: Aff, B: Aff): Aff => ({ s: A.s * B.s, x: A.s * B.x + A.x, y: A.s * B.y + A.y });

/** Screen transform of every layer at zoom level z. */
export const transforms = (layers: Layer[], z: number): Aff[] => {
  const n = Math.min(layers.length - 2, Math.max(0, Math.floor(z)));
  const f = z - n;
  const { k, a } = layers[n];
  const s = Math.pow(k, f);
  const h = 1 - (1 - f) / s;
  const c = [CX + (a[0] - CX) * h, CY + (a[1] - CY) * h];
  const T: Aff[] = [];
  T[n] = { s, x: CX - c[0] * s, y: CY - c[1] * s };
  for (let j = n + 1; j < layers.length; j++) {
    const p = layers[j - 1];
    T[j] = comp(T[j - 1], { s: 1 / p.k, x: p.a[0] - CX / p.k, y: p.a[1] - CY / p.k });
  }
  for (let j = n - 1; j >= 0; j--) {
    const p = layers[j];
    T[j] = comp(T[j + 1], { s: p.k, x: CX - p.a[0] * p.k, y: CY - p.a[1] * p.k });
  }
  return T;
};

const covers = (T: Aff, L: Layer) => {
  if (L.feather) return T.s >= 2.5;
  if (!L.opaque) return false;
  return T.x <= 0.5 && T.y <= 0.5 && T.x + W * T.s >= W - 0.5 && T.y + H * T.s >= H - 0.5;
};

/** Extra camera pushes on top of the zoom, applied outermost first: scale `s` about focus `f`. */
export type Push = { s: number; f: [number, number] };

export type WorldProps = { t: number; layers: Layer[]; zoomAt: (t: number) => number; cam?: (t: number) => Push[] };

export const World: React.FC<WorldProps> = ({ t, layers, zoomAt, cam }) => {
  const z = zoomAt(t);
  const T = transforms(layers, z);
  let lo = 0;
  for (let i = layers.length - 1; i >= 0; i--) {
    if (covers(T[i], layers[i])) {
      lo = i;
      break;
    }
  }
  // Hand-held float.
  const fx = Math.sin(t * 0.7) * 5;
  const fy = Math.sin(t * 0.9 + 1) * 4;
  const rot = Math.sin(t * 0.5) * 0.25;
  const pushes = (cam?.(t) ?? []).map(({ s, f }) => `translate(${f[0]}px, ${f[1]}px) scale(${s}) translate(${-f[0]}px, ${-f[1]}px)`);
  const visible = layers.map((L, i) => ({ L, i, T: T[i] })).filter(({ i, T }) => i >= lo && T.s >= 0.02 && T.s <= 90);
  const layerBox = (T: Aff, children: React.ReactNode, style: React.CSSProperties = {}) => (
    <div style={{ position: "absolute", left: 0, top: 0, width: W, height: H, transformOrigin: "0 0", transform: `matrix(${T.s},0,0,${T.s},${T.x},${T.y})`, ...style }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", overflow: "visible" }}>
        {children}
      </svg>
    </div>
  );
  return (
    <AbsoluteFill style={{ transformOrigin: "0 0", transform: [`translate(${fx}px, ${fy}px) rotate(${rot}deg)`, ...pushes].join(" ") }}>
      {visible.map(({ L, i, T }) => {
        const r = L.round ? L.round * clamp01((1 - T.s) / 0.4) : 0;
        const clipPath = L.circle ? `circle(${L.circle}px at ${CX}px ${CY}px)` : L.opaque || L.feather ? `inset(0 round ${r}px)` : undefined;
        const mask = L.feather ? "radial-gradient(ellipse 58% 58% at 50% 50%, #000 62%, transparent 100%)" : undefined;
        const opacity = L.ramp ? clamp01((T.s - L.ramp[0]) / (L.ramp[1] - L.ramp[0])) : 1;
        if (opacity <= 0.001) return null;
        return <div key={i}>{layerBox(T, L.art({ t, z }), { clipPath, maskImage: mask, WebkitMaskImage: mask, opacity })}</div>;
      })}
      {visible.map(({ L, i, T }) => (L.over ? <div key={`o${i}`}>{layerBox(T, L.over({ t, z }))}</div> : null))}
    </AbsoluteFill>
  );
};

/** Sub-frame samples averaged during fast zooms (motion blur, 180-degree shutter). */
export const BlurredWorld: React.FC<WorldProps> = (p) => {
  const speed = Math.abs(p.zoomAt(p.t) - p.zoomAt(p.t - 1 / FPS));
  const n = speed < 0.03 ? 1 : Math.min(12, Math.ceil(speed / 0.025) + 2);
  if (n === 1) return <World {...p} />;
  return (
    <>
      {Array.from({ length: n }, (_, j) => (
        <AbsoluteFill key={j} style={{ opacity: 1 / (j + 1) }}>
          <World {...p} t={p.t - ((n - 1 - j) / (n - 1)) * (0.5 / FPS)} />
        </AbsoluteFill>
      ))}
    </>
  );
};
