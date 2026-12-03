import { cva, type VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'

const noticeVariants = cva(
  'flex flex-wrap items-center gap-x-4 gap-y-4 rounded-edge bg-surface p-4',
  {
    variants: {
      tone: {
        info: 'border border-line',
        attention: 'border-2 border-line-strong',
      },
    },
    defaultVariants: { tone: 'info' },
  },
)

const markVariants = cva(
  'grid size-9 shrink-0 place-items-center rounded-edge',
  {
    variants: {
      tone: {
        info: 'bg-raised text-ink-2',
        attention: 'bg-accent text-accent-ink',
      },
    },
    defaultVariants: { tone: 'info' },
  },
)

interface NoticeProps extends VariantProps<typeof noticeVariants> {
  icon: LucideIcon
  actions?: ReactNode
  children: ReactNode
}

export function Notice({ tone, icon, actions, children }: NoticeProps) {
  return (
    <div role="status" className={noticeVariants({ tone })}>
      <div className="flex min-w-0 flex-1 basis-64 items-center gap-3">
        <span className={markVariants({ tone })}>
          <Icon icon={icon} />
        </span>
        <div className="min-w-0 flex-1 text-body text-ink">{children}</div>
      </div>
      {actions && (
        <div className="flex w-full flex-wrap items-center gap-2 *:flex-1 sm:w-auto sm:*:flex-none">
          {actions}
        </div>
      )}
    </div>
  )
}
