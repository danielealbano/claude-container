import { ExternalLink } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AnchorButton } from '@/components/AnchorButton'
import { Icon } from '@/components/Icon'
import { WideText } from '@/components/WideText'

interface OpenInTabButtonProps {
  href: string
}

export function OpenInTabButton({ href }: OpenInTabButtonProps) {
  const { t } = useTranslation()
  return (
    <AnchorButton size="sm" href={href} target="_blank" rel="noreferrer">
      <Icon icon={ExternalLink} />
      <WideText>{t('fileView.openInTab')}</WideText>
    </AnchorButton>
  )
}
