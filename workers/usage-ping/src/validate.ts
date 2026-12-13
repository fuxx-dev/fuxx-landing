// What the usage ping's Worker accepts (fuxx M11bg): exactly four fields, each in its shape. Days outside the last
// 30 (UTC) are refused, not saved, so a Mac whose clock was wrong can't write the future or the far past.

export type Ping = { id: string; app: string; macos: string }
export type Checked = { ok: true; ping: Ping; days: string[]; refused: string[] } | { ok: false; reason: string }

/** The most days one ping may carry, and the window (today − 29 … today) a day must fall in. */
export const MAX_DAYS = 30

const FIELDS = ['app', 'days', 'id', 'macos']
const ID = /^[0-9a-f]{32}$/
const VERSION = /^[0-9A-Za-z.+-]{1,32}$/
const DAY = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 86_400_000

/** Days since 1970 of a real `YYYY-MM-DD` date (UTC); null for anything else (`2026-02-30` too). */
function dayNumber(day: string): number | null {
  if (!DAY.test(day)) return null
  const ms = Date.parse(`${day}T00:00:00Z`)
  if (Number.isNaN(ms) || new Date(ms).toISOString().slice(0, 10) !== day) return null
  return ms / DAY_MS
}

export function validate(body: unknown, nowMs: number): Checked {
  const refuse = (reason: string): Checked => ({ ok: false, reason })
  if (typeof body !== 'object' || body === null || Array.isArray(body)) return refuse('not a JSON object')
  if (Object.keys(body).sort().join() !== FIELDS.join()) return refuse('the fields are id, app, macos and days')
  const { id, app, macos, days } = body as Record<string, unknown>
  if (typeof id !== 'string' || !ID.test(id)) return refuse('id: 32 lowercase hex characters')
  if (typeof app !== 'string' || !VERSION.test(app)) return refuse('app: a version')
  if (typeof macos !== 'string' || !VERSION.test(macos)) return refuse('macos: a version')
  if (!Array.isArray(days) || days.length > MAX_DAYS) return refuse(`days: at most ${MAX_DAYS} dates`)
  const today = Math.floor(nowMs / DAY_MS)
  const kept = new Set<string>()
  const refused: string[] = []
  for (const day of days) {
    const n = typeof day === 'string' ? dayNumber(day) : null
    if (n === null) return refuse('days: YYYY-MM-DD dates')
    if (n > today || n <= today - MAX_DAYS) refused.push(day)
    else kept.add(day)
  }
  return { ok: true, ping: { id, app, macos }, days: [...kept].sort(), refused }
}
