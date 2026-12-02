/* eslint unicorn/no-null: off -- SearchCriteria uses null for an unset facet. */
import { useEffect, useRef, useState } from 'react'
import {
  SearchIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  XIcon,
} from 'lucide-react'
import { Skeleton } from '#/components/ui/skeleton'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#/components/ui/sheet'
import { Separator } from '#/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { Label } from '#/components/ui/label'
import { Input } from '#/components/ui/input'
import { Checkbox } from '#/components/ui/checkbox'
import { Card, CardContent } from '#/components/ui/card'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { ArtistCard } from '#/components/artist/artist-card'

import type { Artist, ArtistFacets, SearchCriteria } from '#/contracts/artist'

const EMPTY_CRITERIA: SearchCriteria = {
  city: null,
  genres: [],
  lineup: null,
  query: '',
}

type ArtistListingProperties = {
  artists: Artist[]
  chatOpen: boolean
  criteria: SearchCriteria
  facets: ArtistFacets
  onChange: (update: (criteria: SearchCriteria) => SearchCriteria) => void
  onOpenAi: () => void
  onOpenArtist: (artist: Artist) => void
}

/** Catalogue controls reflect the URL; changes are committed by the route. */
export function ArtistListing({
  artists,
  chatOpen,
  criteria,
  facets,
  onChange,
  onOpenAi,
  onOpenArtist,
}: ArtistListingProperties) {
  const [filterOpen, setFilterOpen] = useState(false)
  const [queryDraft, setQueryDraft] = useState(criteria.query)
  const pendingQueries = useRef<string[]>([])
  const pendingQuery = useRef<string | null>(null)
  const queryTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )
  const hasFilters = Boolean(
    criteria.city ||
    criteria.lineup ||
    criteria.query ||
    criteria.genres.length > 0,
  )
  const activeFacetCount =
    criteria.genres.length +
    Number(Boolean(criteria.city)) +
    Number(Boolean(criteria.lineup))

  // Keep the text responsive while server-backed URL navigation is in flight.
  // Earlier responses must not erase a later keystroke; external URL changes
  // (chat, history) override drafts that did not come from this input.
  useEffect(() => {
    const matchingUpdate = pendingQueries.current.indexOf(criteria.query)
    if (matchingUpdate === -1) {
      pendingQueries.current = []
      pendingQuery.current = null
      clearTimeout(queryTimer.current)
    } else {
      pendingQueries.current = pendingQueries.current.slice(matchingUpdate + 1)
      if (pendingQueries.current.length > 0) return
    }

    // eslint-disable-next-line @eslint-react/set-state-in-effect -- mirror the URL into a non-authoritative input buffer.
    setQueryDraft(criteria.query)
  }, [criteria.query])

  useEffect(() => () => clearTimeout(queryTimer.current), [])

  function commitQuery(query: string) {
    pendingQuery.current = null
    onChange((current) => {
      if (current.query === query) return current
      pendingQueries.current.push(query)

      return { ...current, query }
    })
  }

  function flushPendingQuery() {
    const query = pendingQuery.current
    if (query === null) return
    clearTimeout(queryTimer.current)
    commitQuery(query)
  }

  function handleQueryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const query = event.target.value
    setQueryDraft(query)
    pendingQuery.current = query
    clearTimeout(queryTimer.current)
    queryTimer.current = setTimeout(() => commitQuery(query), 350)
  }

  function toggleGenre(genre: string) {
    onChange((current) => ({
      ...current,
      genres: current.genres.includes(genre)
        ? current.genres.filter((selected) => selected !== genre)
        : [...current.genres, genre],
    }))
  }

  function setCity(city: string | null) {
    onChange((current) => ({ ...current, city }))
  }

  function setLineup(lineup: string | null) {
    onChange((current) => ({
      ...current,
      lineup:
        lineup === 'Solo' || lineup === 'Duo' || lineup === 'Band'
          ? lineup
          : null,
    }))
  }

  function resetFilters() {
    clearTimeout(queryTimer.current)
    pendingQuery.current = null
    pendingQueries.current = []
    setQueryDraft('')
    onChange(() => EMPTY_CRITERIA)
  }

  return (
    <div className="min-w-0 pb-20">
      <header className="py-10 sm:py-14 lg:py-16">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="inline-flex items-center gap-2 text-[0.7rem] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-primary"
            />
            Der Live-Musik-Katalog
          </span>
        </div>
        <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.9rem,6.1vw,5.25rem)] font-normal leading-[1.01] tracking-[-0.055em] text-balance">
          Finde den Sound für deinen Anlass.
        </h1>
        <p className="mt-5 max-w-[48rem] text-base leading-relaxed text-muted-foreground sm:text-lg">
          Filtere nach Genre, Stadt und Besetzung – oder beschreibe deine Suche
          im Demo-Assistenten.
        </p>
      </header>

      <section
        aria-label="Artists suchen und filtern"
        className="border-t border-border pt-4 sm:pt-5"
      >
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative min-w-0 flex-1">
            <Label className="sr-only" htmlFor="artist-query">
              Artists durchsuchen
            </Label>
            <SearchIcon
              aria-hidden="true"
              className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground sm:left-4"
            />
            <Input
              autoComplete="off"
              className="h-12 min-w-0 rounded-2xl border-border bg-card pr-3 pl-9 text-sm shadow-sm sm:h-13 sm:pl-11"
              id="artist-query"
              maxLength={200}
              onBlur={flushPendingQuery}
              onChange={handleQueryChange}
              placeholder="Name, Klang oder Stichwort"
              type="search"
              value={queryDraft}
            />
          </div>
          <Button
            className="h-12 shrink-0 gap-2 rounded-2xl px-3 text-xs sm:h-13 sm:px-5 sm:text-sm"
            onClick={() => {
              flushPendingQuery()
              onOpenAi()
            }}
            type="button"
          >
            <SparklesIcon aria-hidden="true" className="size-4" />
            <span className="sm:hidden">KI-Suche</span>
            <span className="hidden sm:inline">Suchassistent</span>
          </Button>
        </div>

        <div className="mt-5 flex items-center justify-between lg:hidden">
          <Sheet onOpenChange={setFilterOpen} open={filterOpen}>
            <SheetTrigger
              render={
                <Button
                  className="rounded-full"
                  type="button"
                  variant="outline"
                />
              }
            >
              <SlidersHorizontalIcon aria-hidden="true" className="size-4" />
              Filter
              {activeFacetCount > 0 && (
                <Badge className="ml-1 rounded-full" variant="secondary">
                  {activeFacetCount}
                </Badge>
              )}
            </SheetTrigger>
            <SheetContent
              className="max-h-[88dvh] w-full min-w-0 rounded-t-3xl border-x-0 border-b-0 p-0"
              showCloseButton={false}
              side="bottom"
            >
              <SheetHeader className="shrink-0 border-b border-border px-[var(--page-gutter)] py-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <SheetTitle className="font-display text-2xl">
                      Filter
                    </SheetTitle>
                    <SheetDescription>
                      Genre, Stadt und Besetzung auswählen.
                    </SheetDescription>
                  </div>
                  <Button
                    aria-label="Filter schließen"
                    onClick={() => setFilterOpen(false)}
                    size="icon-sm"
                    type="button"
                    variant="ghost"
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                </div>
              </SheetHeader>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-[var(--page-gutter)] py-5">
                <FacetControls
                  criteria={criteria}
                  facets={facets}
                  onCityChange={setCity}
                  onGenreToggle={toggleGenre}
                  onLineupChange={setLineup}
                />
              </div>
              <SheetFooter className="shrink-0 gap-2 border-t border-border bg-popover px-[var(--page-gutter)] pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <Button
                  className="w-full"
                  onClick={() => setFilterOpen(false)}
                  type="button"
                >
                  {artists.length} {artists.length === 1 ? 'Artist' : 'Artists'}{' '}
                  ansehen
                </Button>
                {hasFilters && (
                  <Button onClick={resetFilters} type="button" variant="ghost">
                    Alle Filter zurücksetzen
                  </Button>
                )}
              </SheetFooter>
            </SheetContent>
          </Sheet>
          <span aria-live="polite" className="text-xs text-muted-foreground">
            {artists.length} {artists.length === 1 ? 'Act' : 'Acts'}
          </span>
        </div>

        <div className="mt-6 hidden border-y border-border py-5 lg:block">
          <FacetControls
            criteria={criteria}
            facets={facets}
            onCityChange={setCity}
            onGenreToggle={toggleGenre}
            onLineupChange={setLineup}
          />
        </div>

        {hasFilters && (
          <div
            aria-label="Aktive Suchfilter"
            className="mt-6 flex min-w-0 flex-wrap items-center gap-2 border-b border-border pb-6"
          >
            <span className="w-full text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase sm:mr-2 sm:w-auto">
              Aktiv
            </span>
            {criteria.query && (
              <FilterChip
                label={`Suche: ${criteria.query}`}
                onRemove={() =>
                  onChange((current) => ({ ...current, query: '' }))
                }
              />
            )}
            {criteria.genres.map((genre) => (
              <FilterChip
                key={genre}
                label={genre}
                onRemove={() => toggleGenre(genre)}
              />
            ))}
            {criteria.city && (
              <FilterChip
                label={criteria.city}
                onRemove={() => setCity(null)}
              />
            )}
            {criteria.lineup && (
              <FilterChip
                label={criteria.lineup}
                onRemove={() => setLineup(null)}
              />
            )}
            <Button
              className="text-xs text-muted-foreground"
              onClick={resetFilters}
              size="sm"
              type="button"
              variant="ghost"
            >
              Alles zurücksetzen
            </Button>
          </div>
        )}
      </section>

      <section aria-label="Suchergebnisse" className="mt-9 sm:mt-12">
        <div className="mb-5 flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-baseline gap-2">
            <h2
              className="scroll-mt-6 font-display text-2xl font-normal tracking-tight focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-3xl"
              id="artist-results-heading"
              tabIndex={-1}
            >
              Artists entdecken
            </h2>
            <Badge
              aria-live="polite"
              className="rounded-full bg-secondary text-secondary-foreground"
              variant="secondary"
            >
              {artists.length}
            </Badge>
          </div>
          <span className="text-xs font-medium tracking-wide text-muted-foreground">
            {artists.length === 1 ? '1 Artist' : `${artists.length} Artists`}
          </span>
        </div>
        {artists.length > 0 ? (
          <div
            className={`grid gap-5 ${chatOpen ? 'xl:grid-cols-2' : 'sm:grid-cols-2 2xl:grid-cols-3'}`}
          >
            {artists.map((artist) => (
              <ArtistCard
                artist={artist}
                key={artist.id}
                onOpen={onOpenArtist}
              />
            ))}
          </div>
        ) : (
          <Card className="rounded-3xl border-dashed bg-card/70 py-10 text-center shadow-none">
            <CardContent className="mx-auto flex max-w-sm flex-col items-center gap-4">
              <div className="grid size-12 place-items-center rounded-full bg-accent text-accent-foreground">
                <SearchIcon aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-semibold">
                Noch kein Treffer
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                Für diese Suche sind gerade keine Artists im Katalog. Passe die
                Filter an oder starte neu.
              </p>
              <Button onClick={resetFilters} type="button" variant="outline">
                Filter zurücksetzen
              </Button>
            </CardContent>
          </Card>
        )}
      </section>
    </div>
  )
}

