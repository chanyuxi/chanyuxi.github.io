'use client'

import { Dialog as SheetPrimitive } from '@base-ui/react/dialog'
import XIcon from '~icons/lucide/x'
import * as React from 'react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { cn } from '@/libs/utils'

const createSheetHandle = SheetPrimitive.createHandle

function Sheet<Payload>({ ...props }: SheetPrimitive.Root.Props<Payload>) {
  return (
    <SheetPrimitive.Root
      data-slot="sheet"
      {...props}
    />
  )
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return (
    <SheetPrimitive.Close
      data-slot="sheet-close"
      {...props}
    />
  )
}

function SheetContent({
  children,
  className,
  showCloseButton = true,
  side = 'right',
  variant = 'default',
  viewportClassName,
  ...props
}: {
  showCloseButton?: boolean
  side?: 'bottom' | 'left' | 'right' | 'top'
  variant?: 'default' | 'floating'
  viewportClassName?: string
} & SheetPrimitive.Popup.Props) {
  const { t } = useTranslation()
  const floating = variant === 'floating'

  const popup = (
    <SheetPrimitive.Popup
      className={cn(
        'flex flex-col gap-4 bg-clip-padding text-popover-foreground shadow-lg transition duration-200 ease-in-out data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none',
        floating
          ? 'pointer-events-auto relative max-h-[calc(100dvh-1rem-max(1rem,env(safe-area-inset-bottom)))] overflow-y-auto overscroll-contain rounded-lg bg-popover p-4 data-ending-style:translate-y-10 data-starting-style:translate-y-10 supports-backdrop-filter:bg-popover/70 supports-backdrop-filter:backdrop-blur-xl sm:p-6'
          : 'fixed z-50 border-hairline bg-popover text-sm data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:rounded-t-md data-[side=bottom]:border-t data-[side=bottom]:data-ending-style:translate-y-10 data-[side=bottom]:data-starting-style:translate-y-10 data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:rounded-r-md data-[side=left]:border-r data-[side=left]:data-ending-style:-translate-x-10 data-[side=left]:data-starting-style:-translate-x-10 data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:rounded-l-md data-[side=right]:border-l data-[side=right]:data-ending-style:translate-x-10 data-[side=right]:data-starting-style:translate-x-10 data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:rounded-b-md data-[side=top]:border-b data-[side=top]:data-ending-style:-translate-y-10 data-[side=top]:data-starting-style:-translate-y-10 data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm',
        className,
      )}
      data-side={floating ? 'bottom' : side}
      data-slot="sheet-content"
      {...props}
    >
      {children}
      {showCloseButton && (
        <SheetPrimitive.Close
          data-slot="sheet-close"
          render={(
            <Button
              aria-label={t('common.close')}
              className="absolute top-3 right-3"
              size="icon-sm"
              variant="muted"
            />
          )}
        >
          <XIcon />
        </SheetPrimitive.Close>
      )}
    </SheetPrimitive.Popup>
  )

  return (
    <SheetPortal>
      <SheetOverlay blur={!floating} />
      {floating
        ? (
            <SheetPrimitive.Viewport className={cn(
              'pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50',
              viewportClassName,
            )}
            >
              {popup}
            </SheetPrimitive.Viewport>
          )
        : popup}
    </SheetPortal>
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      className={cn('text-sm text-muted-foreground', className)}
      data-slot="sheet-description"
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('mt-auto flex flex-col gap-2 p-4', className)}
      data-slot="sheet-footer"
      {...props}
    />
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('flex flex-col gap-0.5 p-4', className)}
      data-slot="sheet-header"
      {...props}
    />
  )
}

function SheetOverlay({ blur = true, className, ...props }: { blur?: boolean } & SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      className={cn(
        'fixed inset-0 z-50 bg-black/10 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none',
        blur && 'supports-backdrop-filter:backdrop-blur-xs',
        className,
      )}
      data-slot="sheet-overlay"
      {...props}
    />
  )
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return (
    <SheetPrimitive.Portal
      data-slot="sheet-portal"
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      className={cn(
        'text-base font-medium text-foreground',
        className,
      )}
      data-slot="sheet-title"
      {...props}
    />
  )
}

function SheetTrigger<Payload>({ ...props }: SheetPrimitive.Trigger.Props<Payload>) {
  return (
    <SheetPrimitive.Trigger
      data-slot="sheet-trigger"
      {...props}
    />
  )
}

export {
  createSheetHandle,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
}
