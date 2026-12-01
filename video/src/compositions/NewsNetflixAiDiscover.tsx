// "Netflix is testing an AI tab that picks by mood": flat illustration, one nested world, one camera (D-STYLE-02).
// Street -> living room -> TV -> one title card. Every visual change keys off a spoken word in cues.json.
import { AbsoluteFill, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import cuesJson from "../../public/voiceover/NewsNetflixAiDiscover/cues.json";
import { FPS, SAFE_RIGHT, useCaptionPage, wordAt, type Cues } from "../bespoke/cues";
import {
  ACCENT,
  BACK,
  BALOO,
  BlurredWorld,
  CARD,
  EASE,
  INK,
  OUT,
  PAPER,
  SHADOW,
  lerp,
  makeZoom,
  rnd,
  seg,
  twos,
  type ArtProps,
  type Layer,
  type Push,
} from "../bespoke/illustration";

export const CUES = cuesJson as Cues;
const S = CUES.scenes;
const w = (text: string, from = 0, nth = 0) => wordAt(CUES, text, from, nth);

// ---- timing (seconds), all from the voice ----
const T = {
  where: S["2-where"],
  discover: w("Discover", S["2-where"]),
  top: w("top"),
  isNew: w("New", S["2-where"]),
  themes: S["3-themes"],
  theme: w("theme"),
  scare: w("Scare"),
  quick: w("Quick"),
  clip: w("clip"),
  something: w("Something"),
  fresh: w("fresh"),
  tune: S["4-tune"],
  every: w("Every"),
  keep: w("Keep"),
  not: w("not", S["4-tune"]),
  again: w("again"),
  remembers: w("remembers"),
  who: S["5-who"],
  us: w("US", S["5-who"]),
  more: w("More", S["5-who"]),
  test: w("test", S["5-who"]),
  main: w("main"),
  end: S["6-end"],
  discover2: w("Discover", S["6-end"]),
  pick2: w("pick", S["6-end"]),
  sources: w("Sources"),
};

/* ================= layer 0: the street at dusk ================= */

const LIT_WINDOWS: Array<[number, number, number, number]> = [
  [60, 930, 80, 110],
  [180, 930, 80, 110],
  [60, 1150, 80, 110],
  [180, 1150, 80, 110],
  [820, 900, 80, 110],
  [940, 900, 80, 110],
  [820, 1130, 80, 110],
  [940, 1130, 80, 110],
];

const House: React.FC<{ x: number; y: number; w: number; h: number; peak: number; body: string; roof: string }> = ({ x, y, w: wd, h, peak, body, roof }) => (
  <g>
    <rect x={x} y={y} width={wd} height={h} fill={body} />
    <path d={`M${x - 24},${y + 4} L${x + wd / 2},${peak} L${x + wd + 24},${y + 4} Z`} fill={roof} />
  </g>
);

const StreetArt: React.FC<ArtProps> = ({ t }) => {
  const tt = twos(t);
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2d5c" />
          <stop offset="1" stopColor="#7a6aa8" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#sky)" />
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 99) * 560} r={1.5 + (i % 3)} fill="#fff" opacity={0.35 + 0.35 * Math.abs(Math.sin(tt * 1.5 + i))} />
      ))}
      <circle cx={900} cy={480} r={60} fill="#f6e7b4" />
      {/* far hills */}
      <path d="M0,820 Q270,700 540,790 T1080,760 L1080,1400 L0,1400 Z" fill="#4d4680" />
      <House x={20} y={860} w={280} h={520} peak={700} body="#c9b8a6" roof="#6b4e71" />
      <House x={780} y={820} w={280} h={560} peak={660} body="#b9c4c9" roof="#5a5f88" />
      <House x={330} y={660} w={420} h={720} peak={470} body="#f0d9b5" roof="#b5513c" />
      {/* chimney and door */}
      <rect x={640} y={500} width={50} height={110} fill="#8c3d2e" />
      <rect x={370} y={1220} width={80} height={160} rx={8} fill="#8c5a3c" />
      <circle cx={438} cy={1300} r={6} fill="#ffd166" />
      {/* window frame around the living room (layer 1 sits inside 450..630 x 840..1160) */}
      <rect x={440} y={830} width={200} height={340} rx={6} fill="none" stroke="#fffaf0" strokeWidth={16} />
      <rect x={426} y={1170} width={228} height={22} rx={6} fill="#fffaf0" />
      {/* other windows: dark, lighting up with a TV glow as more people get the tab */}
      {LIT_WINDOWS.map(([x, y, wd, h], i) => {
        const lit = seg(tt, T.more + i * 0.22, T.more + i * 0.22 + 0.2, OUT);
        return (
          <g key={i}>
            <rect x={x} y={y} width={wd} height={h} rx={4} fill="#2a2846" />
            <rect x={x} y={y} width={wd} height={h} rx={4} fill="#9cc3ff" opacity={lit * (0.85 + 0.15 * Math.sin(tt * 5 + i))} />
            <rect x={x} y={y} width={wd} height={h} rx={4} fill="none" stroke="#fffaf0" strokeWidth={8} />
            <line x1={x + wd / 2} y1={y} x2={x + wd / 2} y2={y + h} stroke="#fffaf0" strokeWidth={6} />
          </g>
        );
      })}
      {/* trees, pavement, road */}
      {[290, 765].map((x, i) => (
        <g key={i}>
          <rect x={x - 10} y={1240} width={20} height={150} fill="#5c3d2e" />
          <circle cx={x} cy={1210} r={70} fill="#3f7d5c" />
          <circle cx={x - 30} cy={1170} r={44} fill="#4f9a70" />
        </g>
      ))}
      <rect x={0} y={1380} width={1080} height={90} fill="#9a9db5" />
      <rect x={0} y={1470} width={1080} height={450} fill="#3d3f55" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={40 + i * 230} y={1680} width={130} height={18} rx={9} fill="#e9e3d0" opacity={0.7} />
      ))}
    </g>
  );
};

