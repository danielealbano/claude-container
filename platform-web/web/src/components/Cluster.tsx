import { cva, type VariantProps } from 'class-variance-authority'
import type { ReactNode } from 'react'

const clusterVariants = cva('flex flex-wrap items-center', {
  variants: { gap: { md: 'gap-4', sm: 'gap-2' } },
  defaultVariants: { gap: 'md' },
})

interface ClusterProps extends VariantProps<typeof clusterVariants> {
  children: ReactNode
}

export function Cluster({ gap, children }: ClusterProps) {
  return <div className={clusterVariants({ gap })}>{children}</div>
}
