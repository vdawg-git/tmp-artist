import { fn } from 'storybook/test'
import { ArtistCard } from './artist-card'

import type { Meta, StoryObj } from '@storybook/tanstack-react'
import type { Artist } from '#/contracts/artist'

const sampleArtist = {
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
} satisfies Artist

const meta = {
  title: 'Artist/Artist Card',
  args: { artist: sampleArtist, onOpen: fn() },
  component: ArtistCard,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
} satisfies Meta<typeof ArtistCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Compact: Story = {
  args: { compact: true },
}
