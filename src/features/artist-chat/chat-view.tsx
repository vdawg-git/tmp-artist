import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  SparklesIcon,
  XIcon,
} from 'lucide-react'
import { Textarea } from '#/components/ui/textarea'
import { Skeleton } from '#/components/ui/skeleton'
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from '#/components/ui/message-scroller'
import { Message, MessageContent } from '#/components/ui/message'
import { Button } from '#/components/ui/button'
import { Bubble, BubbleContent } from '#/components/ui/bubble'
import { Badge } from '#/components/ui/badge'
import { ArtistResultCarousel } from './artist-result-carousel'

import type { FormEvent, KeyboardEvent } from 'react'
import type { Artist, SearchCriteria } from '#/contracts/artist'

export type ChatEntry =
  | { kind: 'clarification'; id: string; text: string }
  | { kind: 'error'; id: string; utterance: string }
  | { kind: 'manual'; id: string; text: string }
  | { kind: 'pending'; id: string }
  | { kind: 'preview-error'; id: string; text: string }
  | { kind: 'unavailable'; id: string; text: string }
  | {
      kind: 'update'
      id: string
      criteria: SearchCriteria
      results: Artist[]
      text: string
    }
  | { kind: 'user'; id: string; text: string }

type ChatViewProperties = {
  busy: boolean
  criteria: SearchCriteria
  draft: string
  entries: readonly ChatEntry[]
  onClose: () => void
  onDraftChange: (draft: string) => void
  onOpenArtist: (artist: Artist) => void
  onReset: () => void
  onRetry: (utterance: string, id: string) => void
  onSend: (text: string) => void
  onShowAllMatches: (criteria: SearchCriteria) => void
  showBackToResults: boolean
}

const EXAMPLES = [
  'Zeig mir Indie-Acts aus Hamburg',
  'Ich suche ein Jazz-Duo für einen kleinen Abend',
  'Welche Solo-Acts gibt es in Berlin?',
]

