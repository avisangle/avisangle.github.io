# Hacker News Submission - Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits

**Post date:** Day 1
**Best time:** 2:00 PM IST (morning PST window)

---

**Title:** Amazon Ergo in Claude Code: setup, cache-dependent costs, and limits

**URL:** https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide

---

**First Comment:**

Author here. I wrote this after noticing that AWS's guide for running Ergo behind Claude Code installs LiteLLM unpinned, nine months after two LiteLLM releases shipped credential-stealing malware.

LiteLLM's source also shows it strips Claude Code's cache markers on that route, so my example session costs $0.31 or $2.25 depending on Bedrock's best-effort cache. I haven't run Ergo; this comes from docs, source and list prices. If you have real cache hit rates from Bedrock, I'd like to add them.
