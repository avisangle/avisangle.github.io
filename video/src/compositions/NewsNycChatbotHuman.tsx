// "NYC wants every company chatbot to offer a human": paper collage, one desk, one camera (D-STYLE-02).
// Every visual change keys off a spoken word in cues.json (scripts/bespoke-cues.ts).
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import cuesJson from "../../public/voiceover/NewsNycChatbotHuman/cues.json";
import { FPS, SAFE_RIGHT, useCaptionPage, wordAt, type Cues } from "../bespoke/cues";
import {
  BLUE_INK,
  BodyLines,
  EASE_IN,
  EASE_IO,
  EASE_OUT,
  HAND,
  HEAD,
  HILITE,
  Hilite,
  INK,
  Marker,
  NEWSPRINT,
  PRINT,
  Piece,
  Pin,
  RED,
  SERIF,
  Stamp,
  Tape,
  Written,
  loopPath,
  prog,
  rng,
  tornClip,
  useT,
  useT2,
} from "../bespoke/paper";

export const CUES = cuesJson as Cues;
const S = CUES.scenes;
const w = (text: string, from = 0, nth = 0) => wordAt(CUES, text, from, nth);

// ---- timing (seconds), all from the voice ----
const T = {
  ny: w("New"),
  chatbot: w("chatbot"),
  real: w("real"),
  rule: S["2-rule"],
  proposed: w("proposed"),
  business: w("business"),
  tell: w("tell"),
  start: w("start", S["2-rule"]),
  human: w("human", S["2-rule"]),
  zero: w("zero"),
  wait: w("wait"),
  banned: S["3-banned"],
  circles: w("circles"),
  wrong: w("wrong"),
  company: w("company", S["3-banned"]),
  blame: w("blame"),
  fines: w("Fines"),
  five: w("five"),
  where: S["4-where"],
  proposal: w("proposal"),
  california: w("California"),
  maine: w("Maine"),
  jersey: w("Jersey"),
  utah: w("Utah"),
  rules: w("rules", S["4-where"]),
  you: S["5-you"],
  comment: w("comment"),
  hearing: w("hearing"),
  november: w("November"),
  sources: w("Sources"),
  description: w("description"),
};
const LIFT = T.description + 0.15;

// ---- camera: one desk, the camera travels between regions ----
type Cam = { cx: number; cy: number; s: number };
const A: Cam = { cx: 540, cy: 700, s: 1 };
const B: Cam = { cx: 1700, cy: 720, s: 1 };
const C: Cam = { cx: 1700, cy: 2000, s: 1 };
const D: Cam = { cx: 560, cy: 2050, s: 1 };
const D2: Cam = { cx: 560, cy: 2560, s: 1 };
const E: Cam = { cx: 1700, cy: 3300, s: 1 };
const F: Cam = { cx: 560, cy: 3880, s: 1 };
const O: Cam = { cx: 1120, cy: 2250, s: 0.31 };
const MOVES: Array<{ start: number; dur: number; to: Cam; arc?: number }> = [
  { start: T.rule - 0.35, dur: 0.85, to: B, arc: 0.1 },
  { start: T.business - 0.4, dur: 0.85, to: C, arc: 0.08 },
  { start: T.banned - 0.4, dur: 0.85, to: D, arc: 0.1 },
  { start: T.fines - 0.45, dur: 0.7, to: D2 },
  { start: T.where - 0.4, dur: 0.9, to: E, arc: 0.1 },
  { start: T.you - 0.4, dur: 0.85, to: F, arc: 0.1 },
  { start: T.sources - 0.1, dur: 0.95, to: O },
];
const FOCUS_Y = 700;

const camAt = (t: number): Cam => {
  let c = A;
  for (const m of MOVES) {
    if (t >= m.start + m.dur) {
      c = m.to;
      continue;
    }
    if (t > m.start) {
      const p = EASE_IO((t - m.start) / m.dur);
      const ls = Math.log(c.s) + (Math.log(m.to.s) - Math.log(c.s)) * p;
      const arc = 1 - (m.arc ?? 0) * Math.sin(Math.PI * p);
      return { cx: c.cx + (m.to.cx - c.cx) * p, cy: c.cy + (m.to.cy - c.cy) * p, s: Math.exp(ls) * arc };
    }
    break;
  }
  // Slow hand-held drift while holding, so the desk never sits dead still.
  const k = c.s;
  return { cx: c.cx + (Math.sin(t * 0.45) * 10) / k, cy: c.cy + (Math.cos(t * 0.37) * 8) / k, s: c.s * (1 + 0.012 * Math.sin(t * 0.3)) };
};

