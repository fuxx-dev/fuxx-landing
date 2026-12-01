// /llms.txt (llmstxt.org): the site in plain Markdown for AI tools, built from the same content the page shows, so it
// never says more than the page or goes stale.
import { DESCRIPTION, SITE } from '../content/site'
import { faq } from '../content/faq'
import { groupNames, inventory, type Group } from '../content/inventory'
import { INSTALL_COMMAND } from './install'
import { REPO_URL } from '../components/StarButton'

export function llmsText(): string {
  const out: string[] = [
    '# fuxx',
    '',
    `> ${DESCRIPTION}`,
    '',
    `Install on macOS: \`${INSTALL_COMMAND}\``,
    '',
    `- [Website](${SITE})`,
    `- [Source code](${REPO_URL})`,
    `- [Releases](${REPO_URL}/releases)`,
    '',
    '## Questions',
    '',
  ]
  for (const f of faq) {
    out.push(`### ${f.q}`, '', f.code ? `${f.a} \`${f.code}\`` : f.a, '')
  }
  out.push('## What fuxx does', '')
  const groups = [...new Set(inventory.map((c) => c.group))] as Group[]
  for (const g of groups) {
    out.push(`### ${groupNames[g]}`, '')
    for (const c of inventory.filter((c) => c.group === g)) {
      out.push(`- ${c.text}${c.keys ? ` (${c.keys})` : ''}`)
    }
    out.push('')
  }
  return out.join('\n')
}

/** What /llms.txt answers. */
export function llmsResponse(): Response {
  return new Response(llmsText(), {
    headers: { 'content-type': 'text/markdown; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  })
}
