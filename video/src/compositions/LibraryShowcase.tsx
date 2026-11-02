import { AbsoluteFill, Easing } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { SAFE_AREA_BOTTOM } from "@kit/lib/theme";
import { Backdrop } from "@kit/kit/backgrounds";
import { SceneShell } from "@kit/kit/SceneShell";
import { THEMES, ThemeProvider, useTheme, type BackdropVariant, type ThemeName, type TransitionName } from "@kit/kit/theme";
import { presentationFor } from "@kit/kit/transitions";
import { Annotate, Camera, Spotlight } from "@kit/kit/fx";
import { KineticHook } from "@kit/scenes/KineticHook";
import { TerminalDemo } from "@kit/scenes/TerminalDemo";
import { ChatThread } from "@kit/scenes/ChatThread";
import { StatCards } from "@kit/scenes/StatCards";
import { BarRace } from "@kit/scenes/BarRace";
import { StepList } from "@kit/scenes/StepList";
import { Timeline } from "@kit/scenes/Timeline";
import { SettingsToggles } from "@kit/scenes/SettingsToggles";
import { FileTree } from "@kit/scenes/FileTree";
import { AlertCard } from "@kit/scenes/AlertCard";
import { RadialHub } from "@kit/scenes/RadialHub";
import { EndCard } from "@kit/scenes/EndCard";
import { Versus } from "@kit/scenes/Versus";
import { FlowDiagram } from "@kit/scenes/FlowDiagram";

/**
 * Silent reel of every kit scene across themes, backdrops and cuts.
 * Doubles as the visual catalog and a regression check for the kit.
 */
export const SHOWCASE_PANEL_FRAMES = 150;
const T = 16;

type Panel = {
  theme: ThemeName;
  backdrop?: BackdropVariant;
  cut: TransitionName;
  scene: string;
  render: () => React.ReactNode;
};

