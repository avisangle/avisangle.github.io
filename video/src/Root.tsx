import "./index.css";
import { CalculateMetadataFunction, Composition } from "remotion";
import { NewsNycChatbotHuman, CUES as nycCues } from "./compositions/NewsNycChatbotHuman";
import { NewsNetflixAiDiscover, CUES as newsNetflixAiDiscoverCues } from "./compositions/NewsNetflixAiDiscover";
import { framesFor } from "./bespoke/cues";
import {
  ClaudeCodeCostTracking,
  ClaudeCodeCostTrackingProps,
} from "./compositions/ClaudeCodeCostTracking";
import {
  ClaudeManagedAgents,
  ClaudeManagedAgentsProps,
} from "./compositions/ClaudeManagedAgents";
import {
  ClaudeManagedAgentsOutcomes,
  ClaudeManagedAgentsOutcomesProps,
} from "./compositions/ClaudeManagedAgentsOutcomes";
import {
  WhatIsClaudeCode,
  WhatIsClaudeCodeProps,
} from "./compositions/WhatIsClaudeCode";
import {
  InstallClaudeCode,
  InstallClaudeCodeProps,
} from "./compositions/InstallClaudeCode";
import { PlanMode, PlanModeProps } from "./compositions/PlanMode";
import {
  RegressionProofClaudeCode,
  RegressionProofClaudeCodeProps,
} from "./compositions/RegressionProofClaudeCode";
import {
  RegressionProofLongForm,
  RegressionProofLongFormProps,
} from "./compositions/RegressionProofLongForm";
import {
  AntCliGettingStarted,
  AntCliGettingStartedProps,
} from "./compositions/AntCliGettingStarted";
import { Gemini35Flash, Gemini35FlashProps } from "./compositions/Gemini35Flash";
import {
  RulesVsLlmDictation,
  RulesVsLlmDictationProps,
} from "./compositions/RulesVsLlmDictation";
import {
  MacosFullDiskAccess,
  MacosFullDiskAccessProps,
} from "./compositions/MacosFullDiskAccess";
import { Gemini4Argon, Gemini4ArgonProps } from "./compositions/Gemini4Argon";
import {
  NewsChatgptAllowance,
  NewsChatgptAllowanceProps,
} from "./compositions/NewsChatgptAllowance";
import {
  NewsGoogleAiModeAds,
  NewsGoogleAiModeAdsProps,
} from "./compositions/NewsGoogleAiModeAds";
import {
  LIBRARY_SHOWCASE_FRAMES,
  LibraryShowcase,
} from "./compositions/LibraryShowcase";
import {
  FPS,
  LONG_HEIGHT,
  LONG_THUMBNAIL_HOLD_FRAMES,
  LONG_WIDTH,
  SHORT_HEIGHT,
  SHORT_WIDTH,
  THUMBNAIL_HOLD_FRAMES,
} from "@kit/lib/theme";
import costTrackingScenes from "../public/voiceover/ClaudeCodeCostTracking/scenes.json";
import managedAgentsScenes from "../public/voiceover/ClaudeManagedAgents/scenes.json";
import managedAgentsOutcomesScenes from "../public/voiceover/ClaudeManagedAgentsOutcomes/scenes.json";
import whatIsClaudeCodeScenes from "../public/voiceover/WhatIsClaudeCode/scenes.json";
import installClaudeCodeScenes from "../public/voiceover/InstallClaudeCode/scenes.json";
import planModeScenes from "../public/voiceover/PlanMode/scenes.json";
import regressionProofScenes from "../public/voiceover/RegressionProofClaudeCode/scenes.json";
import regressionProofLongFormScenes from "../public/voiceover/RegressionProofLongForm/scenes.json";
import antCliGettingStartedScenes from "../public/voiceover/AntCliGettingStarted/scenes.json";
import gemini35FlashScenes from "../public/voiceover/Gemini35Flash/scenes.json";
import rulesVsLlmDictationScenes from "../public/voiceover/RulesVsLlmDictation/scenes.json";
import macosFdaScenes from "../public/voiceover/MacosFullDiskAccess/scenes.json";
import gemini4ArgonScenes from "../public/voiceover/Gemini4Argon/scenes.json";
import newsChatgptAllowanceScenes from "../public/voiceover/NewsChatgptAllowance/scenes.json";
import newsGoogleAiModeAdsScenes from "../public/voiceover/NewsGoogleAiModeAds/scenes.json";
import newsGoogleAiModeAdsCaptions from "../public/voiceover/NewsGoogleAiModeAds/captions.json";
import newsGoogleAiModeAdsSpec from "../posts/news-google-ai-mode-ads/spec.json";
import { NewsShort, type NewsShortProps, type NewsSpec } from "@kit/compositions/NewsShort";
import { SceneGallery, galleryMetadata, type SceneGalleryProps } from "@kit/compositions/SceneGallery";

