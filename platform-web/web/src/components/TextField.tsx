import { Field } from '@/components/Field'
import { Input, type InputProps } from '@/components/ui/input'

interface TextFieldProps extends InputProps {
  id: string
  label: string
  hint?: string
  error?: string
  mono?: boolean
}

export function TextField({
  id,
  label,
  hint,
  error,
  mono = false,
  ...props
}: TextFieldProps) {
  const described = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={described}
        className={mono ? 'font-mono' : undefined}
        {...props}
      />
    </Field>
  )
}
