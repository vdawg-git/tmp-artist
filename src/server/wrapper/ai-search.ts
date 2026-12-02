import { createServerFn } from '@tanstack/react-start'
import { interpretAiSearch } from '../ai-search'
import { aiSearchRequestSchema } from '../../contracts/ai-search'

/** A validated POST boundary; only the decision crosses back to the browser. */
export const interpretArtistSearch = createServerFn({ method: 'POST' })
  .validator(aiSearchRequestSchema)
  .handler(({ data }) => interpretAiSearch(data))
