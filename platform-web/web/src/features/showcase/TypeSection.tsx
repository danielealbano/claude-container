import { useTranslation } from 'react-i18next'

import { Heading } from '@/components/Heading'
import { Panel } from '@/components/Panel'
import { Text } from '@/components/Text'
import { sampleCommand } from '@/features/showcase/data'

export function TypeSection() {
  const { t } = useTranslation()
  return (
    <Panel title={t('showcase.type.title')}>
      <Heading level={3} size="display">
        {t('showcase.type.display')}
      </Heading>
      <Heading level={3} size="title">
        {t('showcase.type.titleSize')}
      </Heading>
      <Heading level={3} size="heading">
        {t('showcase.type.heading')}
      </Heading>
      <Text tone="default">{t('showcase.type.body')}</Text>
      <Text size="small">{t('showcase.type.small')}</Text>
      <Text mono tone="default">
        {sampleCommand}
      </Text>
    </Panel>
  )
}
