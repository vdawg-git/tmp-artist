/* eslint unicorn/no-null: off, unicorn/no-array-sort: off -- The wire contract uses null; TS targets ES2022. */
import { eq } from 'drizzle-orm'
import { LINEUPS } from '../contracts/artist'
import { artistsTable } from './schema'
import { getDatabase } from './database'

import type { Artist, ArtistFacets, SearchCriteria } from '../contracts/artist'

type ArtistDatabase = ReturnType<typeof getDatabase>

/** For this small catalogue, filter one SQLite snapshot using the visible criteria. */
export function listArtists(
  criteria: SearchCriteria,
  database: ArtistDatabase = getDatabase(),
): Artist[] {
  const query = normalize(criteria.query)
  const city = criteria.city === null ? null : normalize(criteria.city)
  const genres = criteria.genres.map(normalize)
  const artists = database.select().from(artistsTable).all()

  return artists
    .filter((artist) => {
      if (
        city !== null &&
        !artist.cities.some((candidate) => normalize(candidate) === city)
      )
        return false
      if (criteria.lineup !== null && artist.lineup !== criteria.lineup)
        return false
      if (
        genres.length > 0 &&
        !artist.genres.some((genre) => genres.includes(normalize(genre)))
      )
        return false
      if (!query) return true

      return [
        artist.name,
        artist.summary,
        artist.bio,
        ...artist.cities,
        ...artist.genres,
        ...artist.moods,
      ].some((field) => normalize(field).includes(query))
    })
    .sort((left, right) => left.name.localeCompare(right.name, 'de'))
    .map(({ embedding: _embedding, ...artist }) => artist)
}

export function getArtistById(
  id: string,
  database: ArtistDatabase = getDatabase(),
): Artist | null {
  const storedArtist = database
    .select()
    .from(artistsTable)
    .where(eq(artistsTable.id, id))
    .get()
  if (!storedArtist) return null

  const { embedding: _embedding, ...artist } = storedArtist

  return artist
}

export function getArtistFacets(
  database: ArtistDatabase = getDatabase(),
): ArtistFacets {
  const artists = database
    .select({
      cities: artistsTable.cities,
      genres: artistsTable.genres,
      lineup: artistsTable.lineup,
    })
    .from(artistsTable)
    .all()
  const genres = [...new Set(artists.flatMap((artist) => artist.genres))].sort(
    (left, right) => left.localeCompare(right, 'de'),
  )
  const cities = [...new Set(artists.flatMap((artist) => artist.cities))].sort(
    (left, right) => left.localeCompare(right, 'de'),
  )
  const lineups = LINEUPS.filter((lineup) =>
    artists.some((artist) => artist.lineup === lineup),
  )

  return { cities, genres, lineups }
}

function normalize(value: string): string {
  return value.trim().toLocaleLowerCase('de')
}
