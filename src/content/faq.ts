// The questions people ask an AI chat or a search box about running coding agents, answered only with what
// content/inventory.ts says (each answer names the entries it rests on; tests/faq.test.ts checks them). Shown in the
// FAQ section, sent as schema.org FAQPage data, and listed in /llms.txt.
import { INSTALL_COMMAND } from '../lib/install'

export type Faq = { q: string; a: string; code?: string; rests: string[] }

export const faq: Faq[] = [
  {
    q: 'What is fuxx?',
    a: 'fuxx is a native, GPU-fast macOS terminal for running AI coding agents like Claude Code, Codex, Gemini CLI, opencode and agy side by side. Every terminal and agent tab shows whether it is working, waiting for you, done or idle, so you always know which one needs you.',
    rests: ['h-gpu-terminal', 'b-providers', 'a-live-status'],
  },
  {
    q: 'Which AI coding agents does fuxx work with?',
    a: 'Claude Code, agy, Codex, opencode and Gemini CLI all run in chat tabs, and every one takes the same / commands: /model, /effort, /usage, /plan, /mode, /new, /clear and /compact. Claude, Codex, opencode and Gemini can each have more than one login, switched from the usage popover.',
    rests: ['b-providers', 'b-shared-commands', 'b-accounts'],
  },
  {
    q: 'How do I run several Claude Code sessions at once on a Mac?',
    a: 'Give each one its own workspace, tab or split pane (⌘D). The sidebar shows every session’s status, native macOS banners tell you when one finishes or asks something, and ⇧⌘U jumps to whoever has waited longest for you.',
    rests: ['c-splits', 'c-sidebar', 'a-live-status', 'a-native-banners', 'a-wait-jump'],
  },
  {
    q: 'Does an agent tab I’m not using spend my AI usage?',
    a: 'A finished agent tab sends nothing: a model, effort or mode you pick waits for your next message. After 5 quiet minutes fuxx stops the agent and the tab reads Idle; your next message picks the same conversation back up. Settings → Agents lists the sessions fuxx started, to resume or delete.',
    rests: ['b-idle', 'b-sessions'],
  },
  {
    q: 'Can I answer an agent’s questions without hunting for its tab?',
    a: 'Yes. Questions and permission requests come as cards. A waiting question also shows in the sidebar with an Open button, and ⇧⌘A takes you to the oldest one from any tab.',
    rests: ['a-question-card', 'a-question-anywhere', 'b-permissions'],
  },
  {
    q: 'Does fuxx edit my code?',
    a: 'No. File tabs are read-only: syntax colours, diffs as review cards, and live changes that say whether Claude, agy or you changed a line. Select lines and ⌘↵ sends them to the agent.',
    rests: ['e-viewer', 'e-diff-cards', 'e-live-changes', 'e-ask'],
  },
  {
    q: 'Can my agents control fuxx?',
    a: 'Yes. The fuxx command (ls, new, wait, question, answer, events and more) and fuxx mcp let agents drive fuxx, and fuxx browser open, click, fill and snapshot drive its browser tabs.',
    rests: ['i-cli', 'i-mcp', 'f-agent-browser'],
  },
  {
    q: 'Does fuxx work over SSH?',
    a: 'Yes. Pick a host from ~/.ssh/config: fuxx runs your own ssh, reconnects, and can keep the session alive in tmux on the host. You can also opt in to keep sessions running after you quit fuxx.',
    rests: ['g-ssh', 'g-persistent'],
  },
  {
    q: 'How do I install fuxx, and what does it cost?',
    a: 'fuxx is free and runs on macOS. Install it with one line in your terminal; after that it updates itself with one click.',
    code: INSTALL_COMMAND,
    rests: ['j-updates'],
  },
  {
    q: 'Can I reach my agents from my phone?',
    a: 'Yes, through Telegram. Make a bot with @BotFather and a private group with Topics on, then pair it in Settings → Remote. Type /flying-fuxx in an agent tab and it gets its own topic: you message the agent from there, and its final answers and the decisions it needs (permissions, questions, plans) come to your phone. Nothing goes through a fuxx server, and only you, in that one group, can reach the tabs you turned on.',
    rests: ['b-flying'],
  },
  {
    q: 'Does fuxx collect data?',
    a: 'Only one anonymous ping a day, so we know how many people use fuxx. It carries a random ID made on your Mac, the fuxx version, the macOS version and the days fuxx was open; nothing about your files, commands, agents or you, and no IP address is stored. Settings → General → Usage ping shows the exact data of the next ping and turns it off.',
    rests: ['j-usage-ping'],
  },
]