const SHAKES = [T.proposed, T.hearing];
const shakeAt = (t: number) => {
  for (const at of SHAKES) {
    const d = t - at;
    if (d < 0 || d > 0.3) continue;
    const r = rng(Math.floor(d * FPS) + 11);
    const k = (1 - d / 0.3) * 14;
    return [(r() - 0.5) * k, (r() - 0.5) * k];
  }
  return [0, 0];
};

const camTransform = (t: number) => {
  const c = camAt(t);
  const [sx, sy] = shakeAt(t);
  return `translate(${540 - c.cx * c.s + sx}px, ${FOCUS_Y - c.cy * c.s + sy}px) scale(${c.s})`;
};

const velocity = (t: number) => {
  const a = camAt(t);
  const b = camAt(t - 1 / FPS);
  return [a.cx * a.s - b.cx * b.s, a.cy * a.s - b.cy * b.s, (a.s - b.s) * 900] as [number, number, number];
};

/** Running-average stack: copy i (from the bottom) at opacity 1/(i+1) gives an even blur. */
const BlurStack: React.FC<{ n: number; shutter?: number; render: (dt: number) => React.ReactNode }> = ({ n, shutter = 1, render }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <AbsoluteFill key={i} style={{ opacity: 1 / (i + 1) }}>
        {render(n === 1 ? 0 : (i / (n - 1)) * (shutter / FPS))}
      </AbsoluteFill>
    ))}
  </>
);

// ---- cut-outs: flat colour with a white cut border ----
const CUT = { stroke: "#fffaf0", strokeWidth: 12, paintOrder: "stroke" as const, strokeLinejoin: "round" as const };

const Skyline: React.FC = () => (
  <svg viewBox="0 0 300 160" width="100%" height="100%" style={{ overflow: "visible" }}>
    <g {...CUT}>
      <rect x={10} y={70} width={44} height={90} fill="#3d5a80" />
      <rect x={60} y={20} width={40} height={140} fill="#2b4162" />
      <path d="M80 20 L80 0" stroke="#2b4162" strokeWidth={6} />
      <rect x={106} y={50} width={50} height={110} fill="#4f6d94" />
      <rect x={162} y={34} width={36} height={126} fill="#2b4162" />
      <rect x={204} y={80} width={46} height={80} fill="#3d5a80" />
      <rect x={256} y={58} width={36} height={102} fill="#4f6d94" />
    </g>
    {[0, 1, 2, 3].map((r) => (
      <rect key={r} x={72} y={36 + r * 28} width={16} height={12} fill="#ffe08a" opacity={r % 2 ? 0.4 : 0.9} />
    ))}
  </svg>
);

const Person: React.FC = () => (
  <svg viewBox="0 0 240 300" width="100%" height="100%" style={{ overflow: "visible" }}>
    <g {...CUT}>
      <path d="M20 300 C20 210 60 175 120 175 C180 175 220 210 220 300 Z" fill="#2f8c86" />
      <circle cx={120} cy={95} r={70} fill="#e2a878" />
      <path d="M52 86 C55 30 100 18 130 22 C170 26 192 52 188 92 C170 70 140 60 112 64 C90 66 66 74 52 86 Z" fill="#3b2a20" />
    </g>
    <circle cx={96} cy={104} r={7} fill={INK} />
    <circle cx={146} cy={104} r={7} fill={INK} />
    <path d="M98 134 C110 146 132 146 144 134" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

const Robot: React.FC = () => (
  <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ overflow: "visible" }}>
    <g {...CUT}>
      <line x1={100} y1={40} x2={100} y2={12} stroke="#fffaf0" strokeWidth={22} strokeLinecap="round" />
      <rect x={30} y={40} width={140} height={120} rx={26} fill="#9aa5b1" />
      <circle cx={100} cy={12} r={14} fill={RED} />
      <rect x={14} y={80} width={20} height={44} rx={8} fill="#7d8894" />
      <rect x={166} y={80} width={20} height={44} rx={8} fill="#7d8894" />
    </g>
    <line x1={100} y1={40} x2={100} y2={20} stroke="#7d8894" strokeWidth={8} />
    <rect x={52} y={70} width={96} height={46} rx={16} fill="#24323f" />
    <circle cx={78} cy={93} r={10} fill="#7fe0d6" />
    <circle cx={122} cy={93} r={10} fill="#7fe0d6" />
    <rect x={74} y={130} width={52} height={10} rx={5} fill="#24323f" />
  </svg>
);

