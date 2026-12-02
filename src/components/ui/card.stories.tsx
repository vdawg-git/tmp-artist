import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card'
import { Button } from './button'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const ArtistSummary: Story = {
  render: () => (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Avery Moon</CardTitle>
        <CardDescription>Indie rock · Available for booking</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Follow
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Warm guitars and late-night melodies from the coast.</p>
      </CardContent>
      <CardFooter className="border-t">
        <span className="text-muted-foreground">4 upcoming shows</span>
      </CardFooter>
    </Card>
  ),
}

export const Compact: Story = {
  render: () => (
    <Card className="w-72" size="sm">
      <CardHeader>
        <CardTitle>Juniper Day</CardTitle>
        <CardDescription>Folk · Acoustic</CardDescription>
      </CardHeader>
      <CardContent>Available for intimate venues.</CardContent>
    </Card>
  ),
}
