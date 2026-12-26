# Progress Log

## 2026-07-25

- Merged topic-suggestion PR #54 (squash 3ad1324), then ran /research-topic + /write-blogpost.
- Published blog post: "Sandbox AI Agents: Lessons From the OpenAI Hugging Face Breach" at /blog/sandbox-ai-agents-hugging-face-breach (AI Security, ~2,800 words, 12 min, 8 FAQ items, 4 code blocks). Schemas: TechArticle, BreadcrumbList, FAQPage.
- metadata.title 42 chars (rendered 59 <= 60); description 152; OG/H1 62.
- Angle: the incident reduced to a three-link failure chain (one egress path with code in it / objective pressure with guardrails off / no default-deny downstream), mapped onto a default laptop agent, then closed with real Claude Code sandbox settings.json. Differentiator vs vendor posts: states plainly that the allowlist is not a boundary, citing CVE-2026-25725 (SOCKS5 null-byte parser differential, v2.0.24-2.1.89, fixed v2.1.90) and the no-TLS-inspection default.
- Verified against primary sources: OpenAI disclosure, Hugging Face incident report (17,000+ recorded events), TechCrunch (Guido/Williams quotes), code.claude.com/docs/en/sandboxing (version floors 2.1.187/2.1.199/2.1.216).
- No first-party Bing demand: bing_report.py returns 25 queries/120 days, none security-related. New topic cluster for the site; traffic estimate flagged speculative in the brief. FAQ seeds autocomplete/PAA-derived.
- Slug shortened from PR #54's suggested `sandbox-ai-agents-openai-hugging-face-breach` to `sandbox-ai-agents-hugging-face-breach` to match site convention.
- Updated src/data/posts.ts, blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt. Build passes.
- /promote-blogpost: OG image generated + 5 social drafts (commit d5eab21). All 4 scripted platforms pass --dry-run. Sitemap resubmitted to GSC.
- Reddit: user chose r/ClaudeAI only (single post block). Raw registry scoring tied r/cybersecurity and r/netsec at the top but both are low friendliness, and r/netsec's `avoid` list rejects how-to runbooks.
- `list_reddit_flairs.py ClaudeAI` returned 401, so flair "Coding" was taken from ant-cli POSTED.md history (where "Tutorial" was rejected) rather than verified live. Re-check if posting fails.
- Twitter draft is 3641 chars, above the skill's 1800-2500 aim (hard limit 25k). Kept the CVE-2026-25725 detail rather than trim the differentiator.

## 2026-07-23

- Published blog post: "MCP Goes Stateless: Migrating Your Servers to the 2026 Spec" at /blog/mcp-stateless-spec-migration-guide (AI Development, ~2,800 words, 12 min). Maintainer's migration guide for the MCP 2026-07-28 stateless spec: before/after request diff, capability discovery via _meta + server/discover, Mcp-Method/Mcp-Name routing headers, SSE -> Multi Round-Trip, Extensions framework (Apps + Tasks), Roots/Sampling/Logging deprecations, six OAuth 2.1 SEPs, migration checklist. First-party angle: author's jenkins-mcp, method-crm-mcp, wp-mcp servers. Facts verified against primary sources (official RC post, NSA CSI, SDK betas post). Schemas: TechArticle, BreadcrumbList, HowTo, FAQPage. Updated blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt. Merged topic-suggestion PR #52 first.

## 2026-07-19

- Published blog post: "GPT-5.6 Programmatic Tool Calling: A Hands-On Developer Guide" at /blog/gpt-5-6-programmatic-tool-calling-guide (AI Development, ~2,600 words, 11 min). Covers code mode in the Responses API, programmatic vs direct tool calling, V8 runtime limits, token savings, and the mapping to the MCP code execution pattern. Schemas: TechArticle, BreadcrumbList, HowTo, FAQPage. Updated blog index (featured + grid + JSON-LD), sitemap.ts, and public/llms.txt.

## 2026-07-09

### GSC Ranking Review
- Run date: 2026-07-09
- Period: last 28 days (2026-06-08 to 2026-07-06)
- Snapshot saved: .claude/gsc-snapshots/2026-07-09.json
- Key findings: Clicks 41 -> 474 (10x+) vs 2026-05-27 baseline; glm-5-2 and cost-tracking are top risers. Page-1-edge opportunities: gemma-4-models-guide (pos 10.6, 9.5k impressions) and gemini-3-5-flash (pos 10.9, 7.3k impressions). Bing-strong/Google-weak divergence: claude-md-guide (Bing pos 7.2 vs Google pos 15.9).

### Published Blog Post: /blog/gpt-5-6-sol-ultra-cooperative-subagents
- "GPT-5.6 Sol Ultra Mode: How Cooperative Subagents Actually Work" (AI Development, ~2,600 words, 11 min)
- Angle: model-internal cooperative subagents vs external orchestration (Claude Code dynamic workflows); pricing, Codex availability, METR cheating flag.
- TechArticle + BreadcrumbList + FAQPage (10 Q&As) schemas. Updated blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt.
- Sourcing caveats honored: OpenAI page 403-blocked (quotes second-hand), context window + "half Fable 5 cost" unconfirmed, SWE-bench Pro numbers conflict, internal-vs-external framing flagged as synthesis.

## 2026-06-29