const Envelope: React.FC = () => (
  <svg viewBox="0 0 280 190" width="100%" height="100%" style={{ overflow: "visible" }}>
    <g {...CUT}>
      <rect x={10} y={10} width={260} height={170} rx={8} fill="#f4e3c1" />
    </g>
    <path d="M14 18 L140 108 L266 18" fill="none" stroke="#b9a27a" strokeWidth={6} strokeLinejoin="round" />
    <rect x={200} y={30} width={50} height={56} fill={RED} opacity={0.85} />
  </svg>
);

// ---- the desk ----
const DESK = "#e6d8bd";

const Desk: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: -1000,
      top: -800,
      width: 4400,
      height: 6200,
      background: `radial-gradient(1200px 900px at 1500px 1400px, rgba(255,250,235,0.55), transparent 70%),
        radial-gradient(1400px 1000px at 2700px 3900px, rgba(255,248,230,0.45), transparent 70%),
        radial-gradient(900px 700px at 1600px 5200px, rgba(120,90,50,0.10), transparent 70%), ${DESK}`,
    }}
  >
    {/* a coffee ring and a pencil: somebody works at this desk */}
    <div style={{ position: "absolute", left: 1000 + 1080, top: 800 + 2620, width: 280, height: 280, borderRadius: "50%", border: "14px solid rgba(120,80,40,0.10)", transform: "scaleY(0.94) rotate(20deg)" }} />
    <svg width={520} height={60} style={{ position: "absolute", left: 1000 + 1020, top: 800 + 1260, transform: "rotate(-14deg)", filter: "drop-shadow(6px 10px 8px rgba(40,25,10,0.25))" }}>
      <polygon points="0,30 40,12 40,48" fill="#f1cf9c" />
      <polygon points="0,30 12,25 12,35" fill="#333" />
      <rect x={40} y={12} width={420} height={36} fill="#f2b632" />
      <rect x={40} y={24} width={420} height={12} fill="#e2a522" />
      <rect x={460} y={12} width={22} height={36} fill="#b8b8b8" />
      <rect x={482} y={12} width={34} height={36} rx={6} fill="#e98a8a" />
    </svg>
  </div>
);

// Region A: the hook. A chatbot going round in circles, and the person you wanted.
const Bubble: React.FC<{ text: string; me?: boolean; at: number; top: number }> = ({ text, me, at, top }) => {
  const t2 = useT2();
  if (t2 < at) return null;
  const p = prog(t2, at, 0.25, Easing.bezier(0.34, 1.5, 0.64, 1));
  return (
    <div
      style={{
        position: "absolute",
        top,
        [me ? "right" : "left"]: 26,
        maxWidth: 330,
        padding: "16px 22px",
        borderRadius: 26,
        background: me ? "#2f8c86" : "#fffdf6",
        color: me ? "#fffdf6" : INK,
        fontFamily: SERIF,
        fontWeight: 700,
        fontSize: 36,
        lineHeight: 1.2,
        transform: `scale(${p})`,
        transformOrigin: me ? "100% 100%" : "0% 100%",
      }}
    >
      {text}
    </div>
  );
};

