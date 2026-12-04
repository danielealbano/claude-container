import { cva } from 'class-variance-authority'
import { ExternalLink, MonitorOff } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnchorButton } from '@/components/AnchorButton'
import { Icon } from '@/components/Icon'
import { Notice } from '@/components/Notice'
import { useFrameRefused } from '@/hooks/useFrameRefused'
import type { OfficeKind } from '@/lib/fileKinds'
import {
  officeFrameAddress,
  officePageAddress,
  officeViewer,
} from '@/lib/office'

const frameVariants = cva('w-full rounded-edge border border-line', {
  variants: {
    kind: {
      word: 'h-[70svh] min-h-80',
      excel: 'h-[70svh] min-h-80',
      powerpoint: 'aspect-4/3 max-h-[70svh]',
    },
  },
})

interface OfficeViewProps {
  kind: OfficeKind
  address: string
  title: string
}

export function OfficeView({ kind, address, title }: OfficeViewProps) {
  const { t } = useTranslation()
  const [frameRef, refused] = useFrameRefused(officeViewer)
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex justify-end">
        <AnchorButton
          size="sm"
          href={officePageAddress(address)}
          target="_blank"
          rel="noreferrer"
        >
          <Icon icon={ExternalLink} />
          {t('fileView.openInTab')}
        </AnchorButton>
      </div>
      {refused ? (
        <Notice icon={MonitorOff}>{t('fileView.refused')}</Notice>
      ) : (
        <iframe
          ref={frameRef}
          title={title}
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms"
          referrerPolicy="no-referrer"
          src={officeFrameAddress(address)}
          className={frameVariants({ kind })}
        />
      )}
    </div>
  )
}
