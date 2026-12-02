import { Textarea } from './textarea'
import { Label } from './label'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Textarea',
  args: {
    placeholder: 'Describe the sound, style, or mood you are looking for…',
  },
  component: Textarea,
  tags: ['autodocs'],
  render: (arguments_) => (
    <div className="grid max-w-md gap-2">
      <Label htmlFor="artist-description">Artist description</Label>
      <Textarea id="artist-description" {...arguments_} />
    </div>
  ),
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = {
  args: { disabled: true, placeholder: 'Description unavailable' },
}
