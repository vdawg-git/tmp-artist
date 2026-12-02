import { Label } from './label'
import { Input } from './input'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Input',
  args: { type: 'search', placeholder: 'Search artists' },
  component: Input,
  tags: ['autodocs'],
  render: (arguments_) => (
    <div className="grid max-w-sm gap-2">
      <Label htmlFor="artist-search">Artist search</Label>
      <Input id="artist-search" {...arguments_} />
    </div>
  ),
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Search: Story = {}

export const Disabled: Story = {
  args: { disabled: true, placeholder: 'Search unavailable' },
}

export const Invalid: Story = {
  args: { 'aria-invalid': true, placeholder: 'Enter an artist name' },
}
