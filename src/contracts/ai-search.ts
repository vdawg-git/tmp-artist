import { z } from 'zod'

// Contracts cannot import one another. Keep these visible criteria fields aligned
// with searchCriteriaSchema in artist.ts; the server validates both boundaries.
const aiSearchCriteriaSchema = z.strictObject({
  city: z.string().trim().min(1).max(100).nullable(),
  genres: z.array(z.string().trim().min(1).max(80)).max(30),
  lineup: z.enum(['Solo', 'Duo', 'Band']).nullable(),
  query: z.string().trim().max(200),
})

export const aiSearchRequestSchema = z.strictObject({
  current: aiSearchCriteriaSchema,
  manualChanges: z
    .array(
      z.strictObject({
        from: aiSearchCriteriaSchema,
        to: aiSearchCriteriaSchema,
      }),
    )
    .max(20),
  previousAssistantSearch: aiSearchCriteriaSchema.nullable(),
  utterance: z.string().trim().min(1).max(1000),
})

export const aiSearchDecisionSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('update'),
    criteria: aiSearchCriteriaSchema,
    explanation: z.string().trim().min(1).max(500),
  }),
  z.strictObject({
    kind: z.literal('clarification'),
    question: z.string().trim().min(1).max(500),
  }),
  z.strictObject({
    kind: z.literal('unavailable-city'),
    requestedCity: z.string().trim().min(1).max(100),
  }),
])

export type AiSearchRequest = z.infer<typeof aiSearchRequestSchema>
export type AiSearchDecision = z.infer<typeof aiSearchDecisionSchema>
