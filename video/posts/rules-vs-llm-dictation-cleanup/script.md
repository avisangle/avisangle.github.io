# Video Script — Rules vs LLM for Dictation Cleanup

**Format:** short
**Voice:** Brian (default; configurable via .env)
**Target spoken duration:** ~70s
**Blog post:** https://avinashsangle.com/blog/rules-vs-llm-dictation-cleanup
**Composition:** `RulesVsLlmDictation` (pilot for the upgraded scene library)

---

## Full VO (continuous — read aloud as one breath)

> I tested hand-written rules against two cloud LLMs on my own dictation. The rules won. Raw speech-to-text gives you this: um, so move the call to Tuesday, scratch that, Wednesday, and let Sam know. You meant one clean sentence, and somebody has to fix the rest. The usual fix is handing it to an AI to tidy up, so I built both paths into my dictation app and scored them against what I meant to write. On everyday speech the rules did better, and the AI only pulled ahead on odd edge cases, because a model gets creative, and that's a bug when you just want your words written down. A rule's worst case is a missed comma. A model's worst case is changing a word you meant. Then I counted the AI calls: fifty out of a hundred and forty-six came back with exactly what the rules already had, mostly on short phrases, so now anything under six words skips the AI completely. If your app sends every request to a model, test it against the boring version first. In mine, the boring version won. Full numbers, link in the description.

**186 words / ~68s at Brian's ~165 wpm (~74s at 150 wpm).** Length-flex over 60s is used for the setup: the raw-vs-meant example has to be heard in full to land.

---

## Scene-marked (cuts on natural beats — voice carries across)

### [scene-1: versus-title] — ~6s
> I tested hand-written rules against two cloud LLMs on my own dictation. The rules won.

### [scene-2: diff] — ~11s
> Raw speech-to-text gives you this: um, so move the call to Tuesday, scratch that, Wednesday, and let Sam know. You meant one clean sentence, and somebody has to fix the rest.

### [scene-3: flow-two-paths] — ~9s
> The usual fix is handing it to an AI to tidy up, so I built both paths into my dictation app and scored them against what I meant to write.

### [scene-4: comparison] — ~17s
> On everyday speech the rules did better, and the AI only pulled ahead on odd edge cases, because a model gets creative, and that's a bug when you just want your words written down. A rule's worst case is a missed comma. A model's worst case is changing a word you meant.

### [scene-5: metric] — ~8s
> Then I counted the AI calls: fifty out of a hundred and forty-six came back with exactly what the rules already had —

### [scene-6: flow-gate] — ~6s `bridge: true`
> mostly on short phrases, so now anything under six words skips the AI completely.

### [scene-7: outro] — ~10s
> If your app sends every request to a model, test it against the boring version first. In mine, the boring version won. Full numbers, link in the description.

---

## Notes for /video-scenes

This is the pilot for the upgraded library: every cut gets a `TransitionSeries` transition, every scene sits in `SceneShell`, and at most one scene is text-only.

| Scene | Scene type | Visual |
|---|---|---|
| 1 | new `VersusTitle` | Two cards slide in from opposite sides: "Rules" (offline, green) vs "2 cloud LLMs" (purple). On "The rules won." a crown or check stamps onto Rules and the LLM card dims. |
| 2 | new `DiffReveal` | The raw transcript types in as spoken. Fillers ("um, so") and the "Tuesday, scratch that," restart strike through in red, then the clean sentence settles in with a capital M and full stop. Caption: "what you said" / "what you meant". |
| 3 | new `FlowDiagram` (fork variant) | One "transcript" node forks into two paths: "Rules (on your computer)" and "AI (cloud)", both arrows draw, both end at a "scored against what I meant" node. |
| 4 | `ComparisonSplit` | Left: Rules, worst case "a missed comma" (small red tick on a comma). Right: AI, worst case "changes a word you meant" (Wednesday → "Thursday" swap). Header: "everyday speech: rules win". |
| 5 | new `MetricMorph` | Grid of 146 dots; 50 light up orange as the count runs to 50; resolves to "1 in 3 calls: nothing new". |
| 6 | `FlowDiagram` (gate variant) | Transcript → "under 6 words?" diamond. A dot takes the "yes" path straight to "rules output", skipping a dimmed "AI" node. |
| 7 | `Outro` | Big "1/3" or check, subhead "test the boring version first", URL pill, "link in description". |

## Pronunciation overrides applied

- Added `LLMs` → "L L Ms" and `LLM` → "L L M" to `video/src/lib/pronunciation.ts`.
- "speech-to-text", "a hundred and forty-six" are written out in spoken form already.
- The app name (Roundhand) is not spoken; it appears in the description only.

## Style applied

- Hook is locked from `hook.md` (template D, first-person + outcome), used verbatim.
- No news peg; the first-person result carries the hook.
- Translated: "LLM" appears only in the locked hook; after that the VO says "AI". "Gate" and "corpus" are not spoken; the gate is described by what it does.
- Who/when line: "If your app sends every request to a model..."
- Loop close: "The rules won" (open) → "the boring version won" (close).
- Honest limit kept: "on my own dictation" and "the AI only pulled ahead on odd edge cases". No invented accuracy number.
- No spoken brand URL.
