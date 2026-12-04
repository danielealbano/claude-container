import { cva, type VariantProps } from 'class-variance-authority'
import { type ReactNode, type Ref, useId } from 'react'

import { Heading } from '@/components/Heading'
import { Text } from '@/components/Text'
import { Halftone } from '@/components/ui/halftone'
import { cn } from '@/lib/utils'

const wrapVariants = cva('relative min-w-0', {
  variants: { titled: { true: 'mt-3', false: '' } },
})

const panelVariants = cva(
  'relative flex h-full min-w-0 flex-col rounded-edge border-2 bg-ground px-4 pb-4 sm:px-5 sm:pb-5',
  {
    variants: {
      tone: {
        default: 'border-line-strong',
        attention: 'border-line-strong',
        danger: 'border-danger',
      },
      gap: { md: 'gap-4', sm: 'gap-2', none: 'gap-0' },
      titled: { true: 'pt-6', false: 'pt-4 sm:pt-5' },
    },
    defaultVariants: { tone: 'default', gap: 'md', titled: false },
  },
)

const titleVariants = cva(
  'absolute -top-px left-3 max-w-[calc(100%_-_1.5rem)] -translate-y-1/2 truncate bg-ground px-2 text-body font-semibold',
  {
    variants: {
      tone: {
        default: 'text-ink',
        attention: 'bg-accent text-accent-ink',
        danger: 'text-danger',
      },
    },
    defaultVariants: { tone: 'default' },
  },
)

interface PanelProps {
  ref?: Ref<HTMLDivElement>
  title?: string
  description?: string
  action?: ReactNode
  tone?: VariantProps<typeof panelVariants>['tone']
  gap?: VariantProps<typeof panelVariants>['gap']
  className?: string
  children: ReactNode
}

export function Panel({
  ref,
  title,
  description,
  action,
  tone,
  gap,
  className,
  children,
}: PanelProps) {
  const headingId = useId()
  const titled = Boolean(title)
  return (
    <div ref={ref} className={cn(wrapVariants({ titled }), className)}>
      <Halftone />
      <section
        aria-labelledby={title ? headingId : undefined}
        className={panelVariants({ tone, gap, titled })}
      >
        {title && (
          <Heading level={2} id={headingId} className={titleVariants({ tone })}>
            {title}
          </Heading>
        )}
        {(description || action) && (
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            {description && (
              <Text size="small" className="min-w-0 flex-1 basis-48">
                {description}
              </Text>
            )}
            {action && <div className="ml-auto">{action}</div>}
          </div>
        )}
        {children}
      </section>
    </div>
  )
}