function FacetControls({
  criteria,
  facets,
  onCityChange,
  onGenreToggle,
  onLineupChange,
}: {
  criteria: SearchCriteria
  facets: ArtistFacets
  onCityChange: (city: string | null) => void
  onGenreToggle: (genre: string) => void
  onLineupChange: (lineup: string | null) => void
}) {
  const catalogueCity = facets.cities.find(
    (city) =>
      city.toLocaleLowerCase('de') === criteria.city?.toLocaleLowerCase('de'),
  )
  const unknownCity = criteria.city !== null && catalogueCity === undefined

  return (
    <div className="flex flex-col gap-6 lg:gap-5">
      <fieldset>
        <legend className="mb-3 text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
          Genres
        </legend>
        <div className="flex flex-wrap gap-2">
          {facets.genres.map((genre) => (
            <Label
              className="inline-flex cursor-pointer gap-2 rounded-full border border-border bg-background px-3 py-2 text-xs transition-colors has-[[data-checked]]:border-primary has-[[data-checked]]:bg-accent has-[[data-checked]]:text-accent-foreground"
              key={genre}
            >
              <Checkbox
                checked={criteria.genres.includes(genre)}
                onCheckedChange={() => onGenreToggle(genre)}
              />
              {genre}
            </Label>
          ))}
          {facets.genres.length === 0 && (
            <span className="text-sm text-muted-foreground">
              Noch keine Genres im Katalog.
            </span>
          )}
        </div>
      </fieldset>
      <Separator />
      <div className="grid gap-4 sm:grid-cols-2 lg:max-w-xl">
        <div className="space-y-2">
          <Label htmlFor="artist-city">Stadt</Label>
          <Select
            onValueChange={onCityChange}
            value={catalogueCity ?? criteria.city}
          >
            <SelectTrigger
              className="h-10 w-full rounded-xl border border-border bg-background"
              id="artist-city"
            >
              <SelectValue>
                {(value: string | null) => {
                  if (value === null) return 'Alle Städte'

                  return unknownCity ? `${value} · keine Artists` : value
                }}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="p-1.5">
              <SelectItem value={null}>Alle Städte</SelectItem>
              {unknownCity && (
                <SelectItem value={criteria.city}>
                  {criteria.city} · keine Artists
                </SelectItem>
              )}
              {facets.cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="artist-lineup">Besetzung</Label>
          <Select onValueChange={onLineupChange} value={criteria.lineup}>
            <SelectTrigger
              className="h-10 w-full rounded-xl border border-border bg-background"
              id="artist-lineup"
            >
              <SelectValue>
                {(value: string | null) => value ?? 'Alle Besetzungen'}
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="p-1.5">
              <SelectItem value={null}>Alle Besetzungen</SelectItem>
              {facets.lineups.map((lineup) => (
                <SelectItem key={lineup} value={lineup}>
                  {lineup}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}

function FilterChip({
  label,
  onRemove,
}: {
  label: string
  onRemove: () => void
}) {
  return (
    <Button
      aria-label={`Filter ${label} entfernen`}
      className="max-w-full gap-1.5 rounded-full border-primary/20 bg-accent/70 px-3 text-xs text-accent-foreground hover:bg-accent"
      onClick={onRemove}
      size="sm"
      type="button"
      variant="outline"
    >
      <span className="truncate">{label}</span>
      <XIcon aria-hidden="true" className="size-3" />
    </Button>
  )
}

/** Router pending screen, including the first server-rendered page load. */
export function ArtistListingSkeleton() {
  return (
    <main
      aria-label="Artists werden geladen"
      className="mx-auto max-w-[1440px] px-[var(--page-gutter)] py-9"
    >
      <Skeleton className="mb-5 h-3 w-44" />
      <Skeleton className="mb-4 h-14 w-[min(100%,550px)]" />
      <Skeleton className="mb-10 h-5 w-[min(100%,400px)]" />
      <Skeleton className="mb-7 h-12 w-full" />
      <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <Skeleton className="aspect-[4/5] rounded-3xl" key={item} />
        ))}
      </div>
    </main>
  )
}
