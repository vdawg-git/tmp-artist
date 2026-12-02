/* eslint unicorn/no-null: off -- SearchCriteria uses null for an unset facet. */
import { useEffect, useRef, useState } from 'react'
import { AlertCircleIcon, AudioLinesIcon, RefreshCwIcon } from 'lucide-react'
import {
  createFileRoute,
  Link,
  stripSearchParams,
  useNavigate,
  useRouter,
} from '@tanstack/react-router'
import {
  getAvailableArtistFacets,
  searchArtists,
} from '#/server/wrapper/artists'
import { parseArtistSearchParameters } from '#/features/artist-search/search-parameters'
import {
  ArtistListing,
  ArtistListingSkeleton,
} from '#/features/artist-listing/artist-listing'
import { ArtistChat } from '#/features/artist-chat/artist-chat'
import { Button } from '#/components/ui/button'
import { ArtistDetail } from '#/components/artist/artist-detail'

import type { Artist, SearchCriteria } from '#/contracts/artist'
import type { AiSearchRequest } from '#/contracts/ai-search'

export const Route = createFileRoute('/')({
  component: ArtistDiscoveryPage,
  errorComponent: ArtistListingError,
  loaderDeps: ({ search }) => search,
  pendingComponent: ArtistListingSkeleton,
  // Keep the current catalogue visible while a filter navigation loads.
  // Replacing this entire route with its skeleton looks like a page reload.
  pendingMs: Infinity,
  search: {
    middlewares: [
      stripSearchParams({ city: null, genres: [], lineup: null, query: '' }),
    ],
  },
  validateSearch: parseArtistSearchParameters,
  loader: async ({ deps }) => {
    const [artists, facets] = await Promise.all([
      searchArtists({ data: deps }),
      getAvailableArtistFacets(),
    ])

    return { artists, facets }
  },
})

