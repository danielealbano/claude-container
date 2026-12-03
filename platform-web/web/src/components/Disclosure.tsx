import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

import { Icon } from '@/components/Icon'
import { Text } from '@/components/Text'
import {
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/components/ui/accordion'

interface DisclosureProps {
  value: string
  title: string
  summary?: ReactNode
  children: ReactNode
}

export function Disclosure({
  value,
  title,
  summary,
  children,
}: DisclosureProps) {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <Text as="span" tone="default" weight="strong">
            {title}
          </Text>
          {summary && (
            <Text as="span" size="small">
              {summary}
            </Text>
          )}
        </span>
        <Icon
          icon={ChevronDown}
          size="lg"
          className="text-ink-2 transition-transform duration-200 group-data-panel-open:rotate-180"
        />
      </AccordionTrigger>
      <AccordionPanel>
        <div className="flex flex-col gap-4 pt-1 pb-5">{children}</div>
      </AccordionPanel>
    </AccordionItem>
  )
}
