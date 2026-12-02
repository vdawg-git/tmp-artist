/* eslint boundaries/no-unknown-files: off, unicorn/no-null: off -- The CLI tests live outside src/; the search contract uses null. */
import path from 'node:path'
import { tmpdir } from 'node:os'
import {
  copyFile,
  mkdir,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises'
import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import { Database } from 'bun:sqlite'
import { migrate } from 'drizzle-orm/bun-sqlite/migrator'
import { drizzle } from 'drizzle-orm/bun-sqlite'
import { artistsTable } from '../src/server/schema'
import { getArtistById, getArtistFacets, listArtists } from '../src/server/artists'
import { artistSchema } from '../src/contracts/artist'
import {
  ensureArtistImages,
  parseArtistSeed,
  seedArtists,
} from './seed-artists'

const ROOT = path.resolve(import.meta.dir, '..')
const JPEG = new Uint8Array([255, 216, 255, 217])
let directory: string
let client: Database
let database: ReturnType<typeof drizzle>

const workingFetch: (url: string) => Promise<Response> = async () =>
  new Response(JPEG, { status: 200, headers: { 'content-type': 'image/jpeg' } })
const offlineFetch: (url: string) => Promise<Response> = async () => {
  throw new Error('Network access was not expected')
}

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), 'artists-seed-'))
  client = new Database(':memory:')
  database = drizzle({ client })
  migrate(database, { migrationsFolder: path.join(ROOT, 'drizzle') })
})
afterEach(async () => {
  client.close()
  await rm(directory, { force: true, recursive: true })
})

const loadSeed = async () =>
  parseArtistSeed(await readFile(path.join(ROOT, 'artists.json'), 'utf8'))

