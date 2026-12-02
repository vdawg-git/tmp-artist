import { Bubble, BubbleContent, BubbleGroup } from './bubble'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Bubble',
  component: Bubble,
  tags: ['autodocs'],
} satisfies Meta<typeof Bubble>

export default meta

type Story = StoryObj<typeof meta>

export const Conversation: Story = {
  render: () => (
    <BubbleGroup className="w-80">
      <Bubble align="end">
        <BubbleContent>Zeig mir Indie-Acts aus Hamburg.</BubbleContent>
      </Bubble>
      <Bubble variant="muted">
        <BubbleContent>
          Hier sind passende Artists aus dem Katalog.
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
}