### Published Blog Post: /blog/glm-5-2-local-coding-guide
- 2026-06-29 Published blog post: "How to Run GLM-5.2 Locally for AI Coding (2026 Guide)" at /blog/glm-5-2-local-coding-guide
- metadata.title: "Run GLM-5.2 Locally: AI Coding Guide" (36 chars; rendered <title> 53 with suffix). H1/OG/Twitter use fuller 53-char descriptive title.
- Unique angle: honest, hardware-tiered, end-to-end (model -> quant -> run -> agent -> when-not-to). Corrects the viral "41-point jump" (actually +11). Surfaces practitioner pushback that 2-bit "lossless" claims don't hold for agentic coding (need Q4+/Q8).
- Facts verified via 2 web-research agents: 744B/40B MoE, MIT, 1M ctx; AA Index 51 (#1 open-weight, +11 over GLM-5.1), behind Opus 4.8 (56)/GPT-5.5 (55); SWE-bench Pro 62.1; Terminal-Bench 81.0; ~42K tok/task verbosity; Unsloth GGUF sizes; Ollama cloud-only.
- Schemas: TechArticle, BreadcrumbList, HowTo (4 steps), FAQPage (10 Q&As)
- 7 H2 sections, TL;DR, TOC, 4 code blocks, 3 tables, accordion FAQ
- Updated blog index (featured card + first grid card + Blog JSON-LD), sitemap.ts, public/llms.txt
- Internal links: qwen-code-getting-started, gemma-4-models-guide, apple-core-ai-on-device-inference-guide, claude-code-cost-tracking
- Build: pending verification; no em dashes, no banned words
- Followup: run /promote-blogpost glm-5-2-local-coding-guide

## 2026-05-30

### Published Blog Post: /blog/claude-code-dynamic-workflows-guide
- Title: "Claude Code Dynamic Workflows: When They're Worth the Cost" (58 chars)
- 2026-05-30 Published blog post: "Claude Code Dynamic Workflows: When They're Worth the Cost" at /blog/claude-code-dynamic-workflows-guide
- Unique angle: cost-modeling framework (illustrative ~850K-token / 5-7x worked estimate, clearly labeled as a planning model not a measured invoice) + workflow-vs-single-session decision rule + prompt-scoping tactics to bound agent count + honest ultracode cost warning. Fills the gap all day-one overviews skip.
- Schemas: TechArticle, BreadcrumbList, HowTo (5 steps), FAQPage (10 Q&As)
- 8 H2 sections, TL;DR, TOC, 4 code blocks, comparison table, accordion FAQ
- Primary facts verified vs official docs: 16 concurrent / 1,000 total agents, v2.1.154+, research preview, Pro opt-in via /config, Bun port 750K lines/11 days/99.8%, resume only same-session.
- Updated blog index (featured card + first grid card + Blog JSON-LD), sitemap.ts, public/llms.txt
- Internal links: claude-code-cost-tracking, ultrareview-ci-cd-pipelines, regression-proofing-claude-code-workflows, persistent-memory-ai-coding-agents, claude-managed-agents
- Build: passed (route generated, no errors); no em dashes, no banned words
- Followup: run /promote-blogpost claude-code-dynamic-workflows-guide

### Research Brief: claude-code-dynamic-workflows-guide
- Merged PR #33 (topic suggestion) then ran /research-topic.
- Verdict: strong + fresh (feature shipped 2026-05-28 w/ Opus 4.8), wide competition gap. All ranking content is <48h day-one overviews; none cover cost modeling or workflow-vs-single-session decision.
- Primary keyword: "Claude Code dynamic workflows". Title: "Claude Code Dynamic Workflows: When They're Worth the Cost" (58 chars). Category: Claude Code. Icon: Workflow.
- Unique angle: real measured token/cost figure from an actual run + decision rule + prompt-scoping tactics + honest ultracode cost warning. Primary-source advantage (tool runs inside the assistant).
- Primary facts verified vs official docs: 16 concurrent / 1,000 total agents, v2.1.154+, research preview, Pro opt-in via /config, Bun port 750K lines/11 days/99.8%.
- Cross-link cluster: claude-code-cost-tracking, ultrareview-ci-cd-pipelines, regression-proofing-claude-code-workflows, claude-managed-agents.
- Brief saved: .claude/content-briefs/claude-code-dynamic-workflows-guide.md
- Followup: /write-blogpost claude-code-dynamic-workflows-guide

## 2026-05-29

### Published Blog Post: /blog/persistent-memory-ai-coding-agents
- Title: "Persistent Memory for AI Coding Agents Beyond CLAUDE.md" (55 chars)
- Unique angle: three-tier playbook (static files → MCP servers → platform-native) anchored in Anthropic's published mechanics (memory_20250818 tool, context-management-2025-06-27 beta header, 84% token-savings figure); head-to-head MCP server comparison (agentmemory 19.5K, claude-mem 79.5K, mcp-memory-service) with current stars and benchmarks; clarifies the most common reader confusion (Memory tool ≠ Claude Code CLI memory)
- Schemas: TechArticle, BreadcrumbList, FAQPage (8 Q&As)
- Updated blog index (featured + first card), sitemap.ts, public/llms.txt
- Internal links: claude-md-guide (Tier 1), mcp-code-execution-pattern (Tier 2 MCP context), claude-managed-agents, claude-managed-agents-outcomes (Tier 3 Dreaming + Memory for Managed Agents), claude-code-cost-tracking (token cost section), regression-proofing-claude-code-workflows (staleness section), hardening-ai-agents-cicd-prompt-injection (cross-agent leakage section), projects/jenkins-mcp (MCP reference)
- Build: pending verification
- Followup: run /promote-blogpost persistent-memory-ai-coding-agents

## 2026-05-26

### Published Blog Post: /blog/qwen-code-getting-started
- Title: "Qwen Code CLI: Getting Started Guide for AI Coding 2026" (56 chars)
- Unique angle: post-2026-04-15 OAuth-shutdown reality (every competing guide still says "log in with browser"); three API-key paths (DashScope, OpenAI-compatible, self-host vLLM); side-by-side vs Claude Code + sunset Gemini CLI; non-interactive `qwen -p` GitHub Actions PR-summary recipe
- Schemas: TechArticle, BreadcrumbList, FAQPage (8 Q&As), HowTo (4 steps)
- Updated blog index (featured + first card), sitemap.ts, public/llms.txt
- Internal links: ant-cli-getting-started, gemini-cli-to-antigravity-cli-guide, gemini-3-5-flash-agentic-coding-guide, hardening-ai-agents-cicd-prompt-injection
- Build: pending verification
- Followup: run /promote-blogpost qwen-code-getting-started

## 2026-05-25

### Published Blog Post: /blog/gemini-3-5-flash-agentic-coding-guide
- Title: "Gemini 3.5 Flash for Agentic Coding: A Claude Coder's Guide" (59 chars)
- News peg: Google I/O 2026 May 19 announcement; Gemini 3.5 Flash GA on launch day; first Flash-tier model to beat the prior Pro tier on agent benchmarks (76.2% Terminal-Bench 2.1, 83.6% MCP Atlas)
- Unique angle: written for Claude Code users deciding when to route subtasks to Flash (not a Gemini-native guide); cost-per-task truth (Simon Willison's $1,552 vs $892 number; NxCode's 9x eval cost; GitHub Copilot 14x multiplier) + the thinking_level: medium silent-default trap explained with a before/after Python diff + a six-row routing matrix + three concrete routing mechanisms (OpenRouter, custom MCP server, Antigravity CLI) + a working 40-line Python MCP agent
- Schemas: TechArticle, BreadcrumbList, FAQPage (10 Q&As), HowTo (5-step MCP agent build)
- Updated blog index (featured + first card), sitemap.ts, public/llms.txt
- Internal links: gemini-cli-to-antigravity-cli-guide, claude-code-cost-tracking, mcp-code-execution-pattern, claude-managed-agents-outcomes, ant-cli-getting-started, gemma-4-models-guide, claude-md-guide
- Build: pending verification
- Followup: run /promote-blogpost gemini-3-5-flash-agentic-coding-guide; track GSC for "gemini 3.5 flash vs claude code", "gemini 3.5 flash thinking_level", and "gemini 3.5 flash mcp agent" queries

## 2026-05-21

### Published Blog Post: /blog/gemini-cli-to-antigravity-cli-guide
- Title: "Gemini CLI to Antigravity CLI: Migration Guide & Alternatives" (61 chars)
- News peg: Google I/O 2026 May 19 announcement; Gemini CLI free/Pro/Ultra cut off June 18, 2026; replacement is closed-source Antigravity CLI (`agy`, Go binary)
- Unique angle: combined mechanical migration + decision framework + rate-limit math (1,000/day to 4-5 turns/week per Discussion #27274) + four real alternatives (Claude Code, Codex CLI, paid Gemini API, OpenGravity) + 30-day countdown plan
- Schemas: TechArticle, BreadcrumbList, FAQPage (10 Q&As), HowTo (7-step migration)
- Updated blog index (featured + first card), sitemap.ts, public/llms.txt
- Build: pending verification
- Followup: run /promote-blogpost gemini-cli-to-antigravity-cli-guide; track GSC for "gemini cli shutdown" and "antigravity cli migration" queries

## 2026-05-17

### Refreshed Project Page: /projects/jenkins-mcp
- Goal: push "jenkins mcp server" (pos 14.7) toward page 1 - identified as a top page-2 opportunity in the 2026-05-16 GSC review
- Added a visible FAQ section with H2 "Jenkins MCP Server FAQ" and four Q&As (what is it, how does it work, Claude Code integration, open source/repo link) - puts the exact target phrase in semantically heavy positions and answers questions the Google SERP is already serving impressions for
- Imported the Accordion component for the FAQ block
- Bumped lastModified to 2026-05-17 in both src/app/sitemap.ts and public/sitemap.xml
- Build: clean
- Known gap: project page should also have BreadcrumbList + FAQPage JSON-LD schemas per .claude/CLAUDE.md standards, but a security hook flagged the JSON-LD injection pattern (project-standard pattern, used across all blog posts) - left out for now, can re-attempt later
- Followup: re-check this query's position in 14 days via /review-gsc-ranking

### Refreshed Blog Post: /blog/claude-managed-agents
- Refresh prompted by GSC review on 2026-05-16: post dropped from pos 2.2 (17 clicks) to gone-from-top-15 (3 clicks) on "claude managed agents vs claude agent sdk" despite stable rank around 6.5
- Diagnosed cause: competitor saturation (WaveSpeed, BSWEN, Momentic, Verdent, multiple Medium posts in April 2026) + topical fragmentation with newer claude-managed-agents-outcomes post
- Decision: refresh existing post rather than write a new one to avoid further cannibalization
- Changes: bumped dateModified to 2026-05-17 (OG + TechArticle + sitemap.ts + public/sitemap.xml); added "first 50 hours/day free" pricing detail to TL;DR and pricing section; rewrote FAQ #3 ("difference between Managed Agents and Agent SDK") with explicit pricing + hybrid framing to mirror the lost query; added two new FAQ entries ("When should I use Managed Agents instead of Agent SDK?" and "Can I migrate from Managed Agents to Agent SDK later?"); added "Going deeper" callout linking forward to claude-managed-agents-outcomes to signal parent/child rather than duplicate
- Brief saved at: .claude/content-briefs/claude-managed-agents-REFRESH.md
- Build: clean, no errors or warnings
- Followup: re-run /review-gsc-ranking in 14 days to verify position + click recovery on the target query

## 2026-05-16

### GSC Ranking Review
- Run date: 2026-05-16
- Period: last 28 days (2026-04-15 to 2026-05-13)
- Snapshot saved: .claude/gsc-snapshots/2026-05-16.json
- Key findings: Impressions up 65% (6.7k → 11.1k) but clicks down 4 (31 → 27). /blog/claude-managed-agents lost 14 clicks (17 → 3) despite stable position 6.5; suspected CTR collapse on the "vs claude agent sdk" query. /blog/gemma-4-models-guide and /blog/claude-code-security-review-github-actions both gaining impressions fast but converting poorly (CTR <0.2%).

## 2026-05-14

### Published Blog Post: OpenAI Codex Security GitHub Setup Guide
- Published "OpenAI Codex Security GitHub Setup Guide: 2026 Walkthrough" at /blog/codex-security-github-setup
- ~2,900 words, 12 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage, HowTo
- News hook: OpenAI Daybreak launch (May 11, 2026) + Google's first confirmed in-the-wild AI zero-day disclosed same day
- Cross-vendor pairing with the existing Claude Code Security Review post creates a deliberate content cluster
- Unique angles: naming-collision clarity (Codex Security vs Codex CLI vs codex-action), worked threat-model example, sandbox-validation benchmark (74% TPR vs Semgrep 20%, Snyk 28%), honest DAST gap coverage, $0.02-per-1K-LOC cost math
- Updated blog index (featured + grid card + JSON-LD), sitemap, llms.txt
- Brief: .claude/content-briefs/codex-security-github-setup.md
- Followup: `/promote-blogpost codex-security-github-setup`

## 2026-05-12

### Published Blog Post: Claude Managed Agents Outcomes
- Published "Claude Managed Agents Outcomes: Auto-Grading Agent Work" at /blog/claude-managed-agents-outcomes
- ~3,000 words, 13 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage
- News hook: Anthropic launched Outcomes (alongside dreaming + multiagent orchestration) on May 6, 2026 in public beta
- Covers: feature definition, grader flow + benchmark numbers (+10pp overall, +10.1% pptx, +8.4% docx), rubric anti-patterns and bootstrap trick, full Python code walkthrough (environment + writer agent + user.define_outcome event), five-state result table (satisfied, needs_revision, max_iterations_reached, failed, interrupted), stream-handling code, max_iterations tuning rule (same-failures-each-pass = rubric problem; converging-failures = raise cap), cost math (no per-outcome fee, iteration count drives bill against $0.08/session-hour), Outcomes vs LLM-as-judge category vs Codex /goal
- Unique angle: first practitioner guide that ties together the API surface, the result-state table, rubric anti-patterns, and the cost math. Existing coverage is split between Anthropic's reference docs, the cookbook recipe, and news posts that announce but don't explain
- Updated blog index (featured + grid card + JSON-LD), sitemap, llms.txt
- Brief: .claude/content-briefs/claude-managed-agents-outcomes.md
- Followup: `/promote-blogpost claude-managed-agents-outcomes`

## 2026-05-03

### Published Blog Post: Running claude ultrareview in CI/CD
- Published "Running claude ultrareview in CI/CD: GitHub Actions Guide" at /blog/ultrareview-ci-cd-pipelines
- ~3,000 words, 12 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage
- News hook: Claude Code 2.1.120 (April 28, 2026) added `claude ultrareview [target]` non-interactive subcommand. Plus April 27 GitHub Copilot Actions-minutes billing change taking effect June 1
- Covers: subcommand spec + flags + exit codes, Claude.ai OAuth token gotcha (ANTHROPIC_API_KEY rejected), minimum viable GitHub Actions workflow, jq-based PR comment poster, cost model + 5 frequency guards, comparison vs managed Code Review product, GitLab CI equivalent, June 1 Copilot billing context, 12-item hardening checklist
- Unique angle: first practitioner guide for the new CLI subcommand. Existing 8+ ultrareview articles all cover the interactive /ultrareview only and explicitly state CI integration is unsupported (now obsolete). Documents the OAuth-only auth surface that blocks most first attempts
- Original code: full GitHub Actions workflow YAML, jq comment poster bash script, GitLab CI equivalent, frequency-guard YAML
- Updated blog index (featured + grid card + JSON-LD), sitemap, llms.txt
- Followup: `/promote-blogpost ultrareview-ci-cd-pipelines`

## 2026-04-29

### GSC Ranking Review
- Run date: 2026-04-29
- Period: 2026-03-29 to 2026-04-26 (last 28 days)
- Snapshot saved: .claude/gsc-snapshots/2026-04-29.json
- Prior snapshot: 2026-04-18 (11 days old; Apr-28 was only 1 day old, below 7-day threshold)
- Key findings: 24-hour delta vs yesterday is essentially nil (clicks flat at 31, position flat at 9.6, +215 impressions). vs Apr-18 baseline: clicks +55%, impressions +137%, position improved 1.0pt. /projects/jenkins-chatbot now flagged AT RISK - position slipped Apr-18 13.2 → today 15.7 (+2.5 = trips skill threshold). /blog/claude-mythos-preview crossed onto page 1 (10.0 → 9.8). Page-2 opportunities unchanged from yesterday: gemma E4B query (pos 10.6) and jenkins-mcp queries (pos 17-20).

## 2026-04-28

### GSC Ranking Review
- Run date: 2026-04-28
- Period: 2026-03-28 to 2026-04-25 (last 28 days)
- Snapshot saved: .claude/gsc-snapshots/2026-04-28.json
- Prior snapshot: 2026-04-18 (10 days old)
- Key findings: Site clicks +55% (20 → 31), impressions +129% (2,860 → 6,550), avg position improved 1.0pt to 9.6. /blog/gemma-4-models-guide jumped from 1,590 → 3,909 impressions and pos 11.4 → 10.4 - still the biggest page-2 opportunity. 3 new posts now in top pages (security-review, ant-cli, cost-tracking). /blog/claude-managed-agents stable at 17c/pos 6.1. Trailing-slash duplicate on /blog/clawdbot-guide still present (pos 13.9 vs 22.2). No pages dropping.

### Published Blog Post: Regression-Proof Claude Code Workflows
- Published "Regression-Proof Claude Code Workflows: Pin, Lock, Test" at /blog/regression-proofing-claude-code-workflows
- ~3,000 words, 12 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage
- News hook: Anthropic April 23 postmortem (3 wrapper regressions over 7 weeks) + April 24 v2.1.119/v2.1.120 incident (8 community-filed regressions in 24h)
- Covers: postmortem recap, v2.1.119 incident, npm pinning + ~/.npmrc lock, effortLevel + CLAUDE_CODE_EFFORT_LEVEL precedence, availableModels + modelOverrides for Bedrock, Stop-hook canary with full Python script, 4-fixture suite, 5-step rollback runbook, residual risk
- Unique angle: assembled defense layers (CLI pin + effort lock + model allowlist + Stop hook + fixture suite + rollback) - nobody else combines all five
- Original code: 35-line check-regression.py Stop-hook canary
- Updated blog index (featured + grid card + JSON-LD), sitemap, llms.txt
- Followup: `/promote-blogpost regression-proofing-claude-code-workflows`

### Content Brief: Regression-Proofing Your Claude Code Workflows
- PR #20 (topic suggestion) merged on remote; pulled.
- Produced content brief at `.claude/content-briefs/regression-proofing-claude-code-workflows.md`
- News hook: Anthropic April 23 postmortem (3 wrapper regressions over 7 weeks: reasoning-effort downgrade, thinking-cache `clear_thinking_20251015` bug, system-prompt verbosity cap) + the v2.1.119/v2.1.120 incident (8 community-filed regressions in 24h)
- Verified flags via Context7/web fetch of `code.claude.com/docs/en/model-config`: `effortLevel`, `availableModels`, `modelOverrides`, `ANTHROPIC_DEFAULT_OPUS_MODEL`, `CLAUDE_CODE_EFFORT_LEVEL`, `CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING`
- Verified pin commands from yurukusa gist: `npm install -g @anthropic-ai/claude-code@2.1.117` + `~/.npmrc` lock
- Competition gap: zero practitioner posts combine version pinning + effort lock + allowlist + stop-hook + fixture suite. Closest competitor is a Substack opinion essay.
- Ready for `/write-blogpost regression-proofing-claude-code-workflows`

## 2026-04-25

### Published Blog Post: Harden Claude Code GitHub Actions Against Prompt Injection
- Published "Harden Claude Code GitHub Actions: Prompt Injection Defense" at /blog/hardening-ai-agents-cicd-prompt-injection
- ~2900 words, 12 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage
- Covers: Comment and Control CVE (CVSS 9.4) recap, threat model, allowlist-vs-blocklist, `GITHUB_TOKEN` scoping, OIDC via Bedrock/Vertex, `CLAUDE_CODE_SCRIPT_CAPS`, actor filters, harden-runner block mode, before/after hardened workflow, residual risk
- Unique angles: assembled hardened workflow nobody else has published; allowlist philosophy; OIDC migration walkthrough
- Updated blog index (featured + grid card), sitemap, llms.txt, progress
- Followup: `/promote-blogpost hardening-ai-agents-cicd-prompt-injection`

### Content Brief: Hardening AI Agents in CI/CD Against Prompt Injection
- Merged PR #19 (topic suggestion) and produced content brief at `.claude/content-briefs/hardening-ai-agents-cicd-prompt-injection.md`
- Angle: defensive companion to existing `/blog/claude-code-security-review-github-actions` (setup post)
- News hook: April 15 2026 "Comment and Control" cross-vendor prompt injection (CVSS 9.4) affecting Claude Code, Gemini CLI, GitHub Copilot Agent
- Competition is news recaps + one reference doc; gap is the assembled hardened workflow with allowlists, OIDC, `CLAUDE_CODE_SCRIPT_CAPS`, harden-runner block mode
- Verified current flags against Anthropic `claude-code-action/docs/security.md`

## 2026-04-24

### GSC Ranking Review
- Run date: 2026-04-24
- Period: 2026-03-24 to 2026-04-21 (last 28 days)
- Snapshot saved: .claude/gsc-snapshots/2026-04-24.json
- Prior snapshot: 2026-04-16 (8 days old, 7-day window - not directly click-comparable)
- Key findings: /blog/gemma-4-models-guide is the biggest page-2 opportunity (pos 10.5, 3,307 impressions, only 3 clicks). /blog/claude-managed-agents per-day click rate dropped sharply (~2/day to ~0.6/day at stable position 6.1 - launch buzz fading). Two new posts showing impressions: /blog/ant-cli-getting-started (239 imp, pos 7) and /blog/claude-code-cost-tracking (178 imp, pos 8.3, first click landed). clawdbot-guide trailing-slash duplicate still present (23.9 vs 14.3).

## 2026-04-22

### Published Blog Post: Claude Code Security Review GitHub Action
- Published "Claude Code Security Review GitHub Action: 2026 Setup Guide" at /blog/claude-code-security-review-github-actions
- ~2800 words, 11 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage, HowTo
- Covers: setup, all 9 action inputs, false-positive filtering file example, token cost math, Semgrep/Snyk/SonarQube comparison, prompt injection mitigations, troubleshooting
- Unique angles competitors don't cover: per-PR dollar math, concrete false-positive markdown file, layered pipeline YAML
- Updated blog index (featured + grid card), sitemap, llms.txt

## 2026-04-18

### GSC Ranking Review
- Run date: 2026-04-18
- Period: 2026-03-18 to 2026-04-15 (last 28 days)
- Snapshot saved: .claude/gsc-snapshots/2026-04-18.json
- Prior snapshot 2026-04-16 skipped (only 2 days old, below 7-day threshold)
- Key findings: Gemma 4 post has 1,590 impressions but 0.1% CTR at position 11.4 - biggest untapped lever. claude-managed-agents remains the top earner (16 clicks, position 6.1). clawdbot-guide appears twice (trailing-slash duplicate) - canonical issue to fix.

### Published Blog Post: Getting Started with the ant CLI
- Published "Getting Started with the ant CLI: Deploy Claude Agents" at /blog/ant-cli-getting-started
- ~2800 words, 12 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage, HowTo
- Covers: install, core concepts, first agent walkthrough, YAML version control, CLI vs curl vs SDK, scripting patterns
- Updated blog index (featured + grid card), sitemap, llms.txt
- First dedicated ant CLI tutorial on the internet - zero competition

## 2026-04-16

### Content Brief: Claude Code Cost Tracking
- Completed topic research for "claude-code-cost-tracking"
- Search demand: HIGH - active Reddit discussions, 4.8k+ star third-party tools
- Competition: moderate - no single guide covers full tracking + optimization stack
- Saved content brief to `.claude/content-briefs/claude-code-cost-tracking.md`

### Published Blog Post: Claude Code Cost Tracking
- Published "Claude Code Cost Tracking: Monitor and Cut Your Spending" at /blog/claude-code-cost-tracking
- ~3000 words, 12 min read, 8 FAQ items
- Schemas: TechArticle, BreadcrumbList, FAQPage
- Updated blog index (featured + grid card), sitemap, llms.txt
- Build passes clean

### GSC Ranking Review (Baseline Run)
- Run date: 2026-04-16
- Period: 2026-04-06 to 2026-04-13 (last 7 days)
- Snapshot saved: .claude/gsc-snapshots/2026-04-16.json
- Key findings:
  - 16 clicks / 2,283 impressions / 0.7% CTR / avg position 10.0 across the site
  - /blog/claude-managed-agents is the top earner (14 clicks, position 6.1, 802 impressions)
  - /blog/gemma-4-models-guide has massive opportunity: 1,284 impressions at position 11.3 but 0 clicks (just off page 1)
  - Claude Mythos Preview sits at position 10.8 - one nudge from page 1
  - No prior snapshot available - this is the baseline for future trend analysis

### New Custom Command: /review-gsc-ranking
- `/review-gsc-ranking [days]` - fetches GSC data via `scripts/search_console_report.py --json`, compares against a prior local snapshot, flags pages/queries with ranking drops, identifies page-2 opportunities
- Snapshot-based trend analysis: saves to `.claude/gsc-snapshots/YYYY-MM-DD.json`, compares against most recent snapshot >=7 days old
- First run establishes baseline (no comparison possible). Subsequent runs show trends.
- Auto-prunes snapshots older than 90 days
- Gitignored `.claude/gsc-snapshots/` (local time-series, not repo content)
- Suggested cadence: weekly via `/loop 7d /review-gsc-ranking` or manual Monday morning run

### Remote Triggers Scheduled
- `broken-link-checker` (trig_01VicjtAw1vn4ThQPgEdWzDd) - daily 10 PM IST, scans blog posts for broken external links, opens PR with fixes
- `trending-topic-scout` (trig_012X4h3xgiVVg4ZFLvRu2X3N) - Fridays 6 PM IST, detects trending topics and appends to `.claude/topic-suggestions.md`, points to `/research-topic` as next step (not a full brief)
- Both use claude-opus-4-6 in Default environment
- Manage at https://claude.ai/code/scheduled

### New Custom Commands: /promote-blogpost + /post-blogpost
- `/promote-blogpost <slug>` - drafts social media posts in `src/app/blog/<slug>/social/` for 6 platforms (Twitter, LinkedIn, Reddit, Dev.to, Hashnode, HN)
- `/post-blogpost <slug> <platform>` - validates draft, shows preview, gets explicit confirmation, then posts via existing `post_to_*.py` scripts
- Safety: dry-run validation, explicit y/N confirmation before public posting, POSTED.md audit log
- Dev.to/Hashnode drafts default to PUBLISHED: false (creates draft on platform for manual publish)
- Updated `/write-blogpost` with Phase 6 to suggest `/promote-blogpost <slug>` after publishing
- Designed for staggered posting (Day 0/1/2) via separate invocations rather than same-day blast

## 2026-04-05

### Blog Content Pipeline Setup
- Created `.claude/blog-guidelines.md` — comprehensive rules for GEO/AEO-optimized blog posts
- Created `/research-topic` custom command — researches and validates blog topics, produces content briefs
- Created `/write-blogpost` custom command — writes full blog posts following guidelines, handles all integration
- Created `.claude/content-briefs/` directory for research output storage
- Published blog post: "How I Write CLAUDE.md Files That Actually Work (2026)" at /blog/claude-md-guide
- Created public/llms.txt for AI crawler optimization (ChatGPT, Claude, Perplexity)
- Based on Neil Patel's latest AI SEO research: brand citations > backlinks, FAQ schema = 3.2x AI Overview visibility
- Created `.claude/content-pipeline.md` — 10-post strategic pipeline with publishing schedule, cross-linking strategy, and competitor gap analysis

## 2026-01-24

### Sitemap & SEO Fixes
- Fixed sitemap.xml routes to match Next.js structure
- Updated all routes: `.html` extensions removed
- `/blog.html` → `/blog`
- `/blog-method-crm-mcp.html` → `/blog/method-crm-mcp`
- `/project-*.html` → `/projects/*`
- Removed theme-compare page from codebase
- Cleaned up robots.txt (removed old template reference)
- Updated all sitemap dates to 2026-01-24
- **Commits:** 09567bd, 0171660

### Sitemap Deployment Fix
- Moved sitemap.xml and robots.txt to public/ folder
- Next.js serves static files from public/ folder
- Files now accessible at root URL after build
- **Commit:** 3e88a83

## 2026-05-27

### GSC Ranking Review
- Run date: 2026-05-27
- Period: last 28 days (2026-04-26 to 2026-05-24)
- Snapshot saved: .claude/gsc-snapshots/2026-05-27.json
- Key findings:
  - Site clicks up (41 vs 27), position improved (8.7 vs 8.9) - overall healthy.
  - US "traffic drop" diagnosed via country dimension: NOT a ranking loss. US impressions GREW +65% (3518->5812), position improved (9.6->8.6), but clicks fell 8->3 and CTR collapsed 0.23%->0.05%. Classic AI Overview / zero-click pattern, concentrated on /blog/gemma-4-models-guide (3759 impr, 0.2% CTR) and /blog/claude-code-security-review-github-actions (2471 impr, 0.0% CTR).

### dev.to syndication audit + publish
- Audited dev.to: 4 live (managed-agents, cost-tracking, ant-cli, + managed-agents-outcomes just published), Gemini 3.5 Flash held as draft.
- Published claude-managed-agents-outcomes via API PUT (id 3655823) - 15-day origin head start, safe to syndicate.
- Held gemini-3-5-flash-agentic-coding-guide draft (id 3755308) - origin only 2 days old; publish ~2026-06-08 to avoid dev.to outranking origin.
- Confirmed canonical_url correctly set on all live cross-posts. dev.to outranks origin on identical content despite canonical (cross-domain canonical is advisory).
- Fixed stale POSTED.md records (ant-cli was LIVE not draft; outcomes now LIVE).
- Ready-to-syndicate candidates (crosspost prepared, origin 4+ wks old): security-review, hardening, regression-proofing.

## 2026-06-11: Research - claude-code-fable-5-model-routing
- Merged PR #37 (topic suggestion). Ran /research-topic; verdict GO (strong news peg, free window closes 2026-06-22).
- Brief saved to .claude/content-briefs/claude-code-fable-5-model-routing.md. Next: /write-blogpost claude-code-fable-5-model-routing
- 2026-06-11 Published blog post: "Claude Code Fable 5: Model Routing, Fallbacks, Cost Control" at /blog/claude-code-fable-5-model-routing

## 2026-06-16: Published - litellm-mcp-exploit-response-guide
- Merged PR #39 (topic suggestion). Ran /research-topic; verdict GO (CISA KEV news peg, clear gap: no end-to-end response runbook).
- 2026-06-16 Published blog post: "LiteLLM CVE-2026-42271: Patch, Rotate, and Harden the RCE" at /blog/litellm-mcp-exploit-response-guide

## 2026-06-20: /write-blogpost apple-core-ai-on-device-inference-guide
- 2026-06-20 Published blog post: "Apple Core AI: Run Open-Weight Models On-Device for Free" at /blog/apple-core-ai-on-device-inference-guide
- ~2,410 words, 12 min read, 8 FAQ items, schemas: TechArticle + BreadcrumbList + FAQPage.
- Verified Swift API (CoreAILanguageModel/LanguageModelSession/@Generable) + coreai-torch pipeline against Apple docs/WWDC 326.
- Updated blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt. Build passes.
- 2026-06-25 Published blog post: "Claude Tag for Engineering Teams: A Practical Setup Guide" at /blog/claude-tag-engineering-teams-guide

## 2026-07-19: /write-blogpost kimi-k3-agentic-coding-guide
- 2026-07-19 Published blog post: "Kimi K3 for Agentic Coding: Claude Code + CLI Setup Guide" at /blog/kimi-k3-agentic-coding-guide
- ~2,600 words, 11 min read, 8 FAQ items, 5 code blocks, schemas: TechArticle + BreadcrumbList + FAQPage + HowTo.
- Category AI Development. Icon Terminal. metadata.title 40 chars (rendered 57 <=60).
- Angle: practitioner Claude-Code-native guide (drop-in ANTHROPIC_BASE_URL env block) - fills gap vs news/benchmark-table coverage. Kimi K3 launched Jul 16 2026, weights Jul 27.
- Verified vs official Kimi docs (platform.kimi.ai claude-code-kimi, MoonshotAI/kimi-code) + VentureBeat/Tom's Hardware/eesel/Morph/Glows/WCCFTech. Corrected fetcher-contaminated env vars (used kimi-k3, flagged Haiku override gotcha).
- No first-party Bing demand (model 3 days old); FAQ seeds autocomplete/news-derived.
- Updated blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt. Build: pending.

## 2026-07-15: /write-blogpost hallusquatting-defense-ai-coding-agents
- 2026-07-15 Published blog post: "How to Defend AI Coding Agents Against HalluSquatting Attacks" at /blog/hallusquatting-defense-ai-coding-agents
- ~2,700 words body (3,733 total incl. FAQ/TL;DR/checklist), 15 min read, 8 FAQ items, 7 code blocks, schemas: TechArticle + BreadcrumbList + FAQPage.
- Category AI Security (deliberately not DevSecOps = hardening post's lane). Icon PackageSearch.
- Verified against arXiv:2607.07433 + Anthropic sandboxing post + Context7 /websites/code_claude (hooks, permissions, sandbox settings schema).
- Accuracy call: Claude Code was NOT among the nine tested apps; stated plainly rather than echoing the news cycle. Opus 4.5 searched 73% -> 0% hallucination vs Sonnet 4.5 31% -> 100% when skipping.
- Original angle: lockfiles + min-release-age cooldowns fail (attack wins at resolution time) + buildable PreToolUse verify hook.
- Updated blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt. Build passes.
- Repo notes (pre-existing, not fixed): `npm run lint` is broken (eslint not in devDependencies); node_modules was absent (ran npm ci); no venv (bing_report.py runs on system python3).

## 2026-08-04: /research-topic deepseek-v4-flash-agentic-coding-guide
- Merged PR #59 (squash, 4af089b) - topic suggestion for DeepSeek V4 Flash. Branch deleted; local main fast-forwarded.
- Wrote content brief: .claude/content-briefs/deepseek-v4-flash-agentic-coding-guide.md
- Peg: V4-Flash-0731 shipped Jul 31 2026, MIT weights, same 284B/13B-active arch (304B on HF = incl. DSpark draft module). Post-training only: DeepSWE 7.3->54.4, TerminalBench 61.8->82.7.
- Angle: Claude Code-first. DeepSeek ships an Anthropic-compatible endpoint (api.deepseek.com/anthropic) + official ANTHROPIC_BASE_URL config. Its own mapping puts Pro in Opus AND Sonnet slots, Flash only in Haiku/subagents - the vendor agrees with the benchmarks.
- Thesis: "Flash executes, it doesn't plan." Wins TerminalBench 82.7 / Toolathlon 70.3 vs GPT-5.6 Terra; loses DeepSWE 54.4 vs 69.6 and Agents' Last Exam 25.2 vs 50.4.
- Differentiator sections no competitor wrote: claimed-vs-verified (DeepSeek ran its own harness; absent from tbench.ai leaderboard; AA measured lower), verbosity tax (210M vs 100M median eval output tokens), announced 2x Beijing peak-hour pricing, no training opt-out.
- Costs verified: $0.14/$0.28, cache-hit $0.0028 (98% off, AA rank #1). AA: index 50 (#3/101), 122.7 tok/s, 1.31s TTFT, $72.02 full suite. ~57x cheaper than Opus 4.8 at a 3:1 blend (assumption stated).
- Claude/Anthropic pricing pulled via claude-api skill, not memory. HN comments via Algolia API (2 threads, 741 + 589 pts).
- Bing demand thin (25 queries/120d). Usable seeds: session-cost extraction, token-usage monitoring, and `glm5.2 local` at position 8 (local open-weight intent cluster).
- Titles budgeted: metadata.title 39 chars (rendered 56); OG/H1 65 chars.
- Flagged for the write step: re-check tbench.ai for a 0731 entry (PR open) and DeepSeek's peak-pricing effective date; actually run the Claude Code config before publishing the env block.
- 2026-08-04 Published blog post: "DeepSeek V4 Flash for Claude Code: Setup, Routing, and Real Costs" at /blog/deepseek-v4-flash-agentic-coding-guide
- ~2,975 words, 12 min read, 8 FAQ items, 3 code blocks, 4 tables, schemas: TechArticle + BreadcrumbList + FAQPage + HowTo.
- Category AI Development. Icon Route. metadata.title 39 chars (rendered 56 <=60). Description 138 chars.
- Angle: Claude Code-first. DeepSeek's own documented config puts Pro in the Opus AND Sonnet slots, Flash only in Haiku/subagents - the vendor's defaults agree with the benchmark shape. Thesis: "Flash executes, it doesn't plan."
- Re-verified at write time: tbench.ai still has NO DeepSeek entry (Aug 4); Claude Code env vars checked against Context7 /websites/code_claude (model-config, llm-gateway pages); Anthropic pricing via claude-api skill.
- Original sections vs competitors: claimed-vs-verified, verbosity tax (210M vs 100M median eval output tokens), undated 2x Beijing peak pricing, /cost reports wrong numbers by ~2 orders of magnitude on a swapped endpoint.
- NOT first-hand tested: no DeepSeek API key available, so the post reports the documented config and attributes the "underperformed in Claude Code" finding to the HN commenter rather than claiming a personal session. No fabricated measurements.
- Also updated src/data/posts.ts (registry the /write-blogpost command does not mention; RelatedPosts + PostNavigation render nothing without it).
- Updated blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt. Build passes.
- 2026-08-07 Set up repo-wide writing rules (no AI tells), derived from Wikipedia's *Signs of AI writing*.
- New canonical file `.claude/writing-rules.md`: sentence-level constructions to avoid, banned vocabulary, formatting, punctuation, rhythm, conversational leftovers, plus a stated precedence order and the compact paste-in version.
- Root `CLAUDE.md` gained a "Writing Rules - No AI Tells" section with the compact ruleset inline + pointer to the full file.
- `.claude/blog-guidelines.md` Voice & Tone trimmed to blog-specific items only; now points at writing-rules.md. Blog commands (write/promote/research/review-gsc) inherit through it, no edits needed there.
- `video-script` SKILL.md: added a note that sentence-level rules apply to spoken VO. `video-style-lint`: added a Writing-rules judgement pass (no coded detectors for the new rules yet).
- Em dash decision: kept the existing hard ban for published content (blog, video, social); allowed but rare in internal docs/PRs/chat. En dashes for numeric ranges everywhere. Logged as `docs/decisions/D-STYLE-01-writing-rules-precedence.md`.
- Also split the ruleset for user-level use: conversational/structural/rhythm/punctuation rules added as a "Writing Style" section in `~/.claude/CLAUDE.md` (all projects). Vocabulary blocklist and formatting rules deliberately stay project-scoped here - in code contexts `robust`/`harness`/`navigate` are often precise, and term lists are often real glossaries.
- Trimmed the global section: dropped the "deliberately not global" paragraph from `~/.claude/CLAUDE.md`. It was commentary about the instruction file, not an instruction, and it hardcoded a repo path into a global file. Rationale for the split now lives only in D-STYLE-01.
- 2026-08-20 Merged PR #65 (squash, branch deleted): topic suggestion "Agent Plugins 1.0 getting started guide" -> `.claude/topic-suggestions.md`. Merge commit 9629c02. Next step for the topic: `/research-topic "agent-plugins-getting-started-guide"`.
- 2026-08-20 Researched topic `agent-plugins-getting-started-guide`; brief saved to `.claude/content-briefs/`.
- Angle narrowed away from the PR suggestion: the "what is Agent Plugins" slot is crowded (8+ posts in 14 days, strongest is digitalapplied's ~4,500-word doc audit). Post targets the empty slot instead - a dual-manifest repo that installs into Claude Code AND a spec client from one tree.
- Corrected facts vs the PR body: official site is agent-plugins.org (not agentplugins.codes); spec published 2026-08-06, Copilot-surface GA 2026-08-12; TSC is Amazon, Cursor, Microsoft, OpenAI, Vercel + Google. GitHub is not a listed core maintainer; Anthropic is on neither the TSC nor the launch client list.
- Claude Code has NO documented Agent Plugins 1.0 support (code.claude.com plugins reference, checked 2026-08-20). Manifest paths differ (`plugin.json` vs `.claude-plugin/plugin.json`), MCP config differs (`mcp.json` vs `.mcp.json`), path vars differ (`${PLUGIN_ROOT}` vs `${CLAUDE_PLUGIN_ROOT}`). Only `skills/<name>/SKILL.md` ports byte-identical.
- Bing demand: zero agent-plugin queries in 120 days (standard is 14 days old). All FAQ candidates are PAA/autocomplete-sourced and flagged as such in the brief.
- Titles budgeted: metadata.title 42 chars (rendered 59), OG/H1 63, description 151.
- Brief carries a 7-item "verify before publishing" list - the biggest: actually build + install the plugin in both clients, and test whether a dual-manifest repo double-registers MCP servers in VS Code.
- 2026-08-20 Published blog post: "Agent Plugins 1.0: Build One Plugin for Claude Code and Copilot" at /blog/agent-plugins-getting-started-guide
- ~2,900 words, 12 min read, 8 FAQ items, 8 code blocks, 1 comparison table, schemas: TechArticle + BreadcrumbList + FAQPage + HowTo. Category AI Development, icon Package, topics ['mcp','claude-code'].
- metadata.title 42 chars (rendered 59 <=60), description 151 chars, zero em dashes.
- First-hand verification done for this post (not paraphrased from docs): downloaded both published JSON Schemas from agent-plugins.org and validated real manifests with jsonschema Draft 2020-12 via uvx. Confirmed - `type` is REQUIRED on every mcp.json server entry (so a block copy-pasted from Claude Code's .mcp.json fails), bare `cwd: "server"` fails the ./-prefix pattern, `Jenkins--Ops` fails the name regex, and BOTH schemas set additionalProperties:false even though the prose spec says unknown fields are ignored - a leftover `hooks` field passes at runtime and hard-fails in CI.
- Also built the dual-manifest plugin (root plugin.json + mcp.json alongside .claude-plugin/plugin.json + .mcp.json, shared skills/) and ran `claude plugin validate` on Claude Code v2.1.237. Both the marketplace and plugin-dir validations pass; the validator reads .claude-plugin/plugin.json and ignores the root manifests. That is the post's central original claim and it is tested.
- NOT tested and said so in the post: whether a dual-format tree double-registers MCP servers in VS Code (no Copilot surface available here). VS Code docs say plugin MCP servers load from mcp.json OR .mcp.json, so the post flags it as an open question rather than asserting either way.
- Facts corrected vs the merged topic suggestion: official site is agent-plugins.org; spec published 2026-08-06, Copilot GA 2026-08-12; TSC is Amazon/Cursor/Microsoft/OpenAI/Vercel + Google, GitHub not a listed core maintainer, Anthropic absent entirely.
- Dropped from the brief: The New Stack citation (page body would not render on fetch) and any named third-party "translates to Claude Code" CLI (unverified, never run).
- Updated src/data/posts.ts, blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt. Build passes. Note: `npm run lint` is broken repo-wide (eslint not installed).
- 2026-08-20 Generated OG image + 6 social drafts for agent-plugins-getting-started-guide (commit 8c7ebcd). Reddit targets: r/ClaudeAI (score 12) + r/mcp (score 6), chosen from the registry scoring.
- BLOCKER for Reddit posting: `scripts/list_reddit_flairs.py` returns 401 for every sub, so flair IDs could not be looked up. Drafts carry flair NAMES from the registry ("Tutorial"), not verified IDs. Reddit credentials need refreshing before /post-blogpost reddit, or the post will likely fail flair validation. Prior POSTED.md shows r/ClaudeAI accepted a "Claude Code" flair that isn't in the registry list, so the registry's flair names may also be stale.
- Also fixed a banned word that had shipped in the published article: "test harness" -> "test setup" (page.tsx + devto crosspost).
- Sitemap resubmitted to Google Search Console.
- 2026-09-30 deepseek-v4-1-flash-multimodal-coding-guide: picked from open topic PRs via GSC data, merged #75, researched and published /blog/deepseek-v4-1-flash-multimodal-coding-guide; old V4 Flash post got an update callout
- 2026-09-30 deepseek-v4-1-flash-multimodal-coding-guide: OG image + 6 social drafts (Reddit: ClaudeAI, LLMDevs, vibecoding; flair lookup still 401) (f55b2b9)
- 2026-10-04 rules-vs-llm-dictation-cleanup: built /blog/rules-vs-llm-dictation-cleanup from docs/blog-rules-vs-llm-cleanup.md, build passes, not yet committed or pushed (no OG image yet)
- 2026-10-05 roundhand: added /projects/roundhand page, project data entry (featured), sitemap, llms.txt, OG image

## 2026-10-06

- Merged topic-suggestion PR #84 (squash 8e586f8), then ran /research-topic + /write-blogpost.
- Published blog post: "Apple's Full Disk Access Change: Audit Your AI Coding Agent" at /blog/macos-full-disk-access-ai-coding-agents (Claude Code, ~2,100 words, 10 min, 8 FAQ items, 4 code blocks). Schemas: TechArticle, BreadcrumbList, FAQPage, HowTo.
- metadata.title 40 chars (rendered 57); description 150; OG/H1 59.
- Apple gave no date, version or mechanism; post says so and omits unsourced "Sequoia 15.2 / Dec 1" claims from search snippets. Evidence from own Mac (macOS 26.6.2, iTerm2 without FDA): Messages/Safari/Mail and TCC.db refused, ~/.ssh readable. With-grant behaviour and the tccutil reset line were not run against a real grant. Update the post when Apple publishes details.
- Updated src/data/posts.ts, blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt.

## 2026-10-20
- Published blog post: "Gemini 4 Argon for Agentic Coding: When It Beats Opus 5.5" at /blog/gemini-4-argon-agentic-coding-guide (AI Development, ~2,800 words, 11 min, 8 FAQ items). Schemas: TechArticle, BreadcrumbList, FAQPage, HowTo.
- metadata.title 39 chars (rendered 56); description 151; OG/H1 57.
- Original data from live API calls on 2026-10-20: minimal -> 400, thinkingBudget -> 200 (contradicts groundy/apiyi 400 claim); 6-run SemVer task sweep across low/medium/high; Claude Code 2.1.303 via LiteLLM 1.106.0 end to end, which surfaced the explicit-caching 400 and the DISABLE_PROMPT_CACHING=1 fix. Total API spend under $0.50.
- Updated src/data/posts.ts, blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt.

## 2026-11-07
- Published blog post: "How to Set Up DeepSeek Super-Agent (dsh-superagent) Safely" at /blog/deepseek-super-agent-setup-guide (AI Development, ~2,950 words, 12 min, 8 FAQ items). Schemas: TechArticle, BreadcrumbList, FAQPage, HowTo.
- metadata.title 39 chars (rendered 56); description 148; OG/H1 58.
- Original data from reading commit 8c32a9d: follow-up comments from any human GitHub login reach a Ticket's Executor and can resume an ended Ticket with no allowed-list check (src/core/intake.ts); danger-full-access is hard-coded (src/app/sessions.ts:152). Not run end to end (no model key / second GitHub account); the post says so.
- Updated src/data/posts.ts, blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt.

## 2026-11-17
- Published blog post: "Gemini Decisions API: Cheap, Calibrated Routing for AI Agents" at /blog/gemini-decisions-api-agent-routing-guide (AI Development, ~2,700 words, 11 min, 8 FAQ items). Schemas: TechArticle, BreadcrumbList, FAQPage, HowTo.
- metadata.title 41 chars (rendered 58); description 153; OG/H1 61.
- No live API calls (no Gemini key; Google docs hosts blocked in the session). Facts from Google's launch post as reported in search results and secondary coverage; the post says so and labels OpenAI/Jev figures as reported. Corrected the "50x cheaper" claim from topic PR #103 to Google's ~5x with worked cost math.
- Updated src/data/posts.ts, blog index (featured + grid + JSON-LD), sitemap.ts, public/llms.txt.

## 2026-12-24
- Published blog post: "Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits" at /blog/amazon-ergo-agentic-coding-guide

## 2026-12-26
- Published blog post: "Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits" at /blog/gemini-helium-agentic-coding-guide
