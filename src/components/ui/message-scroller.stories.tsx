import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from './message-scroller'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Message Scroller',
  component: MessageScroller,
  parameters: {
    docs: {
      description: {
        component:
          'Scroll through the local messages; the jump button appears when away from the latest message.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MessageScroller>

export default meta

type Story = StoryObj<typeof meta>

export const ScrollableConversation: Story = {
  render: () => (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller className="h-64 w-full max-w-md rounded-2xl border">
        <MessageScrollerViewport aria-label="Example conversation" role="log">
          <MessageScrollerContent className="gap-4 p-4">
            {Array.from({ length: 14 }, (_, index) => (
              <MessageScrollerItem key={index} scrollAnchor={index === 13}>
                <div className="rounded-xl bg-muted p-3 text-sm">
                  Message {index + 1}: A short note from the conversation.
                </div>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton aria-label="Jump to latest message" />
      </MessageScroller>
    </MessageScrollerProvider>
  ),
}
