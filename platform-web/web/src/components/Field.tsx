import type { ReactNode } from 'react'

import { Text } from '@/components/Text'
import { Label } from '@/components/ui/label'

interface FieldProps {
  id: string
  label: string
  labelHidden?: boolean
  error?: string
  children: ReactNode
}

export function Field({
  id,
  label,
  labelHidden = false,
  error,
  children,
}: FieldProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <Label htmlFor={id} className={labelHidden ? 'sr-only' : undefined}>
        {label}
      </Label>
      {children}
      {error && (
        <Text id={`${id}-error`} size="small" tone="danger" weight="strong">
          {error}
        </Text>
      )}
    </div>
  )
}
