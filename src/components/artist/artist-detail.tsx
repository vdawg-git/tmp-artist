import {
  ArrowLeftIcon,
  MapPinIcon,
  Music2Icon,
  UsersRoundIcon,
} from 'lucide-react'
import { useIsMobile } from '#/hooks/use-mobile'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '#/components/ui/sheet'
import { Separator } from '#/components/ui/separator'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '#/components/ui/dialog'
import { Button } from '#/components/ui/button'

import type { ReactNode } from 'react'
import type { Artist } from '#/contracts/artist'

type ArtistDetailProperties = {
  artist: Artist | null
  onOpenChange: (open: boolean) => void
  onReturnToCatalog: () => void
  open: boolean
}

/** Closing returns to the originating surface; the footer explicitly returns to the catalogue. */
export function ArtistDetail({
  artist,
  onOpenChange,
  onReturnToCatalog,
  open,
}: ArtistDetailProperties) {
  const isMobile = useIsMobile()

  if (!artist) {
    return
  }

  if (isMobile) {
    return (
      <Sheet onOpenChange={onOpenChange} open={open}>
        <SheetContent
          className="flex h-dvh min-h-0 flex-col overflow-hidden border-0 bg-background p-0"
          showCloseButton={false}
          side="right"
          style={{ width: '100vw', height: '100dvh', maxWidth: 'none' }}
        >
          <ArtistProfile
            artist={artist}
            closeControl={
              <SheetClose render={<Button size="sm" variant="ghost" />}>
                <ArrowLeftIcon aria-hidden="true" />
                Zurück
              </SheetClose>
            }
            description={<SheetDescription>{artist.summary}</SheetDescription>}
            onReturnToCatalog={onReturnToCatalog}
            title={
              <SheetTitle className="font-[family-name:var(--display-font)] text-4xl font-medium leading-tight tracking-tight">
                {artist.name}
              </SheetTitle>
            }
          />
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Dialog onOpenChange={onOpenChange} open={open}>
      <DialogContent
        className="flex max-h-[90dvh] min-h-0 max-w-3xl flex-col overflow-hidden bg-background p-0 transition-[opacity,scale] duration-[var(--motion-fast)] ease-[var(--motion-ease)] data-starting-style:scale-[0.98] data-ending-style:scale-[0.98] motion-reduce:transition-none"
        showCloseButton={false}
      >
        <ArtistProfile
          artist={artist}
          closeControl={
            <DialogClose render={<Button size="sm" variant="ghost" />}>
              <ArrowLeftIcon aria-hidden="true" />
              Zurück
            </DialogClose>
          }
          description={<DialogDescription>{artist.summary}</DialogDescription>}
          onReturnToCatalog={onReturnToCatalog}
          title={
            <DialogTitle className="font-[family-name:var(--display-font)] text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              {artist.name}
            </DialogTitle>
          }
        />
      </DialogContent>
    </Dialog>
  )
}

function ArtistProfile({
  title,
  artist,
  closeControl,
  description,
  onReturnToCatalog,
}: {
  title: ReactNode
  artist: Artist
  closeControl: ReactNode
  description: ReactNode
  onReturnToCatalog: () => void
}) {
  return (
    <article className="flex min-h-0 flex-1 flex-col">
      <header className="flex min-h-14 shrink-0 items-center justify-between border-b border-border bg-background px-4 sm:px-7">
        <span className="text-[0.65rem] font-semibold tracking-[0.17em] text-muted-foreground uppercase">
          Act-Profil
        </span>
        {closeControl}
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="space-y-5 px-4 pt-6 pb-7 sm:px-8 sm:pt-8">
          <div className="space-y-2">
            {title}
            <div className="max-w-prose text-sm leading-6 text-muted-foreground sm:text-base">
              {description}
            </div>
          </div>
          <div className="relative aspect-[16/9] max-h-[min(42dvh,370px)] min-h-36 overflow-hidden rounded-2xl bg-muted">
            <img
              alt={`Stimmungsbild für ${artist.name}; das Foto zeigt nicht den fiktiven Act.`}
              className="absolute inset-0 h-full w-full object-cover"
              src={artist.imagePath}
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-[family-name:var(--display-font)] text-2xl font-medium">
              Über den Act
            </h3>
            <p className="max-w-prose whitespace-pre-line text-sm leading-7 text-muted-foreground sm:text-base">
              {artist.bio}
            </p>
          </div>
          <Separator />
          <dl className="grid gap-5 pb-2 text-sm sm:grid-cols-3">
            <div className="space-y-1.5">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <MapPinIcon aria-hidden="true" className="size-4" />
                {artist.cities.length === 1 ? 'Stadt' : 'Städte'}
              </dt>
              <dd className="font-semibold">{artist.cities.join(', ')}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <UsersRoundIcon aria-hidden="true" className="size-4" />
                Besetzung
              </dt>
              <dd className="font-semibold">{artist.lineup}</dd>
            </div>
            <div className="space-y-1.5">
              <dt className="flex items-center gap-2 text-muted-foreground">
                <Music2Icon aria-hidden="true" className="size-4" />
                Genres
              </dt>
              <dd className="font-semibold">{artist.genres.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </div>
      <footer className="shrink-0 border-t border-border bg-background px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-4">
        <Button
          className="w-full sm:w-auto"
          onClick={onReturnToCatalog}
          type="button"
          variant="outline"
        >
          <ArrowLeftIcon aria-hidden="true" />
          Zurück zum Katalog
        </Button>
      </footer>
    </article>
  )
}
