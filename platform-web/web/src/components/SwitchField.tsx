import { Text } from '@/components/Text'
import { Switch } from '@/components/ui/switch'

interface SwitchFieldProps {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export function SwitchField({
  label,
  checked,
  onCheckedChange,
}: SwitchFieldProps) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center justify-between gap-4">
      <Text as="span" tone="default" weight="strong" className="min-w-0">
        {label}
      </Text>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </label>
  )
}
