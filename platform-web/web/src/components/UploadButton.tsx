import type { VariantProps } from 'class-variance-authority'
import type { LucideIcon } from 'lucide-react'
import { useRef } from 'react'

import { Icon } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import { WideText } from '@/components/WideText'
import type { buttonVariants } from '@/components/ui/buttonVariants'
import { type Upload, uploadsFromList } from '@/lib/uploads'

interface UploadButtonProps {
  label: string
  icon: LucideIcon
  folders?: boolean
  compact?: boolean
  variant?: VariantProps<typeof buttonVariants>['variant']
  onUploads: (uploads: Upload[]) => void
}

export function UploadButton({
  label,
  icon,
  folders = false,
  compact = false,
  variant,
  onUploads,
}: UploadButtonProps) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <>
      <Button
        size="sm"
        variant={variant}
        onClick={() => input.current?.click()}
      >
        <Icon icon={icon} />
        {compact ? <WideText>{label}</WideText> : label}
      </Button>
      <input
        ref={input}
        type="file"
        multiple
        hidden
        webkitdirectory={folders ? '' : undefined}
        onChange={(event) => {
          onUploads(uploadsFromList(event.target.files))
          event.target.value = ''
        }}
      />
    </>
  )
}
