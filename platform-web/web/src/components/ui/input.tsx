import type { InputHTMLAttributes, Ref } from 'react'

import { fieldVariants } from '@/components/ui/fieldVariants'
import { cn } from '@/lib/utils'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>
}

export function Input({ className, ...props }: InputProps) {
  return <input className={cn(fieldVariants, className)} {...props} />
}
