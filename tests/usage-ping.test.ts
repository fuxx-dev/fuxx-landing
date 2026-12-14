// The usage ping's Worker (fuxx M11bg): what it accepts, what it saves (never an IP), what it answers.
import { handle, type Db } from '../workers/usage-ping/src/handle'
import type { Ping } from '../workers/usage-ping/src/validate'
import { validate } from '../workers/usage-ping/src/validate'
import { readFileSync } from 'node:fs'

const NOW = Date.UTC(2026, 11, 10, 12) // 2026-12-10, noon UTC
const ID = '7f'.repeat(16)
const good = { id: ID, app: '0.14.6', macos: '26.5', days: ['2026-12-09', '2026-12-10'] }

type Saved = { ping: Ping; days: string[]; seen: string }

function fakeDb(fails = false) {
  const saved: Saved[] = []
  const db: Db = {
    async save(ping, days, seen) {
      if (fails) throw new Error('D1 is down')
      saved.push({ ping, days, seen })
    },
  }
  return { db, saved }
}

function post(body: unknown, headers: Record<string, string> = {}, path = '/ping') {
  return new Request(`https://telemetry.fuxx.fitzfitz.site${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

test('a valid body saves and answers the saved days', async () => {
  const { db, saved } = fakeDb()
  const res = await handle(post(good), db, NOW)
  expect(res.status).toBe(200)
  expect(await res.json()).toEqual({ saved: ['2026-12-09', '2026-12-10'] })
  expect(saved).toEqual([
    { ping: { id: ID, app: '0.14.6', macos: '26.5' }, days: ['2026-12-09', '2026-12-10'], seen: '2026-12-10' },
  ])
})

test('a future day is refused and the rest saved', async () => {
  const { db, saved } = fakeDb()
  // 2026-11-10 is today − 30: outside the window, as a day after today is.
  const res = await handle(post({ ...good, days: ['2026-11-10', '2026-11-11', '2026-12-10', '2026-12-11'] }), db, NOW)
  expect(res.status).toBe(200)
  expect(await res.json()).toEqual({ saved: ['2026-11-11', '2026-12-10'] })
  expect(saved[0].days).toEqual(['2026-11-11', '2026-12-10'])
})

test('an extra field is refused and nothing saved', async () => {
  const { db, saved } = fakeDb()
  const res = await handle(post({ ...good, ip: '192.0.2.1' }), db, NOW)
  expect(res.status).toBe(400)
  expect(saved).toEqual([])
})

test('a bad id, version or day is refused', async () => {
  for (const bad of [
    { ...good, id: 'XYZ' },
    { ...good, id: ID.toUpperCase() },
    { ...good, app: '0.14.6 <script>' },
    { ...good, macos: '' },
    { ...good, days: ['2026-02-30'] },
    { ...good, days: ['2026-12-1'] },
    { ...good, days: '2026-12-10' },
    { id: ID, app: '0.14.6', macos: '26.5' },
  ]) {
    const { db, saved } = fakeDb()
    const res = await handle(post(bad), db, NOW)
    expect(res.status, JSON.stringify(bad)).toBe(400)
    expect(saved).toEqual([])
  }
})

test('31 days are refused', async () => {
  const days = Array.from({ length: 31 }, (_, i) => new Date(NOW - i * 86_400_000).toISOString().slice(0, 10))
  const { db, saved } = fakeDb()
  expect((await handle(post({ ...good, days }), db, NOW)).status).toBe(400)
  expect(saved).toEqual([])
})

test('a body that is not JSON, or too big, is refused', async () => {
  const { db, saved } = fakeDb()
  expect((await handle(post('{'), db, NOW)).status).toBe(400)
  expect((await handle(post({ ...good, app: 'x'.repeat(5000) }), db, NOW)).status).toBe(400)
  expect(saved).toEqual([])
})

test('only POST /ping', async () => {
  const { db, saved } = fakeDb()
  const get = new Request('https://telemetry.fuxx.fitzfitz.site/ping')
  expect((await handle(get, db, NOW)).status).toBe(405)
  expect((await handle(post(good, {}, '/other'), db, NOW)).status).toBe(405)
  expect(saved).toEqual([])
})

test('a failed save answers 500 and claims nothing saved', async () => {
  const { db } = fakeDb(true)
  const res = await handle(post(good), db, NOW)
  expect(res.status).toBe(500)
  expect(await res.text()).not.toContain('saved')
})

test('the IP and user agent are never saved', async () => {
  const { db, saved } = fakeDb()
  await handle(post(good, { 'CF-Connecting-IP': '192.0.2.1', 'User-Agent': 'curl/8.7.1' }), db, NOW)
  expect(saved).toHaveLength(1)
  expect(Object.keys(saved[0].ping).sort()).toEqual(['app', 'id', 'macos'])
  expect(JSON.stringify(saved)).not.toMatch(/192\.0\.2\.1|curl/)
})

test('a day sent twice is saved once', () => {
  const v = validate({ ...good, days: ['2026-12-10', '2026-12-10'] }, NOW)
  expect(v.ok && v.days).toEqual(['2026-12-10'])
})

// Review M4: the server keeps the day it heard from a machine, never the time (which would say when fuxx starts).
test('a machine is stored with the day only', async () => {
  const { db, saved } = fakeDb()
  await handle(post(good), db, NOW)
  expect(saved[0].seen).toMatch(/^\d{4}-\d{2}-\d{2}$/)
})

// Review M6: a body declared too big is refused before it is read.
test('a body declared too big is refused unread', async () => {
  const { db, saved } = fakeDb()
  const req = post(good, { 'Content-Length': '5000' })
  expect((await handle(req, db, NOW)).status).toBe(400)
  expect(req.bodyUsed).toBe(false)
  expect(saved).toEqual([])
})

// Review M5: "no IP address is stored" holds in the config too: the Worker's request logs stay off.
test('the Worker keeps no request logs', () => {
  const text = readFileSync('workers/usage-ping/wrangler.jsonc', 'utf8')
  const config = JSON.parse(text.replace(/^\s*\/\/.*$/gm, ''))
  expect(config.observability).toEqual({ enabled: false, logs: { enabled: false } })
})
