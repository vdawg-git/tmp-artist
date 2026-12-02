import { check, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'
import { LINEUPS } from '../contracts/artist'

// The SQLite table is the catalogue's source of truth. Seed data must pass artistSchema.
export const artistsTable = sqliteTable(
  'artists',
  {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    bio: text('bio').notNull(),
    cities: text('cities', { mode: 'json' }).$type<string[]>().notNull(),
    embedding: text('embedding', { mode: 'json' }).$type<number[]>().notNull(),
    genres: text('genres', { mode: 'json' }).$type<string[]>().notNull(),
    imagePath: text('image_path').notNull(),
    lineup: text('lineup', { enum: LINEUPS }).notNull(),
    moods: text('moods', { mode: 'json' }).$type<string[]>().notNull(),
    summary: text('summary').notNull(),
  },
  (table) => [
    check(
      'cities_json_array',
      sql`json_valid(${table.cities}) AND json_type(${table.cities}) = 'array'`,
    ),
    check(
      'embedding_json_array',
      sql`json_valid(${table.embedding}) AND json_type(${table.embedding}) = 'array'`,
    ),
    check(
      'moods_json_array',
      sql`json_valid(${table.moods}) AND json_type(${table.moods}) = 'array'`,
    ),
    check(
      'genres_json_array',
      sql`json_valid(${table.genres}) AND json_type(${table.genres}) = 'array'`,
    ),
    check('valid_lineup', sql`${table.lineup} IN ('Solo', 'Duo', 'Band')`),
  ],
)
