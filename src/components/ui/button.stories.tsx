import { Button } from './button'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  args: { children: 'Button' },
  component: Button,
  title: 'UI/Button',
  tags: ['autodocs'],
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Secondary: Story = {
  args: { variant: 'secondary' },
}

export const Outline: Story = {
  args: { variant: 'outline' },
}

export const Destructive: Story = {
  args: { variant: 'destructive' },
}

export const Disabled: Story = {
  args: { disabled: true },
}