function ArtistDiscoveryPage() {
  const criteria = Route.useSearch()
  const { artists, facets } = Route.useLoaderData()
  const navigate = useNavigate({ from: '/' })
  const [chatOpen, setChatOpen] = useState(false)
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null)
  const [manualChanges, setManualChanges] = useState<
    AiSearchRequest['manualChanges']
  >([])
  // Event handlers need the intended search immediately, before the loader settles.
  // Route search remains authoritative for external (including history) navigation.
  const latestCriteria = useRef(criteria)
  const manualChangesReference = useRef(manualChanges)
  const intendedNavigationsReference = useRef<string[]>([])
  const historyNavigationReference = useRef(false)
  const revealTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )

  useEffect(() => {
    const incoming = JSON.stringify(criteria)
    const intended = JSON.stringify(latestCriteria.current)
    const isHistoryNavigation = historyNavigationReference.current
    historyNavigationReference.current = false

    if (!isHistoryNavigation && incoming === intended) return
    // An older loader may finish after a newer edit. It must not replace the
    // search the user has already asked for or make the pending AI reply stale.
    if (
      !isHistoryNavigation &&
      intendedNavigationsReference.current.includes(incoming)
    )
      return

    intendedNavigationsReference.current = []
    const previous = latestCriteria.current
    latestCriteria.current = criteria
    if (JSON.stringify(previous) !== incoming) {
      recordManualChange(previous, criteria)
    }
  }, [criteria])

  useEffect(() => {
    const markHistoryNavigation = () => {
      historyNavigationReference.current = true
    }
    globalThis.addEventListener('popstate', markHistoryNavigation)

    return () =>
      globalThis.removeEventListener('popstate', markHistoryNavigation)
  }, [])

  useEffect(() => () => clearTimeout(revealTimer.current), [])

  function recordManualChange(from: SearchCriteria, to: SearchCriteria) {
    const changes = [...manualChangesReference.current, { from, to }].slice(-20)
    manualChangesReference.current = changes
    setManualChanges(changes)
  }

  function getSearchSnapshot() {
    return {
      criteria: latestCriteria.current,
      manualChanges: manualChangesReference.current,
    }
  }

  function navigateToCriteria(next: SearchCriteria) {
    latestCriteria.current = next
    intendedNavigationsReference.current = [
      ...intendedNavigationsReference.current,
      JSON.stringify(next),
    ].slice(-20)

    return navigate({
      replace: true,
      search: next,
    })
  }

  function handleManualChange(
    update: (current: SearchCriteria) => SearchCriteria,
  ) {
    const previous = latestCriteria.current
    const next = update(previous)
    if (JSON.stringify(previous) === JSON.stringify(next)) return

    recordManualChange(previous, next)
    void navigateToCriteria(next)
  }

  function handleOpenArtist(artist: Artist) {
    setSelectedArtist(artist)
  }

  function revealResults() {
    clearTimeout(revealTimer.current)
    // Let the Sheet dismiss and the desktop column settle before moving focus.
    const reducedMotion = globalThis.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    revealTimer.current = setTimeout(
      () => {
        const heading = globalThis.document.querySelector<HTMLHeadingElement>(
          '#artist-results-heading',
        )
        heading?.focus({ preventScroll: true })
        heading?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      },
      reducedMotion ? 0 : 300,
    )
  }

  async function handleShowAllMatches(turnCriteria: SearchCriteria) {
    const previous = latestCriteria.current
    if (JSON.stringify(previous) !== JSON.stringify(turnCriteria)) {
      recordManualChange(previous, turnCriteria)
      await navigateToCriteria(turnCriteria)
    }

    setChatOpen(false)
    revealResults()
  }

  function handleReturnToCatalog() {
    setSelectedArtist(null)
    setChatOpen(false)
    revealResults()
  }

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-[var(--page-gutter)]">
        <header className="flex min-h-19 items-center justify-between gap-4 border-b border-border">
          <Link
            className="inline-flex min-w-0 items-center gap-3 text-foreground no-underline"
            search={criteria}
            to="/"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-primary">
              <AudioLinesIcon aria-hidden="true" className="size-5" />
            </span>
            <span className="truncate font-display text-[1.65rem] tracking-[-0.04em]">
              bühnenklang
            </span>
          </Link>
          <span className="hidden text-xs tracking-wide text-muted-foreground sm:inline">
            Live-Musik entdecken
          </span>
        </header>
        <div
          className={`flex min-w-0 items-start transition-[gap] duration-[var(--motion-surface)] ease-[var(--motion-ease)] ${chatOpen ? 'md:gap-4 lg:gap-8' : 'md:gap-0'}`}
        >
          <main className="min-w-0 flex-1">
            <ArtistListing
              artists={artists}
              chatOpen={chatOpen}
              criteria={criteria}
              facets={facets}
              onChange={handleManualChange}
              onOpenAi={() => setChatOpen(true)}
              onOpenArtist={handleOpenArtist}
            />
          </main>
          <aside
            aria-label="KI-Suche"
            className={`min-w-0 overflow-hidden transition-[width,opacity] duration-[var(--motion-surface)] ease-[var(--motion-ease)] md:sticky md:top-4 md:mt-4 md:h-[calc(100dvh-6.75rem)] md:shrink-0 md:[&>aside]:h-full ${chatOpen ? 'md:w-[min(50%,520px)] md:opacity-100' : 'md:w-0 md:opacity-0 md:pointer-events-none'}`}
          >
            <ArtistChat
              artistDetailOpen={selectedArtist !== null}
              criteria={criteria}
              getSearchSnapshot={getSearchSnapshot}
              manualChanges={manualChanges}
              onApplyCriteria={navigateToCriteria}
              onOpenArtist={handleOpenArtist}
              onOpenChange={setChatOpen}
              onShowAllMatches={handleShowAllMatches}
              open={chatOpen}
            />
          </aside>
        </div>
      </div>
      <ArtistDetail
        artist={selectedArtist}
        onOpenChange={(open) => {
          if (!open) setSelectedArtist(null)
        }}
        onReturnToCatalog={handleReturnToCatalog}
        open={selectedArtist !== null}
      />
    </>
  )
}

function ArtistListingError() {
  const router = useRouter()

  return (
    <main className="mx-auto flex min-h-[65dvh] max-w-lg flex-col items-center justify-center gap-5 px-6 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-destructive/10 text-destructive">
        <AlertCircleIcon aria-hidden="true" />
      </span>
      <h1 className="font-heading text-2xl font-semibold">
        Artists konnten nicht geladen werden
      </h1>
      <p className="text-sm leading-6 text-muted-foreground">
        Der Katalog ist gerade nicht erreichbar. Deine Suchfilter bleiben in der
        Adresse erhalten.
      </p>
      <Button
        onClick={() => void router.invalidate()}
        type="button"
        variant="outline"
      >
        <RefreshCwIcon aria-hidden="true" /> Erneut versuchen
      </Button>
    </main>
  )
}
