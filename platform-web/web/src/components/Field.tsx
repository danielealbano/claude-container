import type { ReactNode } from 'react'

import { Text } from '@/components/Text'
import { Label } from '@/components/ui/label'

interface FieldProps {
  id: string
  label: string
  labelHidden?: boolean
  hint?: string
  error?: string
  children: ReactNode
}

export function Field({
  id,
  label,
  labelHidden = false,
  hint,
  error,
  children,
}: FieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor={id} className={labelHidden ? 'sr-only' : undefined}>
        {label}
      </Label>
      {children}
      {hint && !error && (
        <Text id={`${id}-hint`} size="small">
          {hint}
        </Text>
      )}
      {error && (
        <Text id={`${id}-error`} size="small" tone="danger" weight="strong">
          {error}
        </Text>
      )}
    </div>
  )
}
