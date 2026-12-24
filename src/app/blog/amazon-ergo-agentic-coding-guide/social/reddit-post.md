# Reddit Posts - Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits

**Post date:** Day 1
**Best time:** 2:00 PM IST
**Post via:** `python scripts/post_to_reddit.py amazon-ergo-agentic-coding-guide --dry-run`

Each post is separated by a `---POST---` line. Each block must include
`SUBREDDIT:` and `TITLE:` lines followed by `---BODY---` and then the body.

Flair note: `list_reddit_flairs.py` returned a 401 on 2026-12-24 for every sub, so the flairs
below are names, not looked-up IDs. "Claude Code" has worked on r/ClaudeAI before. "Discussion"
is the registry default for r/LLMDevs. Fix the Reddit credentials before posting.

---POST---
SUBREDDIT: ClaudeAI
TITLE: Before you run Amazon Ergo in Claude Code: AWS's proxy command is unpinned, and your cache markers get dropped
FLAIR: Claude Code
---BODY---
AWS has a documented way to run Amazon Ergo behind Claude Code, using a local LiteLLM proxy. I haven't run Ergo myself. I went through the docs and LiteLLM's source, and two things are worth knowing before you copy the commands.

**1. The proxy install has no version.** AWS's command is `uv tool run --from 'litellm[proxy]' ...`, so you get whatever is newest on PyPI, in a process that holds your Bedrock key. LiteLLM 1.82.7 and 1.82.8 contained credential-stealing malware in March (GHSA-5mg7-485q-xm76). A pinned version that also freezes the dependencies:

```bash
uv tool run --exclude-newer 2026-12-24 --from 'litellm[proxy]==1.115.0' litellm \
  --config ~/ergo-claude-code/litellm.yaml --host 127.0.0.1 --port 4000
```

OSV listed no known advisories for 1.115.0 on December 24. Check again before you use it.

**2. Claude Code's cache markers don't reach Ergo.** LiteLLM strips `cache_control` on the `openai/` route AWS uses, so you depend on Bedrock's implicit cache, which AWS describes as best effort. For 100K tokens written, 2M repeat reads and 40K output at list prices:

| Model | Cost |
|---|---|
| Haiku 5.5 | $0.05-$0.26 |
| Ergo, all reads cached | $0.31 |
| Sonnet 5.6 | $0.85 |
| Opus 5.6 | $1.70 |
| Ergo, no reads cached | $2.25 |

**Two launcher details:**

- Since Claude Code 2.1.251, `CLAUDE_CODE_SUBAGENT_MODEL` doesn't override a `model` set in a subagent's own file. Add `CLAUDE_CODE_SUBAGENT_MODEL_FORCE=1` (2.1.257 or later), or that subagent asks the proxy for a model it doesn't have.
- An `env` block in `~/.claude/settings.json` overrides your launcher script. `--setting-sources project,local` avoids that, but it skips your user permission rules too.

**Is it worth it?** On Amazon's own numbers, Ergo beats Opus 5.5 on DeepSWE (74.2 vs 71.3) and loses every other coding row, including Terminal-Bench 4.0 (46.2 vs 65.2). Anthropic also says it doesn't support routing Claude Code to non-Claude models. If you only want cheap subagents, Haiku 5.5 costs less and needs no proxy.

Happy to answer questions. If you've run Ergo on Bedrock, I'd really like to know what cache hit rate you saw.

Full write-up with the IAM policy, launcher and OpenRouter setup: https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide

---POST---
SUBREDDIT: LLMDevs
TITLE: Amazon Ergo's price depends on cache hit rate more than its $1/$3 list price: break-even math against Sonnet 5.6 and Opus 5.6
FLAIR: Discussion
---BODY---
Amazon Ergo lists at $1 input, $3 output and $0.03 cache read per million tokens on Bedrock's global profile. For agent loops the output price barely matters, because the whole conversation is resent on every turn. I worked out where it stops being cheap. This is arithmetic on list prices, not a benchmark run.

**Session:** 100K tokens written to cache, 2M repeat input tokens, 40K output.

| Share of repeat reads cached | Ergo cost |
|---|---|
| 100% | $0.31 |
| 50% | $1.28 |
| 0% | $2.25 |

With their caches working normally, Sonnet 5.6 comes to $0.85 and Opus 5.6 to $1.70. **Ergo needs about a 72% hit rate to beat Sonnet and about 28% to beat Opus.** Haiku 5.5 is cheaper than Ergo even at 100%.

**Why the hit rate is uncertain:** Ergo supports explicit caching on Bedrock, but if an Anthropic-format client goes through LiteLLM's `openai/` provider, LiteLLM strips the `cache_control` fields. Its source says unknown fields would cause a 400 on hosts that can't read them. That leaves implicit caching, and AWS says an identical prompt doesn't guarantee a hit.

**What the math leaves out:**

- It assumes every model uses the same number of tokens. Puter's test found Ergo used about twice Kimi K3.1 Pro's output tokens on its hardest prompt, and was still 47% cheaper overall.
- Reasoning effort is fixed. `low` to `max` are accepted and behave the same, and `none` returns a 400.
- Each request reserves its full output limit against your quota, so a high `max_tokens` with parallel agents can bring on 429s. Set it under 8,192 and you risk empty answers.

**Cost per solved task:** Amazon reports $1.41 per task at a 65.4% pass rate on its internal AI SWE test, and $1.58 at 58.6% for Kimi K3.1 Pro. That's roughly $2.16 against $2.70 per solved task. It's vendor data, and there's no matching figure for Claude or GPT.

Happy to answer questions, or to be corrected on the caching path if someone has usage logs from a real run.

Full write-up with sources, benchmarks and the proxy setup: https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide
