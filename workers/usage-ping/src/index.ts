// The usage ping's Worker (fuxx M11bg, telemetry.fuxx.fitzfitz.site): `handle` with D1 as its store. A machine's
// row keeps the first and last UTC day it was heard from (no time) and its latest versions; a day is a row once,
// however often it is sent.
import { handle, type Db } from './handle'

/** The part of D1's binding this Worker uses. */
type D1Statement = { bind(...values: unknown[]): D1Statement }
type D1 = { prepare(sql: string): D1Statement; batch(statements: D1Statement[]): Promise<unknown> }
type Env = { DB: D1 }

const UPSERT_MACHINE = `INSERT INTO machines (id, first_seen, last_seen, app, macos) VALUES (?1, ?2, ?2, ?3, ?4)
  ON CONFLICT (id) DO UPDATE SET last_seen = excluded.last_seen, app = excluded.app, macos = excluded.macos`
const INSERT_DAY = 'INSERT OR IGNORE INTO days (id, day) VALUES (?1, ?2)'

/** One batch (one transaction): the machine's row, then each day. */
export function d1Db(db: D1): Db {
  return {
    async save(ping, days, seen) {
      await db.batch([
        db.prepare(UPSERT_MACHINE).bind(ping.id, seen, ping.app, ping.macos),
        ...days.map((day) => db.prepare(INSERT_DAY).bind(ping.id, day)),
      ])
    },
  }
}

export default {
  fetch(request: Request, env: Env): Promise<Response> {
    return handle(request, d1Db(env.DB), Date.now())
  },
}
