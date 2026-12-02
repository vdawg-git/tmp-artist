import path from 'node:path'
import { migrate } from 'drizzle-orm/bun-sqlite/migrator'
import { getDatabase } from './database'

migrate(getDatabase(), { migrationsFolder: path.resolve('drizzle') })
