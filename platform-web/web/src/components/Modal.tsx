import { cva, type VariantProps } from 'class-variance-authority'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { Text } from '@/components/Text'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'

const sizeVariants = cva('', {
  variants: { size: { md: 'sm:max-w-xl', lg: 'sm:max-w-3xl' } },
  defaultVariants: { size: 'md' },
})

interface ModalProps extends VariantProps<typeof sizeVariants> {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  footnote?: string
  footer?: ReactNode
  children: ReactNode
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  footnote,
  footer,
  size,
  children,
}: ModalProps) {
  const { t } = useTranslation()
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={sizeVariants({ size })}>
        <header className="flex items-center justify-between gap-3 border-b-2 border-line-strong pl-4 sm:pl-5">
          <DialogTitle className="min-w-0 truncate">{title}</DialogTitle>
          <DialogClose
            aria-label={t('common.close')}
            className="grid size-12 shrink-0 cursor-pointer place-items-center text-ink-2 hover:bg-raised hover:text-ink"
          >
            <Icon icon={X} size="lg" />
          </DialogClose>
        </header>
        <div className="flex flex-col gap-5 px-4 py-5 sm:px-5">
          {description && <DialogDescription>{description}</DialogDescription>}
          {children}
        </div>
        {(footer || footnote) && (
          <footer className="flex flex-col gap-4 border-t border-line px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-5">
            {footnote && (
              <Text size="small" className="min-w-0 flex-1">
                {footnote}
              </Text>
            )}
            <div className="flex flex-col-reverse gap-4 sm:ml-auto sm:flex-row sm:items-center">
              {footer}
            </div>
          </footer>
        )}
      </DialogContent>
    </Dialog>
  )
}
