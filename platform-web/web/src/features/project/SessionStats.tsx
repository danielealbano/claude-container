import { Clock, Folder, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Stat } from '@/components/Stat'
import { StatList } from '@/components/StatList'
import { accountLabel } from '@/demo/selectors'
import type { Session } from '@/demo/types'
import { useAgo } from '@/hooks/useAgo'
import { useDemo } from '@/hooks/useDemo'

interface SessionStatsProps {
  session: Session
}

export function SessionStats({ session }: SessionStatsProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const ago = useAgo()
  return (
    <StatList>
      <Stat icon={Folder} label={t('sessions.folderLabel')}>
        {session.folder}
      </Stat>
      <Stat icon={UserRound} label={t('sessions.accountLabel')}>
        {accountLabel(state, session.accountId)}
      </Stat>
      <Stat icon={Clock} label={t('sessions.changedLabel')}>
        {ago(session.changedAt)}
      </Stat>
    </StatList>
  )
}