const PANELS: Panel[] = [
  {
    theme: "ember",
    cut: "fade",
    scene: "KineticHook · rise + marker",
    render: () => (
      <KineticHook
        kicker={{ text: "kinetic type", at: 0.2, icon: "Sparkles" }}
        lines={[
          { text: "Every headline", at: 0.5 },
          { text: "moves with intent.", at: 1.1, emphasis: ["intent."] },
        ]}
        markerAt={2.0}
        punchAt={2.0}
      />
    ),
  },
  {
    theme: "aurora",
    cut: "blur",
    scene: "BarRace · grouped + winner",
    render: () => (
      <BarRace
        title={{ text: "Benchmarks, animated", at: 0.1, emphasis: ["animated"] }}
        unit="%"
        decimals={1}
        min={40}
        max={85}
        groups={[
          { label: "Test A", at: 0.5, winnerAt: 2.2, tag: { text: "model 1 wins" }, bars: [
            { label: "Model 1", value: 77.9, highlight: true },
            { label: "Model 2", value: 74.2, color: THEMES.aurora.colors.secondary },
          ] },
          { label: "Test B", at: 1.4, winnerAt: 2.8, tag: { text: "model 2 wins", color: THEMES.aurora.colors.secondary }, bars: [
            { label: "Model 1", value: 57.4 },
            { label: "Model 2", value: 66.4, color: THEMES.aurora.colors.secondary, highlight: true },
          ] },
        ]}
        source={{ text: "illustrative numbers", at: 3 }}
      />
    ),
  },
  {
    theme: "blueprint",
    cut: "wipe",
    scene: "FlowDiagram · themed",
    render: () => (
      <FlowDiagram
        title={{ text: "Request routing", at: 0.1 }}
        nodes={[
          { id: "in", x: 540, y: 420, w: 560, h: 130, label: "incoming prompt", mono: true, at: 0.3 },
          { id: "gate", x: 540, y: 820, w: 420, h: 360, label: "short?", shape: "diamond", color: THEMES.blueprint.colors.secondary, at: 0.9 },
          { id: "a", x: 270, y: 1250, w: 400, h: 170, label: "fast path", sub: "local", color: THEMES.blueprint.colors.green, at: 1.6, glowAt: 2.6 },
          { id: "b", x: 810, y: 1250, w: 400, h: 170, label: "model", sub: "cloud", at: 1.6, dimAt: 2.4 },
        ]}
        edges={[
          { from: "in", to: "gate", at: 0.6, dotAt: 1.0 },
          { from: "gate", to: "a", at: 1.6, label: "yes", color: THEMES.blueprint.colors.green, dotAt: 2.1 },
          { from: "gate", to: "b", at: 1.6, label: "no", dimAt: 2.4 },
        ]}
      />
    ),
  },
  {
    theme: "terminal",
    cut: "glitch",
    scene: "TerminalDemo · typing + highlight",
    render: () => (
      <TerminalDemo
        heading={{ text: "Commands type themselves", at: 0.1, emphasis: ["type"] }}
        at={0.3}
        lines={[
          { kind: "cmd", text: "ls ~/Library/Messages", at: 0.6 },
          { kind: "out", text: "Operation not permitted", at: 1.5, tone: "err" },
          { kind: "cmd", text: "ls ~/.ssh", at: 2.0 },
          { kind: "out", text: "agent  config  github-app-key.pem", at: 2.6, tone: "ok" },
        ]}
        highlight={{ line: 3, at: 3.0 }}
      />
    ),
  },
  {
    theme: "paper",
    cut: "whip",
    scene: "KineticHook · mask, serif display",
    render: () => (
      <KineticHook
        mode="mask"
        icon={{ name: "PenLine", at: 0.2 }}
        lines={[
          { text: "A light theme", at: 0.5, size: 132 },
          { text: "stands out in a dark feed.", at: 1.0, size: 104, emphasis: ["dark"] },
        ]}
        markerAt={2.2}
      />
    ),
  },
  {
    theme: "synth",
    cut: "zoom",
    scene: "StatCards · count-up + ring",
    render: () => (
      <StatCards
        title={{ text: "Numbers that land", at: 0.1, emphasis: ["land"] }}
        columns={1}
        cards={[
          { value: 2.8, decimals: 1, suffix: "x", label: "more output tokens", sub: "same task", at: 0.5, icon: "Layers" },
          { value: 80, suffix: "%", label: "tests passed", sub: "16 of 20 runs", at: 1.1, ring: 0.8, color: THEMES.synth.colors.secondary, icon: "CircleCheck" },
        ]}
      />
    ),
  },
  {
    theme: "mesh",
    cut: "blur",
    scene: "ChatThread · typing + wait timer",
    render: () => (
      <ChatThread
        title={{ text: "Show the wait", at: 0.1, emphasis: ["wait"] }}
        aiName="model"
        messages={[
          { from: "user", text: "ok", at: 0.5 },
          { from: "ai", text: "Got it. Continuing with the refactor.", at: 1.0, typing: 2.2, timerTo: 37 },
        ]}
      />
    ),
  },
  {
    theme: "terminal",
    cut: "slide-up",
    scene: "SettingsToggles · cursor clicks",
    render: () => (
      <SettingsToggles
        at={0.1}
        header={{ title: "Full Disk Access", sub: "Allow the apps below to access Mail, Messages, Safari and more." }}
        rows={[
          { name: "iTerm2", icon: "Terminal", on: true, at: 0.4, flagAt: 1.2, flipAt: 2.4, note: "every agent inherits this" },
          { name: "Visual Studio Code", icon: "Code", iconColor: "#3b82f6", on: true, at: 0.55, flipAt: 3.2 },
          { name: "Backup tool", icon: "HardDrive", iconColor: "#a3a3a3", on: true, at: 0.7 },
        ]}
        cursor
      />
    ),
  },
  {
    theme: "blueprint",
    cut: "iris",
    scene: "RadialHub · packets + blocked",
    render: () => (
      <RadialHub
        title={{ text: "Who can reach what", at: 0.1 }}
        center={{ label: "Agent", sub: "via terminal", icon: "Bot", at: 0.3 }}
        nodes={[
          { label: "Mail", icon: "Mail", at: 0.6, blockedAt: 2.6 },
          { label: "SSH keys", icon: "KeyRound", at: 0.75, litAt: 1.6, color: THEMES.blueprint.colors.red },
          { label: "Messages", icon: "MessageSquare", at: 0.9, blockedAt: 2.8 },
          { label: ".env", icon: "FileKey", at: 1.05, litAt: 1.9, color: THEMES.blueprint.colors.red },
          { label: "Safari", icon: "Compass", at: 1.2, blockedAt: 3.0 },
        ]}
      />
    ),
  },
  {
    theme: "paper",
    cut: "slide-left",
    scene: "FileTree · read sweep + tags",
    render: () => (
      <FileTree
        title={{ text: "What it can read", at: 0.1, emphasis: ["read"] }}
        scan={{ at: 1.2, perRow: 0.28, label: "agent reading" }}
        rows={[
          { name: "~/", depth: 0, at: 0.3 },
          { name: ".ssh", depth: 1, kind: "key", at: 0.4, tone: "danger", tag: { text: "readable", at: 1.5, tone: "danger" } },
          { name: ".aws", depth: 1, kind: "key", at: 0.5, tone: "danger", tag: { text: "readable", at: 1.8, tone: "danger" } },
          { name: "projects", depth: 1, at: 0.6 },
          { name: ".env", depth: 2, kind: "file", at: 0.7, tone: "danger", tag: { text: "readable", at: 2.3, tone: "danger" } },
          { name: "Library/Mail", depth: 1, kind: "lock", at: 0.8, tone: "ok", tag: { text: "blocked", at: 2.6, tone: "ok" } },
        ]}
      />
    ),
  },
  {
    theme: "ember",
    cut: "flip",
    scene: "AlertCard · shake + pulse",
    render: () => (
      <AlertCard
        at={0.3}
        title="Sandbox is off by default"
        body="Turn it on before you trust the agent."
        details={[
          { text: "/sandbox", at: 1.6, icon: "SquareTerminal" },
          { text: "denyRead: [\"~/\"]", at: 2.0, icon: "Lock" },
        ]}
      />
    ),
  },
  {
    theme: "aurora",
    cut: "clock",
    scene: "Timeline · rail + now marker",
    render: () => (
      <Timeline
        title={{ text: "Dates that matter", at: 0.1 }}
        events={[
          { label: "Oct 13", title: "General availability", at: 0.4 },
          { label: "Nov 30", title: "Intro price ends", sub: "$2 / $10 per 1M", at: 1.0 },
          { label: "Dec 1", title: "Price doubles", sub: "$4 / $20 per 1M", at: 1.6, color: THEMES.aurora.colors.red, icon: "TrendingUp" },
        ]}
        now={{ index: 1, at: 2.4, label: "you are here" }}
      />
    ),
  },
  {
    theme: "mesh",
    backdrop: "particles",
    cut: "slide-right",
    scene: "Versus · themed (particles backdrop)",
    render: () => (
      <Versus
        left={{ label: "Rules", sub: "offline", color: THEMES.mesh.colors.accent, at: 0.3 }}
        right={{ label: "LLM", sub: "cloud", color: THEMES.mesh.colors.secondary, at: 0.6 }}
        kicker={{ text: "head to head", at: 1.2 }}
        winner={{ side: "left", at: 2.2, stamp: "WINNER" }}
      />
    ),
  },
  {
    theme: "synth",
    cut: "zoom",
    scene: "Camera + Spotlight + Annotate",
    render: () => <CameraDemo />,
  },
  {
    theme: "ember",
    backdrop: "aurora",
    cut: "blur",
    scene: "StepList · rail + ticks",
    render: () => (
      <StepList
        title={{ text: "The 15-minute fix", at: 0.1, emphasis: ["fix"] }}
        steps={[
          { text: "Switch off your terminal", sub: "Full Disk Access pane", at: 0.4, doneAt: 1.8 },
          { text: "Quit and reopen it", sub: "old grant stays live", at: 0.8, doneAt: 2.3 },
          { text: "Turn the sandbox on", sub: "/sandbox", at: 1.2, doneAt: 2.8 },
        ]}
      />
    ),
  },
  {
    theme: "terminal",
    cut: "glitch",
    scene: "EndCard · themed outro",
    render: () => (
      <EndCard big={{ text: "16", at: 0.2 }} lines={[{ text: "themed scenes", at: 0.6 }, { text: "7 themes, 8 backdrops", at: 1.0, emphasis: ["7", "8"] }]} ctaAt={1.8} />
    ),
  },
];

