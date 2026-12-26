# Content Brief: Gemini Helium as the Antigravity Orchestrator executor

**Status:** written; keyword, title and H1 agreed 2026-12-26
**Researched:** 2026-12-26
**Source:** PR #117 topic suggestion (merged as b04945e)
**Primary sources read:** Gemini API docs (model page, what's new, choosing a model, pricing,
changelog), Helium model card, Google launch post, Antigravity docs (models, plans, subagents,
swarm, CLI install and headless), Vals AI Terminal-Bench 4.1 table, Artificial Analysis model page,
Anthropic and OpenAI pricing pages

---

## Phase 1 - Topic validation

### Verdict

Write it, aimed at Antigravity's Orchestrator. A general "Gemini Helium guide" is already crowded.
"antigravity orchestrator" has measured, fast-growing demand, and it is where "Neon plans, Helium
executes" actually ships as a product feature.

### Corrections to the topic suggestion

- It presented Neon-plans/Helium-executes as a pattern to build. Antigravity already ships it as
  **Orchestrator**. The API version is a second route (`previous_interaction_id`).
- It said no practitioner guide exists. Era of Minds and TorchTree cover setup, plans and thinking
  levels well. The open space is quota evidence, conflicting benchmarks and hands-on numbers.
- "Cuts coding costs by up to 30%" is Google's internal figure at **medium** thinking. Independent
  terminal scores drop about 19 points from high to medium (below).
- It compared against Sonnet 5.5. Use Sonnet 5.6, which is newer at the same price.

### Search demand

- Volumes are in `docs/seo/keywords.md`. Planner's window ends November 2026, before the December 18
  launch, so "gemini helium" (100-1K) is understated and its long-tail terms have no data.
- Google autocomplete (US) completes: gemini helium vs hydrogen / neon / sonnet 5.6 / opus 5.5,
  gemini helium pricing / benchmarks / reddit, is gemini helium better than neon; antigravity
  orchestrator model / mode / reddit / settings / vs swarm / vs neon; antigravity subagents model.
