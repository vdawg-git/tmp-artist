/* eslint unicorn/no-null: off -- The shared search and AI contracts use null for unset criteria. */
import { useEffect, useRef, useState } from 'react'
import { searchArtists } from '#/server/wrapper/artists'
import { interpretArtistSearch } from '#/server/wrapper/ai-search'
import { useIsMobile } from '#/hooks/use-mobile'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '#/components/ui/sheet'
import { ChatView } from './chat-view'

import type { ChatEntry } from './chat-view'
import type { Artist, SearchCriteria } from '#/contracts/artist'
import type { AiSearchRequest } from '#/contracts/ai-search'

type ArtistChatProperties = {
  artistDetailOpen: boolean
  criteria: SearchCriteria
  manualChanges: AiSearchRequest['manualChanges']
  onApplyCriteria: (criteria: SearchCriteria) => Promise<void> | void
  onOpenArtist: (artist: Artist) => void
  onOpenChange: (open: boolean) => void
  onShowAllMatches: (criteria: SearchCriteria) => void
  open: boolean
  getSearchSnapshot: () => {
    criteria: SearchCriteria
    manualChanges: AiSearchRequest['manualChanges']
  }
}

const EMPTY_SEARCH: SearchCriteria = {
  city: null,
  genres: [],
  lineup: null,
  query: '',
}

/** Keeps transient turns local; the listing retains sole ownership of URL-backed criteria. */
export function ArtistChat({
  artistDetailOpen,
  criteria,
  getSearchSnapshot,
  manualChanges,
  onApplyCriteria,
  onOpenArtist,
  onOpenChange,
  onShowAllMatches,
  open,
}: ArtistChatProperties) {
  const isMobile = useIsMobile()
  const [entries, setEntries] = useState<ChatEntry[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const busyReference = useRef(false)
  const nextId = useRef(0)
  const previousAssistantSearch = useRef<SearchCriteria | null>(null)
  const lastAppliedManualChange = useRef<
    AiSearchRequest['manualChanges'][number] | null
  >(null)
  const seenManualChanges = useRef<string[]>([])
  const hasOpened = useRef(false)
  const manualSignature = JSON.stringify(manualChanges)

  // Manual changes are supplied by the listing, never inferred from an AI URL update.
  useEffect(() => {
    const incoming = manualChanges.map((change) => JSON.stringify(change))
    const seen = seenManualChanges.current
    let overlap = Math.min(seen.length, incoming.length)

    while (
      overlap > 0 &&
      JSON.stringify(seen.slice(-overlap)) !==
        JSON.stringify(incoming.slice(0, overlap))
    ) {
      overlap--
    }

    const additions = manualChanges.slice(overlap)
    seenManualChanges.current = incoming
    // Opening the assistant does not turn earlier filter work into chat messages.
    if (!hasOpened.current) {
      if (open) hasOpened.current = true

      return
    }
    if (additions.length > 0) {
      setEntries((current) => {
        const lastUserIndex = current
          .map((entry) => entry.kind)
          .lastIndexOf('user')
        if (lastUserIndex === -1) return current
        if (
          current
            .slice(lastUserIndex + 1)
            .some((entry) => entry.kind === 'manual')
        )
          return current

        return [
          ...current,
          {
            kind: 'manual',
            id: `manual-${++nextId.current}`,
            text: 'Du hast die Suche geändert',
          },
        ]
      })
    }
  }, [manualSignature, manualChanges, open])

  function finishRequest(): void {
    busyReference.current = false
    setBusy(false)
  }

  function replacePending(entryId: string, entry: ChatEntry): void {
    setEntries((current) =>
      current.map((item) => (item.id === entryId ? entry : item)),
    )
  }

  async function send(utterance: string, retryId?: string): Promise<void> {
    const text = utterance.trim()
    if (!text || busyReference.current) return
    busyReference.current = true

    const pendingId = retryId ?? `reply-${++nextId.current}`
    const snapshot = getSearchSnapshot()
    const manualHistory = snapshot.manualChanges
    const lastAppliedIndex = lastAppliedManualChange.current
      ? manualHistory.indexOf(lastAppliedManualChange.current)
      : -1
    const request: AiSearchRequest = {
      current: snapshot.criteria,
      manualChanges: manualHistory.slice(lastAppliedIndex + 1).slice(-20),
      previousAssistantSearch: previousAssistantSearch.current,
      utterance: text,
    }
    setBusy(true)
    if (retryId) {
      replacePending(pendingId, { kind: 'pending', id: pendingId })
    } else {
      setEntries((current) => [
        ...current,
        { kind: 'user', id: `user-${++nextId.current}`, text },
        { kind: 'pending', id: pendingId },
      ])
      setDraft('')
    }

    try {
      const decision = await interpretArtistSearch({ data: request })

      if (decision.kind === 'clarification') {
        replacePending(pendingId, {
          kind: 'clarification',
          id: pendingId,
          text: decision.question,
        })

        return
      }
      if (decision.kind === 'unavailable-city') {
        replacePending(pendingId, {
          kind: 'unavailable',
          id: pendingId,
          text: `Für ${decision.requestedCity} haben wir derzeit keine Artists. Deine Suche bleibt unverändert.`,
        })

        return
      }

      await onApplyCriteria(decision.criteria)
      previousAssistantSearch.current = decision.criteria
      lastAppliedManualChange.current =
        getSearchSnapshot().manualChanges.at(-1) ?? null

      try {
        const results = await searchArtists({ data: decision.criteria })
        replacePending(pendingId, {
          kind: 'update',
          id: pendingId,
          criteria: decision.criteria,
          results,
          text: decision.explanation,
        })
      } catch {
        replacePending(pendingId, {
          kind: 'preview-error',
          id: pendingId,
          text: `${decision.explanation} Die Suche wurde übernommen, aber die Ergebnisvorschau konnte nicht geladen werden.`,
        })
      }
    } catch {
      replacePending(pendingId, {
        kind: 'error',
        id: pendingId,
        utterance: text,
      })
    } finally {
      finishRequest()
    }
  }

  function handleClose(): void {
    onOpenChange(false)
  }

  function handleReset(): void {
    void onApplyCriteria(EMPTY_SEARCH)
  }

  const content = (
    <ChatView
      busy={busy}
      criteria={criteria}
      draft={draft}
      entries={entries}
      onClose={handleClose}
      onDraftChange={setDraft}
      onOpenArtist={onOpenArtist}
      onReset={handleReset}
      onRetry={(utterance, id) => {
        void send(utterance, id)
      }}
      onSend={(text) => {
        void send(text)
      }}
      onShowAllMatches={onShowAllMatches}
      showBackToResults={isMobile && !artistDetailOpen}
    />
  )

  return (
    <>
      {open && !isMobile && (
        <aside
          aria-label="KI-Suche"
          className="hidden min-h-0 w-full flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-sm md:flex motion-reduce:transition-none"
        >
          {content}
        </aside>
      )}
      <Sheet onOpenChange={onOpenChange} open={open && isMobile}>
        <SheetContent
          className="h-dvh max-h-dvh w-screen max-w-none overflow-hidden border-0 p-0 duration-[var(--motion-surface)] ease-[var(--motion-ease)] motion-reduce:transition-none"
          showCloseButton={false}
          side="right"
          style={{ width: '100vw', maxWidth: 'none' }}
        >
          <SheetTitle className="sr-only">Mit KI suchen</SheetTitle>
          <SheetDescription className="sr-only">
            Suche mit Nachrichten verfeinern und Artists entdecken.
          </SheetDescription>
          {isMobile && content}
        </SheetContent>
      </Sheet>
    </>
  )
}
