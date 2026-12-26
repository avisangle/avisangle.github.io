# Dev.to + Hashnode Cross-post - Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits

**Post date:** Day 14-21 (2027-01-09 to 2027-01-16). Lag the cross-post 2-3 weeks behind the
origin so dev.to does not outrank the canonical page. Recheck prices and the default executor first.
**Best time:** 3:00 PM IST
**Post via:**
- Dev.to: `python scripts/post_to_devto.py gemini-helium-agentic-coding-guide --dry-run`
- Hashnode: `python scripts/post_to_hashnode.py gemini-helium-agentic-coding-guide --dry-run`
  (Hashnode publishes LIVE even with PUBLISHED: false)

Everything below the `---BODY---` marker is the article body. Header fields above
are parsed by both posting scripts.

TITLE: Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits
DESCRIPTION: Set up Gemini Helium as the Antigravity Orchestrator executor, pick a thinking level, and see independent benchmarks, API costs and the quota catch.
TAGS: gemini, ai, devtools, llm
CANONICAL_URL: https://avinashsangle.com/blog/gemini-helium-agentic-coding-guide
COVER_IMAGE: https://avinashsangle.com/og-gemini-helium-agentic-coding-guide.png
PUBLISHED: false

---BODY---
> This article was originally published on [avinashsangle.com](https://avinashsangle.com/blog/gemini-helium-agentic-coding-guide).

Antigravity Orchestrator pairs a planner model with a faster executor in one conversation. Gemini Neon plans, then Gemini Helium edits the files and runs the tests. Select it with `/model` on a paid Pro or Ultra plan and leave Helium on high. Don't count on it saving quota until you've measured your own usage.

## TL;DR

- Helium is on every Antigravity plan. Orchestrator needs paid Pro, Ultra or an eligible business plan.
- Keep Helium on high. Google's 20-30% saving is a medium-level figure, and medium scores about 19 points lower on terminal tasks.
- Helium's clear advantage is speed. Per solved task on Vals AI's Terminal-Bench 4.1 table, it's only about 8% cheaper than Sonnet 5.6.
- In my eight small runs, one function at xhigh used 17 times the output tokens of low and passed the same tests.

## What is Antigravity Orchestrator?

Orchestrator is an entry in Antigravity's model picker that runs two models as one agent. The planner reads the codebase without changing anything and writes a plan. The executor does the searching, editing, building and testing. If verification fails twice, an interface behaves unexpectedly or a design decision is unsettled, control goes back to the planner, according to [Google's model docs](https://antigravity.google/docs/models).

| Role | Default | Alternatives |
|---|---|---|
| Planner | Gemini Neon | Gemini Carbon, Claude Opus 5.5, Gemini Argon (Enterprise only) |
| Executor | Gemini Helium | Gemini Hydrogen (fallback), Gemini Neon, Claude Sonnet 5.5 |

Helium launched on December 18, 2026. Several guides from launch week name Hydrogen as the default executor. The docs I read on December 26 say Helium, with Hydrogen used where Helium isn't available for your plan, region or client version. Trust your own `/model` screen over any article, this one included.

If you set both roles to the same model at the same effort, there's no handoff at all. Also expect a smaller window than the API advertises: Helium has 1M tokens of context in the Gemini API and up to 512K inside Antigravity.

## How to set up Gemini Helium in Orchestrator

Check your account first, because Orchestrator isn't on the Free or Plus plans and standard Pro trials don't get it either. My account doesn't have it. This is what that looks like in the CLI:

```bash
$ agy models
gemini-helium-high        Gemini Helium (High)
gemini-helium-xhigh       Gemini Helium (XHigh)
gemini-helium-medium      Gemini Helium (Medium)
gemini-helium-low         Gemini Helium (Low)
gemini-4-hydrogen-high    Gemini Hydrogen (High)
...

$ agy -p "Reply with the word ready." --model gemini-pro-orchestrator
error: invalid model selection (--model "gemini-pro-orchestrator" --effort ""):
model gemini-pro-orchestrator is not recognized as a known model or custom model in settings
```

The failed command used no tokens. If `agy models` does list an Orchestrator entry, set it up like this:

1. Start `agy`, run `/model` and highlight the Orchestrator row.
2. Press Tab to move between planner, executor and their effort settings. Left and right arrows change the selected one.
3. Set the executor to Gemini Helium at high, and the planner to Neon.
4. Press Enter. The choice persists across sessions.

In the desktop app, the same defaults live under Settings > Models > Orchestrator Settings. For scripts, pass the model ID:

```bash
agy -p "Add input validation to the signup form and run the tests." \
  --model gemini-pro-orchestrator-neon
```

Two details to know before you script it. `--effort` and `/effort` don't apply to Orchestrator, since each role has its own level. The IDs are also easy to mix up: Google's headless docs list `gemini-pro-orchestrator` as the Carbon preset and `gemini-pro-orchestrator-neon` as the Neon one. Copy the exact ID from `agy models`. If you're still on the older tool, my [Gemini CLI to Antigravity CLI guide](https://avinashsangle.com/blog/gemini-cli-to-antigravity-cli-guide) covers the move.

## Antigravity Orchestrator vs Swarm vs subagents

Use Orchestrator when one task needs careful thought and then a lot of typing. Use Swarm when the work splits into independent pieces. Subagents suit a side job, like a codebase search, whose details you don't want filling up the main conversation.

|  | Orchestrator | Swarm | Subagents |
|---|---|---|---|
| Agents | One, switching models | Several, in parallel | One helper per delegated job |
| Models | Planner and executor you choose | Same as the conversation unless you say otherwise | inherit, flash or pro |
| Plans | Paid Pro, Ultra, business | All plans, in preview | No plan limit listed in the docs |
| Quota | Claimed to use less than the planner alone | Much faster than one conversation, says Google | Adds each helper's own context |

You can't pin a custom subagent to Helium by name. The `model` field in `.agents/agents/<name>.md` takes a tier, and [the subagent docs](https://antigravity.google/docs/subagents) don't say which model `flash` resolves to. They do list a known bug: a misspelled tool name in `tools` can make the subagent hang. If a custom agent never returns, check that list first.

Swarm workers are separate agents with their own usage, which is why [Google's Swarm page](https://antigravity.google/docs/swarm) carries a quota warning. Claude Code users will recognise the split. I covered its version in [the dynamic workflows guide](https://avinashsangle.com/blog/claude-code-dynamic-workflows-guide).

## Which thinking level should Gemini Helium use?

Use high for executor work. It's the default, and the level below it gives up a lot. The figures here are Artificial Analysis results; I read the index and time on [its model page](https://artificialanalysis.ai/models/gemini-helium) and took cost and Terminal-Bench from [Folkbench's write-up](https://dev.to/folkbench/gemini-helium-vs-hydrogen-on-terminal-bench-41-h58).

| Level | AA Index | Cost per index task | Minutes per task | Terminal-Bench 4.1 |
|---|---|---|---|---|
| minimal (API only) | 21 | $0.15 | 0.9 | 7.1% |
| low | 25 | $0.21 | 1.2 | 9.6% |
| medium | 40 | $0.91 | 3.3 | 39.4% |
| high | 50 | $2.28 | 7.4 | 58.1% |
| xhigh | 55 | $3.80 | 12.1 | 61.6% |

Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) advertises 20-30% lower cost, and that estimate is for medium. The same level drops 18.7 points on terminal tasks. A cheaper attempt that fails still has to be redone.

I ran a small test of my own through `agy -p`: write a SemVer 2.0.0 `compare(a, b)` function, checked against 13 cases. Eight runs, no tools, and costs worked out from token counts at API list prices.

| Model and level | Runs | Passed | Output tokens | Seconds | API-price cost |
|---|---|---|---|---|---|
| Helium low | 1 | 13/13 | 1,048 | 7 | $0.030 |
| Helium medium | 2 | 13/13 both | 2,482 and 2,745 | 13 and 14 | $0.041 and $0.043 |
| Helium high | 2 | 13/13 both | 6,166 and 8,017 | 30 and 36 | $0.068 and $0.082 |
| Helium xhigh | 1 | 13/13 | 18,035 | 64 | $0.157 |
| Hydrogen high | 2 | 13/13 both | 6,484 and 6,283 | 26 and 24 | $0.072 and $0.070 |

Every run passed, so this task is too easy to rank quality. It does show what overthinking costs: xhigh produced 17 times the output tokens of low for the same result. At high, Helium was no cheaper or faster than Hydrogen here. If a task is small and a test will catch mistakes, turn the level down. I saw the same pattern when I ran this task on [Gemini 4 Argon](https://avinashsangle.com/blog/gemini-4-argon-agentic-coding-guide) in October, a model Google has since retired from the API.

## Does Orchestrator save Antigravity quota?

I haven't found independent evidence that it does. Google's docs say Orchestrator uses fewer tokens than running the planner alone. On December 23, a developer posted [a log on Google's AI developer forum](https://discuss.ai.google.dev/t/potential-quota-consumption-bug-orchestrator-neon-medium-helium-medium-consumes-significantly-more-quota-than-standalone-neon-medium/217263) that points the other way.

| Setup | Conversations | Visible context tokens | Weekly quota used | Tokens per 1% of quota |
|---|---|---|---|---|
| Neon medium + Helium medium | 8 | 1,529,400 | 30 points | about 50,980 |
| Neon medium alone | 12 | 2,064,800 | 31 points | about 66,606 |

That's about 31% more visible context per point of quota without Orchestrator. Treat it as a reason to check, since it's one person, the tasks differed, and visible context isn't the same as tokens processed. The author says as much. The thread had no reply from Google when I read it on December 26.

You can measure your own. [Headless mode](https://antigravity.google/docs/cli/headless) returns token counts as JSON, and `agy usage` prints the remaining quota.

```bash
agy usage
agy -p "$(cat task.txt)" --model gemini-helium-high --output-format json \
  | jq '{status, duration_seconds, usage}'
agy usage
```

```json
{
  "status": "SUCCESS",
  "duration_seconds": 30.3,
  "usage": {
    "input_tokens": 14631,
    "output_tokens": 6166,
    "thinking_tokens": 5563,
    "cache_read_tokens": 0,
    "total_tokens": 20797
  }
}
```

Run the same task from the same commit with Neon alone, then with Orchestrator. Do it several times, because the percentage is rounded. My eight little runs took the weekly meter from 100% to 78% on an account with only a weekly limit, and the single xhigh run took 6 of those points. Each Helium run also carried roughly 14,600 input tokens, nearly all of it Antigravity's own context, since my prompt was one paragraph. Many tiny sessions are a poor way to spend quota.

Limits differ by plan. Free and Plus have a weekly limit, while paid Pro and Ultra refresh every five hours up to a weekly cap, per [the plans page](https://antigravity.google/docs/plans).

## Is Gemini Helium good at coding?

It's good enough to execute a clear plan, and it trails the larger models on long terminal work. How it compares with Hydrogen depends on who ran the test. All three rows below are Terminal-Bench 4.1.

| Source | Helium | Hydrogen |
|---|---|---|
| Google model card | 60.0% | 59.7% |
| Artificial Analysis, both at high | 58.1% | 56.1% |
| Vals AI | 46.97% | 53.53% |

Folkbench looked into the gap and found different rules: Artificial Analysis stops an agent at 500 steps, while Vals describes an eight-hour limit for some of its runs. Neither fact settles it. On [Vals' table](https://www.vals.ai/benchmarks/terminal-bench-4-1), Sonnet 5.6 reaches 62.63% and Neon 63.64%, both well clear of Helium.

Helium also guesses more. Artificial Analysis puts its hallucination rate at 18% on xhigh, against 8% for Hydrogen. Read that number carefully: it covers the questions a model failed to answer correctly, and counts how often it gave a wrong answer instead of admitting it didn't know. For an executor, that means a confident wrong claim about an API is a real risk. Make it run the tests.

So I'd hand Helium scoped edits, test writing, lookups and reading long files. I'd keep ambiguous design work and long debugging sessions on Neon, Carbon or a Claude model.

## What does Gemini Helium cost compared with Claude and GPT?

Helium costs $1.50 per million input tokens, $7.50 per million output and $0.075 per million cached input on [the Gemini API](https://aistudio.google.com/docs/models/gemini-helium). Price per token hides failed attempts, though. Dividing Vals' cost per test by its pass rate gives a rough cost per solved task:

| Model | Pass rate | Cost per test | Time per test | Cost per pass |
|---|---|---|---|---|
| GPT-6.2 Sol | 58.08% | $1.13 | 23m 21s | $1.95 |
| Gemini Helium | 46.97% | $1.27 | 8m 12s | $2.70 |
| Claude Sonnet 5.6 | 62.63% | $1.85 | 29m 39s | $2.95 |
| GPT-6.1 Terra | 51.01% | $2.16 | 33m 53s | $4.23 |
| Gemini 4 Hydrogen | 53.53% | $7.56 | 30m 40s | $14.12 |

GPT-6.2 Sol wins on cost per pass. Helium wins on time by a wide margin, finishing in under a third of Sonnet 5.6's time. That matters when you're sitting there waiting, and much less in an overnight job.

For a session priced on tokens alone, take 100K tokens of new input, 2M cached and 40K of output:

| Model | New input / cached / output per MTok | Session |
|---|---|---|
| GPT-6.1 Terra | $1.25 / $0.05 / $5.00 | $0.43 |
| Gemini Helium | $1.50 / $0.075 / $7.50 | $0.60 |
| Claude Sonnet 5.6 | $2.50 / $0.10 / $10.00 | $0.85 |

This is my arithmetic from the [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) and [OpenAI](https://developers.openai.com/api/docs/pricing) price lists on December 26. Terra uses short-context rates, and the Sonnet input price is its cache-write rate. The table assumes every model uses the same number of tokens, which won't hold. Helium's cache is implicit, so a hit isn't guaranteed: all eight of my runs reported zero cached tokens. To track what you spend on the Claude side, see [Claude Code cost tracking](https://avinashsangle.com/blog/claude-code-cost-tracking).

## How to pair a planner with Helium through the API

You can build the same two-step pattern without Antigravity. Plan with Neon or Carbon, then pass that interaction's ID to a Helium call so it inherits the conversation. This is adapted from Google's [model selection guide](https://aistudio.google.com/docs/choosing-a-model); I haven't run it.

```python
from google import genai

client = genai.Client()

plan = client.interactions.create(
    model="gemini-4-neon",
    input="Find the race conditions in this lock module and outline a safe fix: ...",
)

result = client.interactions.create(
    model="gemini-helium",
    previous_interaction_id=plan.id,
    input="Implement the fix you proposed and write the pytest suite.",
)
print(result.output_text)
```

You don't get Orchestrator's automatic return to the planner. Your code has to decide when a failed test goes back to Neon. If you're moving existing Gemini code over, these are the changes [Google documents](https://aistudio.google.com/docs/whats-new-gemini-helium):

| If you use | What happens on Helium | Do this |
|---|---|---|
| Explicit caching | Not supported | Rely on implicit caching, which needs prompts of 4,096+ tokens |
| top_k | 400 error in the Interactions API | Remove it |
| temperature or top_p | Ignored when in range, 400 when out of range | Remove them and steer with the prompt |
| No thinking_level | Runs at high | Set the level per task |

For choosing a model per request in code, I wrote about [routing with the Gemini Decisions API](https://avinashsangle.com/blog/gemini-decisions-api-agent-routing-guide).

## Frequently Asked Questions

### What is Antigravity Orchestrator?

Orchestrator is a model option in Google Antigravity that pairs two models in one conversation. A planner, Gemini Neon by default, explores the code and writes the plan. An executor, Gemini Helium by default, edits files and runs tests. Control returns to the planner if verification fails twice or a design decision is still open.

### What is the difference between Antigravity Orchestrator and Swarm?

Orchestrator is one agent that switches between two models, so work happens in sequence. Swarm starts several agents that work in parallel on separate parts of a job. Swarm is in preview on all plans, and Google warns that it uses quota much faster. Orchestrator needs a paid Pro, Ultra or eligible business plan.

### Is Gemini Helium better than Neon?

Not at hard terminal work. Vals AI's Terminal-Bench 4.1 table has Neon solving 63.64% of tasks and Helium 46.97%. Helium is much cheaper and faster in the same table: $1.27 and about 8 minutes per test, against $6.42 and 36 minutes for Neon. That gap is the reason to pair them.

### Is Gemini Helium or Hydrogen better for coding?

The evaluators disagree. On Terminal-Bench 4.1, Google and Artificial Analysis put Helium slightly ahead of Hydrogen, while Vals AI puts Hydrogen ahead by 6.6 points. Both have the same API list price. Vals measured Helium as far cheaper per test, $1.27 against $7.56, so I'd start with Helium and keep Hydrogen as the fallback.

### Which thinking level should I use for Gemini Helium?

Use high, which is also the default. Artificial Analysis figures quoted by Folkbench show Terminal-Bench 4.1 falling from 58.1% at high to 39.4% at medium. Pick medium for small edits that a test will check. Save xhigh for hard problems, because it costs about two thirds more than high for a 3.5 point gain.

### Is Gemini Helium free?

Yes, within limits. Antigravity includes Helium on its Free plan with a weekly quota, and the Gemini API has a free tier for it. Google uses free-tier API data to improve its products, so keep private code off it. Paid API use costs $1.50 per million input tokens and $7.50 per million output tokens.

### Is Gemini Helium cheaper than Claude Sonnet 5.6?

Per token, yes: $1.50 and $7.50 per million against $2.50 for cache writes and $10 for output. Per solved task the gap shrinks. Using Vals AI's Terminal-Bench 4.1 numbers, I get about $2.70 per pass for Helium and $2.95 for Sonnet 5.6, which also solves more tasks, 62.63% against 46.97%.

### Can I use Claude as the Antigravity Orchestrator planner?

Yes. Google's documentation lists Claude Opus 5.5 as a supported planner and Claude Sonnet 5.5 as a supported executor, alongside the Gemini models. Claude models in Antigravity need a paid Pro, Ultra or enterprise plan, and standard Pro trials don't include them. The documented list doesn't include Sonnet 5.6 or Opus 5.6.
