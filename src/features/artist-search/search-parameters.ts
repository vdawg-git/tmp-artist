/* eslint unicorn/no-null: off, unicorn/no-array-sort: off -- SearchCriteria uses null; TS targets ES2022. */
import { LINEUPS } from '../../contracts/artist'

import type {
  ArtistFacets,
  Lineup,
  SearchCriteria,
} from '../../contracts/artist'

/** TanStack Router's JSON-first search shape; omitted fields mean no filter. */
export type ArtistSearchParameters = {
  city?: string
  genres?: string[]
  lineup?: Lineup
  query?: string
}

/** Use as a route's validateSearch function. No facets are needed to read a URL. */
export function parseArtistSearchParameters(
  search: Record<string, unknown>,
  facets?: ArtistFacets,
): SearchCriteria {
  return normalizeSearch(search, facets)
}

/** Reconcile URL or edited criteria with catalogue facets before searching. */
export function normalizeArtistSearchCriteria(
  criteria: SearchCriteria,
  facets: ArtistFacets,
): SearchCriteria {
  return normalizeSearch(criteria, facets)
}

/** Produce a stable, compact Router search object, not a second search state. */
export function serializeArtistSearchParameters(
  criteria: SearchCriteria,
): ArtistSearchParameters {
  const normalized = normalizeSearch(criteria)

  return {
    ...(normalized.city ? { city: normalized.city } : {}),
    ...(normalized.genres.length > 0 ? { genres: normalized.genres } : {}),
    ...(normalized.lineup ? { lineup: normalized.lineup } : {}),
    ...(normalized.query ? { query: normalized.query } : {}),
  }
}

function normalizeSearch(
  search: Record<string, unknown>,
  facets?: ArtistFacets,
): SearchCriteria {
  const requestedCity = readString(search.city, 100)
  let city = requestedCity
  if (requestedCity !== null && facets !== undefined) {
    city = findFacet(requestedCity, facets.cities)
  }
  const requestedGenres: unknown[] = Array.isArray(search.genres)
    ? search.genres
    : [search.genres]
  const genresByName = new Map<string, string>()

  for (const requestedGenre of requestedGenres) {
    const genre = readString(requestedGenre, 80)
    if (genre === null) continue

    const availableGenre =
      facets === undefined ? genre : findFacet(genre, facets.genres)
    if (availableGenre === null) continue

    const key = availableGenre.toLocaleLowerCase('de')
    if (!genresByName.has(key)) genresByName.set(key, availableGenre)
  }

  const requestedLineup = LINEUPS.find((lineup) => lineup === search.lineup)
  const lineup =
    requestedLineup !== undefined &&
    (facets === undefined || facets.lineups.includes(requestedLineup))
      ? requestedLineup
      : null

  return {
    city,
    genres: [...genresByName.values()]
      .sort((left, right) => left.localeCompare(right, 'de'))
      .slice(0, 30),
    lineup,
    query: readString(search.query, 200) ?? '',
  }
}

function readString(value: unknown, maximumLength: number): string | null {
  if (typeof value !== 'string') return null

  const trimmed = value.trim()

  return trimmed.length > 0 && trimmed.length <= maximumLength ? trimmed : null
}

function findFacet(value: string, available: string[]): string | null {
  return (
    available.find(
      (facet) =>
        facet.toLocaleLowerCase('de') === value.toLocaleLowerCase('de'),
    ) ?? null
  )
}