const Hook: React.FC = () => (
  <>
    <Piece x={520} y={250} w={880} h={230} rot={-2.5} at={T.ny - 0.2} seed={21} from={-110} bg={NEWSPRINT}>
      <div style={{ position: "absolute", left: 40, top: 34, width: 250, height: 150 }}>
        <Skyline />
      </div>
      <div style={{ position: "absolute", left: 310, right: 30, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: HEAD, fontSize: 104, color: INK, lineHeight: 0.95, paddingTop: 10 }}>
        New York City
      </div>
    </Piece>
    {/* the phone, chatting in circles */}
    <Piece x={330} y={830} w={470} h={760} rot={-4} at={T.chatbot - 0.25} seed={23} from={-150} torn={false} bg="#2a2f36" style={{ borderRadius: 56 }}>
      <div style={{ position: "absolute", inset: "54px 22px 54px", borderRadius: 30, background: "#dfe7ea", overflow: "hidden" }}>
        <Bubble text="How can I help?" at={T.chatbot + 0.05} top={40} />
        <Bubble text="I need a person." me at={T.chatbot + 0.35} top={170} />
        <Bubble text="Sorry, I didn't get that." at={T.chatbot + 0.7} top={300} />
        <Bubble text="A PERSON." me at={T.chatbot + 1.0} top={470} />
      </div>
    </Piece>
    {/* the loop drawn round it */}
    <Marker d={loopPath(580, 860, 7)} x={30} y={400} w={580} h={860} at={T.chatbot + 1.25} dur={0.7} width={12} rot={-4} />
    <Piece x={790} y={830} w={300} h={380} rot={4} at={T.real - 0.2} seed={25} from={-20} dist={900} torn={false} bg="transparent" shadow={0.8}>
      <Person />
    </Piece>
    <div style={{ position: "absolute", left: 640, top: 1070, transform: "rotate(-5deg)" }}>
      <Written at={T.real} dur={0.45} style={{ fontSize: 76, color: RED, lineHeight: 1.3 }}>
        a real person
      </Written>
      <Marker d="M10 22 C120 8 250 14 330 4" x={0} y={104} w={340} h={30} at={T.real + 0.45} dur={0.3} width={11} />
    </div>
  </>
);

// Region B: the notice
const Notice: React.FC = () => (
  <>
    <Piece x={1660} y={720} w={880} h={1080} rot={-1.5} at={T.rule - 0.1} seed={31} from={10} dur={0.55} bg="#fdfcf6">
      <div style={{ position: "absolute", inset: "60px 64px", display: "flex", flexDirection: "column", color: INK }}>
        <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 36, letterSpacing: 6, textAlign: "center" }}>THE CITY OF NEW YORK</div>
        <div style={{ borderTop: `5px solid ${INK}`, borderBottom: `2px solid ${INK}`, height: 8, margin: "22px 0 34px" }} />
        <div style={{ fontFamily: HEAD, fontSize: 100, lineHeight: 1.02 }}>Notice of</div>
        <div style={{ fontFamily: HEAD, fontSize: 100, lineHeight: 1.1 }}>Proposed Rule</div>
        <div style={{ fontFamily: PRINT, fontSize: 40, lineHeight: 1.35, marginTop: 30 }}>Department of Consumer and Worker Protection</div>
        <div style={{ fontFamily: PRINT, fontSize: 44, lineHeight: 1.35, marginTop: 26 }}>
          Subject: <Hilite at={T.proposed + 0.4} dur={0.5}>automated customer service</Hilite>
        </div>
        <div style={{ marginTop: 40 }}>
          <BodyLines lines={5} width={740} seed={4} />
        </div>
      </div>
    </Piece>
    <Piece x={2030} y={125} w={250} h={190} rot={6} at={T.rule + 0.1} seed={32} from={-60} dist={800} torn={false} bg="#ffe680">
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HAND, fontWeight: 700, fontSize: 70, color: INK, paddingTop: 16 }}>
        Oct 20
      </div>
    </Piece>
    <Stamp x={1760} y={1140} at={T.proposed} rot={-10} text="PROPOSED" w={540} fontSize={100} />
  </>
);

