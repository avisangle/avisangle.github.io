# Topic Brief - macOS Full Disk Access for Coding Agents

**Source:** https://avinashsangle.com/blog/macos-full-disk-access-ai-coding-agents
**Format suggested:** short
**Slug:** macos-full-disk-access-ai-coding-agents

## Hook
Switching Full Disk Access off for the terminal still left the agent able to read `~/.ssh`.

## Key bullets
- Claude Code never requests Full Disk Access; it inherits the terminal's grant.
- One old grant (iTerm2 for a backup tool) covers every agent run in that terminal.
- With FDA off, `~/Library/Messages`, `Mail` and `Safari` return "Operation not permitted".
- `~/.ssh`, cloud credentials and `.env` files are outside FDA and stay readable.
- The Claude Code sandbox is off by default; turning it on with read limits closes the gap.

## Demoable code
```bash
ls ~/Library/Messages   # Operation not permitted
ls ~/.ssh               # agent  config  github-app-key.pem
```

```json
{ "sandbox": { "filesystem": { "denyRead": ["~/"], "allowRead": ["."] } } }
```

## Numbers to animate
- 3 protected folders blocked, 1 SSH folder listed
- 15-minute fix, 4 steps

## Canonical URL
https://avinashsangle.com/blog/macos-full-disk-access-ai-coding-agents

## SEO seed
- Working title: Full Disk Access Off, SSH Keys Still Readable
- Tags: macos full disk access, claude code sandbox, ai coding agent security, ssh keys

## News peg

**Release:** Apple tightens Full Disk Access, citing AI agents (2026-10-02)
**Source:** Apple announcement covered in the blog post
**Why it pegs this topic:** Apple named AI agents as the reason for the change, which is exactly the inheritance problem the post tests.
**How to use it in the script:** first line after the hook; frame the video as "Apple is fixing part of this, here's the part it won't fix".
