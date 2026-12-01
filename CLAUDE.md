# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Avinash Sangle (avinashsangle.com) - a Next.js 16 app with shadcn/ui components, deployed to Vercel. The site features project showcases, technical blog posts, and comprehensive SEO optimization.

## Writing Rules - No AI Tells

Applies to every piece of prose in this repo: blog posts, video scripts, social drafts, docs, PR
bodies, and chat replies. Full ruleset with rationale and precedence: `.claude/writing-rules.md`.
Read that file before writing or editing any long-form content.

> Write like a person, not a model. Never use: negative parallelism ("it's not X, it's Y"),
> rule-of-three lists or adjective triplets by default, false ranges ("from X to Y" where there's
> no spectrum), significance inflation ("plays a vital role", "stands as a testament", "underscores
> the importance", "marks a turning point"), or closing summaries that restate what you just said.
> Drop the vocabulary tics: delve, tapestry, landscape, testament, pivotal, crucial, robust,
> foster, underscore, intricate, seamless, leverage (as a verb), navigate (figurative), realm,
> journey, ever-evolving, in today's fast-paced world. No bolded **Term:** definition lists, no
> emoji in headers, no headers or bullets on content that's really a paragraph. Vary sentence
> length: don't let every sentence land at the same rhythm. Use en dashes for numeric ranges
> (1990–2000). State claims directly; don't hedge things that aren't uncertain. No sycophantic
> openers ("Great question!") and no "I hope this helps" closers.

**Em dash override:** published content (blog, video scripts, social drafts) must contain zero em
dashes - use a comma, colon, parentheses, or hyphen. Internal docs and chat may use one rarely.

## Tech Stack

- **Framework:** Next.js 16 (App Router), server-rendered on Vercel
- **Styling:** Tailwind CSS 4 with shadcn/ui components
- **Icons:** Lucide React (replaced emojis throughout)
- **Fonts:** Plus Jakarta Sans (sans), IBM Plex Mono (mono)
- **Deployment:** Vercel (auto-deploys on push to `main` from the connected Git repo)
- **Domain:** Custom domain (avinashsangle.com); Cloudflare DNS-only (not proxied — traffic goes straight to Vercel)

## Development Commands

```bash
# Development server (runs on localhost:3000)
npm run dev

# Production build (Vercel runs this on deploy)
npm run build

# Lint
npm run lint
```

## Critical Architecture Rules

### 1. Vercel Deployment Configuration

The site runs as a standard Next.js app on Vercel (no static export). `next.config.ts` defines server-side `redirects()` (legacy `.html` URLs → clean routes, www→apex, old blog subdomain), which require Vercel's runtime — they would not work under static export.

**Important:** Server features (redirects, dynamic routes, Image Optimization) are available since the app is server-rendered on Vercel. Pages are still mostly static/SSG by default for SEO and speed.

### 2. shadcn/ui Components - DO NOT MODIFY

**Critical Rule:** NEVER modify files in `src/components/ui/`. These are shadcn/ui components installed via CLI.

**To customize styling:**
- Use `src/app/globals.css` for global styles and custom CSS classes
- Apply Tailwind classes directly in page files (`src/app/**/page.tsx`)
- Modify layout components (`src/components/navbar.tsx`, `src/components/footer.tsx`)
- Use the `cn()` utility from `@/lib/utils` for conditional classes

**Files to NEVER edit:**
- `src/components/ui/*` (all shadcn/ui components)

**Files where styling changes are allowed:**
- `src/app/globals.css`
- `src/app/**/page.tsx` (page files)
- `src/components/navbar.tsx`
- `src/components/footer.tsx`
- Custom components outside `/ui` folder

### 3. Icon System

The site uses Lucide React icons exclusively (no emojis):

```tsx
import { CategoryIcon } from "@/components/icons/category-icon"

// Usage
<CategoryIcon
  icon="Code"           // Any Lucide icon name
  size="md"             // sm | md | lg | xl
  animation="float"     // float | pulse | hover-rotate | static
  variant="circle"      // default | circle | square
/>
```

**Never add emojis to the codebase** unless explicitly requested by the user.

## Deployment Architecture

### Vercel (current)

Vercel is connected to the Git repo and auto-deploys on every push to `main` (runs `npm ci` + `npm run build`, serves the Next.js output). Preview deployments are created for other branches/PRs. No CI workflow is needed for deploys.

The old GitHub Pages workflow is retained but disabled at `.github/workflows/deploy.yml.disabled`. The legacy `public/.nojekyll` and `public/CNAME` files are GitHub Pages artifacts and no longer used by Vercel.

**Important Files in `public/` folder:**
- `robots.txt` - Search engine directives
- `llms.txt` - Markdown site map for AI crawlers; append each new post
- `589c30d54f9f3681d19765a4f3dd71b6.txt` - IndexNow key (intentionally public)

The sitemap is **not** in `public/`. It is generated by `src/app/sitemap.ts` - see
Sitemap Management below.

### Routing Structure

```
/                           # Homepage (src/app/page.tsx)
/blog                       # Blog index (src/app/blog/page.tsx)
/blog/[article-slug]        # Blog articles (src/app/blog/[slug]/page.tsx)
/projects                   # Projects index (src/app/projects/page.tsx)
/projects/[project-slug]    # Project pages (src/app/projects/[slug]/page.tsx)
```

**Blog Migration:** Previously at `blog.avinashsangle.com` subdomain, now consolidated into main site at `/blog`.

## SEO Requirements

All pages must include comprehensive metadata for search engines (Google, Bing):

### Title & Description Limits (Bing Requirements)

**The root layout (`src/app/layout.tsx`) applies `template: "%s | Avinash Sangle"`, which
appends 17 characters to every page's `metadata.title`.** Budget for the *rendered* title,
not the string you type — this is the single easiest way to ship a "Title too long" defect:

- **`metadata.title`:** 38-43 characters. Rendered = your string + 17, and must stay **≤ 60**.
  Hard ceiling is 53 (= 70 rendered), the point at which Bing reports "Title too long".
- **`openGraph.title` / `twitter.title` / `TechArticle` headline / visible `<h1>`:** 55-65
  characters. These get **no** template suffix, so they can carry the fuller, descriptive title.
- **Description:** 130-160 characters (Bing prefers 150-160). No template applies.

Verify the rendered length rather than trusting the count in your editor:

```bash
curl -s https://avinashsangle.com/<route> | grep -o "<title>[^<]*</title>"
```

As of 2026-07-15, 27 of 42 pages exceed 70 rendered (worst: `projects/reddit-agent` at 91)
because this rule previously read "Title: 55-65 characters" without noting the suffix.
Do not follow that older guidance — it guarantees the defect.

### Required Metadata Structure

```tsx
export const metadata: Metadata = {
  // 38-43 chars: the layout template appends " | Avinash Sangle" (+17) -> keep rendered <= 60
  title: "Page Title (38-43 chars)",
  description: "Meta description (130-160 chars)",
  keywords: ["keyword1", "keyword2"],
  authors: [{ name: "Avinash Sangle" }],

  openGraph: {
    title: "Fuller descriptive title (55-65 chars — no template suffix applied)",
    description: "OG Description",
    url: "https://avinashsangle.com/page-url",
    type: "article", // or "website"
    images: [{ url: "https://avinashsangle.com/og-image.png" }],
  },

  twitter: {
    card: "summary_large_image",
    title: "Twitter Title",
    description: "Twitter Description",
    creator: "@AvinashSangle",
  },
}
```

### Required JSON-LD Schemas

Blog articles need:
- `TechArticle` schema with headline, description, author, datePublished
- `BreadcrumbList` schema for navigation

Project pages need:
- `SoftwareApplication` schema
- `BreadcrumbList` schema
- `FAQPage` schema (2 Q&As minimum)

## Sitemap Management

**Location:** `src/app/sitemap.ts` (generates `/sitemap.xml` at build time)

There is no `public/sitemap.xml`. A checked-in copy used to exist and was removed in
July 2026: it was shadowed by this route, so it silently went stale (24 stale URLs vs
40 live) and broke IndexNow submissions. Do not reintroduce one.

When adding a new page, add an entry to the relevant array in `src/app/sitemap.ts`:
- Set `lastModified` to the publish date (format: YYYY-MM-DD)
- Priority and change frequency are derived in the route; no manual `<priority>` needed

**URLs must be canonical - no trailing slash.** The app uses the Next.js default
`trailingSlash: false`, so `/blog/<slug>/` returns a 308 redirect to `/blog/<slug>`.
A trailing slash anywhere (sitemap, `alternates.canonical`, IndexNow submission) makes
Bing report "The inspected URL is a redirect and cannot be indexed."
`scripts/submit_indexnow.py` reads the live sitemap and refuses redirect URLs.

## Component Structure

### Custom Components (can be modified)

- `src/components/navbar.tsx` - Site navigation with dark mode toggle
- `src/components/footer.tsx` - Site footer with social links
- `src/components/breadcrumb.tsx` - Breadcrumb navigation
- `src/components/section-header.tsx` - Reusable section headers
- `src/components/contact-form.tsx` - Contact form with validation
- `src/components/icons/category-icon.tsx` - Lucide icon wrapper

### Layout Pattern

All pages use the root layout (`src/app/layout.tsx`):
- Wraps content with ThemeProvider (next-themes)
- Includes Navbar and Footer
- Uses Plus Jakarta Sans and IBM Plex Mono fonts

## Common Patterns

### Page Structure Template

```tsx
import { Metadata } from "next"
import { CategoryIcon } from "@/components/icons/category-icon"
import { Breadcrumb } from "@/components/breadcrumb"
import { SectionHeader } from "@/components/section-header"

export const metadata: Metadata = {
  // ... SEO metadata
}

export default function PageName() {
  return (
    <>
      {/* JSON-LD Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({ /* schema */ })
      }} />

      <div className="container mx-auto px-6 py-12">
        <Breadcrumb items={[...]} />

        <SectionHeader
          icon={<CategoryIcon icon="IconName" />}
          title="Page Title"
          description="Page description"
        />

        {/* Page content */}
      </div>
    </>
  )
}
```

### Adding Blog Articles

1. Create folder: `src/app/blog/[article-slug]/`
2. Add `page.tsx` with full metadata and schemas
3. Update `src/app/blog/page.tsx` to list the article
4. Add to the `blogPosts` array in `src/app/sitemap.ts`
5. Append to `public/llms.txt`
6. Ensure title/description meet Bing character limits

### Adding Project Pages

1. Create folder: `src/app/projects/[project-slug]/`
2. Add `page.tsx` with metadata and schemas
3. Update projects index or navigation as needed
4. Add to the `projects` array in `src/app/sitemap.ts`

## Important Notes

- **No emojis:** Use Lucide icons via `CategoryIcon` component
- **Server-rendered on Vercel:** Dynamic server features (redirects, dynamic routes, Image Optimization) are available
- **Year context:** Current year is 2026 (update dates accordingly)
- **Git workflow:** Commit with descriptive messages, always include Co-Authored-By line
- **Deploy:** Vercel auto-builds and deploys on push to `main` (no `./out` upload step)
- **Previous issue:** Separate `avisangle/blog` repo had Pages enabled, causing routing conflicts (now disabled)

## Analytics

- **Google Analytics 4** (`G-89KDVPLEKW`) — gtag wired in `src/app/layout.tsx`, gated to production builds only.
- **Vercel Web Analytics** — `<Analytics />` in `src/app/layout.tsx` (cookieless). Must be enabled in the Vercel project dashboard to collect data.
- **Cloudflare Web Analytics** — not functional: the site is not proxied through Cloudflare (DNS-only), so its edge beacon is never injected.

## Cloudflare Configuration

- Custom domain: avinashsangle.com
- DNS managed via Cloudflare (DNS-only / grey-cloud — points to Vercel, not proxied)
- Previous CNAME record for `blog` subdomain removed during consolidation
