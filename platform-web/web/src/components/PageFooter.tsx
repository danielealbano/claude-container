import { useTranslation } from 'react-i18next'

import { Text } from '@/components/Text'
import { TextAnchor } from '@/components/TextAnchor'
import { sourceUrl } from '@/lib/app'

export function PageFooter() {
  const { t } = useTranslation()
  return (
    <footer className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line px-4 py-4 sm:px-6 lg:px-10">
      <Text as="span" size="small">
        {t('app.name')}
      </Text>
      <TextAnchor href={sourceUrl} className="min-h-11 text-small">
        {t('footer.source')}
      </TextAnchor>
      <Text as="span" size="small">
        {t('footer.licence')}
      </Text>
    </footer>
  )
}
