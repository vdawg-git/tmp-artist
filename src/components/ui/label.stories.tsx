import { Label } from './label'
import { Input } from './input'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Label',
  component: Label,
  tags: ['autodocs'],
} satisfies Meta<typeof Label>

export default meta

type Story = StoryObj<typeof meta>

export const WithInput: Story = {
  render: () => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="artist-name">Artist name</Label>
      <Input id="artist-name" placeholder="Enter a name" />
    </div>
  ),
}

export const Required: Story = {
  render: () => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="contact-email">Contact email (required)</Label>
      <Input id="contact-email" required type="email" />
    </div>
  ),
}
