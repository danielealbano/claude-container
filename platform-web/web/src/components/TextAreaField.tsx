import { Field } from '@/components/Field'
import { Textarea, type TextareaProps } from '@/components/ui/textarea'

interface TextAreaFieldProps extends TextareaProps {
  id: string
  label: string
  error?: string
}

export function TextAreaField({
  id,
  label,
  error,
  ...props
}: TextAreaFieldProps) {
  return (
    <Field id={id} label={label} error={error}>
      <Textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
    </Field>
  )
}
