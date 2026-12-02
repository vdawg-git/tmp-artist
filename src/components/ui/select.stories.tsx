import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Select',
  component: Select,
  tags: ['autodocs'],
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const GroupedChoices: Story = {
  render: () => (
    <Select defaultValue="rock">
      <SelectTrigger aria-label="Genre" className="w-48">
        <SelectValue placeholder="Choose a genre" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Popular</SelectLabel>
          <SelectItem value="rock">Rock</SelectItem>
          <SelectItem value="jazz">Jazz</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Electronic</SelectLabel>
          <SelectItem value="house">House</SelectItem>
          <SelectItem value="ambient">Ambient</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}
