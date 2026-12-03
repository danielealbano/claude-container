import { Meter as MeterPrimitive } from '@base-ui/react/meter'
import { cva, type VariantProps } from 'class-variance-authority'

const indicatorVariants = cva('h-full transition-[width] duration-300', {
  variants: {
    tone: {
      live: 'bg-ink-2',
      danger: 'bg-danger',
    },
  },
  defaultVariants: { tone: 'live' },
})

interface MeterProps extends VariantProps<typeof indicatorVariants> {
  label: string
  value: number
  valueText: string
}

export function Meter({ label, value, valueText, tone }: MeterProps) {
  return (
    <MeterPrimitive.Root
      value={Math.round(value * 100)}
      getAriaValueText={() => valueText}
      className="flex flex-col gap-2"
    >
      <div className="flex items-baseline justify-between gap-3 text-small">
        <MeterPrimitive.Label className="text-ink-2">
          {label}
        </MeterPrimitive.Label>
        <span className="font-medium text-ink tabular-nums">{valueText}</span>
      </div>
      <MeterPrimitive.Track className="h-3.5 overflow-hidden border border-line-strong bg-field">
        <MeterPrimitive.Indicator className={indicatorVariants({ tone })} />
      </MeterPrimitive.Track>
    </MeterPrimitive.Root>
  )
}