// Region C: what the rule would make a business do
const Card: React.FC<{ y: number; at: number; seed: number; n: string; line1: string; line2: string; art: React.ReactNode; rot: number }> = ({ y, at, seed, n, line1, line2, art, rot }) => (
  <Piece x={1680} y={y} w={860} h={320} rot={rot} at={at} seed={seed} from={seed % 2 ? 5 : 175} dist={1200} bg="#fffdf6">
    <div style={{ position: "absolute", left: 40, top: 0, bottom: 0, display: "flex", alignItems: "center", fontFamily: HEAD, fontSize: 200, color: RED, lineHeight: 1 }}>{n}</div>
    <div style={{ position: "absolute", left: 180, right: 230, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", fontFamily: SERIF, fontWeight: 800, fontSize: 52, color: INK, lineHeight: 1.15 }}>
      <div>{line1}</div>
      <div>{line2}</div>
    </div>
    <div style={{ position: "absolute", right: 30, top: 50, width: 200, height: 220 }}>{art}</div>
  </Piece>
);

const ZeroKey: React.FC = () => {
  const t2 = useT2();
  const press = t2 >= T.zero && t2 < T.zero + 0.25 ? 1 : 0;
  return (
    <Piece x={1500} y={2400} w={360} h={360} rot={-6} at={T.zero - 0.35} seed={45} from={-160} dist={1100} torn={false} bg="transparent" shadow={0.9}>
      <svg viewBox="0 0 360 360" width="100%" height="100%" style={{ overflow: "visible" }}>
        <circle cx={180} cy={190} r={150} fill="#1f1b16" opacity={0.25} />
        <g transform={`translate(0 ${press * 10})`}>
          <circle cx={180} cy={176} r={150} fill="#2a2f36" {...CUT} />
          <text x={180} y={236} textAnchor="middle" fontFamily={HEAD} fontSize={190} fill="#fffdf6">
            0
          </text>
        </g>
      </svg>
    </Piece>
  );
};

const Rule: React.FC = () => (
  <>
    <Card y={1570} at={T.tell - 0.15} seed={41} n="1" line1="Say it's a bot," line2="right at the start" rot={-1.5} art={<Robot />} />
    <Card y={1960} at={T.human - 0.35} seed={42} n="2" line1="An easy way" line2="to a human" rot={1.5} art={<Person />} />
    <ZeroKey />
    <div style={{ position: "absolute", left: 1720, top: 2280, transform: "rotate(-4deg)" }}>
      <Written at={T.zero + 0.1} dur={0.35} style={{ fontSize: 72, color: RED, lineHeight: 1.3 }}>
        press 0
      </Written>
      <Written at={T.wait} dur={0.45} style={{ fontSize: 72, color: BLUE_INK, lineHeight: 1.3 }}>
        + wait time
      </Written>
    </div>
  </>
);

// Region D: what wouldn't be allowed, and what it would cost
const Notebook: React.FC = () => (
  <Piece x={540} y={1850} w={920} h={900} rot={-1.5} at={T.banned - 0.3} seed={51} from={80} dist={1300} torn={false} bg="#fdfcf7">
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(180deg, transparent 0 96px, rgba(70,120,190,0.35) 96px 99px)", backgroundPosition: "0 40px" }} />
    <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, width: 4, background: "rgba(210,70,70,0.55)" }} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <div key={i} style={{ position: "absolute", left: 40, top: 70 + i * 100, width: 34, height: 34, borderRadius: "50%", background: DESK, boxShadow: "inset 2px 3px 4px rgba(0,0,0,0.25)" }} />
    ))}
    <div style={{ position: "absolute", left: 160, top: 46, fontFamily: HEAD, fontSize: 92, color: RED, lineHeight: 1.1 }}>Not allowed</div>
    <div style={{ position: "absolute", left: 160, top: 248 }}>
      <Written at={T.banned + 0.1} dur={0.7} style={{ fontSize: 60, color: BLUE_INK, lineHeight: 1.6 }}>
        menus that go in circles
      </Written>
    </div>
    <Marker d={loopPath(120, 90, 3)} x={818} y={270} w={88} h={74} at={T.circles} dur={0.5} width={9} color={BLUE_INK} />
    <div style={{ position: "absolute", left: 160, top: 448 }}>
      <Written at={T.wrong} dur={0.7} style={{ fontSize: 60, color: BLUE_INK, lineHeight: 1.6 }}>
        wrong or off-topic answers
      </Written>
    </div>
    <div style={{ position: "absolute", left: 160, top: 648 }}>
      <Written at={T.company} dur={0.6} style={{ fontSize: 60, color: BLUE_INK, lineHeight: 1.6 }}>
        blaming the AI
      </Written>
    </div>
  </Piece>
);

const Excuse: React.FC = () => (
  <>
    <Piece x={600} y={2470} w={600} h={190} rot={3} at={T.company + 0.1} seed={53} from={-20} dist={1000} torn={false} bg="#fffdf6" style={{ borderRadius: 40 }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, fontFamily: SERIF, fontWeight: 800, fontSize: 60, color: INK }}>
        <div style={{ width: 90, height: 90 }}>
          <Robot />
        </div>
        "The AI did it."
      </div>
    </Piece>
    <Marker d="M20 20 L560 170 M560 20 L20 170" x={320} y={2380} w={580} h={190} at={T.blame} dur={0.35} width={9} />
  </>
);

