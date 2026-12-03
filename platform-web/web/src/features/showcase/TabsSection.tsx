import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Disclosure } from '@/components/Disclosure'
import { DisclosureGroup } from '@/components/DisclosureGroup'
import { Panel } from '@/components/Panel'
import { SegmentedControl } from '@/components/SegmentedControl'
import { TabAnchor } from '@/components/TabAnchor'
import { TabNav } from '@/components/TabNav'
import { Text } from '@/components/Text'
import { UsageMeter } from '@/components/UsageMeter'

const tabs = ['sessions', 'archived', 'files', 'tools', 'members'] as const

export function TabsSection() {
  const { t } = useTranslation()
  const [place, setPlace] = useState<'project' | 'home'>('project')
  return (
    <Panel title={t('showcase.tabs.title')}>
      <TabNav label={t('showcase.tabs.nav')}>
        {tabs.map((tab) => (
          <TabAnchor
            key={tab}
            href="#components"
            data-status={tab === 'sessions' ? 'active' : undefined}
          >
            {t(`showcase.tabs.${tab}`)}
          </TabAnchor>
        ))}
      </TabNav>
      <SegmentedControl
        label={t('showcase.tabs.place')}
        value={place}
        onValueChange={setPlace}
        segments={[
          { value: 'project', label: t('showcase.tabs.project') },
          { value: 'home', label: t('showcase.tabs.home') },
        ]}
      />
      <DisclosureGroup open={['usage']}>
        <Disclosure
          value="usage"
          title={t('showcase.tabs.usage')}
          summary={t('showcase.tabs.usageSummary')}
        >
          <UsageMeter label={t('showcase.meters.session')} fraction={0.12} />
        </Disclosure>
        <Disclosure
          value="tasks"
          title={t('showcase.tabs.tasks')}
          summary={t('showcase.tabs.tasksSummary')}
        >
          <Text>{t('showcase.tabs.tasksText')}</Text>
        </Disclosure>
      </DisclosureGroup>
    </Panel>
  )
}
