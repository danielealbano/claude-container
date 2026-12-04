import { Search, X } from 'lucide-react'
import { useRef } from 'react'

import { Field } from '@/components/Field'
import { Icon } from '@/components/Icon'
import { IconButton } from '@/components/IconButton'
import { Input } from '@/components/ui/input'

interface SearchFieldProps {
  id: string
  label: string
  clearLabel: string
  value: string
  onValueChange: (value: string) => void
  onEnter: () => void
}

export function SearchField({
  id,
  label,
  clearLabel,
  value,
  onValueChange,
  onEnter,
}: SearchFieldProps) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <Field id={id} label={label} labelHidden>
      <div className="relative">
        <Icon
          icon={Search}
          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-ink-3"
        />
        <Input
          ref={input}
          id={id}
          type="search"
          placeholder={label}
          value={value}
          onChange={(event) => onValueChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return
            event.preventDefault()
            onEnter()
          }}
          className="pr-12 pl-10 [&::-webkit-search-cancel-button]:appearance-none"
        />
        {value && (
          <div className="absolute top-1/2 right-0.5 -translate-y-1/2">
            <IconButton
              icon={X}
              label={clearLabel}
              onClick={() => {
                onValueChange('')
                input.current?.focus()
              }}
            />
          </div>
        )}
      </div>
    </Field>
  )
}
