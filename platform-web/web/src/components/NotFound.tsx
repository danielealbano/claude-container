import { useTranslation } from 'react-i18next'

import { ButtonLink } from '@/components/ButtonLink'
import { Heading } from '@/components/Heading'
import { Text } from '@/components/Text'

export function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col items-start gap-4 py-10">
      <Heading level={1} size="title">
        {t('notFound.title')}
      </Heading>
      <Text>{t('notFound.text')}</Text>
      <ButtonLink to="/projects" variant="primary">
        {t('notFound.back')}
      </ButtonLink>
    </div>
  )
}
