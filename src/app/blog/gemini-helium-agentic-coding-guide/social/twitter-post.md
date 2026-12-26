# Twitter/X Long-form Post - Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits

**Post date:** Day 0 (Publish day)
**Best time:** 6:30 PM IST
**Format:** Single long-form tweet (Basic tier, up to 25,000 chars)
**Post via:** `python scripts/post_to_twitter.py gemini-helium-agentic-coding-guide --dry-run`

Everything below the `---BODY---` marker is the actual tweet content.

---BODY---
Gemini Helium wrote the same function at two thinking levels. One used 1,048 output tokens, the other 18,035. Both passed all 13 tests.

Helium is Google's new coding model and the default executor in Antigravity Orchestrator: Neon plans, Helium edits the files and runs the tests.

WHAT I RAN

A SemVer compare() function through the Antigravity CLI, graded by 13 cases. Eight runs, all passed. Cost at API list prices:
- Helium low: $0.03, 7 seconds
- Helium medium: $0.04, 13-14 seconds
- Helium high: $0.07-$0.08, 30-36 seconds
- Helium xhigh: $0.16, 64 seconds

It's an easy task, so this says nothing about quality on hard work. It does show what overthinking costs. My plan doesn't include Orchestrator, so I haven't run that part.

THE LEVEL TRAP

Google advertises 20-30% lower cost. That's at medium thinking. On Terminal-Bench 4.1, Artificial Analysis has Helium at 58.1% on high and 39.4% on medium. I'd leave the executor on high.

THE BENCHMARKS DISAGREE

Terminal-Bench 4.1, Helium vs Hydrogen:
- Google: 60.0 vs 59.7
- Artificial Analysis: 58.1 vs 56.1
- Vals AI: 47.0 vs 53.5

COST PER SOLVED TASK

Vals' cost per test divided by its pass rate:
- GPT-6.2 Sol: $1.95
- Gemini Helium: $2.70
- Claude Sonnet 5.6: $2.95
- Gemini 4 Hydrogen: $14.12

Helium's real edge is time: about 8 minutes per test against 30 for Sonnet 5.6, which solves more of them.

THE QUOTA QUESTION

Google says Orchestrator uses fewer tokens than the planner alone. One developer's log on Google's forum shows the opposite: Neon alone gave about 31% more visible context per point of weekly quota. It's one uncontrolled log, so measure your own with agy usage before and after.

Setup, the full tables and the API version of the pattern:
https://avinashsangle.com/blog/gemini-helium-agentic-coding-guide

Follow @avi_sangle for more on AI coding tools and what they cost.
