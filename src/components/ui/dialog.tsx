import { XIcon } from 'lucide-react'
import { cn } from 'cn'
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import { Button } from '#/components/ui/button.tsx'

import type * as React from 'react'

function Dialog(properties: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root data-slot="dialog" {...properties} />
}

function DialogClose(properties: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...properties} />
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...properties
}: DialogPrimitive.Popup.Props & { showCloseButton?: boolean }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop
        className="fixed inset-0 z-50 bg-foreground/35 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
        data-slot="dialog-overlay"
      />
      <DialogPrimitive.Popup
        className={cn(
          'fixed top-1/2 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-3xl border border-border bg-popover text-popover-foreground shadow-2xl outline-none transition duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0',
          className,
        )}
        data-slot="dialog-content"
        {...properties}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            render={
              <Button
                className="absolute top-4 right-4"
                size="icon-sm"
                variant="secondary"
              />
            }
          >
            <XIcon aria-hidden="true" />
            <span className="sr-only">Schließen</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Popup>
    </DialogPrimitive.Portal>
  )
}

function DialogHeader({
  className,
  ...properties
}: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col gap-1.5', className)}
      data-slot="dialog-header"
      {...properties}
    />
  )
}

function DialogTitle({
  className,
  ...properties
}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      className={cn(
        'font-heading text-2xl font-semibold tracking-tight',
        className,
      )}
      data-slot="dialog-title"
      {...properties}
    />
  )
}

function DialogDescription({
  className,
  ...properties
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      className={cn('text-sm text-muted-foreground', className)}
      data-slot="dialog-description"
      {...properties}
    />
  )
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
}
