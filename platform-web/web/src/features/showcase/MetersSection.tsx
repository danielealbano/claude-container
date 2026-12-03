import { useTranslation } from 'react-i18next'

import { Panel } from '@/components/Panel'
import { SpaceMeter } from '@/components/SpaceMeter'
import { UsageMeter } from '@/components/UsageMeter'

export function MetersSection() {
  const { t } = useTranslation()
  return (
    <Panel title={t('showcase.meters.title')}>
      <UsageMeter label={t('showcase.meters.session')} fraction={0.12} />
      <UsageMeter label={t('showcase.meters.week')} fraction={0.52} />
      <UsageMeter label={t('showcase.meters.processor')} fraction={0.93} />
      <SpaceMeter label={t('showcase.meters.space')} usedGb={31} capGb={50} />
      <UsageMeter label={t('showcase.meters.unread')} fraction={null} />
    </Panel>
  )
}
