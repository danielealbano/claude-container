import { Field } from '@/components/Field'
import { Select, type SelectOption } from '@/components/ui/select'

interface SelectFieldProps {
  id: string
  label: string
  hint?: string
  options: SelectOption[]
  value: string
  onValueChange: (value: string) => void
}

export function SelectField({
  id,
  label,
  hint,
  options,
  value,
  onValueChange,
}: SelectFieldProps) {
  return (
    <Field id={id} label={label} hint={hint}>
      <Select
        id={id}
        options={options}
        value={value}
        onValueChange={onValueChange}
      />
    </Field>
  )
}