- [Hacker News launch thread](https://news.ycombinator.com/item?id=50953587): 829 points, 674
  comments on 2026-12-26. One commenter calls the Hydrogen+Neon Orchestrator pairing "an amazing
  cost-benefit"; another asks when Helium Medium makes sense over Neon Low.
- **First-party Bing demand: none.** 25 queries in 120 days, none on Helium or Antigravity. Nearest:
  "does claude model support temperate which is absence in gemini 3.5" (position 2). No relevant
  page-2 query.

### Competition

| Who | Date | Depth | Hands-on? | Gap |
|---|---|---|---|---|
| [Era of Minds](https://eraofminds.com/blog/gemini-helium-antigravity/) | Dec 19 | ~2,100 words | None stated for Helium | Strongest rival. Says Helium stretches quota, with no measurement |
| [TorchTree](https://torchtree.com/en/post/gemini-4-antigravity-model-guide/) | Dec 21 | ~2,400 words | No, says figures were not measured in Antigravity | Covers all models; cites both evaluators |
| [Viktor Kondas, DEV](https://dev.to/kondasviktor/gemini-helium-is-hydrogens-successor-heres-what-changes-in-antigravity-48f) | Dec 20 | ~3,000 words | No, says so | Vendor benchmarks only |
| [Folkbench, DEV](https://dev.to/folkbench/gemini-helium-vs-hydrogen-on-terminal-bench-41-h58) | Dec 20 | ~1,500 words | Analysis of published data | Benchmarks only, no setup |
| apidog, anakin.ai, codingpass.ai, freakyjolly, kingy.ai, agentspulse | Dec | 1,400-3,400 words | No first-person test language found | Orchestrator appears once across all six |

Word counts include navigation. **Competition: high for "gemini helium", low to medium for
"antigravity orchestrator", low for quota evidence and measured token use.**

### AI citation potential: medium-high

Google's docs will be cited for setup. We can be cited for "does Orchestrator save quota", "which
thinking level should Helium use for coding" and "is Helium cheaper than Sonnet 5.6 per solved task".

### Verified facts the post can carry

1. **Model:** `gemini-helium`, GA December 18, 2026. $1.50 / $7.50 per MTok, cached input $0.075.
   Batch and Flex are half price. A free API tier exists, but Google uses that data to improve products.
2. **Context:** 1M in the API, **up to 512K in Antigravity**.
3. **Thinking levels:** five in the API (`minimal`, `low`, `medium`, `high` default, `xhigh`), four in
   Antigravity (no `minimal`). CLI slugs: `gemini-helium-low`, `-medium`, `-high`, `-xhigh`.
4. **Plans:** Helium is on every Antigravity plan and is the default on Free, Plus and standard Pro
   trials. Orchestrator needs paid Pro, Ultra, or an eligible business plan.
5. **Default executor is now Helium**, with Hydrogen as the fallback, per the docs on 2026-12-26.
   Pages dated Dec 19-21 say Hydrogen. Tell readers to check their own `/model` screen.
6. **Orchestrator roles:** planner is Neon (default), Carbon or Claude Opus 5.5; executor is Helium,
   Hydrogen, Neon or Claude Sonnet 5.5. Control returns to the planner if verification fails twice.
7. **CLI:** `/model`, highlight Orchestrator, Tab between roles, Enter. Headless:
   `agy -p "..." --model gemini-pro-orchestrator`. `--effort` and `/effort` do not apply to it.
8. **Orchestrator is one agent.** Parallel work is subagents or `/swarm`. Swarm is in preview, on all
   plans, and Google warns it uses quota much faster. Workers use the conversation's model unless told
   otherwise.
9. **Custom subagents cannot name Helium.** The `model` field takes `inherit`, `flash` or `pro`. The
   docs page does not say what `flash` resolves to. Verify in a run or say it is undocumented.
10. **Known hang:** a misspelled tool name in a subagent's `tools` list can hang the subagent (docs).
11. **API pairing:** plan with `gemini-4-neon` or `gemini-4-carbon`, then call `gemini-helium` with
    `previous_interaction_id`.
12. **API migration errors:** explicit caching is unsupported; `top_k` returns 400 in the Interactions
    API; in-range `temperature` and `top_p` are ignored. Implicit caching starts at 4,096 tokens.
13. **CLI with an API key:** set `"modelProvider": "gemini"` in `~/.gemini/antigravity-cli/settings.json`
    and export `GEMINI_API_KEY`. The key alone does nothing.

### The quota question (the post's best hook)

One [forum user](https://discuss.ai.google.dev/t/potential-quota-consumption-bug-orchestrator-neon-medium-helium-medium-consumes-significantly-more-quota-than-standalone-neon-medium/217263)
logged weekly quota on December 23:

| Setup | Conversations | Visible context tokens | Weekly quota used | Tokens per 1% |
|---|---|---|---|---|
| Neon Medium + Helium Medium | 8 | 1,529,400 | 30 points | ~50,980 |
| Neon Medium alone | 12 | 2,064,800 | 31 points | ~66,606 |

That is the opposite of the claim that Orchestrator stretches quota. It is one user, different tasks,
and visible context is not billed tokens. No Google reply was on the page. Present it as an open
question, never as proof.

### Benchmarks

Terminal-Bench 4.1. Evaluators disagree on Helium against Hydrogen:

| Source | Helium | Hydrogen |
|---|---|---|
| Google model card | 60.0% | 59.7% |
| Artificial Analysis, high/high (via Folkbench and TorchTree) | 58.1% | 56.1% |
| Vals AI (read directly) | 46.97% | 53.53% |

Helium by thinking level. Index and time come from Artificial Analysis directly; cost and
Terminal-Bench are via Folkbench, so confirm them at the source before publishing:

| Level | AA Index | Cost per index task | Minutes per task | Terminal-Bench 4.1 |
|---|---|---|---|---|
| minimal | 21 | $0.15 | 0.9 | 7.1% |
| low | 25 | $0.21 | 1.2 | 9.6% |
| medium | 40 | $0.91 | 3.3 | 39.4% |
| high | 50 | $2.28 | 7.4 | 58.1% |
| xhigh | 55 | $3.80 | 12.1 | 61.6% |

Reading: use high as the executor default. Medium is where Google's cost saving sits, and it gives up
about 19 points on terminal work.

Hallucination (AA-Omniscience): 18% at xhigh, against 8% for Hydrogen. Reported as 30% at low and 59%
at minimal. This is the share of questions *not answered correctly* where the model gave a wrong answer
instead of abstaining. It is not "18% of answers are wrong".

### Cost per solved task (Vals Terminal-Bench 4.1, cost / pass rate, our arithmetic)

| Model | Pass rate | Cost per test | Duration | Cost per pass |
|---|---|---|---|---|
| GPT-6.2 Sol | 58.08% | $1.13 | 23m21s | $1.95 |
| **Gemini Helium** | 46.97% | $1.27 | **8m12s** | **$2.70** |
| Claude Sonnet 5.6 | 62.63% | $1.85 | 29m39s | $2.95 |
| GPT-6.1 Terra | 51.01% | $2.16 | 33m53s | $4.23 |
| Gemini 4 Hydrogen | 53.53% | $7.56 | 30m40s | $14.12 |

Helium's clear win is speed. Per pass it is only about 8% cheaper than Sonnet 5.6, which solves more.

### List-price session (our arithmetic)

100K tokens of new input, 2M cached, 40K output. Same session as the Ergo post.

| Model | New input or cache write / cached / output per MTok | Session |
|---|---|---|
| Haiku 5.5 (prompts up to 100K) | $0.125 / $0.01 / $0.50 | $0.05 |
| Haiku 5.5 (over 100K) | $0.625 / $0.05 / $2.50 | $0.26 |
| GPT-6.1 Terra (short context) | $1.25 / $0.05 / $5 | $0.43 |
| **Gemini Helium** | $1.50 / $0.075 / $7.50 | **$0.60** |
| Sonnet 5.6 | $2.50 / $0.10 / $10 | $0.85 |

Caveats that must appear: equal token counts will not hold, and Gemini's implicit cache is not
guaranteed to hit. API prices do not measure Antigravity plan quota.

### Honesty constraint for the writer

**Avinash has not run Helium for this post.** No "I tested" unless the run below happens.
`agy` 1.5.32 is installed on his machine. Headless `--output-format json` returns input, output,
thinking and cache-read token counts, so the test is cheap to record.

Recommended before writing:
1. Repeat the Argon post's semver `compare(a, b)` task and its 13-case pytest suite on Helium at
   medium, high and xhigh, twice each. That gives a direct comparison with published numbers.
2. Run one real multi-file task from this repo three ways: Helium high, Neon medium, and Orchestrator.
   Same starting commit. Record tokens, time, test result and `/usage` before and after.
3. Note what executor `/model` shows by default, and what a `model: flash` subagent resolves to.

Step 2 needs a plan with Orchestrator. Without it, run step 1 only and frame quota as open.

---

## Phase 2 - Keyword strategy

- **Primary:** antigravity orchestrator (100-1K, +9,900% over three months, Low)
- **Secondary:** gemini helium, antigravity subagents, antigravity swarm, gemini thinking level,
  antigravity quota
- **Long-tail:** antigravity orchestrator vs swarm; antigravity orchestrator vs neon; antigravity
  orchestrator settings; gemini helium vs hydrogen; gemini helium vs neon; gemini helium vs sonnet
  5.6; is gemini helium better than neon; antigravity subagents model

### FAQ candidates (none from Bing; A = Google autocomplete, G = gap in competitor pages)

1. What is Antigravity Orchestrator? (A)
2. What is the difference between Orchestrator and Swarm? (A)
3. Is Gemini Helium better than Neon? (A)
4. Is Gemini Helium or Hydrogen better? (A) Evaluators disagree.
5. Does Orchestrator use less quota than Neon alone? (G)
6. Which thinking level should I use for Gemini Helium? (G)
7. Is Gemini Helium free? (G) Yes in Antigravity with a weekly limit, and on the API free tier.
8. Is Gemini Helium cheaper than Claude Sonnet 5.6? (A, from "vs sonnet 5.6")
9. Why does Antigravity show a 512K context window for Helium? (G)
10. Can I use Claude as the Orchestrator planner? (G) Yes, Opus 5.5.

---

## Phase 3 - Content brief

### Article metadata

- **metadata.title (43 chars, renders 60):** `Antigravity Orchestrator With Gemini Helium`
- **OG / Twitter / H1 / headline (62 chars):** `Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits`
- **Slug:** `gemini-helium-agentic-coding-guide`
- **Meta description (148 chars):** `Set up Gemini Helium as the Antigravity Orchestrator executor, pick a thinking level, and see independent benchmarks, API costs and the quota catch.`
- **Target word count:** 2,300-2,700
- **Read time:** ~10 min
- **Category:** AI Development
- **Lucide icon:** `Workflow` (fallback `Network`)
- **Schemas:** TechArticle, BreadcrumbList, FAQPage, HowTo (Orchestrator setup)

### Opening (direct answer, 40-60 words)

Antigravity Orchestrator pairs a planner model with a faster executor in one conversation. Gemini Neon
plans, and Gemini Helium edits files and runs tests. Pick it from `/model` on a paid Pro or Ultra plan
and leave Helium on high. Don't assume it saves quota: the one public measurement I found points the
other way.

TL;DR bullets: who gets Orchestrator; keep Helium on high; fast, but behind Sonnet 5.6 on independent
terminal tests; quota savings unproven.

### Outline

**H2: What is Antigravity Orchestrator?**
- Planner and executor roles, handback after two failed checks, one agent per conversation.
- Table of supported models per role. Source: https://antigravity.google/docs/models

**H2: How to set up Gemini Helium in Orchestrator**
- Numbered HowTo for the App and the CLI, plus the headless command.
- Check the executor row, because the documented default changed within days of launch.

**H2: Orchestrator vs Swarm vs subagents: which should you use?**
- Table: agents, parallelism, plan, quota behaviour, best fit.
- Custom subagents take `flash` or `pro`, not a model ID. The misspelled-tool hang.
- Source: https://antigravity.google/docs/subagents

**H2: Which thinking level should Gemini Helium use?**
- Level table. High as default, xhigh for hard problems, medium for low-risk edits.
- Google's 20-30% saving is a medium-level figure.

**H2: Does Orchestrator actually save quota?**
- Forum table, its limits, and how to measure your own with `/usage`. Own run here if done.

**H2: Is Gemini Helium good at coding?**
- Three-source Terminal-Bench table and why they differ (step limits, regrading; see Folkbench).
- Hallucination rate, with the denominator explained.

**H2: What does Gemini Helium cost compared with Claude and GPT?**
- Cost-per-pass table first, then the list-price session. State that GPT-6.2 Sol wins per pass.

**H2: How to pair Neon and Helium through the API**
- Google's `previous_interaction_id` example, shortened. Migration errors in a small table.

**H2: When I'd use Helium, and when I wouldn't**
- Fit: scoped edits, tests, lookups, long documents. Poor fit: ambiguous design, long terminal work.

**H2: FAQ** - 6-8 from the list, 40-60 words each.

### Unique angle

- Treats "Orchestrator stretches quota" as a claim to check. No rival page I read does.
- Shows Google, Artificial Analysis and Vals side by side, then prices each solved task.
- With the hands-on run: a comparison of all three setups on one commit, plus results that line up
  with the Argon post's published test.

### Internal linking

- `/blog/gemini-4-argon-agentic-coding-guide` (thinking-level test, LiteLLM route into Claude Code).
  Google's [deprecations page](https://aistudio.google.com/docs/deprecations) says `gemini-4-argon`
  requests have routed to `gemini-4-carbon`, at Carbon rates, since December 15, 2026. Update that post
  before linking to it.
- `/blog/gemini-cli-to-antigravity-cli-guide` (CLI install)
- `/blog/gemini-decisions-api-agent-routing-guide` (routing between models)
- `/blog/claude-code-fable-5-model-routing`, `/blog/claude-code-dynamic-workflows-guide` (Claude equivalents)
- `/blog/claude-code-cost-tracking` (cost section)
- Future: "Planner and executor models compared: Antigravity, Claude Code, Codex" as a cluster hub.

### Recheck on publish day

Default executor in the Antigravity docs; Helium, Claude and OpenAI prices; Vals and Artificial
Analysis rows; any Google reply on the quota thread.

---

## Ready to Write?
Run: /write-blogpost gemini-helium-agentic-coding-guide
