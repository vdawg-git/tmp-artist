import { createServerFn } from '@tanstack/react-start'
import { searchArtistCatalogue } from '../semantic-search'
import { getArtistById, getArtistFacets } from '../artists'
import {
  artistIdSchema,
  searchCriteriaSchema,
} from '../../contracts/artist'

/** Read-only public catalogue endpoints. The URL criteria are supplied by the caller. */
export const searchArtists = createServerFn({ method: 'GET' })
  .validator(searchCriteriaSchema)
  .handler(({ data }) => searchArtistCatalogue(data))

export const getArtist = createServerFn({ method: 'GET' })
  .validator(artistIdSchema)
  .handler(({ data }) => getArtistById(data.id))

export const getAvailableArtistFacets = createServerFn({
  method: 'GET',
}).handler(() => getArtistFacets())
