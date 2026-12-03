import type { Ref, TextareaHTMLAttributes } from 'react'

import { fieldVariants } from '@/components/ui/fieldVariants'
import { cn } from '@/lib/utils'

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  ref?: Ref<HTMLTextAreaElement>
}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(fieldVariants, 'min-h-36 resize-y py-3', className)}
      {...props}
    />
  )
}