const Tag: React.FC<{ x: number; y: number; at: number; seed: number; rot: number; top: string; price: string; circle?: boolean }> = ({ x, y, at, seed, rot, top, price, circle }) => (
  <>
    <Piece x={x} y={y} w={270} h={250} rot={rot} at={at} seed={seed} from={95} dist={1000} torn="b" bg="#fffdf7">
      <div style={{ position: "absolute", left: "50%", top: 22, width: 26, height: 26, marginLeft: -13, borderRadius: "50%", background: DESK, boxShadow: "inset 2px 3px 4px rgba(0,0,0,0.25)" }} />
      <div style={{ position: "absolute", inset: "64px 10px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <div style={{ fontFamily: PRINT, fontSize: 40, color: INK }}>{top}</div>
        <div style={{ fontFamily: HEAD, fontSize: 82, color: INK, lineHeight: 1 }}>{price}</div>
      </div>
    </Piece>
    {circle && <Marker d={loopPath(300, 150, 9)} x={x - 150} y={y + 12} w={300} h={150} at={T.five + 0.5} dur={0.45} width={10} />}
  </>
);

const Fines: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 120, top: 2620, fontFamily: HEAD, fontSize: 80, color: INK }}>
      <Written at={T.fines} dur={0.4} style={{ fontSize: 80, color: RED, lineHeight: 1.2 }}>
        Fines
      </Written>
    </div>
    <Tag x={230} y={2900} at={T.five - 0.15} seed={55} rot={-6} top="1st" price="$525" circle />
    <Tag x={520} y={2920} at={T.five + 0.25} seed={56} rot={2} top="2nd" price="$1,050" />
    <Tag x={805} y={2895} at={T.five + 0.5} seed={57} rot={7} top="3rd+" price="$3,500" />
  </>
);

// Region E: only a proposal, only NYC, and four states with bot-disclosure rules
const HUB = { x: 1700, y: 3100 };
const STATES = [
  { name: "California", at: T.california, x: 1460, y: 2860, rot: -5 },
  { name: "Maine", at: T.maine, x: 1940, y: 2860, rot: 4 },
  { name: "New Jersey", at: T.jersey, x: 1460, y: 3610, rot: 3 },
  { name: "Utah", at: T.utah, x: 1940, y: 3610, rot: -4 },
];

const Yarn: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number }> = ({ x1, y1, x2, y2, at }) => {
  const t2 = useT2();
  if (t2 < at) return null;
  const p = prog(t2, at, 0.3, EASE_OUT);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + 40;
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
      <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke="#a8232b" strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
    </svg>
  );
};

const Where: React.FC = () => {
  const t2 = useT2();
  return (
    <>
      {STATES.map((s, i) => (
        <Yarn key={`y${i}`} x1={HUB.x} y1={HUB.y - 60} x2={s.x} y2={s.y - 40} at={s.at + 0.3} />
      ))}
      <Piece x={HUB.x} y={HUB.y} w={420} h={220} rot={-3} at={T.where - 0.1} seed={60} from={-90} bg="#1f1b16">
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 150, color: HILITE, paddingTop: 14 }}>NYC</div>
      </Piece>
      {t2 >= T.where + 0.4 && <Pin x={HUB.x} y={HUB.y - 60} />}
      <div style={{ position: "absolute", left: HUB.x - 260, top: 3700, transform: "rotate(-3deg)" }}>
        <Written at={T.proposal} dur={0.5} style={{ fontSize: 64, color: RED, lineHeight: 1.3 }}>
          proposal, NYC only
        </Written>
      </div>
      <div style={{ position: "absolute", left: HUB.x - 330, top: 3800, transform: "rotate(-2deg)" }}>
        <Written at={T.rules} dur={0.6} style={{ fontSize: 56, color: BLUE_INK, lineHeight: 1.3 }}>
          states: bot disclosure rules
        </Written>
      </div>
      {STATES.map((s, i) => (
        <Piece key={s.name} x={s.x} y={s.y} w={300} h={130} rot={s.rot} at={s.at - 0.12} seed={61 + i} from={i < 2 ? -90 : 90} dist={1000} torn="lr" bg="#fffdf6">
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontWeight: 800, fontSize: 46, color: INK, paddingTop: 10 }}>{s.name}</div>
        </Piece>
      ))}
      {STATES.map((s, i) => (t2 >= s.at + 0.35 ? <Pin key={`p${i}`} x={s.x} y={s.y - 40} color={i % 2 ? "#2c6fd1" : "#d33a2c"} /> : null))}
    </>
  );
};

