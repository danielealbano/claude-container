import { Field } from '@/components/Field'
import { Input, type InputProps } from '@/components/ui/input'

interface TextFieldProps extends InputProps {
  id: string
  label: string
  labelHidden?: boolean
  error?: string
  mono?: boolean
}

export function TextField({
  id,
  label,
  labelHidden,
  error,
  mono = false,
  ...props
}: TextFieldProps) {
  return (
    <Field id={id} label={label} labelHidden={labelHidden} error={error}>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={mono ? 'font-mono' : undefined}
        {...props}
      />
    </Field>
  )
}
