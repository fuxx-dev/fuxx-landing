// The user-facing capabilities of fuxx v0.16.0 worth a visitor's time (the spec's inventory, one entry each; sources:
// fuxx-cli's progress log and notes 93 and 96–100). Table stakes every terminal or chat app has are left out.
// The page may claim nothing beyond this list; tests/coverage.test.ts checks every entry is shown.
export type Group = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L'
export type Capability = { id: string; group: Group; text: string; keys?: string }

export const inventory: Capability[] = [
  // A. Agent awareness
  { id: 'a-live-status', group: 'A', text: 'Live status for every terminal and agent tab (working, waiting, done, idle) on the sidebar, the tab, the status bar, even the cursor’s colour.' },
  { id: 'a-question-card', group: 'A', text: 'Claude’s questions come as a card: a digit or ↑↓ picks, your own words answer, Esc twice skips. It docks at the bottom if you scroll away.' },
  { id: 'a-question-anywhere', group: 'A', text: 'A waiting question shows in the sidebar with an Open button. One key takes you to the oldest, from any tab.', keys: '⇧⌘A' },
  { id: 'a-question-agy', group: 'A', text: 'agy asks too. It can’t wait for you, so fuxx shows the same card and sends your picks as a message.' },
  { id: 'a-native-banners', group: 'A', text: 'Native macOS banners that open the right terminal. Never about the one you’re looking at.' },
  { id: 'a-command-finished', group: 'A', text: 'Banners say which command finished and how: “cargo test · Failed (exit 101) after 40s”.' },
  { id: 'a-bell-activity', group: 'A', text: 'A bell list and an Activity log for whatever you missed.' },
  { id: 'a-unseen-dot', group: 'A', text: 'A quiet dot on a tab that finished while you looked elsewhere, gone once you open it.' },
  { id: 'a-wait-jump', group: 'A', text: 'Jump to whoever has waited longest for you. Again for the next one.', keys: '⇧⌘U' },
  // B. Agent tabs & chat
  { id: 'b-providers', group: 'B', text: 'Chat tabs for Claude Code, agy, Codex, opencode and Gemini CLI; ⇧Tab changes the mode. From the + menu, Codex, opencode and Gemini also run as their own CLI in a terminal tab.', keys: '⇧Tab' },
  { id: 'b-shared-commands', group: 'B', text: 'The same / commands in every agent tab: /model, /effort, /usage, /plan, /mode, /new, /clear and /compact, each shown where the agent can do it, above the agent’s own commands and skills, and /flying-fuxx.', keys: '/' },
  { id: 'b-accounts', group: 'B', text: 'More than one login for Claude, Codex, opencode and Gemini: Add account runs the agent’s own sign-in, a subscription or API billing, and the usage popover switches between them. A tab that hits a login error offers Log in, then sends your message.' },
  { id: 'b-sessions', group: 'B', text: 'Settings → Agents lists the sessions fuxx’s agent tabs started, per agent and project, with their size: Resume one, tick and Delete, Clean an agent’s at once, or have them deleted after 30 or 90 days.' },
  { id: 'b-idle', group: 'B', text: 'A finished agent tab sends nothing: a model, effort or mode you pick waits for your next message. After 5 quiet minutes the agent stops and the tab reads Idle; your next message picks the same conversation back up.' },
  { id: 'b-chat', group: 'B', text: 'The conversation as a chat: streamed Markdown, tool rows that open in detail, a live todo list.' },
  { id: 'b-permissions', group: 'B', text: 'Permission requests come as a short card: what Claude wants to do, the command folded when long, then Allow, Always allow or Deny. Stop and Force stop when it goes sideways.' },
  { id: 'b-top-bar', group: 'B', text: 'Cost per turn and a live context meter behind a clock in the box, a warning dot past 80%.' },
  { id: 'b-agent-box', group: 'B', text: 'Folder and branch chips, a model menu with effort levels, and the permission mode, all in the box you type in. The folder picker leads with each folder’s name, ⌘1–⌘8 for recent ones; the branch chip follows a git switch made anywhere. Text between backticks turns into a pill as you type.' },
  { id: 'b-attach-commands', group: 'B', text: '+ attaches files and images, / runs commands and skills, @ mentions files and subagents.' },
  { id: 'b-file-pills', group: 'B', text: 'Drag a file from the Files tree or Finder into the chat and it becomes a pill in your message. Click a pill to open the file.' },
  { id: 'b-suggestions', group: 'B', text: 'Claude’s guess at your next message waits in the empty box, grey and italic. Tab takes it; Enter never sends it.', keys: '⇥' },
  { id: 'b-drag-block', group: 'B', text: 'Drag a shell command block onto an agent tab to hand it the output.' },
  { id: 'b-rewind', group: 'B', text: 'Rewind Claude to any message you sent: your words go back in the box, and its own checkpoints can undo the file changes too.', keys: 'Esc Esc' },
  { id: 'b-fork', group: 'B', text: 'Fork a Claude chat at any message: a “(fork)” tab opens beside it, the message ready to edit.' },
  { id: 'b-latest-prompt', group: 'B', text: 'Your latest message floats over the chat while it’s scrolled away. Click it to jump back.' },
  { id: 'b-take-back', group: 'B', text: '× takes back a message Claude hasn’t read yet.' },
  { id: 'b-plan-card', group: 'B', text: 'Plan Mode you can read: Claude’s plan arrives as a compact card, rendered and folded when long, its file one click away. Approve with edits accepted, approve into Auto mode, approve asking per edit, or keep planning with a note. Scroll away and a slim pill keeps Approve over the box; once answered, the plan is one line, and Show plan opens its file in Preview.', keys: '⏎' },
  { id: 'b-plan-progress', group: 'B', text: 'A ☰ 4/6 tab follows the agent’s own task list, live, as Claude, Codex, opencode and agy tick it: each task done, being built, or next; once all are done it’s just a green ☰. An agent that keeps no list is followed through the plan file it works from, and the tab says so: a task ticks off by the files its commits touched, and the task being built is the one whose files are changing.' },
  { id: 'b-flying', group: 'B', text: 'Flying fuxx: reach your agent tabs from Telegram. /flying-fuxx gives a tab its own topic in a private group with a bot of your own. Type to the agent there; its final answers, permission questions, questions and plans come to your phone with buttons, and /status, /tasks, /subagents, /model and /mode answer on request. No fuxx server: the bot’s token stays in your Keychain.', keys: '/flying-fuxx' },
  { id: 'b-usage', group: 'B', text: 'Live usage in the status bar: % used and when it resets, every limit in a popover.' },
  // C. Workspaces, panes, tabs, sidebar
  { id: 'c-splits', group: 'C', text: 'Split panes from every pane’s bar, then move between them with ⌥⌘ and the arrows.', keys: '⌘D / ⇧⌘D' },
  { id: 'c-tab-bars', group: 'C', text: 'Every pane has its own tab bar. Its + opens a menu that searches URLs, agents, tabs, history and files.' },
  { id: 'c-drag', group: 'C', text: 'Drag anything anywhere: tabs between panes and workspaces, workspaces in and out of groups.' },
  { id: 'c-sidebar', group: 'C', text: 'A sidebar with coloured avatars, folder groups and pins. Rename with ⌘R, pick with ⌘1–9.' },
  { id: 'c-palette', group: 'C', text: '⌘K searches actions, workspaces, files and settings. ⌘P jumps to a workspace.', keys: '⌘K' },
  // D. Repo
  { id: 'd-files', group: 'D', text: 'A Files tree that follows the active file. Click to preview, double-click to keep.', keys: '⌥⌘\\' },
  { id: 'd-changes', group: 'D', text: 'Changes: staged and unstaged, with a branch bar for Fetch, Pull, Push and Publish.' },
  { id: 'd-commit', group: 'D', text: 'Commit from the panel in a two-line message box (↵ or ⌘↵). ✦ lets the agent write the message.' },
  { id: 'd-branches', group: 'D', text: 'A branch switcher with a confirm step and conflict warnings.' },
  { id: 'd-graph', group: 'D', text: 'A commit graph with lanes, branch pills and Open on GitHub.' },
  // E. Code & Markdown viewers
  { id: 'e-viewer', group: 'E', text: 'Read-only file tabs with syntax colours, File | Diff | Preview, ⌘F and wrap. fuxx never edits your files.' },
  { id: 'e-code-view', group: 'E', text: 'A sticky scope line, breadcrumbs, folding, and ⌥↑ / ⌥↓ to hop between changes.' },
  { id: 'e-diff-cards', group: 'E', text: 'Diffs as review cards with the changed words marked, or side by side.' },
  { id: 'e-live-changes', group: 'E', text: 'Live changes: fresh lines glow and say who changed them, Claude, agy or you. “Follow claude” keeps up.' },
  { id: 'e-ask', group: 'E', text: 'Select lines and ⌘↵ sends them to the agent. Its reasons for an edit show as notes under the lines.' },
  { id: 'e-markdown', group: 'E', text: 'A Markdown reader with an outline, GitHub callouts, code you can copy, and Mermaid diagrams.' },
  // F. Browser
  { id: 'f-browser-tabs', group: 'F', text: 'Web pages as tabs next to your terminals. Click :3000 in the status bar to open your dev server.', keys: '⇧⌘B' },
  { id: 'f-agent-browser', group: 'F', text: 'Agents drive it too: fuxx browser open | click | fill | snapshot, or the MCP tools.' },
  { id: 'f-links', group: 'F', text: 'Links open where you choose: a split on the right (the default), a tab in the same pane, or your default browser. Paths in terminal output open the file at that line, and a link in the chat drags out to any other app.' },
  { id: 'f-auto-open', group: 'F', text: 'When npm run dev or Vite opens a browser, the page lands in fuxx like a clicked link, and your focus stays put. So does a local .html page a program opens.' },
  // G. SSH & persistent sessions
  { id: 'g-ssh', group: 'G', text: 'Pick a host from ~/.ssh/config. It runs your own ssh, reconnects, and can keep it alive in tmux on the host.', keys: '⇧⌘S' },
  { id: 'g-persistent', group: 'G', text: 'Opt in and sessions keep running after you quit. Reopen and they’re live.' },
  // H. Terminal niceties
  { id: 'h-gpu-terminal', group: 'H', text: 'A real GPU terminal on alacritty: scrollback, clickable links, ligatures, Nerd Font prompt icons.' },
  { id: 'h-shell-cards', group: 'H', text: 'Chat-style shell tabs: every finished command becomes a card with Copy and Rerun.' },
  { id: 'h-command-blocks', group: 'H', text: 'Command blocks: a slim bar per command, red when it failed. ⇧⌘C copies its output.', keys: '⇧⌘↑ / ⇧⌘↓' },
  { id: 'h-cursor', group: 'H', text: 'A cursor that glides and breathes instead of blinking, with an optional comet trail or sparks.' },
  { id: 'h-sounds', group: 'H', text: 'Key sounds for Enter and Ctrl+C, plus a banner sound. Click-clack.' },
  // K. Agent activity
  { id: 'k-tracks', group: 'K', text: 'A busy step draws as tracks: an icon tile per call per file (read, search, edit, command, test) under phase bands (Looking around, Ran, Changing, Checking), a summary like “edited · +2 −1”. Hover a column to name it. Once the step is done, it folds to its one-line header until you open it.' },
  { id: 'k-rows', group: 'K', text: 'Smaller steps read as plain rows: the agent’s own words, the command as a dim trace, and chips like “2 passed” or “build failed · E0425”. Once done, a run of them folds to one line (“2 actions · 1 subagent”) until you open it. A whole turn folds too: one line, “Worked for 5m 41s · 9 steps”, between the agent’s first answer and its last words, and while it works, “Working for 2m · 4 steps” over the step it is on.' },
  { id: 'k-checks', group: 'K', text: 'Honest checks: cargo, pytest, jest, vitest and go test are read from their output, so a failing cargo test | tail is never green.' },
  { id: 'k-planned', group: 'K', text: 'A failure the agent planned (“red first”) says “red, as planned”. A real one stays under its step until the same check passes.' },
  { id: 'k-ledger', group: 'K', text: 'The turn so far, in one row over the box: “Cultivating… · Running tests 14s”, with “4 changed” and the checks as chips on its right. Click one for the files by folder, A/M/D, +/− and diffs (any outside the project apart, uncounted), or the checks.' },
  { id: 'k-shells', group: 'K', text: 'Background shells (a dev server, a long build) from Claude, Codex, Gemini and agy get a 1/3 tab beside the plan’s: each shell’s status, running time and last output line, with a stop button where the agent can stop it (Claude, Codex). A command still running when the agent’s turn ends shows as running, not done, and you hear when it finishes. Click one to follow its output.' },
  { id: 'k-done-card', group: 'K', text: 'A finished turn ends with a Done card in the chat: “Done · 4 files changed +6 −4 · checks passed”, folded to one line. Open it for a row per changed file (a click opens its diff) and Review, which opens Changes.' },
  // L. Subagents
  { id: 'b-subagents', group: 'L', text: 'Subagents (Claude’s, agy’s, Codex’s, Gemini’s and opencode’s) get a robot 1/2 tab in the box’s corner, just a green robot once all are done. It lists the ones that need you first, then running, then done. Click one and the chat becomes that subagent’s live conversation; ←\u00a0Main takes you back.', keys: '⌥⌘[ / ⌥⌘]' },
  { id: 'l-rows', group: 'L', text: 'In the main chat a subagent’s row wears a robot and says what it’s doing: “Running Read · 12s”, “Needs input”, “14 steps · 2m 10s”.' },
  { id: 'l-orchestrating', group: 'L', text: 'The tab reads “Orchestrating…” while only subagents are working.' },
  { id: 'l-relay', group: 'L', text: 'Message a Claude subagent running in the background, right from its view. Main passes your words on, and the view tells you when they’re delivered.' },
  { id: 'l-closing', group: 'L', text: 'A finished subagent can’t be messaged by mistake: its box becomes Back to Main, or Ask Main about it.' },
  // I. Scripting
  { id: 'i-cli', group: 'I', text: 'The fuxx command: ls, new, wait, question, answer, events, note, progress. Agent tabs are a1, a2…' },
  { id: 'i-mcp', group: 'I', text: 'fuxx mcp: let your agents drive fuxx.' },
  // J. Settings, plugins, onboarding, updates
  { id: 'j-updates', group: 'J', text: 'Updates itself: one click on Update Available.' },
  { id: 'j-usage-ping', group: 'J', text: 'Counts installs with one anonymous daily ping you can see and turn off.' },
  { id: 'j-plugins', group: 'J', text: 'Plugins from a GitHub link: share themes or bring zsh helper programs.' },
  { id: 'j-plugin-settings', group: 'J', text: 'Plugins can declare their own settings: switches and numbers in Settings → Plugins.' },
  { id: 'j-festive', group: 'J', text: 'From December 1 to January 6, snow falls behind every agent tab’s chat, never over it, and piles up along the bottom. It moves only while fuxx is in front; Settings → Appearance → Festive turns it off.' },
]

export const byId = new Map(inventory.map((c) => [c.id, c]))

/** Each group's name, as /llms.txt heads it. */
export const groupNames: Record<Group, string> = {
  A: 'Agent awareness',
  B: 'Agent tabs & chat',
  C: 'Workspaces, panes, tabs, sidebar',
  D: 'Repo',
  E: 'Code & Markdown viewers',
  F: 'Browser',
  G: 'SSH & persistent sessions',
  H: 'Terminal niceties',
  I: 'Scripting',
  J: 'Settings, plugins, onboarding, updates',
  K: 'Agent activity',
  L: 'Subagents',
}
