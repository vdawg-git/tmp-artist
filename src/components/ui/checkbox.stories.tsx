import { Label } from './label'
import { Checkbox } from './checkbox'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Unchecked: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="checkbox-notifications" />
      <Label htmlFor="checkbox-notifications">Email notifications</Label>
    </div>
  ),
}

export const Checked: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox defaultChecked id="checkbox-booking" />
      <Label htmlFor="checkbox-booking">Available for bookings</Label>
    </div>
  ),
}

export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox disabled id="checkbox-disabled" />
      <Label htmlFor="checkbox-disabled">Unavailable option</Label>
    </div>
  ),
}