/** Renders a chat panel from a fixed snapshot; request and navigation state live in ArtistChat. */
export function ChatView({
  busy,
  criteria,
  draft,
  entries,
  onClose,
  onDraftChange,
  onOpenArtist,
  onReset,
  onRetry,
  onSend,
  onShowAllMatches,
  showBackToResults,
}: ChatViewProperties) {
  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    onSend(draft)
  }

  function handleComposerKeyDown(
    event: KeyboardEvent<HTMLTextAreaElement>,
  ): void {
    if (
      event.key !== 'Enter' ||
      event.shiftKey ||
      event.nativeEvent.isComposing
    )
      return
    event.preventDefault()
    onSend(draft)
  }

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background">
      <header className="flex shrink-0 items-start justify-between gap-3 border-b border-border/70 bg-background px-4 py-4 sm:px-5 sm:py-5 [@media(max-height:500px)]:py-2">
        <div className="min-w-0 flex-1 space-y-2">
          <Badge
            className="gap-1.5 border-primary/20 bg-primary/5 px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-primary uppercase"
            variant="outline"
          >
            <SparklesIcon aria-hidden="true" className="size-3" />
            KI-ASSISTENT
          </Badge>
          <div>
            <h2 className="font-display text-[1.4rem] leading-tight font-medium tracking-[-0.025em] text-foreground">
              Gute Musik. Gutes Match.
            </h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground [@media(max-height:500px)]:hidden">
              Erzähl mir, wen du suchst. Ich passe die sichtbaren Filter an.
            </p>
          </div>
        </div>
        <Button
          aria-label="Chat schließen"
          onClick={onClose}
          size="icon-sm"
          variant="ghost"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </header>
      <div className="min-h-0 min-w-0 flex-1">
        <MessageScrollerProvider autoScroll defaultScrollPosition="last-anchor">
          <MessageScroller className="h-full min-h-0 w-full">
            <MessageScrollerViewport aria-label="Chatverlauf" role="log">
              <MessageScrollerContent className="gap-5 px-4 py-6 sm:px-5">
                {entries.length === 0 && (
                  <MessageScrollerItem className="space-y-5">
                    <div className="space-y-2">
                      <p className="font-heading text-xl font-semibold">
                        Was passt zu deinem Event?
                      </p>
                      <p className="text-sm leading-6 text-muted-foreground">
                        Nenne Musikstil, Stadt oder Besetzung. Du kannst die
                        Suche danach im Chat verfeinern.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {EXAMPLES.map((example) => (
                        <Button
                          className="h-auto max-w-full whitespace-normal text-left font-medium text-muted-foreground"
                          disabled={busy}
                          key={example}
                          onClick={() => onSend(example)}
                          size="sm"
                          variant="outline"
                        >
                          {example}
                        </Button>
                      ))}
                    </div>
                  </MessageScrollerItem>
                )}
                {entries.map((entry) => (
                  <MessageScrollerItem
                    key={entry.id}
                    messageId={entry.id}
                    scrollAnchor={entry.kind === 'user'}
                  >
                    <ChatEntryView
                      entry={entry}
                      onOpenArtist={onOpenArtist}
                      onReset={onReset}
                      onRetry={onRetry}
                      onShowAllMatches={onShowAllMatches}
                    />
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton aria-label="Zu den neuesten Nachrichten" />
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
      <footer className="max-h-[60dvh] shrink-0 overflow-y-auto border-t border-border/70 bg-card px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-5">
        <form
          className="rounded-2xl border border-border bg-background p-2 shadow-[0_8px_24px_-20px_var(--foreground)] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20"
          onSubmit={handleSubmit}
        >
          <div className="flex items-end gap-2">
            <label className="sr-only" htmlFor="artist-chat-message">
              Nachricht an die KI
            </label>
            <Textarea
              className="max-h-28 min-h-10 w-full overflow-y-auto rounded-none border-0 bg-transparent px-2 py-2 text-sm leading-5 focus-visible:border-0 focus-visible:ring-0"
              disabled={busy}
              id="artist-chat-message"
              maxLength={1000}
              onChange={(event) => onDraftChange(event.target.value)}
              onKeyDown={handleComposerKeyDown}
              placeholder="Zum Beispiel: Jazz in Berlin …"
              rows={1}
              value={draft}
            />
            <Button
              aria-label="Nachricht senden"
              disabled={busy || !draft.trim()}
              size="icon"
              type="submit"
            >
              <ArrowUpIcon aria-hidden="true" />
            </Button>
          </div>
        </form>
        <p className="mt-2 text-[11px] leading-4 text-muted-foreground">
          Die KI erfindet keine Artists: Sie ändert nur sichtbare Filter. Die
          Treffer kommen aus dem Katalog.
        </p>
        {showBackToResults && (
          <Button
            className="mt-3 w-full"
            onClick={() => onShowAllMatches(criteria)}
            variant="outline"
          >
            <ArrowLeftIcon aria-hidden="true" /> Zur Ergebnisliste
          </Button>
        )}
      </footer>
    </div>
  )
}

function ChatEntryView({
  entry,
  onOpenArtist,
  onReset,
  onRetry,
  onShowAllMatches,
}: {
  entry: ChatEntry
  onOpenArtist: (artist: Artist) => void
  onReset: () => void
  onRetry: (utterance: string, id: string) => void
  onShowAllMatches: (criteria: SearchCriteria) => void
}) {
  if (entry.kind === 'manual') {
    return (
      <p className="rounded-full bg-muted px-3 py-2 text-center text-xs text-muted-foreground">
        {entry.text}
      </p>
    )
  }

  if (entry.kind === 'pending') {
    return (
      <div aria-live="polite" className="space-y-3" role="status">
        <p className="text-sm text-muted-foreground">
          Ich passe die Suche an …
        </p>
        <Skeleton className="h-16 w-4/5" />
        <Skeleton className="h-24 w-full" />
      </div>
    )
  }

  if (entry.kind === 'update') {
    return (
      <div className="space-y-4">
        <Message>
          <MessageContent>
            <Bubble variant="secondary">
              <BubbleContent>{entry.text}</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">Suche aktualisiert</Badge>
          <span className="text-xs text-muted-foreground">
            {entry.results.length}{' '}
            {entry.results.length === 1 ? 'Artist' : 'Artists'} gefunden
          </span>
        </div>
        {entry.results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-4 text-sm">
            <p>Für diese Filter haben wir keine Artists gefunden.</p>
            <Button
              className="mt-3"
              onClick={onReset}
              size="sm"
              variant="outline"
            >
              Filter zurücksetzen
            </Button>
          </div>
        ) : (
          <div className="min-w-0 space-y-3">
            <p className="text-xs font-semibold tracking-[0.12em] text-muted-foreground uppercase">
              Top Treffer
            </p>
            <ArtistResultCarousel
              artists={entry.results}
              onOpenArtist={onOpenArtist}
            />
            {entry.results.length > 4 && (
              <Button
                className="w-full justify-between"
                onClick={() => onShowAllMatches(entry.criteria)}
                size="sm"
                variant="outline"
              >
                Alle {entry.results.length} Treffer ansehen
                <ArrowRightIcon aria-hidden="true" />
              </Button>
            )}
          </div>
        )}
      </div>
    )
  }

  if (entry.kind === 'error') {
    return (
      <div
        className="rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm"
        role="alert"
      >
        <p>
          Die KI-Suche ist gerade nicht erreichbar. Deine Filter wurden nicht
          geändert.
        </p>
        <Button
          className="mt-2"
          onClick={() => onRetry(entry.utterance, entry.id)}
          size="sm"
          variant="outline"
        >
          Erneut versuchen
        </Button>
      </div>
    )
  }

  if (entry.kind === 'user') {
    return (
      <Message align="end">
        <MessageContent>
          <Bubble align="end">
            <BubbleContent>{entry.text}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    )
  }

  return (
    <Message>
      <MessageContent>
        <Bubble variant="secondary">
          <BubbleContent>{entry.text}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}