// Region F: the hearing
const Hearing: React.FC = () => (
  <>
    <div style={{ position: "absolute", left: 110, top: 3240, transform: "rotate(-2deg)" }}>
      <Written at={T.you + 0.05} dur={0.6} style={{ fontSize: 72, color: RED, lineHeight: 1.3 }}>
        New Yorkers:
      </Written>
    </div>
    <Piece x={380} y={3740} w={480} h={560} rot={-4} at={T.november - 0.45} seed={71} from={-120} torn="b" bg="#fffdf6">
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 130, background: RED, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SERIF, fontWeight: 800, fontSize: 52, letterSpacing: 6, color: "#fffdf6" }}>
        NOVEMBER
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, bottom: 30, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 300, color: INK, lineHeight: 1 }}>19</div>
    </Piece>
    <Piece x={800} y={3520} w={280} h={190} rot={6} at={T.comment - 0.2} seed={72} from={10} dist={900} torn={false} bg="transparent" shadow={0.8}>
      <Envelope />
    </Piece>
    <div style={{ position: "absolute", left: 650, top: 3640, transform: "rotate(3deg)" }}>
      <Written at={T.comment + 0.15} dur={0.45} style={{ fontSize: 58, color: BLUE_INK, lineHeight: 1.3 }}>
        comments
      </Written>
    </div>
    <Tape x={380} y={3460} w={190} rot={-6} at={T.november + 0.2} />
    <Stamp x={560} y={4110} at={T.hearing} rot={-8} text="HEARING" w={500} fontSize={104} />
  </>
);

const World: React.FC<{ t: number }> = ({ t }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, transformOrigin: "0 0", transform: camTransform(t) }}>
    <Desk />
    <Hook />
    <Notice />
    <Rule />
    <Notebook />
    <Excuse />
    <Fines />
    <Where />
    <Hearing />
  </div>
);

// ---- the end: the paper lifts off to show a note underneath ----
const Underneath: React.FC = () => {
  const t = useT();
  const push = 1 + 0.05 * prog(t, LIFT, 2.5, Easing.bezier(0.3, 0, 0.5, 1));
  return (
    <AbsoluteFill style={{ background: "#c9a877", transform: `scale(${push})` }}>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(90,60,30,0.05) 0 3px, transparent 3px 9px)" }} />
      <div style={{ position: "absolute", left: 120, top: 380, transform: "rotate(-3deg)" }}>
        <Written at={LIFT + 0.25} dur={0.55} style={{ fontSize: 110, color: "#fffaf0", lineHeight: 1.25 }}>
          Sources in the
        </Written>
        <Written at={LIFT + 0.55} dur={0.45} style={{ fontSize: 110, color: "#fffaf0", lineHeight: 1.25 }}>
          description
        </Written>
        <Marker d="M30 10 C40 120 30 220 50 320 M10 270 L50 330 L100 280" x={330} y={330} w={140} h={340} at={LIFT + 0.9} dur={0.4} width={12} color="#fffaf0" />
      </div>
    </AbsoluteFill>
  );
};

const PaperLayer: React.FC<{ t: number }> = ({ t }) => {
  const p = prog(t, LIFT, 0.62, EASE_IN);
  if (p >= 1) return null;
  const camBlur = Math.hypot(...velocity(t)) > 7;
  const tf = `translate(${300 * p}px, ${-2600 * p}px) rotate(${-16 * p}deg) scale(${1 + 0.2 * p})`;
  return (
    <AbsoluteFill style={{ transform: tf, transformOrigin: "0% 0%", boxShadow: `0 ${40 + 80 * p}px ${80 + 120 * p}px rgba(30,20,10,${0.25 + 0.25 * p})` }}>
      <BlurStack n={camBlur ? 8 : 1} shutter={0.5} render={(dt) => <World t={t - dt} />} />
    </AbsoluteFill>
  );
};

/** The lift gets its own motion blur while the sheet flies off. */
const PaperLayerWithBlur: React.FC<{ t: number }> = ({ t }) => {
  const lifting = t > LIFT + 0.05 && t < LIFT + 0.62;
  if (!lifting) return <PaperLayer t={t} />;
  return (
    <AbsoluteFill style={{ filter: "blur(2px)" }}>
      <BlurStack n={8} render={(dt) => <PaperLayer t={t - dt} />} />
    </AbsoluteFill>
  );
};

