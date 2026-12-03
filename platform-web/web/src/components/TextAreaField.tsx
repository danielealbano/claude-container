import { Field } from '@/components/Field'
import { Textarea, type TextareaProps } from '@/components/ui/textarea'

interface TextAreaFieldProps extends TextareaProps {
  id: string
  label: string
  hint?: string
  error?: string
}

export function TextAreaField({
  id,
  label,
  hint,
  error,
  ...props
}: TextAreaFieldProps) {
  const described = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      <Textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={described}
        {...props}
      />
    </Field>
  )
}
