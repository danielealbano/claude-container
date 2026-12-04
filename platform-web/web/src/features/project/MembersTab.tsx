import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AddButton } from '@/components/AddButton'
import { AddRow } from '@/components/AddRow'
import { Panel } from '@/components/Panel'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Tag } from '@/components/Tag'
import type { Project } from '@/demo/types'
import { AddMemberForm } from '@/features/project/AddMemberForm'
import { useDemo } from '@/hooks/useDemo'

interface MembersTabProps {
  project: Project
}

export function MembersTab({ project }: MembersTabProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const [adding, setAdding] = useState(false)
  return (
    <Panel
      title={t('members.title')}
      action={
        !adding && (
          <AddButton
            label={t('members.addTitle')}
            onClick={() => setAdding(true)}
          />
        )
      }
    >
      <RowList>
        {adding && (
          <AddRow title={t('members.newTitle')}>
            <AddMemberForm project={project} onDone={() => setAdding(false)} />
          </AddRow>
        )}
        {project.members.map((member) => (
          <Row
            key={member.email}
            title={member.email}
            description={
              member.owner ? t('members.roleOwner') : t('members.roleMember')
            }
            trailing={
              member.email === state.user && <Tag>{t('common.you')}</Tag>
            }
          />
        ))}
      </RowList>
    </Panel>
  )
}
