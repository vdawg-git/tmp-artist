/* eslint boundaries/no-unknown-files: off -- This server-only CLI lives outside src/. */
import path from 'node:path'
import {
  mkdir,
  readFile,
  rename,
  stat,
  unlink,
  writeFile,
} from 'node:fs/promises'
import { z } from 'zod'
import { migrate } from 'drizzle-orm/bun-sqlite/migrator'
import { artistsTable } from '../src/server/schema'
import { getDatabase } from '../src/server/database'
import { artistSchema } from '../src/contracts/artist'

type ArtistDatabase = ReturnType<typeof getDatabase>

type FetchImage = (url: string) => Promise<Response>

const PROJECT_ROOT = path.resolve(import.meta.dir, '..')
const imageSchema = z.strictObject({
  source: z.url().refine((value) => {
    const url = new URL(value)

    return (
      url.protocol === 'https:' &&
      url.hostname === 'unsplash.com' &&
      url.pathname.startsWith('/photos/')
    )
  }),
  photographer: z.string().trim().min(1),
  url: z.url().refine((value) => {
    const url = new URL(value)

    return url.protocol === 'https:' && url.hostname === 'images.unsplash.com'
  }),
})
const localImageSchema = z.strictObject({
  local: z.literal(true),
})
const seedSchema = z.strictObject({
  artists: z
    .array(
      artistSchema.extend({
        embedding: artistSchema.shape.embedding.refine(
          (embedding) => embedding.length === 1536,
          'Seed artists must have an embedding',
        ),
        image: z.union([imageSchema, localImageSchema]),
      }),
    )
    .min(10)
    .max(30),
})

type SeedRecord = z.infer<typeof seedSchema>['artists'][number]

/** Validate both runtime fields and image provenance before any writes occur. */
export function parseArtistSeed(contents: string): SeedRecord[] {
  const seed: unknown = JSON.parse(contents)
  const { artists } = seedSchema.parse(seed)
  const ids = new Set<string>()
  const imagePaths = new Set<string>()

  for (const artist of artists) {
    artistSchema.parse({
      id: artist.id,
      name: artist.name,
      bio: artist.bio,
      cities: artist.cities,
      embedding: artist.embedding,
      genres: artist.genres,
      imagePath: artist.imagePath,
      lineup: artist.lineup,
      moods: artist.moods,
      summary: artist.summary,
    })
    if (!/^[\da-z-]+$/.test(artist.id)) {
      throw new Error(`Unsafe artist ID: ${artist.id}`)
    }
    if (artist.imagePath !== `/images/${artist.id}.jpg`) {
      throw new Error(`Image path does not match artist ID: ${artist.id}`)
    }
    if (ids.has(artist.id) || imagePaths.has(artist.imagePath)) {
      throw new Error(`Duplicate seed artist or image: ${artist.id}`)
    }
    ids.add(artist.id)
    imagePaths.add(artist.imagePath)
  }

  return artists
}

/** Existing nonempty local photos allow seeding entirely offline. */
export async function ensureArtistImages(options: {
  artists: SeedRecord[]
  fetchImage?: FetchImage
  publicDirectory: string
}): Promise<void> {
  const fetchImage = options.fetchImage ?? fetch
  const imageDirectory = path.join(options.publicDirectory, 'images')
  await mkdir(imageDirectory, { recursive: true })

  for (const artist of options.artists) {
    const destination = path.join(imageDirectory, `${artist.id}.jpg`)
    try {
      const existing = await stat(destination)
      if (existing.size > 0) continue
    } catch (error) {
      if (!isMissingFile(error)) throw error
    }

    if ('local' in artist.image) {
      throw new Error(`Missing local image for ${artist.id}: ${destination}`)
    }

    const response = await fetchImage(artist.image.url)
    const contentType = response.headers
      .get('content-type')
      ?.split(';')[0]
      ?.trim()
    if (!response.ok || contentType !== 'image/jpeg') {
      throw new Error(
        `Image download failed for ${artist.id}: HTTP ${response.status}, ${contentType ?? 'no content type'}`,
      )
    }
    const bytes = new Uint8Array(await response.arrayBuffer())
    if (
      bytes.length < 4 ||
      bytes[0] !== 255 ||
      bytes[1] !== 216 ||
      bytes.at(-2) !== 255 ||
      bytes.at(-1) !== 217
    ) {
      throw new Error(
        `Image download failed for ${artist.id}: invalid or incomplete JPEG`,
      )
    }

    // A failed download never leaves a half-written image that the next run could skip.
    const temporaryFile = `${destination}.download-${process.pid}-${crypto.randomUUID()}`
    try {
      await writeFile(temporaryFile, bytes)
      await rename(temporaryFile, destination)
    } catch (error) {
      await unlink(temporaryFile).catch(() => undefined)

      throw error
    }
  }
}

/** Upsert only canonical seed IDs; leave independently added artists untouched. */
export function upsertArtists(
  artists: SeedRecord[],
  database: ArtistDatabase,
): void {
  database.transaction((transaction) => {
    for (const { image: _image, ...artist } of artists) {
      transaction
        .insert(artistsTable)
        .values(artist)
        .onConflictDoUpdate({ target: artistsTable.id, set: artist })
        .run()
    }
  })
}

export async function seedArtists(options: {
  database: ArtistDatabase
  fetchImage?: FetchImage
  publicDirectory: string
  seedFile: string
}): Promise<number> {
  const artists = parseArtistSeed(await readFile(options.seedFile, 'utf8'))
  await ensureArtistImages({
    artists,
    fetchImage: options.fetchImage,
    publicDirectory: options.publicDirectory,
  })
  upsertArtists(artists, options.database)

  return artists.length
}

function isMissingFile(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT'
}

if (import.meta.main) {
  try {
    const database = getDatabase()
    migrate(database, { migrationsFolder: path.join(PROJECT_ROOT, 'drizzle') })
    const count = await seedArtists({
      database,
      publicDirectory: path.join(PROJECT_ROOT, 'public'),
      seedFile: path.join(PROJECT_ROOT, 'artists.json'),
    })
    console.info(`Seeded ${count} artists.`)
  } catch (error) {
    console.error(
      'Artist seed failed; no database rows were changed by this run.',
      error,
    )
    process.exitCode = 1
  }
}
