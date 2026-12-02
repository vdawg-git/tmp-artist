import { ArrowUpRightIcon, MapPinIcon, UsersRoundIcon } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'

import type { Artist } from '#/contracts/artist'

type ArtistCardProperties = {
  artist: Artist
  compact?: boolean
  onOpen: (artist: Artist) => void
}

/** One discovery card for both the catalogue grid and the chat carousel. */
export function ArtistCard({
  artist,
  compact = false,
  onOpen,
}: ArtistCardProperties) {
  function handleOpen() {
    onOpen(artist)
  }

  return (
    <Card
      className={`h-full gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-[0_3px_10px_rgb(39_43_39_/_0.03)] [--card-spacing:0px] ${compact ? '' : 'transition-[transform,box-shadow,border-color] duration-[var(--motion-fast)] ease-[var(--motion-ease)] motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-foreground/20 motion-safe:hover:shadow-[0_12px_28px_rgb(39_43_39_/_0.09)]'}`}
    >
      <button
        aria-label={`Details zu ${artist.name} ansehen: ${artist.genres.join(', ')}${compact ? '' : `, ${artist.cities.join(', ')}`}, ${artist.lineup}`}
        className="group flex h-full w-full flex-col text-left outline-none focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring"
        onClick={handleOpen}
        type="button"
      >
        <div className="relative aspect-[3/2] w-full shrink-0 overflow-hidden bg-muted">
          <img
            alt={`Stimmungsbild für ${artist.name}; das Foto zeigt nicht den fiktiven Act.`}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            src={artist.imagePath}
          />
        </div>
        <CardHeader
          className={`flex w-full min-w-0 flex-col items-start ${compact ? 'gap-1 px-3.5 pt-3 pb-1' : 'gap-2 px-4 pt-4 pb-2'}`}
        >
          <div className="flex w-full min-w-0 items-start justify-between gap-2">
            <h3
              className={`min-w-0 font-[family-name:var(--display-font)] font-normal tracking-tight text-foreground ${compact ? 'text-[1.125rem] leading-[1.15]' : 'text-[1.4rem] leading-[1.15] sm:text-[1.55rem]'}`}
            >
              {artist.name}
            </h3>
            <ArrowUpRightIcon
              aria-hidden="true"
              className={`mt-0.5 size-4 shrink-0 text-muted-foreground ${compact ? '' : 'transition-[transform,color] duration-[var(--motion-fast)] ease-[var(--motion-ease)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-focus-visible:text-primary motion-reduce:transform-none'}`}
            />
          </div>
          <p
            className={`line-clamp-2 text-muted-foreground ${compact ? 'text-[0.72rem] leading-[1.45]' : 'text-[0.8rem] leading-[1.55]'}`}
          >
            {artist.summary}
          </p>
        </CardHeader>
        <CardContent
          className={`w-full min-w-0 ${compact ? 'px-3.5 pt-1 pb-2' : 'px-4 pt-1 pb-3'}`}
        >
          <div aria-label="Genres" className="flex min-w-0 flex-wrap gap-1.5">
            {artist.genres.map((genre) => (
              <Badge
                className={`h-auto min-h-5 border-border bg-transparent font-medium text-foreground ${compact ? 'px-1.5 py-0.5 text-[0.625rem]' : 'px-2 py-0.5 text-[0.675rem]'}`}
                key={genre}
                variant="outline"
              >
                {genre}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter
          className={`mt-auto flex w-full flex-wrap gap-x-3 gap-y-1 bg-transparent text-muted-foreground ${compact ? 'px-3.5 pt-1 pb-3 text-[0.68rem]' : 'px-4 pt-2 pb-4 text-xs'}`}
        >
          {!compact && (
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <MapPinIcon aria-hidden="true" className="size-3.5 shrink-0" />
              {artist.cities.join(', ')}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <UsersRoundIcon
              aria-hidden="true"
              className={compact ? 'size-3 shrink-0' : 'size-3.5 shrink-0'}
            />
            {artist.lineup}
          </span>
        </CardFooter>
      </button>
    </Card>
  )
}
