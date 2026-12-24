# LinkedIn Post - Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits

**Post date:** Day 0 (Publish day)
**Best time:** 9:00 AM IST (weekday)
**Post via:** `python scripts/post_to_linkedin.py amazon-ergo-agentic-coding-guide --dry-run`

Everything below the `---BODY---` marker is the actual post content.

---BODY---
AWS published a guide for running its new open-weight model, Amazon Ergo, inside Claude Code. The command it gives you installs a proxy with no version pinned, and that proxy holds your AWS key.

In March, two releases of that same package, LiteLLM, shipped with credential-stealing malware. So I read the AWS docs, the license and LiteLLM's source before recommending the setup to anyone.

What I found:

- Pin the version and freeze its dependencies. The proxy install resolves to 145 packages, so pinning only LiteLLM leaves the rest free to change.
- The $1 / $3 per million token price isn't the number that decides your bill. LiteLLM strips Claude Code's cache markers on this route, which leaves Bedrock's best-effort caching.
- My worked example costs $0.31 on Ergo if every repeat read is cached and $2.25 if none are. Sonnet 5.6 is $0.85 and Opus 5.6 is $1.70 for the same tokens.
- Ergo beats Opus 5.5 on DeepSWE (74.2 vs 71.3). It trails on every other coding benchmark in Amazon's launch table, including Terminal-Bench 4.0 (46.2 vs 65.2).

I haven't run Ergo myself, so treat this as a careful read of the docs plus arithmetic. Anthropic also doesn't support routing Claude Code to non-Claude models, so I wouldn't put a team's daily workflow on it. For a trial on small fixes with good tests, it looks worth an afternoon.

Setup for Bedrock and OpenRouter, the cost math and the license limits:
https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide

If you run a model gateway, do you pin its dependencies or only the gateway itself?

#ClaudeCode #AWS #AmazonBedrock #DevSecOps #AIEngineering
