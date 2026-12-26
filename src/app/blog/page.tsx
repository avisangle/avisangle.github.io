import { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionHeader } from "@/components/section-header"
import { CategoryIcon } from "@/components/icons/category-icon"
import Link from "next/link"

export const metadata: Metadata = {
  alternates: { canonical: "https://avinashsangle.com/blog" },
  title: "Technical Blog | AI, DevOps & Cloud Technologies Insights",
  description:
    "Technical blog and case studies on AI automation, DevOps practices, and cloud technologies. Learn about Model Context Protocol, Jenkins automation, and more from Avinash Sangle.",
  keywords: [
    "DevOps blog",
    "AI automation tutorials",
    "cloud architecture articles",
    "Jenkins tips",
    "MCP guides",
    "technical blog",
    "software engineering blog",
    "AI development",
    "case studies",
  ],
  openGraph: {
    title: "Technical Blog | AI & DevOps Insights | Avinash Sangle",
    description:
      "Technical blog and case studies on AI automation, DevOps practices, and cloud technologies.",
    url: "https://avinashsangle.com/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Technical Blog | AI & DevOps Insights | Avinash Sangle",
    description:
      "Technical blog and case studies on AI automation, DevOps, and cloud technologies.",
  },
}

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Avinash Sangle's Technical Blog",
            description:
              "Technical blog and case studies on AI automation, DevOps practices, and cloud technologies.",
            url: "https://avinashsangle.com/blog",
            author: {
              "@type": "Person",
              name: "Avinash Sangle",
              url: "https://avinashsangle.com",
            },
            blogPost: [
              {
                "@type": "BlogPosting",
                headline: "Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits",
                url: "https://avinashsangle.com/blog/gemini-helium-agentic-coding-guide",
                datePublished: "2026-12-26",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits",
                url: "https://avinashsangle.com/blog/amazon-ergo-agentic-coding-guide",
                datePublished: "2026-12-24",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Gemini Decisions API: Cheap, Calibrated Routing for AI Agents",
                url: "https://avinashsangle.com/blog/gemini-decisions-api-agent-routing-guide",
                datePublished: "2026-11-17",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "How to Set Up DeepSeek Super-Agent (dsh-superagent) Safely",
                url: "https://avinashsangle.com/blog/deepseek-super-agent-setup-guide",
                datePublished: "2026-11-07",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Gemini 4 Argon for Agentic Coding: When It Beats Opus 5.5",
                url: "https://avinashsangle.com/blog/gemini-4-argon-agentic-coding-guide",
                datePublished: "2026-10-20",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Apple's Full Disk Access Change: Audit Your AI Coding Agent",
                url: "https://avinashsangle.com/blog/macos-full-disk-access-ai-coding-agents",
                datePublished: "2026-10-06",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Rules vs LLM for Dictation Cleanup: What I Measured on My Speech",
                url: "https://avinashsangle.com/blog/rules-vs-llm-dictation-cleanup",
                datePublished: "2026-10-04",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "DeepSeek V4.1 Flash in Claude Code: Vision, Routing, Real Costs",
                url: "https://avinashsangle.com/blog/deepseek-v4-1-flash-multimodal-coding-guide",
                datePublished: "2026-09-30",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Agent Plugins 1.0: Build One Plugin for Claude Code and Copilot",
                url: "https://avinashsangle.com/blog/agent-plugins-getting-started-guide",
                datePublished: "2026-08-20",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "DeepSeek V4 Flash for Claude Code: Setup, Routing, and Real Costs",
                url: "https://avinashsangle.com/blog/deepseek-v4-flash-agentic-coding-guide",
                datePublished: "2026-08-04",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Sandbox AI Agents: Lessons From the OpenAI Hugging Face Breach",
                url: "https://avinashsangle.com/blog/sandbox-ai-agents-hugging-face-breach",
                datePublished: "2026-07-25",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "MCP Goes Stateless: Migrating Your Servers to the 2026 Spec",
                url: "https://avinashsangle.com/blog/mcp-stateless-spec-migration-guide",
                datePublished: "2026-07-23",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "GPT-5.6 Programmatic Tool Calling: A Hands-On Developer Guide",
                url: "https://avinashsangle.com/blog/gpt-5-6-programmatic-tool-calling-guide",
                datePublished: "2026-07-19",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Kimi K3 for Agentic Coding: Claude Code + CLI Setup Guide",
                url: "https://avinashsangle.com/blog/kimi-k3-agentic-coding-guide",
                datePublished: "2026-07-19",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "How to Defend AI Coding Agents Against HalluSquatting Attacks",
                url: "https://avinashsangle.com/blog/hallusquatting-defense-ai-coding-agents",
                datePublished: "2026-07-15",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "GPT-5.6 Sol Ultra Mode: How Cooperative Subagents Actually Work",
                url: "https://avinashsangle.com/blog/gpt-5-6-sol-ultra-cooperative-subagents",
                datePublished: "2026-07-09",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "How to Run GLM-5.2 Locally for AI Coding (2026 Guide)",
                url: "https://avinashsangle.com/blog/glm-5-2-local-coding-guide",
                datePublished: "2026-06-29",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Tag for Engineering Teams: A Practical Setup Guide",
                url: "https://avinashsangle.com/blog/claude-tag-engineering-teams-guide",
                datePublished: "2026-06-25",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Apple Core AI: Run Open-Weight Models On-Device for Free",
                url: "https://avinashsangle.com/blog/apple-core-ai-on-device-inference-guide",
                datePublished: "2026-06-20",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "LiteLLM CVE-2026-42271: Patch, Rotate, and Harden the RCE",
                url: "https://avinashsangle.com/blog/litellm-mcp-exploit-response-guide",
                datePublished: "2026-06-16",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Code Fable 5: Model Routing, Fallbacks, Cost Control",
                url: "https://avinashsangle.com/blog/claude-code-fable-5-model-routing",
                datePublished: "2026-06-11",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Code Dynamic Workflows: When They're Worth the Cost",
                url: "https://avinashsangle.com/blog/claude-code-dynamic-workflows-guide",
                datePublished: "2026-05-30",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Persistent Memory for AI Coding Agents Beyond CLAUDE.md",
                url: "https://avinashsangle.com/blog/persistent-memory-ai-coding-agents",
                datePublished: "2026-05-29",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Qwen Code CLI: Getting Started Guide for AI Coding 2026",
                url: "https://avinashsangle.com/blog/qwen-code-getting-started",
                datePublished: "2026-05-26",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Gemini 3.5 Flash for Agentic Coding: A Claude Coder's Guide",
                url: "https://avinashsangle.com/blog/gemini-3-5-flash-agentic-coding-guide",
                datePublished: "2026-05-27",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Gemini CLI to Antigravity CLI: Migration Guide & Alternatives",
                url: "https://avinashsangle.com/blog/gemini-cli-to-antigravity-cli-guide",
                datePublished: "2026-05-21",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "OpenAI Codex Security GitHub Setup Guide: 2026 Walkthrough",
                url: "https://avinashsangle.com/blog/codex-security-github-setup",
                datePublished: "2026-05-14",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Managed Agents Outcomes: Auto-Grading Agent Work",
                url: "https://avinashsangle.com/blog/claude-managed-agents-outcomes",
                datePublished: "2026-05-12",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Running claude ultrareview in CI/CD: GitHub Actions Guide",
                url: "https://avinashsangle.com/blog/ultrareview-ci-cd-pipelines",
                datePublished: "2026-05-03",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "MCP Code Execution Pattern: A Hands-On Claude Code Guide",
                url: "https://avinashsangle.com/blog/mcp-code-execution-pattern",
                datePublished: "2026-05-03",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Regression-Proof Claude Code Workflows: Pin, Lock, Test",
                url: "https://avinashsangle.com/blog/regression-proofing-claude-code-workflows",
                datePublished: "2026-04-28",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Harden Claude Code GitHub Actions: Prompt Injection Defense",
                url: "https://avinashsangle.com/blog/hardening-ai-agents-cicd-prompt-injection",
                datePublished: "2026-04-25",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Code Security Review GitHub Action: 2026 Setup Guide",
                url: "https://avinashsangle.com/blog/claude-code-security-review-github-actions",
                datePublished: "2026-04-22",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Getting Started with the ant CLI: Deploy Claude Agents",
                url: "https://avinashsangle.com/blog/ant-cli-getting-started",
                datePublished: "2026-04-18",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Code Cost Tracking: Monitor and Cut Your Spending",
                url: "https://avinashsangle.com/blog/claude-code-cost-tracking",
                datePublished: "2026-04-16",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Managed Agents vs Agent SDK: Which Should You Use?",
                url: "https://avinashsangle.com/blog/claude-managed-agents",
                datePublished: "2026-05-17",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Claude Mythos: What It Means for Developers Who Can't Use It",
                url: "https://avinashsangle.com/blog/claude-mythos-preview",
                datePublished: "2026-04-09",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Gemma 4 Models: Which One Should You Actually Use?",
                url: "https://avinashsangle.com/blog/gemma-4-models-guide",
                datePublished: "2026-04-16",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "How I Write CLAUDE.md Files That Actually Work (2026)",
                url: "https://avinashsangle.com/blog/claude-md-guide",
                datePublished: "2026-04-05",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Complete Guide to Clawdbot: Your Personal AI Assistant",
                url: "https://avinashsangle.com/blog/clawdbot-guide",
                datePublished: "2026-04-16",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
              {
                "@type": "BlogPosting",
                headline: "Complete Guide to Method CRM MCP Server",
                url: "https://avinashsangle.com/blog/method-crm-mcp",
                datePublished: "2026-01-24",
                author: { "@type": "Person", name: "Avinash Sangle" },
              },
            ],
          }),
        }}
      />

      {/* Hero Section */}
      <section className="hero-compact">
        <div className="container-project">
          <div className="hero-content">
            <h1 className="hero-title">Technical Blog & Case Studies</h1>
            <p className="hero-subtitle">
              Deep dives into AI Automation, DevOps Practices & Cloud Technologies
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="section section-alt">
        <div className="container-project">
          <h2 className="section-title mb-8">Featured Article</h2>
          <Card className="p-6">
            <div className="grid md:grid-cols-[1fr_2fr] gap-8 items-center">
              <CategoryIcon icon="Workflow" size="xl" className="mx-auto" />
              <div>
                <p className="text-accent font-semibold mb-2">AI DEVELOPMENT</p>
                <h3 className="text-2xl font-bold mb-4">Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Gemini Neon plans, Gemini Helium does the edits. How to set it up, which thinking
                  level to use, why the benchmarks disagree, and what one developer&apos;s quota log
                  shows.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Dec 26, 2026</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><CategoryIcon icon="Clock" size="sm" /> 10 min read</span>
                </div>
                <Button asChild>
                  <Link href="/blog/gemini-helium-agentic-coding-guide">Read Article →</Link>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* All Articles */}
      <section className="section">
        <div className="container-project">
          <h2 className="section-title mb-8">All Articles</h2>
          <div className="grid-2">
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Workflow" size="lg" animation="pulse" />
                <CardTitle>Gemini Helium in Antigravity Orchestrator: Setup, Cost, Limits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Pair a planner with Gemini Helium in Antigravity, with measured thinking-level costs
                  and a cost per solved task against Sonnet 5.6 and GPT.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Dec 26, 2026</span>
                  <span>•</span>
                  <span>10 min read</span>
                </div>
                <Link href="/blog/gemini-helium-agentic-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Cloud" size="lg" animation="pulse" />
                <CardTitle>Amazon Ergo in Claude Code: Bedrock Setup, Costs and Limits</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Set up Amazon Ergo with a pinned LiteLLM proxy or OpenRouter, and work out whether
                  it beats Sonnet 5.6 on cost once prompt caching is counted.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Dec 24, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/amazon-ergo-agentic-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="GitFork" size="lg" animation="pulse" />
                <CardTitle>Gemini Decisions API: Cheap, Calibrated Routing for AI Agents</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Use gemini-decision-1 to pick the tool and model tier before any generative call,
                  act only on confident answers, and compare it with OpenAI&apos;s and Jev&apos;s decision APIs.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Nov 17, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/gemini-decisions-api-agent-routing-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldAlert" size="lg" animation="pulse" />
                <CardTitle>How to Set Up DeepSeek Super-Agent (dsh-superagent) Safely</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Install dsh-superagent with its own GitHub account and DSH profile, keep it in
                  observe mode, and close the follow-up comment gap before it touches a public repo.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Nov 7, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/deepseek-super-agent-setup-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Scale" size="lg" animation="pulse" />
                <CardTitle>Gemini 4 Argon for Agentic Coding: When It Beats Opus 5.5</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  $2/$10 until November 30, then Opus 5.5 pricing. Benchmarks, a thinking_level
                  cost test, and the DISABLE_PROMPT_CACHING fix for Claude Code via LiteLLM.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Oct 20, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/gemini-4-argon-agentic-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldCheck" size="lg" animation="pulse" />
                <CardTitle>Apple&apos;s Full Disk Access Change: Audit Your AI Coding Agent</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Apple will tighten Full Disk Access over AI agents. Claude Code inherits the
                  grant from your terminal, and the sandbox is off by default. A 15-minute audit.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Oct 6, 2026</span>
                  <span>•</span>
                  <span>10 min read</span>
                </div>
                <Link href="/blog/macos-full-disk-access-ai-coding-agents" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Mic" size="lg" animation="pulse" />
                <CardTitle>Rules vs LLM for Dictation Cleanup: What I Measured on My Speech</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Offline rules beat two cloud LLMs on my everyday dictations. 50 of
                  146 LLM calls returned what the rules already had, so a 6-word gate
                  skips the model for short transcripts.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Oct 4, 2026</span>
                  <span>•</span>
                  <span>8 min read</span>
                </div>
                <Link href="/blog/rules-vs-llm-dictation-cleanup" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ScanEye" size="lg" animation="pulse" />
                <CardTitle>DeepSeek V4.1 Flash in Claude Code: Vision, Routing, Real Costs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  V4.1 Flash takes images, runs 8B active on input, and now goes in
                  every Claude Code slot. The <code>deepseek-flash</code> config, the
                  Anthropic blocks the endpoint drops, and peak-hour pricing in IST.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Sep 30, 2026</span>
                  <span>•</span>
                  <span>13 min read</span>
                </div>
                <Link href="/blog/deepseek-v4-1-flash-multimodal-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Package" size="lg" animation="pulse" />
                <CardTitle>Agent Plugins 1.0: Build One Plugin for Claude Code and Copilot</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  The new standard packages skills and MCP servers into one folder that
                  six clients read. Building one from scratch, the{" "}
                  <code>mcp.json</code> rules that fail validation quietly, and the
                  dual-manifest tree that also passes{" "}
                  <code>claude plugin validate</code>.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Aug 20, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/agent-plugins-getting-started-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Route" size="lg" animation="pulse" />
                <CardTitle>DeepSeek V4 Flash for Claude Code: Setup, Routing, and Real Costs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  DeepSeek V4 Flash 0731 beat its own flagship on nine agent benchmarks
                  at $0.14/$0.28 per 1M tokens. The{" "}
                  <code>ANTHROPIC_BASE_URL</code> block that routes Claude Code to it,
                  the claimed-vs-verified numbers, and where not to send it.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Aug 4, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/deepseek-v4-flash-agentic-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldAlert" size="lg" animation="pulse" />
                <CardTitle>Sandbox AI Agents: Lessons From the OpenAI Hugging Face Breach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  OpenAI&apos;s models escaped a sandbox and breached Hugging Face. The
                  three-link failure chain, why the same holes sit on your laptop, and
                  the Claude Code <code>settings.json</code> config that closes them.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jul 25, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/sandbox-ai-agents-hugging-face-breach" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Network" size="lg" animation="pulse" />
                <CardTitle>MCP Goes Stateless: Migrating Your Servers to the 2026 Spec</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  The 2026-07-28 spec removes the initialize handshake and{" "}
                  <code>Mcp-Session-Id</code> header. A maintainer&apos;s migration
                  guide with before/after request diffs, the new routing headers,
                  the Extensions framework, deprecations, and OAuth 2.1 hardening.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jul 23, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/mcp-stateless-spec-migration-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Braces" size="lg" animation="pulse" />
                <CardTitle>GPT-5.6 Programmatic Tool Calling: A Hands-On Developer Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Code mode lets GPT-5.6 write JavaScript that composes your tools
                  in an isolated V8 runtime. How it works in the Responses API,
                  programmatic vs direct calling, real token savings, and how it
                  maps to the MCP code execution pattern.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jul 19, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/gpt-5-6-programmatic-tool-calling-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Terminal" size="lg" animation="pulse" />
                <CardTitle>Kimi K3 for Agentic Coding: Claude Code + CLI Setup Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Moonshot&apos;s 2.8T open-weight model runs for agentic coding
                  two ways: routed into Claude Code via one env block, or the
                  native Kimi Code CLI. Pricing, benchmarks, local-run reality,
                  and an honest hybrid verdict.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jul 19, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/kimi-k3-agentic-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="PackageSearch" size="lg" animation="pulse" />
                <CardTitle>How to Defend AI Coding Agents Against HalluSquatting Attacks</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  HalluSquatting turns predictable AI hallucinations into malware
                  delivery. Why lockfiles and cooldowns do not stop it, plus the
                  PreToolUse hook, sandbox config, and .npmrc settings that do.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jul 15, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/hallusquatting-defense-ai-coding-agents" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Bot" size="lg" animation="pulse" />
                <CardTitle>GPT-5.6 Sol Ultra Mode: How Cooperative Subagents Actually Work</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Sol Ultra puts subagent orchestration inside the model. What
                  cooperative subagents are, GPT-5.6 pricing and Codex
                  availability, the METR cheating flag, and how it compares to
                  Claude Code dynamic workflows.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jul 9, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/gpt-5-6-sol-ultra-cooperative-subagents" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Cpu" size="lg" animation="pulse" />
                <CardTitle>How to Run GLM-5.2 Locally for AI Coding (2026 Guide)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  GLM-5.2 is 2026&apos;s top open-weight coding model. Run it with
                  llama.cpp and Unsloth quants - the hardware you need, the right
                  quant for coding, and when a cloud API still makes more sense.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jun 29, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/glm-5-2-local-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Users" size="lg" animation="pulse" />
                <CardTitle>Claude Tag for Engineering Teams: A Practical Setup Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Claude Tag is Anthropic&apos;s persistent AI teammate in Slack.
                  Wire it into engineering: connect MCP servers, scope channel
                  access, use ambient mode safely, and control token costs.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jun 25, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/claude-tag-engineering-teams-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Cpu" size="lg" animation="pulse" />
                <CardTitle>Apple Core AI: Run Open-Weight Models On-Device for Free</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Apple Core AI runs open-weight models like Qwen and Mistral on
                  Apple Silicon with zero token cost. Convert PyTorch with
                  coreai-torch, load via the Swift API, and quantize for mobile.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jun 20, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/apple-core-ai-on-device-inference-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldAlert" size="lg" animation="pulse" />
                <CardTitle>LiteLLM CVE-2026-42271: Patch, Rotate, and Harden the RCE</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  CVE-2026-42271 chains with the Starlette BadHost bypass
                  (CVE-2026-48710) for unauthenticated RCE on the AI gateway.
                  Detect exposure, upgrade to 1.83.7, rotate every key, and
                  harden the MCP test endpoints.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jun 16, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/litellm-mcp-exploit-response-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="GitBranch" size="lg" animation="pulse" />
                <CardTitle>Claude Code Fable 5: Model Routing, Fallbacks, Cost Control</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Fable 5 launched at 2x Opus 4.8&apos;s price alongside the new{" "}
                  <code>fallbackModel</code> setting. Chain configuration, the
                  safety classifier that reroutes sessions to Opus 4.8, and a
                  task routing table for all three models.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jun 11, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/claude-code-fable-5-model-routing" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Workflow" size="lg" animation="pulse" />
                <CardTitle>Claude Code Dynamic Workflows: When They&apos;re Worth the Cost</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Dynamic workflows fan a task across up to 1,000 subagents.
                  Which tasks justify the cost, how to bound the agent count,
                  what ultracode costs, and when a single session still wins.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 30, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/claude-code-dynamic-workflows-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Brain" size="lg" animation="pulse" />
                <CardTitle>Persistent Memory for AI Coding Agents Beyond CLAUDE.md</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Three tiers of persistent memory in 2026: CLAUDE.md,
                  MCP servers (agentmemory, claude-mem), and Anthropic&apos;s
                  Memory tool plus Dreaming. Benchmarks and a decision matrix.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 29, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/persistent-memory-ai-coding-agents" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Terminal" size="lg" animation="pulse" />
                <CardTitle>Qwen Code CLI: Getting Started Guide for AI Coding 2026</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Install Qwen Code, fix the post-OAuth authentication mess,
                  and see where Alibaba&apos;s open-source terminal agent
                  actually beats Claude Code. CI/CD recipe + 1M-context reality check.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 26, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/qwen-code-getting-started" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Zap" size="lg" animation="pulse" />
                <CardTitle>Gemini 3.5 Flash for Agentic Coding: A Claude Coder&apos;s Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Gemini 3.5 Flash beats Gemini 3.1 Pro on agent benchmarks at
                  $1.50/$9 per 1M tokens. When to route tasks from Claude
                  Code, the thinking_level trap, and a 40-line MCP agent.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 27, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/gemini-3-5-flash-agentic-coding-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ArrowRightLeft" size="lg" animation="pulse" />
                <CardTitle>Gemini CLI to Antigravity CLI: Migration Guide & Alternatives</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Gemini CLI stops on June 18, 2026. Step-by-step migration to
                  the new <code>agy</code> binary, free-tier rate-limit math,
                  and when to switch to Claude Code or Codex CLI instead.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 21, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/gemini-cli-to-antigravity-cli-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldAlert" size="lg" animation="pulse" />
                <CardTitle>OpenAI Codex Security GitHub Setup Guide: 2026 Walkthrough</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Set up OpenAI Codex Security on GitHub end-to-end: connect a repo,
                  edit the threat model, triage validated findings, ship patches as
                  PRs. 74% TPR vs Semgrep 20% and Snyk 28% in independent testing.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 14, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/codex-security-github-setup" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ClipboardCheck" size="lg" animation="pulse" />
                <CardTitle>Claude Managed Agents Outcomes: Auto-Grading Agent Work</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Outcomes hands the agent a rubric, a separate grader checks
                  every draft, and the loop iterates until the artifact passes.
                  Rubric anti-patterns, the five result states,{" "}
                  <code>max_iterations</code> tuning, and the cost math.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 12, 2026</span>
                  <span>•</span>
                  <span>13 min read</span>
                </div>
                <Link href="/blog/claude-managed-agents-outcomes" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="GitPullRequestArrow" size="lg" animation="pulse" />
                <CardTitle>Running claude ultrareview in CI/CD: GitHub Actions Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Claude Code 2.1.120 added <code>claude ultrareview</code> as a non-interactive
                  CLI subcommand. The OAuth token gotcha, a copy-pasteable GitHub Actions
                  workflow, <code>--json</code> parsing with <code>jq</code>, and a cost
                  control playbook.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 3, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/ultrareview-ci-cd-pipelines" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Boxes" size="lg" animation="pulse" />
                <CardTitle>MCP Code Execution Pattern: A Hands-On Claude Code Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Three MCP servers can eat 72% of a 200K context window. The code execution
                  pattern compares against dynamic toolsets and Tool Search, with a working
                  Python build and Claude Code v2.1.121 <code>alwaysLoad</code> config.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 3, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/mcp-code-execution-pattern" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldHalf" size="lg" animation="pulse" />
                <CardTitle>Regression-Proof Claude Code Workflows: Pin, Lock, Test</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  After Anthropic&apos;s April 2026 postmortem revealed three Claude Code
                  regressions, here is the practitioner playbook: pin the CLI, lock effort,
                  allowlist models, add a regression-detecting stop hook, keep fixtures.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 28, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/regression-proofing-claude-code-workflows" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldAlert" size="lg" animation="pulse" />
                <CardTitle>Harden Claude Code GitHub Actions: Prompt Injection Defense</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Defend Claude Code workflows against the April 2026 Comment and Control
                  CVE. Tool allowlists, OIDC via Bedrock, script caps, egress blocks, and a
                  before/after hardened workflow.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 25, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/hardening-ai-agents-cicd-prompt-injection" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="ShieldCheck" size="lg" animation="pulse" />
                <CardTitle>Claude Code Security Review GitHub Action: 2026 Setup Guide</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Workflow YAML, false positive tuning, token cost math, and a layered
                  pipeline with Semgrep and Snyk for Anthropic&apos;s official security review action.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 22, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/claude-code-security-review-github-actions" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Terminal" size="lg" animation="pulse" />
                <CardTitle>Getting Started with the ant CLI: Deploy Claude Agents</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Install the ant CLI, create your first managed agent, and deploy it in
                  under 10 minutes. YAML version control, scripting patterns, and CI/CD.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 18, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/ant-cli-getting-started" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="DollarSign" size="lg" animation="pulse" />
                <CardTitle>Claude Code Cost Tracking: Monitor and Cut Your Spending</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Track what you spend in Claude Code with built-in commands, hidden JSONL
                  logs, and tools like ccusage. Plus 7 tips to cut token costs by 50%.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 16, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/claude-code-cost-tracking" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Bot" size="lg" animation="pulse" />
                <CardTitle>Claude Managed Agents vs Agent SDK: Which to Use?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Practical decision framework for Claude Managed Agents vs the Agent SDK.
                  Pricing breakdown with worked examples, MCP integration notes, and when to
                  pick each option for your workload.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> May 17, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/claude-managed-agents" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Shield" size="lg" animation="pulse" />
                <CardTitle>Claude Mythos: What It Means for Devs Who Can&apos;t Use It</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Anthropic locked Claude Mythos to 12 Project Glasswing partners. What the
                  benchmarks, pricing, and restricted access mean for everyday developers, plus
                  what to do while waiting for public release.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 9, 2026</span>
                  <span>•</span>
                  <span>11 min read</span>
                </div>
                <Link href="/blog/claude-mythos-preview" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Cpu" size="lg" animation="pulse" />
                <CardTitle>Gemma 4 Models: Which One Should You Actually Use?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Tested all 4 Gemma 4 model sizes locally. Includes RAM requirements, Ollama setup,
                  comparison with Llama 4 and Mistral, and a practical guide to picking the right variant.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 16, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/gemma-4-models-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="FileText" size="lg" animation="pulse" />
                <CardTitle>How I Write CLAUDE.md Files That Actually Work</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Real production CLAUDE.md examples from my Next.js site. Learn the anatomy of
                  an effective file, 7 common mistakes, and when to use hooks vs CLAUDE.md vs custom commands.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 5, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/claude-md-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Bot" size="lg" animation="pulse" />
                <CardTitle>Complete Guide to Clawdbot</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Set up your own personal AI assistant that works on WhatsApp, Telegram, Discord, 
                  and more. Self-hosted with persistent memory and proactive notifications.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Apr 16, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/clawdbot-guide" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader>
                <CategoryIcon icon="Building2" size="lg" animation="pulse" />
                <CardTitle>Complete Guide to Method CRM MCP Server</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Learn how to set up and use the Method CRM MCP Server to enable AI assistants 
                  like Claude to interact with your CRM data through natural language.
                </p>
                <div className="flex gap-4 items-center flex-wrap text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1"><CategoryIcon icon="Calendar" size="sm" /> Jan 24, 2026</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link href="/blog/method-crm-mcp" className="project-link">
                  Read Article →
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="section">
        <div className="container-project">
          <SectionHeader title="Topics I'll Cover" centered />
          <div className="grid-2">
            <Card>
              <CardHeader>
                <CategoryIcon icon="Bot" size="lg" animation="pulse" />
                <CardTitle>AI & Automation</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="skill-list">
                  <li>Model Context Protocol deep dives</li>
                  <li>AI agent development</li>
                  <li>Generative AI integration</li>
                  <li>Conversational interface design</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CategoryIcon icon="Wrench" size="lg" animation="pulse" />
                <CardTitle>DevOps & CI/CD</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="skill-list">
                  <li>Jenkins automation techniques</li>
                  <li>Pipeline optimization</li>
                  <li>Infrastructure as Code</li>
                  <li>ChatOps best practices</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CategoryIcon icon="Cloud" size="lg" animation="pulse" />
                <CardTitle>Cloud Architecture</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="skill-list">
                  <li>Multi-cloud strategies</li>
                  <li>AWS/Azure/GCP comparisons</li>
                  <li>Serverless architectures</li>
                  <li>Cloud cost optimization</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CategoryIcon icon="Code" size="lg" animation="pulse" />
                <CardTitle>Development</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="skill-list">
                  <li>Go programming tutorials</li>
                  <li>Python best practices</li>
                  <li>API design patterns</li>
                  <li>Microservices architecture</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stay Connected */}
      <section className="section section-alt">
        <div className="container-project text-center">
          <SectionHeader
            title="Stay Connected"
            subtitle="Follow me on GitHub and LinkedIn to get notified when I publish new content"
            centered
          />
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild>
              <Link href="https://github.com/avisangle" target="_blank" rel="noopener noreferrer">
                Follow on GitHub
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link
                href="https://www.linkedin.com/in/avinashsangle/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