/* ================= layer 1: the living room ================= */

const RoomArt: React.FC<ArtProps> = ({ t }) => {
  const tt = twos(t);
  // The remote goes up just before the voice reaches the TV app, and again at the end.
  const raise = Math.max(seg(tt, T.where - 0.7, T.where - 0.3, OUT) * (1 - seg(tt, T.top + 0.6, T.top + 1.0)), seg(tt, T.pick2 - 0.5, T.pick2 - 0.1, OUT));
  const blink = (tt % 4.2) > 4.05 ? 0.3 : 1;
  return (
    <g>
      <rect width={1080} height={1920} fill="#f6e6d2" />
      <rect y={1330} width={1080} height={590} fill="#d9a877" />
      <rect y={1318} width={1080} height={16} fill="#c48f5c" />
      {/* TV glow on the wall */}
      <ellipse cx={540} cy={700} rx={420} ry={260} fill="#9cc3ff" opacity={0.28} />
      {/* lamp and plant */}
      <rect x={150} y={760} width={12} height={560} fill="#6b5446" />
      <path d="M86,640 L226,640 L196,760 L116,760 Z" fill="#ffd8a8" />
      <ellipse cx={156} cy={640} rx={150} ry={150} fill="#ffe8b0" opacity={0.25} />
      <rect x={880} y={1170} width={100} height={150} rx={14} fill="#c46d4a" />
      {[[-60, -150], [-20, -210], [30, -190], [70, -130], [0, -120]].map(([dx, dy], i) => (
        <ellipse key={i} cx={930 + dx} cy={1170 + dy} rx={28} ry={70} transform={`rotate(${dx / 2} ${930 + dx} ${1170 + dy})`} fill={i % 2 ? "#3f7d5c" : "#4f9a70"} />
      ))}
      {/* TV cabinet and TV (layer 2 draws the screen inside 315..765 x 574..827) */}
      <rect x={300} y={880} width={480} height={80} rx={10} fill="#b5713c" />
      <rect x={316} y={896} width={210} height={48} rx={6} fill="#a35f2e" />
      <rect x={554} y={896} width={210} height={48} rx={6} fill="#a35f2e" />
      <rect x={303} y={562} width={474} height={277} rx={14} fill="#23212e" />
      <rect x={315} y={574} width={450} height={253} fill="#10121f" />
      <g transform="translate(0 90)">
        {/* two people on the couch, seen from behind */}
      <path d="M330,1250 Q330,1190 400,1186 Q470,1190 470,1250 Z" fill="#457b9d" />
      <circle cx={400} cy={1130} r={66} fill="#3b2a26" />
      <path d="M610,1250 Q610,1186 680,1182 Q750,1186 750,1250 Z" fill="#e9c46a" />
      <circle cx={680} cy={1124} r={62} fill="#1d1b2e" />
      <circle cx={680} cy={1090} r={26} fill="#1d1b2e" />
      {/* arm with the remote */}
      <g transform={`rotate(${lerp(30, 0, raise)} 740 1240)`}>
        <path d={`M740,1240 L${lerp(800, 810, raise)},${lerp(1250, 1110, raise)}`} stroke="#c98d62" strokeWidth={34} strokeLinecap="round" />
        <rect x={lerp(784, 794, raise)} y={lerp(1222, 1062, raise)} width={34} height={70} rx={10} fill="#2b2d42" />
        <circle cx={lerp(801, 811, raise)} cy={lerp(1236, 1076, raise)} r={6} fill="#ef476f" opacity={raise > 0.9 ? blink : 0.4} />
      </g>
      {/* couch back in front of them */}
      <rect x={70} y={1230} width={940} height={300} rx={70} fill="#2ec4b6" />
      <rect x={110} y={1250} width={420} height={120} rx={50} fill="#38d1c2" />
      <rect x={550} y={1250} width={420} height={120} rx={50} fill="#38d1c2" />
      <rect x={70} y={1490} width={940} height={60} rx={20} fill="#22a597" />
      {/* popcorn on the armrest */}
      <path d="M130,1210 L230,1210 L214,1270 L146,1270 Z" fill="#fff" stroke="#e63946" strokeWidth={6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={145 + i * 18} cy={1200 - (i % 2) * 12} r={14} fill="#fff3c4" />
      ))}
  </g>
    </g>
  );
};

