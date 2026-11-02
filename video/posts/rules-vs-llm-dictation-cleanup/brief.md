# Topic Brief — Rules vs LLM for Dictation Cleanup: What I Measured on My Speech

**Source:** https://avinashsangle.com/blog/rules-vs-llm-dictation-cleanup
**Format suggested:** short
**Slug:** rules-vs-llm-dictation-cleanup
**Pilot:** first episode on the upgraded scene library (transitions, SceneShell, explanatory scenes, SFX)

## Hook
I expected the LLM to clean up my dictation better than hand-written rules, and on everyday speech it lost.

## Key bullets
- Raw speech-to-text gives you what you said, not what you meant.
- Offline rules beat two cloud LLMs on my everyday dictation.
- A third of LLM calls returned the rules' exact output.
- Short transcripts under six words now skip the model.
- Write the rule when the job is well defined.

## Demoable code
The post has no code. The demo is the transformation itself, which suits a DiffReveal scene better than a CodeBlock:

```text
raw:     um so move the call to Tuesday scratch that to Wednesday and let Sam know
cleaned: Move the call to Wednesday and let Sam know.
```

Second demo for the gate (FlowDiagram): transcript → word count on the raw transcript → under 6 words: rules output, done → 6 or more: LLM call (optional cloud cleanup).

Third, smaller demo: "or twenty one" → "or-21" (spoken ticket key rule).

## Numbers to animate
- 50 of 146 LLM calls were redundant (about one third)
- 63 seconds of wall-clock time and 16 thousand input tokens spent on those redundant calls
- Gate threshold: fewer than 6 words
- 11 of the 14 calls the gate skips were redundant
- "Rules made an edit" signal: redundant 30% vs 35% of the time (no signal, so it was cut)

## Explanation beats (for the new scene types)
- DiffReveal: filler words and the "Tuesday, scratch that" restart strike out, capitals and punctuation land.
- FlowDiagram: the gate, with a traveling dot taking the short path vs the LLM path.
- Metric morph: 146 calls → 50 highlighted → "1 in 3".

## Honest limits to keep in the VO
- The reference set is the author's own speech.
- The post reports the direction of the result, not a headline accuracy number. The video must not invent one.

## Canonical URL
https://avinashsangle.com/blog/rules-vs-llm-dictation-cleanup

## SEO seed (refined later by /video-script)
- Working title: I Expected the LLM to Win at Dictation Cleanup. Rules Did.
- Tags: dictation cleanup, rules vs LLM, speech to text, LLM cost, skip LLM calls, on-device dictation, Mac dictation app, Windows dictation app, Roundhand, Parakeet, AI engineering

## News peg

*None found in the last 30 days (checked 2026-11-02, window 2026-10-03 to 2026-11-02). Frame the hook on the first-person angle instead: "I expected the LLM to win, and it lost."*

(Releases checked but rejected as not directly relevant: Claude Haiku 5.5 at $0.10/$0.50 per M tokens, 2026-10-07 (adjacent: cheap LLM, but the post's finding is about output quality, not price); Claude Code 2.1.295 routing background requests to Haiku, 2026-10-08 (adjacent: cheap vs expensive routing, not cleanup); Claude Code voice dictation fixes in 2.1.307 / 2.1.314 / 2.1.316 (bug fixes, too small for a hook); Sonnet 5.5 cache price cut, idle compaction, Agent Skills foundation donation, S-1 filing (unrelated). Changelog versions from 2026-10-03 to 2026-10-05 were not read.)

Optional contrarian use of Haiku 5.5: "LLMs just got cheaper again. My rules still won." Only use it if the script needs a time anchor, since it shifts the point from quality to price.
