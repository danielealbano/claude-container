import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { useMediaQuery } from '@/hooks/useMediaQuery'

interface FoldProps {
  label: string
  summary?: ReactNode
  children: ReactNode
}

export function Fold({ label, summary, children }: FoldProps) {
  const wide = useMediaQuery('(min-width: 1024px)')
  if (wide) return <>{children}</>
  return (
    <Collapsible>
      <CollapsibleTrigger>
        <span className="shrink-0">{label}</span>
        <span className="min-w-0 flex-1 truncate text-right font-normal text-ink-2">
          {summary}
        </span>
        <Icon
          icon={ChevronDown}
          className="shrink-0 group-data-panel-open:rotate-180 motion-safe:transition-transform"
        />
      </CollapsibleTrigger>
      <CollapsiblePanel>{children}</CollapsiblePanel>
    </Collapsible>
  )
}
