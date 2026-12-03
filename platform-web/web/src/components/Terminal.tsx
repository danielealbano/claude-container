import { cva } from 'class-variance-authority'
import { SquareTerminal } from 'lucide-react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'
import { Halftone } from '@/components/ui/halftone'
import { cn } from '@/lib/utils'

export interface TerminalLine {
  id: string
  tone: 'ink' | 'dim' | 'live' | 'attention' | 'prompt'
  text: string
}

const lineVariants = cva('min-h-[1lh] whitespace-pre-wrap', {
  variants: {
    tone: {
      ink: 'text-term-ink',
      dim: 'text-term-dim',
      live: 'text-term-live',
      attention: 'text-term-attention',
      prompt: 'text-term-ink',
    },
  },
})

interface TerminalProps {
  label: string
  title: string
  status?: ReactNode
  lines: TerminalLine[]
  cursor?: boolean
  prompt?: string
  keys?: ReactNode
  className?: string
}

export function Terminal({
  label,
  title,
  status,
  lines,
  cursor = true,
  prompt = '>',
  keys,
  className,
}: TerminalProps) {
  return (
    <div className={cn('relative flex min-w-0 flex-col', className)}>
      <Halftone />
      <section
        aria-label={label}
        className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-edge border-2 border-line-strong bg-term-ground"
      >
        <header className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-term-line bg-term-raised px-3 py-2 font-mono text-term text-term-dim">
          <Icon icon={SquareTerminal} className="text-term-live" />
          <span className="min-w-0 flex-1 truncate text-term-ink">{title}</span>
          {status}
        </header>
        <div className="flex-1 overflow-x-auto p-4 font-mono text-term">
          {lines.map((line) => (
            <div key={line.id} className={lineVariants({ tone: line.tone })}>
              {line.tone === 'prompt' && (
                <span aria-hidden="true" className="mr-2 text-term-live">
                  {prompt}
                </span>
              )}
              {line.text}
            </div>
          ))}
          {cursor && (
            <div className="text-term-ink">
              <span aria-hidden="true" className="mr-2 text-term-live">
                {prompt}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-[1em] w-[0.6em] translate-y-0.5 bg-term-live motion-safe:animate-blink"
              />
            </div>
          )}
        </div>
        {keys}
      </section>
    </div>
  )
}
