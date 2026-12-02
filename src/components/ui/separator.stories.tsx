import { Separator } from './separator'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Separator',
  component: Separator,
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>

export default meta

type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
  render: () => (
    <div className="w-72 space-y-3">
      <p>Artist details</p>
      <Separator />
      <p>Upcoming shows</p>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center gap-4">
      <span>Artists</span>
      <Separator orientation="vertical" />
      <span>Venues</span>
    </div>
  ),
}
