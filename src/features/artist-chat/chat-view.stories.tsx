/* eslint unicorn/no-null: off -- SearchCriteria uses null for unset filters. */
import { fn } from 'storybook/test'
import { useState } from 'react'
import { ChatView } from './chat-view'

import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/tanstack-react'
import type { ChatEntry } from './chat-view'
import type { Artist, SearchCriteria } from '#/contracts/artist'

const emptyCriteria = {
  city: null,
  genres: [],
  lineup: null,
  query: '',
} satisfies SearchCriteria

const savedCriteria = {
  city: 'Hamburg',
  genres: ['Indie Folk'],
  lineup: null,
  query: '',
} satisfies SearchCriteria

const artists: Artist[] = [
  {
    id: 'abendgold',
    name: 'Abendgold',
    bio: 'Ein warmes, akustisches Set für einen langen Sommerabend.',
    cities: ['Hamburg', 'Lübeck'],
    genres: ['Indie Folk', 'Acoustic'],
    imagePath: '/images/abendgold.jpg',
    lineup: 'Duo',
    moods: ['Warm', 'Ruhig'],
    summary:
      'Zwei Stimmen, eine Gitarre und Lieder für die Stunden nach Sonnenuntergang.',
  },
  {
    id: 'blaupause',
    name: 'Blaupause',
    bio: 'Gitarren, Melodien und ein leiser Hang zum Aufbruch.',
    cities: ['Hamburg'],
    genres: ['Indie Folk'],
    imagePath: '/images/blaupause.jpg',
    lineup: 'Band',
    moods: ['Lebhaft'],
    summary: 'Indie-Songs mit offenem Blick.',
  },
  {
    id: 'elbkante',
    name: 'Elbkante',
    bio: 'Musik für kleine und große Bühnen.',
    cities: ['Hamburg'],
    genres: ['Indie Folk'],
    imagePath: '/images/elbkante.jpg',
    lineup: 'Duo',
    moods: ['Warm'],
    summary: 'Zwei Stimmen aus dem Norden.',
  },
  {
    id: 'farn-und-fieber',
    name: 'Farn und Fieber',
    bio: 'Zwischen leisen Liedern und lauten Refrains.',
    cities: ['Hamburg'],
    genres: ['Indie Folk'],
    imagePath: '/images/farn-und-fieber.jpg',
    lineup: 'Band',
    moods: ['Lebhaft'],
    summary: 'Musik mit Kanten und Herz.',
  },
  {
    id: 'morgenblau',
    name: 'Morgenblau',
    bio: 'Akustische Lieder für besondere Abende.',
    cities: ['Hamburg'],
    genres: ['Indie Folk'],
    imagePath: '/images/morgenblau.jpg',
    lineup: 'Solo',
    moods: ['Ruhig'],
    summary: 'Ein klarer Klang für den Abend.',
  },
]

const userEntry: ChatEntry = {
  kind: 'user',
  id: 'user-1',
  text: 'Ich suche Indie-Acts aus Hamburg.',
}

const meta = {
  title: 'Artist/Chat Panel',
  args: {
    busy: false,
    criteria: emptyCriteria,
    draft: '',
    entries: [],
    onClose: fn(),
    onDraftChange: fn(),
    onOpenArtist: fn(),
    onReset: fn(),
    onRetry: fn(),
    onSend: fn(),
    onShowAllMatches: fn(),
    showBackToResults: false,
  },
  component: ChatView,
  decorators: [
    (Story, context) => (
      <div
        className="flex overflow-hidden rounded-3xl border border-border"
        style={{ width: context.parameters.panelWidth ?? 416, height: 672 }}
      >
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Fixed panel states without route, mobile sheet, or AI calls. Resize the canvas to inspect wrapping; the narrow story fixes the panel width.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ChatView>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const NarrowPanel: Story = {
  args: { showBackToResults: true },
  parameters: { panelWidth: 352 },
}

export const Pending: Story = {
  args: {
    busy: true,
    entries: [userEntry, { kind: 'pending', id: 'reply-1' }],
  },
}

export const Results: Story = {
  args: {
    criteria: { ...emptyCriteria, city: 'Berlin' },
    entries: [
      userEntry,
      {
        kind: 'update',
        id: 'reply-1',
        criteria: savedCriteria,
        results: artists,
        text: 'Ich habe die Suche auf Indie Folk aus Hamburg eingegrenzt.',
      },
    ],
  },
}

export const NoResults: Story = {
  args: {
    entries: [
      userEntry,
      {
        kind: 'update',
        id: 'reply-1',
        criteria: savedCriteria,
        results: [],
        text: 'Ich habe deine Suche angepasst.',
      },
    ],
  },
}

export const RequestError: Story = {
  args: {
    entries: [
      userEntry,
      { kind: 'error', id: 'reply-1', utterance: userEntry.text },
    ],
  },
}

export const Conversation: Story = {
  args: {
    entries: [
      userEntry,
      {
        kind: 'clarification',
        id: 'reply-1',
        text: 'Welche Stadt und welche Besetzung passen zu deinem Event?',
      },
      {
        kind: 'user',
        id: 'user-2',
        text: 'Ein Duo für einen kleinen Abend, gern mit warmem Klang und langen, ruhigen Liedern.',
      },
      {
        kind: 'unavailable',
        id: 'reply-2',
        text: 'Für diese Stadt haben wir derzeit keine Artists. Deine Suche bleibt unverändert.',
      },
      { kind: 'manual', id: 'manual-1', text: 'Du hast die Suche geändert' },
      {
        kind: 'preview-error',
        id: 'reply-3',
        text: 'Die Suche wurde übernommen, aber die Ergebnisvorschau konnte nicht geladen werden.',
      },
    ],
  },
}

function EditableComposer(properties: ComponentProps<typeof ChatView>) {
  const [draft, setDraft] = useState(properties.draft)

  function handleSend(text: string): void {
    properties.onSend(text)
    setDraft('')
  }

  return (
    <ChatView
      {...properties}
      draft={draft}
      onDraftChange={setDraft}
      onSend={handleSend}
    />
  )
}

export const Composer: Story = {
  args: { draft: 'Jazz in Berlin' },
  render: (properties) => <EditableComposer {...properties} />,
}
