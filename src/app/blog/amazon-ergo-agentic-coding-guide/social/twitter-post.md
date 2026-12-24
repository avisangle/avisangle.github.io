# Twitter/X Long-form Post - Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits

**Post date:** Day 0 (Publish day)
**Best time:** 6:30 PM IST
**Format:** Single long-form tweet (Basic tier, up to 25,000 chars)
**Post via:** `python scripts/post_to_twitter.py amazon-ergo-agentic-coding-guide --dry-run`

Everything below the `---BODY---` marker is the actual tweet content.

---BODY---
The same Claude Code session on Amazon Ergo can cost $0.31 or $2.25. The difference is a cache you don't control.

Ergo is Amazon's open-weight coding model. It lists at $1 in / $3 out per million tokens, and AWS documents how to run it inside Claude Code through a LiteLLM proxy.

I haven't run Ergo yet. I read the AWS docs, the license and LiteLLM's source, and did the math.

THE CACHE PROBLEM

Claude Code marks what to cache with cache_control tags. On AWS's documented route, LiteLLM strips them. You're left with Bedrock's implicit cache, which AWS calls "best effort."

THE COST

100K tokens written to cache, 2M repeat reads, 40K output, at list prices:
- Haiku 5.5: $0.05 to $0.26
- Ergo, every read cached: $0.31
- Sonnet 5.6: $0.85
- Opus 5.6: $1.70
- Ergo, nothing cached: $2.25

Ergo needs about a 72% hit rate to beat Sonnet 5.6 here. Check cached tokens in your usage data after the first session.

THE PROXY PROBLEM

AWS's command installs litellm[proxy] with no version. In March, LiteLLM 1.82.7 and 1.82.8 shipped credential-stealing malware on PyPI. This proxy holds your AWS key.

Pin it, and freeze the dependencies too:
uv tool run --exclude-newer 2026-12-24 --from 'litellm[proxy]==1.115.0' litellm --config litellm.yaml --host 127.0.0.1 --port 4000

THE BENCHMARKS

Amazon's own launch table:
- DeepSWE: Ergo 74.2, Opus 5.5 71.3
- Terminal-Bench 4.0: Ergo 46.2, Opus 5.5 65.2
- FrontierSWE v2: Ergo 31.5, Opus 5.5 62.3

DeepSWE is the only coding row where Ergo beats Opus 5.5.

WHERE I'D TRY IT

Scoped fixes with a test to prove them, and bulk edits. I'd keep long tasks and shell-heavy debugging on a stronger model.

One more thing: Anthropic doesn't support routing Claude Code to non-Claude models, so an update can break this.

Full setup for Bedrock and OpenRouter, with the IAM policy and an error table:
https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide

Follow @avi_sangle for more on AI coding tools and what they cost.
