import type { IconName } from '../components/Icon'

export type Chapter = {
  id: string
  title: string
  /** A small Lucide icon beside the title. */
  icon: IconName
  lede: string
  capabilities: string[]
  /** Renders (shown in turn as the chapter scrolls; phones show the first), or a typed replay. */
  visual: { shots: string[] } | { replay: 'cli' | 'ssh' }
}

export const chapters: Chapter[] = [
  {
    id: 'agents',
    icon: 'bot',
    title: 'Knows your agents',
    lede: 'Every terminal knows what its agent is up to. You hear the moment one needs a human, and its questions come as a card you can actually answer.',
    capabilities: ['a-live-status', 'a-question-card', 'a-question-anywhere', 'a-question-agy', 'a-native-banners', 'a-wait-jump'],
    visual: { shots: ['agent-waiting', 'question', 'question-agy'] },
  },
  {
    id: 'every-agent',
    icon: 'layoutGrid',
    title: 'Every agent, one way',
    lede: 'Claude Code, agy, Codex, opencode and Gemini side by side, with the same commands, your accounts, and the sessions fuxx started in one place. A tab that’s done goes quiet and sends nothing.',
    capabilities: ['b-providers', 'b-shared-commands', 'b-accounts', 'b-sessions', 'b-idle'],
    visual: { shots: ['shared-commands', 'idle', 'accounts', 'sessions'] },
  },
  {
    id: 'activity',
    icon: 'activity',
    title: 'Shows its work',
    lede: 'No more scrolling a wall of tool calls. Every step shows which files it read, searched and changed, and whether its checks actually passed.',
    capabilities: ['k-tracks', 'k-rows', 'k-checks', 'k-planned', 'k-ledger', 'k-done-card', 'k-shells'],
    visual: { shots: ['tracks', 'steps', 'ledger', 'done-card', 'shells'] },
  },
  {
    id: 'subagents',
    icon: 'network',
    title: 'Subagents, out in the open',
    lede: 'When the agent sends out helpers, a corner tab keeps count. Open any of them live, and talk to the ones still running.',
    capabilities: ['b-subagents', 'l-rows', 'l-orchestrating', 'l-relay', 'l-closing'],
    visual: { shots: ['agent-subagents', 'lanes-row', 'lanes-relay', 'lanes-closing'] },
  },
  {
    id: 'agent-tabs',
    icon: 'messagesSquare',
    title: 'Agent tabs with an undo',
    lede: 'Your agents as a proper chat. Click a permission, rewind the prompt you regret, fork one to try it another way.',
    capabilities: ['b-chat', 'b-permissions', 'b-rewind', 'b-fork', 'b-usage'],
    visual: { shots: ['agent-chat', 'agent-permission', 'rewind', 'fork', 'usage'] },
  },
  {
    id: 'plans',
    icon: 'listChecks',
    title: 'Plan first, then build',
    lede: 'Claude plans before it touches a file. Read the plan as a card, open the long ones, and approve it with one key, edits accepted from then on.',
    capabilities: ['b-plan-card', 'b-plan-progress'],
    visual: { shots: ['plan-waiting', 'plan-reading', 'plan-approved'] },
  },
  {
    id: 'workspaces',
    icon: 'layoutPanelLeft',
    title: 'Workspaces, panes, tabs',
    lede: 'Split it how you like. Terminals, agents, files and web pages share one window, and you can drag any of them anywhere.',
    capabilities: ['c-splits', 'c-tab-bars', 'c-drag', 'c-sidebar', 'c-palette'],
    visual: { shots: ['window-split', 'new-tab-menu', 'palette'] },
  },
  {
    id: 'repo',
    icon: 'folderGit2',
    title: 'Your repo, live',
    lede: 'Watch the agent’s edits land as they happen, ask about the lines you don’t like, and commit without leaving the window.',
    capabilities: ['d-files', 'd-changes', 'd-commit', 'd-branches', 'd-graph', 'e-live-changes', 'e-ask'],
    visual: { shots: ['changes', 'live-changes', 'ask', 'commit', 'graph'] },
  },
  {
    id: 'script',
    icon: 'squareTerminal',
    title: 'Script it',
    lede: 'Inside any fuxx terminal, the fuxx command talks to the app. Your scripts can start agents and wait on them, and so can your agents.',
    capabilities: ['i-cli', 'i-mcp'],
    visual: { replay: 'cli' },
  },
]