// Legacy export — kept so existing compositions that import { WIDTH, HEIGHT }
// from "../Root" (if any) continue to resolve to the Shorts canvas.
const WIDTH = SHORT_WIDTH;
const HEIGHT = SHORT_HEIGHT;

// Extra visual hold after the last word so the final phoneme isn't clipped
// at the composition cut. 18 frames at 30fps = 600ms.
const TAIL_PADDING_FRAMES = 18;

import type { VideoFormat } from "@kit/lib/theme";
export type { VideoFormat };

type SceneEntry = { id: string; durationSeconds: number };
type ScenesFile = {
  audioOffsetFrames: number;
  audioDurationSeconds: number;
  scenes: SceneEntry[];
};

type CalcMetadataPropsBase = {
  sceneDurations: number[];
  audioOffsetFrames: number;
  thumbnailHoldFrames?: number;
  format?: VideoFormat;
};

const buildCalcMetadata = <P extends CalcMetadataPropsBase>(
  scenesData: ScenesFile,
): CalculateMetadataFunction<P> => {
  return ({ props }) => {
    const format: VideoFormat = props.format ?? "short";
    const defaultHold =
      format === "long" ? LONG_THUMBNAIL_HOLD_FRAMES : THUMBNAIL_HOLD_FRAMES;
    const baseAudioOffset = scenesData.audioOffsetFrames ?? 0;
    const holdFrames = props.thumbnailHoldFrames ?? defaultHold;
    const lastIdx = scenesData.scenes.length - 1;
    const sceneDurations = scenesData.scenes.map((s, i) => {
      const audioFrames = Math.ceil(s.durationSeconds * FPS);
      let dur = audioFrames;
      if (i === 0) dur += baseAudioOffset;
      if (i === lastIdx) dur += TAIL_PADDING_FRAMES;
      return dur;
    });
    const sceneSum = sceneDurations.reduce((sum, d) => sum + d, 0);
    const total = holdFrames + sceneSum;
    const audioOffsetFrames = holdFrames + baseAudioOffset;
    const width = format === "long" ? LONG_WIDTH : SHORT_WIDTH;
    const height = format === "long" ? LONG_HEIGHT : SHORT_HEIGHT;
    return {
      durationInFrames: total,
      width,
      height,
      props: {
        ...props,
        format,
        sceneDurations,
        audioOffsetFrames,
        thumbnailHoldFrames: holdFrames,
      } as P,
    };
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClaudeCodeCostTracking"
        component={ClaudeCodeCostTracking}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [120, 420, 270, 390, 240],
            audioOffsetFrames: 3,
            thumbnailSrc: "thumbnails/claude-code-cost-tracking.png",
          } satisfies ClaudeCodeCostTrackingProps
        }
        calculateMetadata={buildCalcMetadata<ClaudeCodeCostTrackingProps>(
          costTrackingScenes,
        )}
      />
      <Composition
        id="ClaudeManagedAgents"
        component={ClaudeManagedAgents}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [165, 450, 360, 480, 378],
            audioOffsetFrames: 15,
            thumbnailSrc: "thumbnails/claude-managed-agents.png",
          } satisfies ClaudeManagedAgentsProps
        }
        calculateMetadata={buildCalcMetadata<ClaudeManagedAgentsProps>(
          managedAgentsScenes,
        )}
      />
      <Composition
        id="ClaudeManagedAgentsOutcomes"
        component={ClaudeManagedAgentsOutcomes}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [181, 236, 374, 315, 392, 57],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/claude-managed-agents-outcomes.png",
          } satisfies ClaudeManagedAgentsOutcomesProps
        }
        calculateMetadata={buildCalcMetadata<ClaudeManagedAgentsOutcomesProps>(
          managedAgentsOutcomesScenes,
        )}
      />
      <Composition
        id="WhatIsClaudeCode"
        component={WhatIsClaudeCode}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [150, 450, 450, 300, 450],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/what-is-claude-code.png",
          } satisfies WhatIsClaudeCodeProps
        }
        calculateMetadata={buildCalcMetadata<WhatIsClaudeCodeProps>(
          whatIsClaudeCodeScenes,
        )}
      />
      <Composition
        id="InstallClaudeCode"
        component={InstallClaudeCode}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [150, 450, 450, 450, 300],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/install-claude-code.png",
          } satisfies InstallClaudeCodeProps
        }
        calculateMetadata={buildCalcMetadata<InstallClaudeCodeProps>(
          installClaudeCodeScenes,
        )}
      />
      <Composition
        id="PlanMode"
        component={PlanMode}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [150, 450, 450, 450, 300],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/plan-mode.png",
          } satisfies PlanModeProps
        }
        calculateMetadata={buildCalcMetadata<PlanModeProps>(planModeScenes)}
      />
      <Composition
        id="RegressionProofClaudeCode"
        component={RegressionProofClaudeCode}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [540, 300, 330, 480, 300],
            audioOffsetFrames: 0,
          } satisfies RegressionProofClaudeCodeProps
        }
        calculateMetadata={buildCalcMetadata<RegressionProofClaudeCodeProps>(
          regressionProofScenes,
        )}
      />
      <Composition
        id="RegressionProofLongForm"
        component={RegressionProofLongForm}
        durationInFrames={11100}
        fps={FPS}
        width={LONG_WIDTH}
        height={LONG_HEIGHT}
        defaultProps={
          {
            format: "long",
            sceneDurations: [900, 180, 2700, 180, 2100, 180, 1800, 1800, 1200],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/regression-proof-long-form.png",
          } satisfies RegressionProofLongFormProps
        }
        calculateMetadata={buildCalcMetadata<RegressionProofLongFormProps>(
          regressionProofLongFormScenes,
        )}
      />
      <Composition
        id="AntCliGettingStarted"
        component={AntCliGettingStarted}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [180, 480, 480, 420, 240],
            audioOffsetFrames: 0,
          } satisfies AntCliGettingStartedProps
        }
        calculateMetadata={buildCalcMetadata<AntCliGettingStartedProps>(
          antCliGettingStartedScenes,
        )}
      />
      <Composition
        id="Gemini35Flash"
        component={Gemini35Flash}
        durationInFrames={1800}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [180, 390, 420, 480, 420, 180],
            audioOffsetFrames: 0,
          } satisfies Gemini35FlashProps
        }
        calculateMetadata={buildCalcMetadata<Gemini35FlashProps>(
          gemini35FlashScenes,
        )}
      />
      <Composition
        id="RulesVsLlmDictation"
        component={RulesVsLlmDictation}
        durationInFrames={2200}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [213, 374, 289, 554, 224, 188, 339],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/rules-vs-llm-dictation-cleanup.png",
          } satisfies RulesVsLlmDictationProps
        }
        calculateMetadata={buildCalcMetadata<RulesVsLlmDictationProps>(
          rulesVsLlmDictationScenes,
        )}
      />
      <Composition
        id="MacosFullDiskAccess"
        component={MacosFullDiskAccess}
        durationInFrames={2100}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/macos-full-disk-access-ai-coding-agents.png",
          } satisfies MacosFullDiskAccessProps
        }
        calculateMetadata={buildCalcMetadata<MacosFullDiskAccessProps>(macosFdaScenes)}
      />
      <Composition
        id="Gemini4Argon"
        component={Gemini4Argon}
        durationInFrames={2100}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/gemini-4-argon-agentic-coding-guide.png",
          } satisfies Gemini4ArgonProps
        }
        calculateMetadata={buildCalcMetadata<Gemini4ArgonProps>(gemini4ArgonScenes)}
      />
      <Composition
        id="NewsChatgptAllowance"
        component={NewsChatgptAllowance}
        durationInFrames={1400}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/news-chatgpt-usage-allowance.png",
          } satisfies NewsChatgptAllowanceProps
        }
        calculateMetadata={buildCalcMetadata<NewsChatgptAllowanceProps>(newsChatgptAllowanceScenes)}
      />
      <Composition
        id="NewsGoogleAiModeAds"
        component={NewsGoogleAiModeAds}
        durationInFrames={1600}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            sceneDurations: [],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/news-google-ai-mode-ads-paper.png",
            theme: "paper",
          } satisfies NewsGoogleAiModeAdsProps
        }
        calculateMetadata={buildCalcMetadata<NewsGoogleAiModeAdsProps>(newsGoogleAiModeAdsScenes)}
      />
      {/* Data-driven news Shorts: `npm run news:render -- <slug>` passes props for any slug. */}
      <Composition
        id="NewsShort"
        component={NewsShort}
        durationInFrames={1600}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={
          {
            voiceDir: "voiceover/NewsGoogleAiModeAds",
            spec: newsGoogleAiModeAdsSpec as NewsSpec,
            scenesData: newsGoogleAiModeAdsScenes,
            captions: newsGoogleAiModeAdsCaptions,
            sceneDurations: [],
            audioOffsetFrames: 0,
            thumbnailSrc: "thumbnails/news-google-ai-mode-ads-paper.png",
          } satisfies NewsShortProps
        }
        calculateMetadata={(o) => buildCalcMetadata<NewsShortProps>(o.props.scenesData)(o)}
      />
      {/* One registry scene from its example, any theme, with layout checks: `npm run gallery`. */}
      <Composition
        id="SceneGallery"
        component={SceneGallery}
        durationInFrames={120}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ scene: "KineticHook", theme: "paper", check: true } satisfies SceneGalleryProps}
        calculateMetadata={galleryMetadata}
      />
      <Composition
        id="LibraryShowcase"
        component={LibraryShowcase}
        durationInFrames={LIBRARY_SHOWCASE_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NewsNycChatbotHuman"
        component={NewsNycChatbotHuman}
        durationInFrames={framesFor(nycCues)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="NewsNetflixAiDiscover"
        component={NewsNetflixAiDiscover}
        durationInFrames={framesFor(newsNetflixAiDiscoverCues)}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
