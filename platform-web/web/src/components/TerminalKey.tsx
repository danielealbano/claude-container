import type { LucideIcon } from 'lucide-react'

import { Icon } from '@/components/Icon'

interface TerminalKeyProps {
  label: string
  icon?: LucideIcon
  onPress: () => void
}

export function TerminalKey({ label, icon, onPress }: TerminalKeyProps) {
  return (
    <button
      type="button"
      aria-label={icon ? label : undefined}
      onClick={onPress}
      className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-edge border border-term-line bg-term-ground px-2 font-mono text-term font-semibold text-term-ink active:bg-term-ink active:text-term-ground"
    >
      {icon ? <Icon icon={icon} /> : label}
    </button>
  )
}
