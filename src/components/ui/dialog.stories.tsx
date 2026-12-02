import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './dialog'
import { Button } from './button'

import type { Meta, StoryObj } from '@storybook/tanstack-react'

const meta = {
  title: 'UI/Dialog',
  component: Dialog,
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

export const Confirmation: Story = {
  render: () => (
    <Dialog>
      <DialogPrimitive.Trigger render={<Button />}>
        Open dialog
      </DialogPrimitive.Trigger>
      <DialogContent className="p-6">
        <DialogHeader>
          <DialogTitle>Save changes?</DialogTitle>
          <DialogDescription>
            Review your changes before leaving this page.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-6 flex justify-end gap-2">
          <DialogClose render={<Button variant="outline" />}>
            Cancel
          </DialogClose>
          <DialogClose render={<Button />}>Save changes</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  ),
}
