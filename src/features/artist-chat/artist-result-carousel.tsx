import { useRef, useState } from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { ArtistCard } from '#/components/artist/artist-card'

import type { Artist } from '#/contracts/artist'

type ArtistResultCarouselProperties = {
  artists: Artist[]
  onOpenArtist: (artist: Artist) => void
}

/** A bounded snapshot preview; the artist card stays shared with the catalogue. */
export function ArtistResultCarousel({
  artists,
  onOpenArtist,
}: ArtistResultCarouselProperties) {
  const viewport = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const preview = artists.slice(0, 4)

  function updateActiveIndex(): void {
    const element = viewport.current
    const firstSlide = element?.firstElementChild
    if (!(firstSlide instanceof HTMLElement) || !element) return

    const step = firstSlide.offsetWidth + 12
    setActiveIndex(
      Math.min(preview.length - 1, Math.round(element.scrollLeft / step)),
    )
  }

  function moveTo(index: number): void {
    const element = viewport.current
    const firstSlide = element?.firstElementChild
    if (!(firstSlide instanceof HTMLElement) || !element) return

    const reducedMotion = globalThis.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    element.scrollTo({
      behavior: reducedMotion ? 'instant' : 'smooth',
      left: index * (firstSlide.offsetWidth + 12),
    })
  }

  return (
    <div aria-label="Passende Artists" className="min-w-0" role="region">
      <div
        aria-label="Artist-Vorschau"
        className="flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={updateActiveIndex}
        ref={viewport}
        tabIndex={0}
      >
        {preview.map((artist, index) => (
          <div
            aria-label={`${index + 1} von ${preview.length}: ${artist.name}`}
            className="w-[min(84%,20rem)] shrink-0 snap-start"
            key={artist.id}
            role="group"
          >
            <ArtistCard artist={artist} compact onOpen={onOpenArtist} />
          </div>
        ))}
      </div>
      {preview.length > 1 && (
        <div className="mt-2 flex items-center justify-between gap-3">
          <span aria-live="polite" className="text-xs text-muted-foreground">
            {activeIndex + 1} / {preview.length}
          </span>
          <div className="flex gap-1">
            <Button
              aria-label="Vorherigen Artist anzeigen"
              disabled={activeIndex === 0}
              onClick={() => moveTo(activeIndex - 1)}
              size="icon-sm"
              variant="outline"
            >
              <ArrowLeftIcon aria-hidden="true" />
            </Button>
            <Button
              aria-label="Nächsten Artist anzeigen"
              disabled={activeIndex >= preview.length - 1}
              onClick={() => moveTo(activeIndex + 1)}
              size="icon-sm"
              variant="outline"
            >
              <ArrowRightIcon aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
