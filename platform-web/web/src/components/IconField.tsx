import { ChevronDown } from 'lucide-react'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Field } from '@/components/Field'
import { Icon } from '@/components/Icon'
import { IconPicker } from '@/components/IconPicker'
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { type IconId, iconOf } from '@/lib/iconSet'

interface IconFieldProps {
  id: string
  label: string
  value: IconId
  onValueChange: (value: IconId) => void
}

export function IconField({ id, label, value, onValueChange }: IconFieldProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const name = t(`icons.names.${value}`)
  return (
    <Field id={id} label={label}>
      <Collapsible
        open={open}
        onOpenChange={setOpen}
        className="border-ink-3 bg-field"
      >
        <CollapsibleTrigger
          ref={trigger}
          id={id}
          aria-label={t('icons.current', { name })}
          className="min-h-12 text-body font-normal"
        >
          <Icon icon={iconOf(value)} />
          <span className="min-w-0 flex-1 truncate">{name}</span>
          <Icon
            icon={ChevronDown}
            className="shrink-0 text-ink-2 group-data-panel-open:rotate-180 motion-safe:transition-transform"
          />
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <IconPicker
            value={value}
            onValueChange={(next) => {
              onValueChange(next)
              setOpen(false)
              trigger.current?.focus()
            }}
          />
        </CollapsiblePanel>
      </Collapsible>
    </Field>
  )
}