/* ================= layer 2: the TV screen ================= */

// Screen rectangle in this layer's frame (maps onto the room's TV at k = 1000 / 450).
const SX = 40;
const SY = 678.5;
const SW = 1000;
const SH = 563;

const MENU = ["Home", "Shows", "Movies", "Discover"];
const MENU_X = [80, 190, 310, 450];

const THEMES = [
  { label: "Scare Me", color: "#5b3a8c", icon: "ghost" },
  { label: "Family Movie Night", color: "#2a9d8f", icon: "popcorn" },
  { label: "Quick Watches", color: "#e76f51", icon: "clock" },
] as const;
const FRESH = ["#264653", "#f4a261", "#8ab17d"];

const Icon: React.FC<{ kind: string; x: number; y: number }> = ({ kind, x, y }) => {
  if (kind === "ghost")
    return (
      <g transform={`translate(${x} ${y})`}>
        <path d="M-20,18 L-20,-4 A20,20 0 0 1 20,-4 L20,18 L13,12 L6,18 L0,12 L-6,18 L-13,12 Z" fill="#fff" />
        <circle cx={-7} cy={-3} r={3.5} fill={INK} />
        <circle cx={7} cy={-3} r={3.5} fill={INK} />
      </g>
    );
  if (kind === "popcorn")
    return (
      <g transform={`translate(${x} ${y})`}>
        <path d="M-16,-2 L16,-2 L11,22 L-11,22 Z" fill="#fff" />
        <circle cx={-9} cy={-8} r={8} fill="#fff3c4" />
        <circle cx={4} cy={-12} r={9} fill="#fff3c4" />
        <circle cx={12} cy={-5} r={7} fill="#fff3c4" />
      </g>
    );
  if (kind === "clock")
    return (
      <g transform={`translate(${x} ${y})`}>
        <circle r={20} fill="#fff" />
        <path d="M0,-12 L0,0 L9,6" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    );
  // fresh-set shapes
  return (
    <g transform={`translate(${x} ${y})`}>
      {kind === "star" && <path d="M0,-20 L6,-6 L21,-6 L9,3 L13,18 L0,9 L-13,18 L-9,3 L-21,-6 L-6,-6 Z" fill="#fff" />}
      {kind === "heart" && <path d="M0,18 C-26,0 -18,-20 0,-8 C18,-20 26,0 0,18 Z" fill="#fff" />}
      {kind === "peak" && <path d="M-22,16 L-6,-14 L4,2 L10,-6 L22,16 Z" fill="#fff" />}
    </g>
  );
};

const Sparkle: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = "#ffd166" }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,-14 Q2,-2 14,0 Q2,2 0,14 Q-2,2 -14,0 Q-2,-2 0,-14 Z" fill={fill} />
);

