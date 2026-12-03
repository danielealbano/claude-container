import { Toast as ToastPrimitive } from '@base-ui/react/toast'
import type { ReactNode } from 'react'

import { Halftone } from '@/components/ui/halftone'

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  return (
    <ToastPrimitive.Provider timeout={4000}>{children}</ToastPrimitive.Provider>
  )
}

export function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager()
  return (
    <ToastPrimitive.Portal>
      <ToastPrimitive.Viewport className="fixed inset-x-4 bottom-24 z-70 mx-auto flex max-w-md flex-col gap-3 lg:bottom-6">
        {toasts.map((toast) => (
          <ToastPrimitive.Root
            key={toast.id}
            toast={toast}
            className="relative transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0"
          >
            <Halftone />
            <ToastPrimitive.Content className="relative rounded-edge border-2 border-line-strong bg-surface px-4 py-3 text-ink">
              <ToastPrimitive.Title className="text-body font-medium" />
            </ToastPrimitive.Content>
          </ToastPrimitive.Root>
        ))}
      </ToastPrimitive.Viewport>
    </ToastPrimitive.Portal>
  )
}
