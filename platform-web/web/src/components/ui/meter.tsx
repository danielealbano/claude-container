import { Meter as MeterPrimitive } from '@base-ui/react/meter'
import { cva, type VariantProps } from 'class-variance-authority'

import {
  meterTrackVariants,
  meterVariants,
} from '@/components/ui/meterVariants'

const indicatorVariants = cva('h-full transition-[width] duration-300', {
  variants: {
    tone: {
      live: 'bg-ink-2',
      danger: 'bg-danger',
    },
  },
  defaultVariants: { tone: 'live' },
})

interface MeterProps
  extends
    VariantProps<typeof indicatorVariants>,
    VariantProps<typeof meterVariants> {
  label: string
  value: number
  valueText: string
}

export function Meter({ label, value, valueText, tone, size }: MeterProps) {
  return (
    <MeterPrimitive.Root
      value={Math.round(value * 100)}
      getAriaValueText={() => valueText}
      className={meterVariants({ size })}
    >
      <div className="flex items-baseline justify-between gap-2 text-small">
        <MeterPrimitive.Label className="truncate text-ink-2">
          {label}
        </MeterPrimitive.Label>
        <span className="font-medium whitespace-nowrap text-ink tabular-nums">
          {valueText}
        </span>
      </div>
      <MeterPrimitive.Track
        className={`${meterTrackVariants({ size })} overflow-hidden border border-line-strong bg-field`}
      >
        <MeterPrimitive.Indicator className={indicatorVariants({ tone })} />
      </MeterPrimitive.Track>
    </MeterPrimitive.Root>
  )
}