// Target line geometry, measured from a still of this panel.
const SPOT = { x: 84, y: 882, w: 700, h: 56 };
const CAM_X = 440;
const CAM_Y = 900;

const CameraDemo: React.FC = () => (
  <>
    <Camera
      keys={[
        { at: 0, scale: 1 },
        { at: 1.6, scale: 1 },
        { at: 2.4, x: CAM_X, y: CAM_Y, scale: 1.5 },
        { at: 4.0, x: CAM_X, y: CAM_Y, scale: 1.5 },
        { at: 4.8, scale: 1 },
      ]}
    >
      <TerminalDemo
        heading={{ text: "Zoom to the line that matters", at: 0 }}
        lines={[
          { kind: "cmd", text: "litellm --port 4000", at: 0.1, typeSeconds: 0.5 },
          { kind: "cmd", text: "export DISABLE_PROMPT_CACHING=1", at: 0.8, typeSeconds: 0.5 },
          { kind: "out", text: "# without it every request fails", at: 1.4, tone: "warn" },
        ]}
      />
      <Spotlight at={2.4} until={4.0} x={SPOT.x} y={SPOT.y} w={SPOT.w} h={SPOT.h} />
      <Annotate kind="underline" at={2.8} x={SPOT.x + 60} y={SPOT.y} w={SPOT.w - 120} h={SPOT.h} />
    </Camera>
  </>
);

