import type { Caption } from "@remotion/captions";
import { VideoShell, type Segment } from "@kit/kit/VideoShell";
import { THEMES } from "@kit/kit/theme";
import { KineticHook } from "@kit/scenes/KineticHook";
import { SettingsToggles } from "@kit/scenes/SettingsToggles";
import { RadialHub } from "@kit/scenes/RadialHub";
import { TerminalDemo } from "@kit/scenes/TerminalDemo";
import { FileTree } from "@kit/scenes/FileTree";
import { AlertCard } from "@kit/scenes/AlertCard";
import { StepList } from "@kit/scenes/StepList";
import { EndCard } from "@kit/scenes/EndCard";
import captionsData from "../../public/voiceover/MacosFullDiskAccess/captions.json";
import scenesData from "../../public/voiceover/MacosFullDiskAccess/scenes.json";

export type MacosFullDiskAccessProps = {
  sceneDurations: number[];
  audioOffsetFrames: number;
  hideCaptions?: boolean;
  thumbnailSrc?: string;
  thumbnailHoldFrames?: number;
};

const C = THEMES.terminal.colors;

// Times are segment-relative seconds from captions.json word timings.
// Scene 1 times include the 0.5s audio offset.
const SEGMENTS: Segment[] = [
  {
    id: "1-hook",
    scene: 0,
    render: () => (
      <KineticHook
        mode="scramble"
        icon={{ name: "KeyRound", at: 0.3, color: C.red }}
        kicker={{ text: "tested on my mac", at: 0.5, icon: "Laptop" }}
        lines={[
          { text: "Full Disk Access: off.", at: 1.2, size: 92 },
          { text: "My SSH keys: readable.", at: 5.4, size: 92, emphasis: ["readable."], color: C.textPrimary },
        ]}
        markerAt={6.9}
        punchAt={6.8}
      />
    ),
    sfx: [[6.8, "switch", 0.45]],
  },
  {
    id: "2a-pane",
    scene: 1,
    render: () => (
      <SettingsToggles
        at={0}
        header={{ title: "Full Disk Access", sub: "Allow the apps below to access Mail, Messages, Safari and other data." }}
        rows={[
          { name: "iTerm2", icon: "Terminal", iconColor: "#16a34a", on: true, at: 0.3, note: "granted years ago" },
          { name: "Backup tool", icon: "HardDrive", iconColor: "#737373", on: true, at: 0.45 },
          { name: "Visual Studio Code", icon: "Code", iconColor: "#2563eb", on: true, at: 0.6 },
        ]}
        caption={{ text: "Apple is tightening this, because of AI agents", at: 0.9, emphasis: ["AI", "agents"] }}
      />
    ),
  },
  {
    id: "2b-inherit",
    scene: 1,
    from: 3.8,
    render: () => (
      <RadialHub
        title={{ text: "One grant, every agent", at: 0.2, emphasis: ["every"] }}
        center={{ label: "your terminal", sub: "Full Disk Access", icon: "Terminal", at: 0.1 }}
        nodes={[
          { label: "Claude Code", icon: "Bot", at: 0.4, litAt: 2.6, color: C.accent },
          { label: "Codex CLI", icon: "Bot", at: 9.3, litAt: 9.5, color: C.accent },
          { label: "Mail", icon: "Mail", at: 11.5, litAt: 11.6, color: C.red },
          { label: "Messages", icon: "MessageSquare", at: 12.4, litAt: 12.5, color: C.red },
          { label: "Safari", icon: "Compass", at: 13.4, litAt: 13.6, color: C.red },
          { label: "Gemini CLI", icon: "Bot", at: 9.5, litAt: 9.7, color: C.accent },
        ]}
      />
    ),
    sfx: [
      [2.6, "mouse-click", 0.3],
      [11.6, "mouse-click", 0.3],
      [12.5, "mouse-click", 0.3],
      [13.6, "mouse-click", 0.3],
    ],
  },
  {
    id: "3-test",
    scene: 3,
    render: () => (
      <TerminalDemo
        heading={{ text: "Full Disk Access: off", at: 0 }}
        title="zsh - iTerm2"
        fontSize={33}
        lines={[
          { kind: "cmd", text: "ls ~/Library/Messages", at: 0.2, typeSeconds: 0.5 },
          { kind: "out", text: "Operation not permitted", at: 0.9, tone: "muted" },
          { kind: "cmd", text: "ls ~/Library/Mail", at: 1.2, typeSeconds: 0.45 },
          { kind: "out", text: "Operation not permitted", at: 1.8, tone: "muted" },
          { kind: "cmd", text: "ls ~/Library/Safari", at: 2.1, typeSeconds: 0.45 },
          { kind: "out", text: "Operation not permitted", at: 2.7, tone: "muted" },
          { kind: "cmd", text: "ls ~/.ssh", at: 4.6, typeSeconds: 0.5 },
          { kind: "out", text: "agent  config  github-app-key.pem", at: 6.6, tone: "err" },
        ]}
        highlight={{ line: 7, at: 7.3, color: C.red }}
        caption={{ text: "blocked, blocked, blocked... then my keys", at: 3.4, emphasis: ["keys"] }}
      />
    ),
    sfx: [[7.3, "switch", 0.45]],
  },
  {
    id: "4a-tree",
    scene: 4,
    render: () => (
      <FileTree
        title={{ text: "What the agent can still read", at: 0.1, emphasis: ["read"] }}
        rows={[
          { name: "~/", depth: 0, at: 0.2 },
          { name: "Library/Messages", depth: 1, kind: "lock", at: 0.3, tone: "muted", tag: { text: "blocked", at: 1.6, tone: "muted" } },
          { name: "Library/Mail", depth: 1, kind: "lock", at: 0.4, tone: "muted", tag: { text: "blocked", at: 1.8, tone: "muted" } },
          { name: "Library/Safari", depth: 1, kind: "lock", at: 0.5, tone: "muted", tag: { text: "blocked", at: 2.0, tone: "muted" } },
          { name: ".ssh", depth: 1, kind: "key", at: 0.6, tone: "danger", tag: { text: "readable", at: 3.5, tone: "danger" } },
          { name: ".aws", depth: 1, kind: "key", at: 0.7, tone: "danger", tag: { text: "readable", at: 4.7, tone: "danger" } },
          { name: "projects", depth: 1, at: 0.8 },
          { name: ".env", depth: 2, kind: "file", at: 0.9, tone: "danger", tag: { text: "readable", at: 6.7, tone: "danger" } },
        ]}
      />
    ),
    sfx: [
      [3.5, "mouse-click", 0.3],
      [4.7, "mouse-click", 0.3],
      [6.7, "mouse-click", 0.3],
    ],
  },
  {
    id: "4b-sandbox",
    scene: 4,
    from: 8.6,
    render: () => (
      <AlertCard
        at={0.5}
        kicker="the guard that matters"
        title="Claude Code sandbox: off by default"
        details={[{ text: "turn it on with /sandbox", at: 3.4, icon: "SquareTerminal" }]}
      />
    ),
    sfx: [[0.7, "switch", 0.4]],
  },
  {
    id: "5-fix",
    scene: 5,
    render: () => (
      <StepList
        title={{ text: "The 15-minute fix", at: 0.1, emphasis: ["fix"] }}
        steps={[
          { text: "Switch your terminal off", sub: "Privacy & Security > Full Disk Access", at: 1.7, doneAt: 3.8 },
          { text: "Quit and reopen it", sub: "the old grant stays live until you do", at: 4.5, doneAt: 5.2 },
          { text: "Turn the sandbox on", sub: "/sandbox", at: 5.7, doneAt: 7.0 },
          { text: "Limit reads to the project", sub: "denyRead [\"~/\"]  allowRead [\".\"]", at: 7.6, doneAt: 9.2 },
        ]}
      />
    ),
    sfx: [
      [3.8, "ding", 0.15],
      [5.2, "ding", 0.15],
      [7.0, "ding", 0.15],
      [9.2, "ding", 0.15],
    ],
  },
  {
    id: "6a-who",
    scene: 6,
    render: () => (
      <KineticHook
        mode="scramble"
        icon={{ name: "Terminal", at: 0.2 }}
        lines={[
          { text: "Coding agent in a Mac terminal?", at: 0.3, size: 76 },
          { text: "Check that pane today.", at: 3.1, size: 76, emphasis: ["today."] },
        ]}
      />
    ),
  },
  {
    id: "6b-end",
    scene: 6,
    from: 4.3,
    render: () => (
      <EndCard
        mode="scramble"
        lines={[
          { text: "Mine looked safe", at: 0.1 },
          { text: "and wasn't.", at: 1.5, emphasis: ["wasn't."] },
        ]}
        ctaAt={3.0}
      />
    ),
  },
];

export const MacosFullDiskAccess: React.FC<MacosFullDiskAccessProps> = (props) => (
  <VideoShell
    theme="terminal"
    segments={SEGMENTS}
    audioSrc="voiceover/MacosFullDiskAccess/master.mp3"
    captions={captionsData as Caption[]}
    audioDurationSeconds={scenesData.audioDurationSeconds}
    {...props}
  />
);
