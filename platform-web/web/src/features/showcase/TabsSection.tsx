import {
  Archive,
  Folder,
  Plug,
  Puzzle,
  Settings,
  Sparkles,
  SquareTerminal,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { SegmentedControl } from '@/components/SegmentedControl'
import { StatusDot } from '@/components/StatusDot'
import { TabAnchor } from '@/components/TabAnchor'
import { TabNav } from '@/components/TabNav'

const tabs = [
  { name: 'sessions', icon: SquareTerminal },
  { name: 'archived', icon: Archive },
  { name: 'files', icon: Folder },
  { name: 'mcp', icon: Plug },
  { name: 'plugins', icon: Puzzle },
  { name: 'skills', icon: Sparkles },
  { name: 'members', icon: Users },
  { name: 'settings', icon: Settings },
] as const

export function TabsSection() {
  const { t } = useTranslation()
  const [place, setPlace] = useState<'project' | 'home'>('project')
  return (
    <Panel title={t('showcase.tabs.title')}>
      <TabNav label={t('showcase.tabs.nav')}>
        {tabs.map((tab) => (
          <TabAnchor
            key={tab.name}
            href="#components"
            data-status={tab.name === 'sessions' ? 'active' : undefined}
          >
            <Icon icon={tab.icon} size="sm" />
            {t(`showcase.tabs.${tab.name}`)}
            {tab.name === 'mcp' && (
              <StatusDot tone="attention" label={t('showcase.tabs.asked')} />
            )}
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
    </Panel>
  )
}
