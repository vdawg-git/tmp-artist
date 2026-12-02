import { z } from 'zod'

export const LINEUPS = ['Solo', 'Duo', 'Band'] as const

export const searchCriteriaSchema = z.strictObject({
  city: z.string().trim().min(1).max(100).nullable(),
  genres: z.array(z.string().trim().min(1).max(80)).max(30),
  lineup: z.enum(LINEUPS).nullable(),
  query: z.string().trim().max(200),
})

export const artistSchema = z.strictObject({
  id: z.string().trim().min(1).max(100),
  name: z.string().trim().min(1).max(150),
  bio: z.string().trim().min(1).max(4000),
  cities: z
    .array(z.string().trim().min(1).max(100))
    .min(1)
    .max(30)
    .refine(
      (cities) =>
        new Set(cities.map((city) => city.toLocaleLowerCase('de'))).size ===
        cities.length,
      'Cities must be unique',
    ),
  // OpenAI text-embedding-3-small (1536); labeled inputs: Artist, Summary,
  // Lineup, Bio, Genres, Moods. [] marks records migrated without a vector.
  embedding: z
    .array(z.number().finite())
    .refine(
      (embedding) => embedding.length === 0 || embedding.length === 1536,
      'Embedding must be empty or contain 1536 numbers',
    ),
  genres: z.array(z.string().trim().min(1).max(80)).min(1).max(30),
  imagePath: z.string().trim().startsWith('/').max(300),
  lineup: z.enum(LINEUPS),
  moods: z.array(z.string().trim().min(1).max(80)).min(1).max(30),
  summary: z.string().trim().min(1).max(500),
})

export const publicArtistSchema = artistSchema.omit({ embedding: true })

export const artistIdSchema = z.strictObject({
  id: artistSchema.shape.id,
})

export type Artist = z.infer<typeof publicArtistSchema>
export type Lineup = z.infer<typeof artistSchema.shape.lineup>
export type SearchCriteria = z.infer<typeof searchCriteriaSchema>

export type ArtistFacets = {
  cities: string[]
  genres: string[]
  lineups: Lineup[]
}
