// The usage ping's one route (fuxx M11bg): POST /ping. Only the checked id, versions and days reach the store; the
// request's IP, headers and anything else are never read into it.
import { validate, type Ping } from './validate'

/** Where pings are kept (D1 in `index.ts`, a fake in the tests). `seen` is the UTC day the ping came, never the
 * time: a time would say when each Mac starts fuxx. */
export type Db = { save(ping: Ping, days: string[], seen: string): Promise<void> }

/** A ping is about 200 bytes; anything far bigger isn't one. */
const MAX_BODY = 4096

const text = (body: string, status: number, headers: Record<string, string> = {}) =>
  new Response(body, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...headers } })

export async function handle(request: Request, db: Db, nowMs: number): Promise<Response> {
  if (request.method !== 'POST' || new URL(request.url).pathname !== '/ping') {
    return text('only POST /ping', 405, { Allow: 'POST' })
  }
  // Refused before it is read when it says it's too big; checked again once read (it may not say).
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) return text('too big', 400)
  const raw = await request.text()
  if (raw.length > MAX_BODY) return text('too big', 400)
  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return text('not JSON', 400)
  }
  const checked = validate(body, nowMs)
  if (!checked.ok) return text(checked.reason, 400)
  try {
    await db.save(checked.ping, checked.days, new Date(nowMs).toISOString().slice(0, 10))
  } catch {
    return text('not stored; the app tries again tomorrow', 500)
  }
  return Response.json({ saved: checked.days })
}
