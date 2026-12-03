import { useTranslation } from 'react-i18next'

import { Panel } from '@/components/Panel'
import type { Session } from '@/demo/types'
import { PluginRows } from '@/features/project/PluginRows'
import { ManageLink } from '@/features/session/ManageLink'

interface SessionPluginsTabProps {
  session: Session
}

export function SessionPluginsTab({ session }: SessionPluginsTabProps) {
  const { t } = useTranslation()
  return (
    <Panel title={t('tools.plugins')}>
      <PluginRows projectId={session.projectId} />
      <ManageLink projectId={session.projectId} part="plugins" />
    </Panel>
  )
}