const Label: React.FC<{ panel: Panel; index: number }> = ({ panel, index }) => {
  const t = useTheme();
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
          fontFamily: t.fonts.mono,
          color: t.colors.textMuted,
          fontSize: 30,
          letterSpacing: 2,
        }}
      >
        <div style={{ color: t.colors.textPrimary, fontSize: 40, fontWeight: 600, letterSpacing: 0 }}>
          {String(index + 1).padStart(2, "0")} · {panel.scene}
        </div>
        <div>
          theme {panel.theme} · backdrop {panel.backdrop ?? THEMES[panel.theme].backdrop} · cut {panel.cut}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const LIBRARY_SHOWCASE_FRAMES = PANELS.length * SHOWCASE_PANEL_FRAMES - (PANELS.length - 1) * T;

export const LibraryShowcase: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <TransitionSeries>
      {PANELS.flatMap((p, i) => {
        const items = [];
        if (i > 0) {
          items.push(
            <TransitionSeries.Transition
              key={`t-${i}`}
              presentation={presentationFor(p.cut, { width: 1080, height: 1920 })}
              timing={linearTiming({ durationInFrames: T, easing: Easing.bezier(0.65, 0, 0.35, 1) })}
            />,
          );
        }
        items.push(
          <TransitionSeries.Sequence key={i} durationInFrames={SHOWCASE_PANEL_FRAMES}>
            <ThemeProvider theme={p.theme}>
              <Backdrop variant={p.backdrop} />
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: SAFE_AREA_BOTTOM }}>
                <SceneShell>{p.render()}</SceneShell>
              </div>
              <Label panel={p} index={i} />
            </ThemeProvider>
          </TransitionSeries.Sequence>,
        );
        return items;
      })}
    </TransitionSeries>
  </AbsoluteFill>
);
