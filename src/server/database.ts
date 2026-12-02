import { Database } from 'bun:sqlite'
import { drizzle } from 'drizzle-orm/bun-sqlite'

let database: ReturnType<typeof drizzle> | undefined

/** Open one connection per server process; run `bun run db:migrate` before serving. */
export function getDatabase(): ReturnType<typeof drizzle> {
  if (database) {
    return database
  }

  const client = new Database(process.env.DB_FILE_NAME ?? 'artists.sqlite', {
    create: true,
  })
  database = drizzle({ client })

  return database
}