describe('artist seed', () => {
  test('validates canonical seed and rejects unsafe or duplicate identities', async () => {
    const artists = await loadSeed()
    expect(artists).toHaveLength(24)
    expect(
      new Set(artists.flatMap((artist) => artist.genres)).size,
    ).toBeGreaterThan(5)
    expect(new Set(artists.map((artist) => artist.lineup)).size).toBe(3)
    expect(
      artists.every(
        (artist) =>
          artist.moods.length > 0 &&
          artist.embedding.length === 1536 &&
          artist.embedding.every(Number.isFinite),
      ),
    ).toBe(true)
    expect(artists.some((artist) => artist.cities.length > 1)).toBe(true)
    const { image: _image, ...legacyArtist } = artists[0]
    expect(
      artistSchema.safeParse({ ...legacyArtist, embedding: [] }).success,
    ).toBe(true)
    expect(
      artistSchema.safeParse({
        ...legacyArtist,
        embedding: Array.from({ length: 1536 }, () => Number.POSITIVE_INFINITY),
      }).success,
    ).toBe(false)

    for (const embedding of [[], [0.1], [Number.NaN], ['0.1']]) {
      expect(() =>
        parseArtistSeed(
          JSON.stringify({
            artists: [{ ...artists[0], embedding }, ...artists.slice(1)],
          }),
        ),
      ).toThrow()
    }

    expect(() =>
      parseArtistSeed(
        JSON.stringify({
          artists: [
            { ...artists[0], cities: ['Hamburg', 'hamburg'] },
            ...artists.slice(1),
          ],
        }),
      ),
    ).toThrow()
    expect(() =>
      parseArtistSeed(
        JSON.stringify({
          artists: [{ ...artists[0], moods: [] }, ...artists.slice(1)],
        }),
      ),
    ).toThrow()

    expect(() =>
      parseArtistSeed(
        JSON.stringify({ artists: [...artists.slice(0, -1), artists[0]] }),
      ),
    ).toThrow('Duplicate')
    expect(() =>
      parseArtistSeed(
        JSON.stringify({
          artists: [
            { ...artists[0], imagePath: '../escape.jpg' },
            ...artists.slice(1),
          ],
        }),
      ),
    ).toThrow()
    expect(() =>
      parseArtistSeed(
        JSON.stringify({
          artists: [
            {
              ...artists[0],
              image: {
                ...artists[0].image,
                url: 'https://example.com/image.jpg',
              },
            },
            ...artists.slice(1),
          ],
        }),
      ),
    ).toThrow()
  })

  test('skips nonempty local images and replaces an empty partial file', async () => {
    const seedArtistsList = await loadSeed()
    const artists = seedArtistsList
      .filter((artist) => 'url' in artist.image)
      .slice(0, 2)
    const imageDirectory = path.join(directory, 'images')
    await mkdir(imageDirectory)
    await writeFile(path.join(imageDirectory, `${artists[0].id}.jpg`), JPEG)
    await writeFile(path.join(imageDirectory, `${artists[1].id}.jpg`), '')
    const downloaded: string[] = []
    const fetchImage: (url: string) => Promise<Response> = async (input) => {
      downloaded.push(String(input))

      return workingFetch(input)
    }

    await ensureArtistImages({
      artists,
      fetchImage,
      publicDirectory: directory,
    })
    expect(downloaded).toHaveLength(1)
    const downloadedImage = await stat(
      path.join(imageDirectory, `${artists[1].id}.jpg`),
    )
    expect(downloadedImage.size).toBe(JPEG.length)
    await ensureArtistImages({
      artists,
      fetchImage: offlineFetch,
      publicDirectory: directory,
    })
  })

  test('requires bundled local images before inserting rows', async () => {
    await expect(
      seedArtists({
        database,
        fetchImage: workingFetch,
        publicDirectory: directory,
        seedFile: path.join(ROOT, 'artists.json'),
      }),
    ).rejects.toThrow('Missing local image')
    expect(database.select().from(artistsTable).all()).toEqual([])
  })

  test('rejects HTTP, content-type and truncated-image failures without seeding rows', async () => {
    const seedFile = path.join(ROOT, 'artists.json')
    const cases = [
      new Response('error', { status: 503 }),
      new Response('not an image', {
        status: 200,
        headers: { 'content-type': 'text/html' },
      }),
      new Response(new Uint8Array([255, 216]), {
        status: 200,
        headers: { 'content-type': 'image/jpeg' },
      }),
    ]

    for (const response of cases) {
      await expect(
        seedArtists({
          database,
          fetchImage: async () => response.clone(),
          publicDirectory: directory,
          seedFile,
        }),
      ).rejects.toThrow()
      expect(database.select().from(artistsTable).all()).toEqual([])
      const imageDirectory = await stat(path.join(directory, 'images'))
      expect(imageDirectory.isDirectory()).toBe(true)
    }
  })

  test('seeds in one transaction, repeats offline, updates canonical IDs and preserves other rows', async () => {
    const seedFile = path.join(directory, 'artists.json')
    const artists = await loadSeed()
    await writeFile(seedFile, JSON.stringify({ artists }))
    await mkdir(path.join(directory, 'images'))

    for (const artist of artists) {
      if ('local' in artist.image) {
        await copyFile(
          path.join(ROOT, 'public', artist.imagePath),
          path.join(directory, 'images', `${artist.id}.jpg`),
        )
      }
    }

    expect(
      await seedArtists({
        database,
        fetchImage: workingFetch,
        publicDirectory: directory,
        seedFile,
      }),
    ).toBe(24)
    expect(database.select().from(artistsTable).all()).toHaveLength(24)

    database
      .insert(artistsTable)
      .values({ ...artists[0], id: 'guest', imagePath: '/images/guest.jpg' })
      .run()
    const updated = artists.map((artist, index) =>
      index === 0 ? { ...artist, cities: [...artist.cities, 'Bonn'] } : artist,
    )
    await writeFile(seedFile, JSON.stringify({ artists: updated }))
    await seedArtists({
      database,
      fetchImage: offlineFetch,
      publicDirectory: directory,
      seedFile,
    })

    const rows = database.select().from(artistsTable).all()
    expect(rows).toHaveLength(25)
    expect(rows.find((row) => row.id === artists[0].id)?.cities).toEqual(
      updated[0].cities,
    )
    expect(rows.some((row) => row.id === 'guest')).toBe(true)
    expect(rows.find((row) => row.id === artists[0].id)?.summary).toBe(
      artists[0].summary,
    )
    expect(rows.find((row) => row.id === artists[0].id)?.moods).toEqual(
      artists[0].moods,
    )
    expect(rows.find((row) => row.id === artists[0].id)?.embedding).toEqual(
      artists[0].embedding,
    )
  })

  test('matches any artist city and searches moods', async () => {
    const artists = await loadSeed()
    const rotfuchs = artists.find((artist) => artist.id === 'rotfuchs')
    const taktlos = artists.find((artist) => artist.id === 'taktlos')
    if (!rotfuchs || !taktlos) throw new Error('Missing artists in seed')

    for (const { image: _image, ...artist } of [rotfuchs, taktlos]) {
      database.insert(artistsTable).values(artist).run()
    }

    expect(getArtistFacets(database).cities).toEqual(['Bonn', 'Köln'])
    expect(listArtists({ city: null, genres: [], lineup: null, query: '' }, database)[0]).not.toHaveProperty('embedding')
    expect(getArtistById('rotfuchs', database)).not.toHaveProperty('embedding')
    const criteria = { city: 'bonn', genres: [], lineup: null, query: '' }
    expect(listArtists(criteria, database).map((artist) => artist.id)).toEqual([
      'rotfuchs',
    ])
    expect(
      listArtists({ ...criteria, city: null, query: 'bonn' }, database).map(
        (artist) => artist.id,
      ),
    ).toEqual(['rotfuchs'])
    expect(
      listArtists(
        { ...criteria, city: null, query: 'selbstbewusst' },
        database,
      ).map((artist) => artist.id),
    ).toEqual(['taktlos'])
  })

  test('migrates existing city records in place without dropping independent artists', async () => {
    const legacyDirectory = path.join(directory, 'legacy-migrations')
    await mkdir(path.join(legacyDirectory, 'meta'), { recursive: true })
    await copyFile(
      path.join(ROOT, 'drizzle', '0000_thankful_gamma_corps.sql'),
      path.join(legacyDirectory, '0000_thankful_gamma_corps.sql'),
    )
    const journal = JSON.parse(
      await readFile(
        path.join(ROOT, 'drizzle', 'meta', '_journal.json'),
        'utf8',
      ),
    )
    await writeFile(
      path.join(legacyDirectory, 'meta', '_journal.json'),
      JSON.stringify({ ...journal, entries: journal.entries.slice(0, 1) }),
    )
    const legacyClient = new Database(':memory:')
    try {
      const legacyDatabase = drizzle({ client: legacyClient })
      migrate(legacyDatabase, { migrationsFolder: legacyDirectory })
      legacyClient
        .query(
          "INSERT INTO artists (id, name, bio, city, genres, image_path, lineup, summary) VALUES ('independent', 'Independent', 'Bio', 'Bonn', '[\"Folk\"]', '/images/independent.jpg', 'Solo', 'Summary')",
        )
        .run()
      migrate(legacyDatabase, { migrationsFolder: path.join(ROOT, 'drizzle') })
      const [artist] = legacyDatabase.select().from(artistsTable).all()
      expect(artist).toMatchObject({
        id: 'independent',
        cities: ['Bonn'],
        embedding: [],
        moods: ['Nicht angegeben'],
      })
      expect(artistSchema.parse(artist)).toEqual(artist)
      expect(getArtistFacets(legacyDatabase).cities).toEqual(['Bonn'])
      migrate(legacyDatabase, { migrationsFolder: path.join(ROOT, 'drizzle') })
      expect(legacyDatabase.select().from(artistsTable).all()).toHaveLength(1)
    } finally {
      legacyClient.close()
    }
  })

  test('upgrades 0001 rows from empty string embeddings without losing metadata', async () => {
    const priorDirectory = path.join(directory, 'prior-migrations')
    await mkdir(path.join(priorDirectory, 'meta'), { recursive: true })

    for (const migration of [
      '0000_thankful_gamma_corps',
      '0001_artist-metadata',
    ]) {
      await copyFile(
        path.join(ROOT, 'drizzle', `${migration}.sql`),
        path.join(priorDirectory, `${migration}.sql`),
      )
    }

    const journal = JSON.parse(
      await readFile(
        path.join(ROOT, 'drizzle', 'meta', '_journal.json'),
        'utf8',
      ),
    )
    await writeFile(
      path.join(priorDirectory, 'meta', '_journal.json'),
      JSON.stringify({ ...journal, entries: journal.entries.slice(0, 2) }),
    )
    const priorClient = new Database(':memory:')
    try {
      const priorDatabase = drizzle({ client: priorClient })
      migrate(priorDatabase, { migrationsFolder: priorDirectory })
      priorClient
        .query(
          `INSERT INTO artists (id, name, bio, cities, embedding, genres, image_path, lineup, moods, summary)
           VALUES ('independent', 'Independent', 'Bio', '["Bonn","Köln"]', '', '["Folk"]', '/images/independent.jpg', 'Solo', '["Warm","Ruhig"]', 'Summary')`,
        )
        .run()

      migrate(priorDatabase, { migrationsFolder: path.join(ROOT, 'drizzle') })
      const [artist] = priorDatabase.select().from(artistsTable).all()
      expect(artist).toMatchObject({
        id: 'independent',
        cities: ['Bonn', 'Köln'],
        embedding: [],
        genres: ['Folk'],
        moods: ['Warm', 'Ruhig'],
        summary: 'Summary',
      })
      expect(artistSchema.parse(artist)).toEqual(artist)
      expect(() =>
        priorClient
          .query("UPDATE artists SET embedding = '' WHERE id = 'independent'")
          .run(),
      ).toThrow()
      migrate(priorDatabase, { migrationsFolder: path.join(ROOT, 'drizzle') })
      expect(priorDatabase.select().from(artistsTable).all()).toHaveLength(1)
    } finally {
      priorClient.close()
    }
  })
})
