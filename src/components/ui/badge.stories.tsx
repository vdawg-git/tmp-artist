import { Badge } from './badge'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Badge',
  args: { children: 'Featured' },
  component: Badge,
  tags: ['autodocs'],
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Secondary: Story = {
  args: { children: 'Indie rock', variant: 'secondary' },
}

export const Outline: Story = {
  args: { children: 'Available', variant: 'outline' },
}

export const Destructive: Story = {
  args: { children: 'Unavailable', variant: 'destructive' },
}

export const Ghost: Story = {
  args: { children: 'New', variant: 'ghost' },
}

export const Link: Story = {
  args: { children: 'View details', variant: 'link' },
}
