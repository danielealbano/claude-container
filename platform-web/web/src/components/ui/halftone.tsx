import { cn } from '@/lib/utils'

interface HalftoneProps {
  className?: string
}

export function Halftone({ className }: HalftoneProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute top-2 -right-2 -bottom-2 left-2 pattern-halftone text-shade',
        className,
      )}
    />
  )
}
