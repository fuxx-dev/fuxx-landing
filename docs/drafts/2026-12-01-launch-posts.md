# Launch post drafts (2026-12-01, updated for v0.14.0 on 2026-12-08)

Drafts only: nothing here is posted. Every claim is from `src/content/inventory.ts` or the site's description.
Before posting, read each community's rules (self-promotion, flair, "Show" format) and change anything that
doesn't sound like you.

---

## Show HN

**Title** (80 characters max):

> Show HN: fuxx – a macOS terminal that tells you which coding agent needs you

**URL:** https://fuxx.fitzfitz.site

**Text:**

I run several coding agents at once (Claude Code, Codex, Gemini CLI, agy) and kept losing track of which one was
waiting on me. fuxx is the terminal I built for that.

It's a native, GPU-rendered macOS terminal (Rust, GPUI, alacritty_terminal). Every terminal and agent tab shows
whether it is working, waiting for you, done or idle, in the sidebar, on the tab and in the status bar. Native
banners open the right terminal, and ⇧⌘U jumps to whoever has waited longest.

Claude Code, agy, Codex, opencode and Gemini CLI also run as chat tabs, and every one takes the same / commands
(/model, /effort, /usage, /plan, /mode, /new, /clear, /compact). Claude's questions and permission requests come as
cards, subagents get their own view, and a finished turn folds to one line ("Worked for 5m 41s · 9 steps") over the
agent's answer. A tab you're done with sends nothing: after 5 quiet minutes the agent stops and the tab reads Idle,
and your next message picks the same conversation back up.

File tabs are read-only on purpose: fuxx shows diffs and live changes but never edits your code. There's a `fuxx`
CLI and `fuxx mcp`, so agents can drive it too.

Free, macOS only for now. Install: `curl -fsSL https://fuxx.fitzfitz.site/install | sh`
Source: https://github.com/fitzfitz/fuxx-cli

I'd love to hear what you'd want from a terminal built around agents.

---

## r/ClaudeAI

**Title:**

> I built a Mac terminal for running several Claude Code sessions at once

**Text:**

When I have three or four Claude Code sessions going, the hard part isn't the code, it's noticing which one
stopped to ask me something. So I built fuxx, a native macOS terminal around that.

- Every session shows its status (working, waiting, done, idle) in the sidebar and on its tab.
- Native banners open the right terminal; ⇧⌘U jumps to whoever has waited longest, ⇧⌘A to the oldest question.
- Claude Code runs as a chat tab: questions and permission requests as cards, subagents in their own view,
  background shells with a stop button, and each finished turn folded to one "Worked for … · N steps" line.
- Rewind to any message you sent, with Claude's checkpoints.
- More than one Claude login: Add account runs Claude's own sign-in (a subscription or API billing), and the usage
  popover switches between them.
- A quiet tab sends nothing. After 5 minutes the agent stops and the tab reads Idle; your next message picks the
  same conversation back up. Settings → Agents lists the sessions fuxx started, to resume or delete.
- Codex, opencode, Gemini CLI and agy run as chat tabs too, with the same / commands.

Free, macOS: https://fuxx.fitzfitz.site (source on GitHub: https://github.com/fitzfitz/fuxx-cli).
Feedback welcome, especially from people juggling many sessions.

---

## r/commandline

**Title:**

> fuxx: a GPU terminal for macOS built around AI coding agents (Rust, alacritty_terminal)

**Text:**

fuxx is a native macOS terminal written in Rust (GPUI for the app, alacritty_terminal for the terminal core).
It's a real terminal first: scrollback, clickable links, ligatures, Nerd Font prompt icons, split panes, SSH
hosts from ~/.ssh/config with tmux to keep sessions alive, and command blocks (a bar per command, red when it
failed).

What's different is that it's built for running coding agents (Claude Code, Codex, Gemini CLI, opencode, agy)
side by side: each terminal shows whether it is working, waiting for you, done or idle, and banners say which
command finished and how ("cargo test · Failed (exit 101) after 40s"). The agents also run as chat tabs with the
same / commands, and from the + menu Codex, opencode and Gemini run as their own CLI in a terminal tab.

Scriptable: `fuxx ls | new | wait | question | answer | events`, plus `fuxx mcp`.

Install: `curl -fsSL https://fuxx.fitzfitz.site/install | sh` · Source: https://github.com/fitzfitz/fuxx-cli

---

## Awesome-list entry (for pull requests to lists like awesome-claude-code or awesome-rust)

> - [fuxx](https://github.com/fitzfitz/fuxx-cli) - A native, GPU-fast macOS terminal for running Claude Code,
>   Codex, Gemini CLI and other coding agents side by side; shows which one needs you.

---

## Product Hunt

**Tagline** (60 characters max):

> A Mac terminal that tells you which AI agent needs you

**Description** (260 characters max):

> A native macOS terminal for running Claude Code, Codex, Gemini CLI and other AI coding agents side by side. Live
> status on every tab, banners that open the right terminal, the same / commands in every agent's chat tab, and
> idle tabs that send nothing. Free.