// ---- captions: typed label strips above the Shorts UI ----
const Captions: React.FC = () => {
  const { t, page } = useCaptionPage(CUES, 4);
  if (!page || t > LIFT) return null;
  const seed = Math.round(page[0].s * 100);
  const r = rng(seed);
  const rot = (r() - 0.5) * 2.4;
  const enter = prog(t, page[0].s - 0.05, 0.12, EASE_OUT);
  const chars = page.reduce((n, x) => n + x.w.length + 1, 0);
  const fs = Math.min(64, (760 / chars) * 1.75);
  return (
    <div style={{ position: "absolute", left: 60, width: 1080 - SAFE_RIGHT - 120, top: 1400, height: 130, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          transform: `rotate(${rot}deg) translateY(${(1 - enter) * 18}px)`,
          opacity: enter,
          background: "#fffdf6",
          // Latin caps sit high in the line box: a little more padding on top centres the ink.
          padding: "16px 34px 12px",
          clipPath: tornClip(900, 130, seed, "lr", 6, 10),
          filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.25))",
          display: "flex",
          gap: 16,
          whiteSpace: "nowrap",
          fontFamily: SERIF,
          fontWeight: 800,
          fontSize: fs,
          lineHeight: 1.3,
          color: INK,
        }}
      >
        {page.map((x, i) => {
          const on = t >= x.s - 0.02 && (i === page.length - 1 || t < page[i + 1].s - 0.02);
          return (
            <span key={i} style={{ position: "relative" }}>
              {on && <span style={{ position: "absolute", left: -6, right: -6, top: "4%", bottom: "4%", background: HILITE, transform: "skewX(-8deg)", borderRadius: 4 }} />}
              <span style={{ position: "relative" }}>{x.w}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Film grain and a soft vignette over everything, re-seeded on twos. */
const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 50;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 0.16, mixBlendMode: "multiply" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={1080} height={1920} filter="url(#grain)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, transparent 55%, rgba(60,40,20,0.28) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---- sound: quiet bed, a few soft paper sounds on their events ----
type Sfx = [seconds: number, name: string, volume: number];
const SFX: Sfx[] = [
  [T.chatbot + 0.05, "tick", 0.18],
  [T.chatbot + 0.7, "tick", 0.18],
  [T.chatbot + 1.25, "marker", 0.18],
  [T.rule - 0.1, "paper-rustle-soft", 0.3],
  [T.proposed - 0.02, "stamp-air", 0.45],
  [T.tell - 0.15, "paper-slide-soft", 0.25],
  [T.human - 0.35, "paper-slide-soft", 0.25],
  [T.zero, "click", 0.3],
  [T.banned - 0.3, "paper-rustle-soft", 0.28],
  [T.blame, "marker", 0.2],
  [T.five + 0.5, "marker", 0.16],
  [T.where + 0.4, "thock-air", 0.3],
  [T.november + 0.2, "tape-soft", 0.25],
  [T.hearing - 0.02, "stamp-air", 0.45],
  [LIFT, "paper-rustle-soft", 0.3],
];

const SoundTrack: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const bed = (f: number) => 0.09 * interpolate(f, [0, 12, durationInFrames - 24, durationInFrames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      {!CUES.stub && (
        <Sequence from={Math.round(CUES.lead * FPS)} layout="none">
          <Audio src={staticFile("voiceover/NewsNycChatbotHuman/master.mp3")} />
        </Sequence>
      )}
      <Audio src={staticFile("music/bed-paper.mp3")} loop volume={bed} />
      {SFX.map(([t, name, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(t * FPS))} durationInFrames={3 * FPS} layout="none">
          <Audio src={staticFile(`sfx/${name}.mp3`)} volume={v} />
        </Sequence>
      ))}
    </>
  );
};

export const NewsNycChatbotHuman: React.FC<{ hideCaptions?: boolean }> = ({ hideCaptions }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ background: DESK, overflow: "hidden" }}>
      {t >= LIFT - 0.1 && <Underneath />}
      <PaperLayerWithBlur t={t} />
      {!hideCaptions && <Captions />}
      <Grain />
      <SoundTrack />
    </AbsoluteFill>
  );
};
