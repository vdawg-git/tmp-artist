import { searchCriteriaSchema } from '../contracts/artist'
/* eslint unicorn/no-null: off -- SearchCriteria uses null on the wire. */
import {
  aiSearchDecisionSchema,
  aiSearchRequestSchema,
} from '../contracts/ai-search'

import type { ArtistFacets, SearchCriteria } from '../contracts/artist'
import type { AiSearchDecision, AiSearchRequest } from '../contracts/ai-search'

/** Validate the untrusted request. History is context, never a source of search authority. */
export function parseAiSearchRequest(input: unknown): AiSearchRequest {
  const request = aiSearchRequestSchema.parse(input)

  searchCriteriaSchema.parse(request.current)

  if (request.previousAssistantSearch !== null) {
    searchCriteriaSchema.parse(request.previousAssistantSearch)
  }

  for (const change of request.manualChanges) {
    searchCriteriaSchema.parse(change.from)
    searchCriteriaSchema.parse(change.to)
  }

  return request
}

/** Finalize a model proposal against fresh DB facets before any URL update.
 * Supply getArtistFacets() from the caller; this helper does not query the DB.
 */
export function finalizeAiSearchDecision(
  proposal: unknown,
  facets: ArtistFacets,
): AiSearchDecision {
  const decision = aiSearchDecisionSchema.parse(proposal)
  const cities = canonicalValues(facets.cities)

  if (decision.kind === 'clarification') return decision

  if (decision.kind === 'unavailable-city') {
    if (cities.has(normalize(decision.requestedCity))) {
      throw new Error('The requested city is available in the catalogue')
    }

    return decision
  }

  // An absent catalogue city invalidates the entire proposal, including its
  // otherwise valid genres. Absence says nothing about geographic existence.
  const requestedCity = decision.criteria.city
  const canonicalCity =
    requestedCity === null ? null : cities.get(normalize(requestedCity))
  if (requestedCity !== null && canonicalCity === undefined) {
    return { kind: 'unavailable-city', requestedCity }
  }

  const genres = canonicalValues(facets.genres)
  const canonicalGenres = decision.criteria.genres.map((genre) => {
    const canonical = genres.get(normalize(genre))
    if (canonical === undefined) throw new Error('Unknown catalogue genre')

    return canonical
  })
  if (
    decision.criteria.lineup !== null &&
    !facets.lineups.includes(decision.criteria.lineup)
  ) {
    throw new Error('Unknown catalogue lineup')
  }

  const criteria: SearchCriteria = searchCriteriaSchema.parse({
    ...decision.criteria,
    city: canonicalCity,
    genres: [...new Set(canonicalGenres)],
  })

  return { kind: 'update', criteria, explanation: decision.explanation }
}

function canonicalValues(values: string[]): Map<string, string> {
  return new Map(values.map((value) => [normalize(value), value]))
}

function normalize(value: string): string {
  return value.trim().toLocaleLowerCase('de')
}
