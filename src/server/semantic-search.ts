/* eslint unicorn/no-array-sort: off -- TypeScript targets ES2022; sorted arrays are fresh. */
import { artistsTable } from './schema'
import { getDatabase } from './database'
import { listArtists } from './artists'

import type { Artist, SearchCriteria } from '../contracts/artist'

const EMBEDDING_MODEL = 'text-embedding-3-small'
const EMBEDDING_DIMENSIONS = 1536
const SEMANTIC_RESULT_LIMIT = 8

type ArtistDatabase = ReturnType<typeof getDatabase>

type EmbedQuery = (query: string) => Promise<number[]>

/** Combine exact text hits with the nearest catalogue vectors after hard filters. */
export async function searchArtistCatalogue(
  criteria: SearchCriteria,
  options: { database?: ArtistDatabase; embedQuery?: EmbedQuery } = {},
): Promise<Artist[]> {
  const database = options.database ?? getDatabase()
  const lexicalMatches = listArtists(criteria, database)
  const query = criteria.query.trim()
  if (!query) return lexicalMatches

  let queryEmbedding: number[]
  try {
    queryEmbedding = await (options.embedQuery ?? embedSearchQuery)(query)
    if (!isEmbedding(queryEmbedding)) return lexicalMatches
  } catch {
    // Search remains usable when the embedding provider is not available.
    return lexicalMatches
  }

  const candidates = listArtists({ ...criteria, query: '' }, database)
  const candidateIds = new Set(candidates.map((artist) => artist.id))
  const lexicalIds = new Set(lexicalMatches.map((artist) => artist.id))
  const queryMagnitude = Math.hypot(...queryEmbedding)
  if (queryMagnitude === 0) return lexicalMatches

  const similarities = database
    .select({ id: artistsTable.id, embedding: artistsTable.embedding })
    .from(artistsTable)
    .all()
    .filter((artist) => candidateIds.has(artist.id) && isEmbedding(artist.embedding))
    .map((artist) => ({
      id: artist.id,
      similarity: cosineSimilarity(
        queryEmbedding,
        queryMagnitude,
        artist.embedding,
      ),
    }))
    .filter((match) => match.similarity > 0)
    .sort((left, right) => right.similarity - left.similarity)

  const names = new Map(candidates.map((artist) => [artist.id, artist]))
  const similarityById = new Map(
    similarities.map((match) => [match.id, match.similarity]),
  )
  const normalizedQuery = query.toLocaleLowerCase('de')
  const orderedLexicalMatches = [...lexicalMatches].sort((left, right) => {
    const nameDifference =
      namePriority(right, normalizedQuery) - namePriority(left, normalizedQuery)
    if (nameDifference !== 0) return nameDifference

    return (similarityById.get(right.id) ?? 0) - (similarityById.get(left.id) ?? 0)
  })
  const semanticMatches = similarities
    .filter((match) => !lexicalIds.has(match.id))
    .slice(0, SEMANTIC_RESULT_LIMIT)
    .flatMap((match) => {
      const artist = names.get(match.id)

      return artist ? [artist] : []
    })

  return [...orderedLexicalMatches, ...semanticMatches]
}

/** The key never crosses the server-function boundary. */
export async function embedSearchQuery(query: string): Promise<number[]> {
  const apiKey = process.env.OPENAI_API_KEY?.trim()
  if (!apiKey) throw new Error('Embedding provider is not configured')

  const response = await fetch('https://api.openai.com/v1/embeddings', {
    body: JSON.stringify({ input: query, model: EMBEDDING_MODEL }),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    method: 'POST',
  })
  if (!response.ok) throw new Error('Embedding provider is unavailable')

  const result: unknown = await response.json()
  if (
    typeof result !== 'object' ||
    result === null ||
    !('data' in result) ||
    !Array.isArray(result.data) ||
    result.data.length !== 1 ||
    typeof result.data[0] !== 'object' ||
    result.data[0] === null ||
    !('embedding' in result.data[0]) ||
    !isEmbedding(result.data[0].embedding)
  ) {
    throw new Error('Embedding provider returned an invalid vector')
  }

  return result.data[0].embedding
}

function namePriority(artist: Artist, query: string): number {
  const name = artist.name.toLocaleLowerCase('de')
  if (name === query) return 2
  if (name.includes(query)) return 1

  return 0
}

function isEmbedding(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.length === EMBEDDING_DIMENSIONS &&
    value.every((component: unknown) =>
      typeof component === 'number' && Number.isFinite(component),
    )
  )
}

function cosineSimilarity(
  query: number[],
  queryMagnitude: number,
  candidate: number[],
): number {
  const candidateMagnitude = Math.hypot(...candidate)
  if (candidateMagnitude === 0) return 0

  const dotProduct = query.reduce(
    (sum, component, index) => sum + component * candidate[index],
    0,
  )

  return dotProduct / (queryMagnitude * candidateMagnitude)
}
