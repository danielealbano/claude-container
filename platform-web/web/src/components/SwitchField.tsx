import { Text } from '@/components/Text'
import { Switch } from '@/components/ui/switch'

interface SwitchFieldProps {
  label: string
  description?: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export function SwitchField({
  label,
  description,
  checked,
  onCheckedChange,
}: SwitchFieldProps) {
  return (
    <label className="flex min-h-12 cursor-pointer items-center justify-between gap-4">
      <span className="flex min-w-0 flex-col gap-0.5">
        <Text as="span" tone="default" weight="strong">
          {label}
        </Text>
        {description && (
          <Text as="span" size="small">
            {description}
          </Text>
        )}
      </span>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </label>
  )
}
