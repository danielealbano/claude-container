import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'

import { Halftone } from '@/components/ui/halftone'
import { cn } from '@/lib/utils'

export function Dialog(props: DialogPrimitive.Root.Props) {
  return <DialogPrimitive.Root {...props} />
}

export function DialogContent({
  className,
  children,
  ...props
}: DialogPrimitive.Popup.Props) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Backdrop className="fixed inset-0 z-40 bg-veil/60 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <DialogPrimitive.Viewport className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
        <DialogPrimitive.Popup
          className={cn(
            'relative w-full outline-none motion-safe:animate-rise',
            className,
          )}
          {...props}
        >
          <Halftone className="max-sm:hidden" />
          <div className="relative flex max-h-[92dvh] flex-col overflow-y-auto border-t-2 border-line-strong bg-surface text-ink sm:max-h-[calc(100dvh_-_3rem)] sm:rounded-edge sm:border-2">
            {children}
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Viewport>
    </DialogPrimitive.Portal>
  )
}

export function DialogTitle({
  className,
  ...props
}: DialogPrimitive.Title.Props) {
  return (
    <DialogPrimitive.Title
      className={cn('text-heading font-semibold', className)}
      {...props}
    />
  )
}

export function DialogDescription({
  className,
  ...props
}: DialogPrimitive.Description.Props) {
  return (
    <DialogPrimitive.Description
      className={cn('text-body text-ink-2', className)}
      {...props}
    />
  )
}

export function DialogClose(props: DialogPrimitive.Close.Props) {
  return <DialogPrimitive.Close {...props} />
}
