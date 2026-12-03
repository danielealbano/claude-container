import { useTranslation } from 'react-i18next'

import { Panel } from '@/components/Panel'
import type { Session } from '@/demo/types'
import { SkillRows } from '@/features/project/SkillRows'
import { ManageLink } from '@/features/session/ManageLink'

interface SessionSkillsTabProps {
  session: Session
}

export function SessionSkillsTab({ session }: SessionSkillsTabProps) {
  const { t } = useTranslation()
  return (
    <Panel title={t('tools.skills')}>
      <SkillRows projectId={session.projectId} />
      <ManageLink projectId={session.projectId} part="skills" />
    </Panel>
  )
}
