# LinkedIn Post - Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits

**Post date:** Day 0 (Publish day; if that's a weekend, the next weekday)
**Best time:** 9:00 AM IST (weekday)
**Post via:** `python scripts/post_to_linkedin.py gemini-helium-agentic-coding-guide --dry-run`

Everything below the `---BODY---` marker is the actual post content.

---BODY---
I asked Google's new Gemini Helium model to write one small function at four thinking levels. The highest level used 17 times the output tokens of the lowest. Every version passed the same 13 tests.

Helium matters because it's now the default executor in Antigravity Orchestrator, where a larger model plans and a faster one does the edits. Google's docs say the pairing uses fewer tokens than the planner alone, so I went looking for numbers.

What I found:

- Google's 20-30% cost saving applies at medium thinking. Artificial Analysis has Helium at 39.4% on Terminal-Bench 4.1 at that level, against 58.1% on high.
- Evaluators disagree. Google and Artificial Analysis put Helium slightly ahead of Gemini Hydrogen. Vals AI puts it 6.6 points behind.
- On Vals' data, I work out about $2.70 per solved task for Helium and $2.95 for Claude Sonnet 5.6. Sonnet solves more tasks. Helium finishes in under a third of the time.
- One developer's public log shows the planner alone getting about 31% more visible context per point of quota than the pair. That's the opposite of Google's claim.

That quota log is a single uncontrolled comparison, and my own test was eight runs of an easy task. My plan doesn't include Orchestrator, so the setup steps come from Google's documentation. I'd use Helium for scoped edits with good tests, and keep open-ended design and long debugging on a stronger model.

Setup steps, tables and a way to measure your own usage:
https://avinashsangle.com/blog/gemini-helium-agentic-coding-guide

When you split planning and execution across two models, how do you check that it saves anything?

#AIEngineering #Gemini #GoogleAntigravity #DeveloperTools #LLM
