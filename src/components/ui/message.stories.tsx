import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from './message'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Message',
  component: Message,
  tags: ['autodocs'],
} satisfies Meta<typeof Message>

export default meta

type Story = StoryObj<typeof meta>

export const Conversation: Story = {
  render: () => (
    <MessageGroup className="w-full max-w-lg rounded-2xl border p-4">
      <Message>
        <MessageAvatar className="size-8 text-xs">AI</MessageAvatar>
        <MessageContent>
          <MessageHeader>Assistant</MessageHeader>
          <div className="rounded-2xl bg-muted p-3">
            What kind of music are you looking for?
          </div>
          <MessageFooter>Just now</MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <div className="rounded-2xl bg-primary p-3 text-primary-foreground">
            Something lively for tonight.
          </div>
          <MessageFooter>You · Just now</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
}
