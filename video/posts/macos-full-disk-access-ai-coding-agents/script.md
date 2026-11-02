# Video Script - Full Disk Access Off, SSH Keys Still Readable

**Format:** short
**Voice:** Brian
**Target spoken duration:** ~69s
**Blog post:** https://avinashsangle.com/blog/macos-full-disk-access-ai-coding-agents
**Theme:** terminal (scanlines backdrop, glitch cuts)

---

## Full VO (continuous)

> I switched off Full Disk Access for my terminal, and my AI agent could still read my SSH keys. Apple just said it's tightening that permission because of AI agents. Claude Code never asks for it. It borrows whatever your terminal has, so a grant you gave iTerm years ago for a backup tool now covers every agent you run there, your Mail, your Messages, your Safari history. So I turned it off and tested. Those three folders came back blocked. Then I listed my SSH folder, and there were my keys. That permission only guards a few Apple folders. Your SSH keys, cloud logins and project secrets sit in your home folder, and the Claude Code sandbox that would block them is off by default. The fix takes fifteen minutes. Turn your terminal off in that settings pane, restart it, then switch the sandbox on and limit reads to the project you're in. If you run any coding agent from a Mac terminal, check that pane today. Mine looked safe and wasn't. Full checklist, link in the description.

**179 words / 68.6s.**

---

## Scene-marked

### [scene-1: hook] - KineticHook (scramble)
> I switched off Full Disk Access for my terminal, and my AI agent could still read my SSH keys.

### [scene-2: inherit] - SettingsToggles, then RadialHub
> Apple just said it's tightening that permission because of AI agents. Claude Code never asks for it. It borrows whatever your terminal has, so a grant you gave iTerm years ago for a backup tool now covers every agent you run there,

### [scene-3: data] `bridge: true` - RadialHub continues (data nodes light)
> your Mail, your Messages, your Safari history.

### [scene-4: test] - TerminalDemo
> So I turned it off and tested. Those three folders came back blocked. Then I listed my SSH folder, and there were my keys.

### [scene-5: gap] - FileTree scan, then AlertCard
> That permission only guards a few Apple folders. Your SSH keys, cloud logins and project secrets sit in your home folder, and the Claude Code sandbox that would block them is off by default.

### [scene-6: fix] - StepList
> The fix takes fifteen minutes. Turn your terminal off in that settings pane, restart it, then switch the sandbox on and limit reads to the project you're in.

### [scene-7: outro] - KineticHook (who/when), then EndCard
> If you run any coding agent from a Mac terminal, check that pane today. Mine looked safe and wasn't. Full checklist, link in the description.