const POSTER_COLORS = ["#3a506b", "#bc4749", "#6a4c93", "#1982c4", "#8ac926", "#ff924c", "#4d908e"];

const TvArt: React.FC<ArtProps> = ({ t }) => {
  const tt = twos(t);
  const sel = seg(tt, T.top, T.top + 0.4, EASE);
  const hx = lerp(MENU_X[0] - 18, MENU_X[3] - 18, sel);
  const hw = lerp(96, 176, sel);
  const discover = tt >= T.top + 0.4;
  const badge = seg(tt, T.isNew, T.isNew + 0.3, BACK);
  const pick = tt >= T.quick ? 2 : tt >= T.scare ? 0 : -1;
  // "Something Different" press, then the tiles flip to a fresh set.
  const press = seg(tt, T.something, T.something + 0.15) * (1 - seg(tt, T.something + 0.2, T.something + 0.4));
  const flip = seg(tt, T.fresh - 0.4, T.fresh + 0.1, EASE);
  const fresh = flip >= 0.5;
  const flipScale = Math.abs(Math.cos(flip * Math.PI));
  const clip = seg(tt, T.clip - 0.1, T.clip + 2.2, (x) => x);
  return (
    <g>
      <defs>
        <clipPath id="tv-screen">
          <rect x={SX} y={SY} width={SW} height={SH} />
        </clipPath>
        <linearGradient id="tv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1b1f3a" />
          <stop offset="1" stopColor="#11131f" />
        </linearGradient>
      </defs>
      <g clipPath="url(#tv-screen)">
        <rect x={SX} y={SY} width={SW} height={SH} fill="url(#tv-bg)" />
        {/* top menu */}
        <rect x={hx} y={SY + 18} width={hw} height={52} rx={26} fill="#ffffff" opacity={0.14} />
        {MENU.map((m, i) => (
          <text key={m} x={MENU_X[i] + (i === 3 ? 24 : 0)} y={SY + 54} fontFamily={BALOO} fontWeight={700} fontSize={28} fill={i === 3 && discover ? "#fff" : "rgba(255,255,255,0.7)"}>
            {m}
          </text>
        ))}
        <Sparkle x={MENU_X[3] + 6} y={SY + 44} s={0.85} />
        <g transform={`translate(${MENU_X[3] + 210} ${SY + 44}) scale(${badge})`}>
          <rect x={-34} y={-18} width={68} height={36} rx={18} fill="#ffb703" />
          <text textAnchor="middle" y={9} fontFamily={BALOO} fontWeight={800} fontSize={22} fill={INK}>
            New
          </text>
        </g>
        {!discover && (
          // Home page: a big banner row.
          <g>
            <rect x={SX + 30} y={SY + 100} width={SW - 60} height={210} rx={18} fill="#2b3a67" />
            <rect x={SX + 60} y={SY + 140} width={300} height={34} rx={10} fill="rgba(255,255,255,0.5)" />
            <rect x={SX + 60} y={SY + 190} width={220} height={22} rx={8} fill="rgba(255,255,255,0.3)" />
            <circle cx={SX + 760} cy={SY + 205} r={80} fill="#3d5a99" />
          </g>
        )}
        {discover &&
          THEMES.map((th, i) => {
            const x = SX + 20 + i * 300;
            const y = SY + 96;
            const inP = seg(tt, T.theme - 0.1 + i * 0.12, T.theme + 0.25 + i * 0.12, OUT);
            const on = !fresh && pick === i;
            const playing = on && clip > 0 && clip < 1;
            return (
              <g key={i} opacity={inP} transform={`translate(${x + 140} ${y + 65 + (1 - inP) * 30}) scale(1 ${flipScale}) translate(${-(x + 140)} ${-(y + 65)})`}>
                {on && <rect x={x - 8} y={y - 8} width={296} height={146} rx={22} fill="none" stroke="#fff" strokeWidth={6} />}
                <rect x={x} y={y} width={280} height={130} rx={16} fill={fresh ? FRESH[i] : th.color} />
                <Icon kind={fresh ? ["star", "heart", "peak"][i] : th.icon} x={x + 40} y={y + 42} />
                {fresh ? (
                  <rect x={x + 20} y={y + 86} width={170 - i * 30} height={22} rx={10} fill="rgba(255,255,255,0.55)" />
                ) : (
                  <text x={x + 20} y={y + 108} fontFamily={BALOO} fontWeight={700} fontSize={28} fill="#fff">
                    {th.label}
                  </text>
                )}
                {playing && (
                  <g>
                    <circle cx={x + 230} cy={y + 42} r={24} fill="rgba(0,0,0,0.35)" />
                    <path d={`M${x + 222},${y + 30} L${x + 242},${y + 42} L${x + 222},${y + 54} Z`} fill="#fff" />
                    <rect x={x + 20} y={y + 118} width={240} height={6} rx={3} fill="rgba(255,255,255,0.3)" />
                    <rect x={x + 20} y={y + 118} width={240 * clip} height={6} rx={3} fill="#fff" />
                  </g>
                )}
              </g>
            );
          })}
        {discover && (
          <g transform={`translate(${SX + 150} ${SY + 268}) scale(${1 - press * 0.08}) translate(${-(SX + 150)} ${-(SY + 268)})`} opacity={seg(tt, T.theme + 0.3, T.theme + 0.6)}>
            <rect x={SX + 20} y={SY + 244} width={290} height={48} rx={24} fill={press > 0.1 ? "#fff" : "rgba(255,255,255,0.16)"} />
            <path d={`M${SX + 44},${SY + 260} L${SX + 64},${SY + 260} L${SX + 74},${SY + 276} L${SX + 84},${SY + 276} M${SX + 44},${SY + 276} L${SX + 64},${SY + 276} L${SX + 74},${SY + 260} L${SX + 84},${SY + 260}`} stroke={press > 0.1 ? INK : "#fff"} strokeWidth={4} fill="none" strokeLinecap="round" />
            <text x={SX + 96} y={SY + 277} fontFamily={BALOO} fontWeight={700} fontSize={24} fill={press > 0.1 ? INK : "#fff"}>
              Something Different
            </text>
          </g>
        )}
        {/* posters row; the centre one is layer 3 itself */}
        {[-3, -2, -1, 1, 2, 3].map((j, i) => {
          const cx = 540 + j * 122;
          return (
            <g key={j}>
              <rect x={cx - 54} y={1000} width={108} height={192} rx={10} fill={POSTER_COLORS[i]} />
              <circle cx={cx + (i % 2 ? 18 : -14)} cy={1060} r={22} fill="rgba(255,255,255,0.35)" />
              <path d={`M${cx - 54},1192 L${cx - 54},1150 L${cx - 10},1110 L${cx + 20},1140 L${cx + 54},1100 L${cx + 54},1192 Z`} fill="rgba(0,0,0,0.25)" />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/* ================= layer 3: one title card ================= */

const CardArt: React.FC<ArtProps> = ({ t }) => {
  const tt = twos(t);
  const keep = seg(tt, T.keep, T.keep + 0.3, BACK) * (1 - seg(tt, T.not - 0.2, T.not));
  const not = seg(tt, T.not, T.not + 0.3, BACK);
  const grey = seg(tt, T.again - 0.1, T.again + 0.4);
  const mem = seg(tt, T.remembers, T.remembers + 0.35, BACK);
  const ghostY = Math.sin(tt * 2.2) * 14;
  return (
    <g>
      <defs>
        <linearGradient id="card-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d1b4e" />
          <stop offset="1" stopColor="#6a4c93" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#card-sky)" />
      <circle cx={760} cy={430} r={130} fill="#f6e7b4" />
      {/* the haunted house on its hill */}
      <path d="M0,1000 Q300,820 600,900 T1080,880 L1080,1100 L0,1100 Z" fill="#1a1030" />
      <path d="M380,900 L380,660 L470,560 L560,660 L560,900 Z" fill="#241640" />
      <path d="M520,900 L520,720 L640,620 L760,720 L760,900 Z" fill="#241640" />
      <rect x={600} y={560} width={30} height={90} fill="#241640" />
      {[[420, 700], [490, 700], [560, 760], [640, 760], [700, 820]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={34} height={46} rx={4} fill="#ffd166" opacity={0.75 + 0.25 * Math.sin(tt * 3 + i)} />
      ))}
      <g transform={`translate(250 ${640 + ghostY}) scale(3.2)`}>
        <path d="M-20,18 L-20,-4 A20,20 0 0 1 20,-4 L20,18 L13,12 L6,18 L0,12 L-6,18 L-13,12 Z" fill="#fff" opacity={0.9} />
        <circle cx={-7} cy={-3} r={3.5} fill={INK} />
        <circle cx={7} cy={-3} r={3.5} fill={INK} />
      </g>
      {/* greyed out once you say "not again" */}
      <rect width={1080} height={1100} fill="#2b2b33" opacity={grey * 0.72} />
      {/* panel */}
      <rect y={1080} width={1080} height={840} fill="#14172b" />
      <text x={470} y={1158} textAnchor="middle" fontFamily={BALOO} fontWeight={700} fontSize={44} fill="#fff">
        Tune your recommendations
      </text>
      <g transform={`translate(255 1250) scale(${1 + keep * 0.08})`}>
        <rect x={-175} y={-60} width={350} height={120} rx={60} fill={keep > 0.05 ? "#2a9d8f" : "rgba(255,255,255,0.12)"} />
        <path d="M-110,0 L-92,18 L-60,-16" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={-36} y={14} fontFamily={BALOO} fontWeight={700} fontSize={40} fill="#fff">
          Keep it
        </text>
      </g>
      <g transform={`translate(695 1250) scale(${1 + not * 0.08})`}>
        <rect x={-230} y={-60} width={460} height={120} rx={60} fill={not > 0.05 ? "#e76f51" : "rgba(255,255,255,0.12)"} />
        <path d="M-180,-16 L-148,16 M-148,-16 L-180,16" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
        <text x={-124} y={14} fontFamily={BALOO} fontWeight={700} fontSize={40} fill="#fff">
          Don't show again
        </text>
      </g>
      {/* it remembers: a note with a tick pins itself over the poster */}
      <g transform={`translate(540 560) scale(${mem}) rotate(-4)`} opacity={mem > 0 ? 1 : 0}>
        <rect x={-150} y={-110} width={300} height={220} rx={18} fill={PAPER} />
        <rect x={-150} y={-110} width={300} height={44} rx={18} fill="#ffd166" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-110} y={-30 + i * 36} width={i === 2 ? 120 : 200} height={14} rx={7} fill="#d6cbb8" />
        ))}
        <circle cx={100} cy={60} r={36} fill="#2a9d8f" />
        <path d="M82,60 L96,74 L120,48" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
};

/* ================= the world and its camera ================= */

const LAYERS: Layer[] = [
  { art: (p) => <StreetArt {...p} />, k: 6, a: [540, 1000], opaque: true },
  { art: (p) => <RoomArt {...p} />, k: 1000 / 450, a: [540, 700], opaque: true },
  { art: (p) => <TvArt {...p} />, k: 10, a: [540, 1096] },
  { art: (p) => <CardArt {...p} />, k: 1, a: [540, 960], opaque: true, round: 60 },
];

const zoomAt = makeZoom([
  [0, 1.0],
  [T.where - 0.4, 1.1],
  [T.where + 0.5, 2.0],
  [T.every - 0.4, 2.04],
  [T.every + 0.55, 3.0],
  [T.who - 0.4, 3.04],
  [T.who + 1.4, 0.0, EASE],
  [T.end - 0.4, 0.04],
  [T.end + 0.5, 1.0],
  [99, 1.08],
]);

/** Push toward the theme tiles while they're being picked. */
const cam = (t: number): Push[] => {
  const p = seg(t, T.theme - 0.3, T.theme + 0.6) * (1 - seg(t, T.every - 0.5, T.every - 0.1));
  return [{ s: lerp(1, 1.04, p), f: [540, 900] }];
};

/* ================= titles, captions, sound ================= */

const TITLES: Array<[string, number, number]> = [
  ["Netflix is testing an AI tab\nthat picks by your mood", 0.15, T.discover - 0.05],
  ["AI Discover, on the TV app", T.discover, T.top - 0.05],
  ["Top menu, marked New", T.top, T.theme - 0.05],
  ["Pick a theme", T.theme, T.clip - 0.05],
  ["Each one plays a short clip", T.clip, T.something - 0.05],
  ["Something Different:\na fresh set", T.something, T.every - 0.05],
  ["Tune every title", T.every, T.remembers - 0.05],
  ["It remembers", T.remembers, T.us - 0.35],
  ["Small test: US, in English,\non supported TVs", T.us - 0.3, T.more - 0.05],
  ["More people over\nthe coming weeks", T.more, T.test - 0.05],
  ["A “test kitchen”", T.test, T.main - 0.05],
  ["Some ideas may reach\nthe main app", T.main, T.end - 0.05],
  ["Look for Discover\non your TV", T.discover2, T.sources - 0.05],
  ["Sources in the description", T.sources, 999],
];

const Title: React.FC<{ t: number }> = ({ t }) => {
  const tt = twos(t);
  const cur = TITLES.find(([, a, b]) => tt >= a && tt < b);
  if (!cur) return null;
  const [text, a, b] = cur;
  const pin = seg(tt, a, a + 0.35, OUT);
  const pout = seg(tt, b - 0.2, b);
  const longest = Math.max(...text.split("\n").map((l) => l.length));
  return (
    <div style={{ position: "absolute", top: 150, left: 60, width: 1080 - SAFE_RIGHT - 60, display: "flex", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: BALOO,
          fontWeight: 800,
          fontSize: longest > 22 ? 60 : 72,
          lineHeight: 1.15,
          whiteSpace: "pre",
          color: INK,
          background: "rgba(255,255,255,0.95)",
          padding: "18px 44px 8px",
          borderRadius: 34,
          boxShadow: `14px 18px 0 ${SHADOW}`,
          opacity: pin * (1 - pout),
          transform: `translateY(${(1 - pin) * -40 + pout * -20}px) scale(${lerp(0.92, 1, pin)})`,
          textAlign: "center",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Captions: React.FC = () => {
  const { t, page } = useCaptionPage(CUES, 4);
  if (!page || t >= T.sources - 0.1) return null;
  return (
    <div style={{ position: "absolute", left: 60, width: 1080 - SAFE_RIGHT - 120, top: 1400, height: 130, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          background: CARD,
          borderRadius: 28,
          // Baloo sits high in its line box: a little more padding on top centres the ink.
          padding: "14px 30px 4px",
          boxShadow: `12px 14px 0 ${SHADOW}`,
          fontFamily: BALOO,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.25,
          whiteSpace: "nowrap",
        }}
      >
        {page.map((x, i) => {
          const on = t >= x.s - 0.03;
          const now = on && (i === page.length - 1 ? t < x.e + 0.08 : t < page[i + 1].s - 0.02);
          return (
            <span key={i} style={{ color: now ? ACCENT : on ? INK : "rgba(29,27,46,0.4)", marginRight: i < page.length - 1 ? 16 : 0 }}>
              {x.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

type Sfx = [seconds: number, name: string, volume: number];
const SFX: Sfx[] = [
  [T.where - 0.35, "click", 0.25],
  [T.where - 0.3, "zoom-air", 0.28],
  [T.top, "tick", 0.2],
  [T.isNew, "thock-air", 0.25],
  [T.scare, "tick", 0.18],
  [T.quick, "tick", 0.18],
  [T.something, "click", 0.25],
  [T.fresh - 0.4, "whoosh-soft-air", 0.22],
  [T.every - 0.4, "zoom-air", 0.28],
  [T.keep, "click", 0.25],
  [T.not, "click", 0.25],
  [T.remembers, "thock-air", 0.25],
  [T.who - 0.4, "whoosh-soft-air", 0.3],
  [T.more, "tick", 0.15],
  [T.end - 0.4, "zoom-air", 0.25],
  [T.sources, "thock-air", 0.22],
];

const SoundTrack: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const bed = (f: number) => 0.09 * interpolate(f, [0, 12, durationInFrames - 24, durationInFrames], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      {!CUES.stub && (
        <Sequence from={Math.round(CUES.lead * FPS)} layout="none">
          <Audio src={staticFile("voiceover/NewsNetflixAiDiscover/master.mp3")} />
        </Sequence>
      )}
      <Audio src={staticFile("music/bed-light.mp3")} loop volume={bed} />
      {SFX.map(([t, name, v], i) => (
        <Sequence key={i} from={Math.max(0, Math.round(t * FPS))} durationInFrames={3 * FPS} layout="none">
          <Audio src={staticFile(`sfx/${name}.mp3`)} volume={v} />
        </Sequence>
      ))}
    </>
  );
};

export const NewsNetflixAiDiscover: React.FC<{ hideCaptions?: boolean }> = ({ hideCaptions }) => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: PAPER, overflow: "hidden" }}>
      <BlurredWorld t={t} layers={LAYERS} zoomAt={zoomAt} cam={cam} />
      <Title t={t} />
      {!hideCaptions && <Captions />}
      <SoundTrack />
    </AbsoluteFill>
  );
};

