import { useNavigate } from '@tanstack/react-router'
import { UserMinus } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Split } from '@/components/Split'
import { Tag } from '@/components/Tag'
import { Button } from '@/components/ui/button'
import type { Member, Project } from '@/demo/types'
import { AddMemberForm } from '@/features/project/AddMemberForm'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'

interface MembersTabProps {
  project: Project
}

export function MembersTab({ project }: MembersTabProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const notify = useNotify()

  function remove(member: Member) {
    dispatch({
      type: 'removeMember',
      projectId: project.id,
      email: member.email,
    })
    notify(t('members.removed', { email: member.email }))
  }

  function leave() {
    void navigate({ to: '/projects' })
    dispatch({ type: 'removeMember', projectId: project.id, email: state.user })
    notify(t('members.left', { project: project.name }))
  }

  return (
    <Split
      main={
        <Panel title={t('members.title')} description={t('members.text')}>
          <RowList>
            {project.members.map((member) => {
              const you = member.email === state.user
              return (
                <Row
                  key={member.email}
                  title={member.email}
                  description={
                    member.owner
                      ? t('members.roleOwner')
                      : t('members.roleMember')
                  }
                  trailing={
                    <>
                      {you && <Tag>{t('common.you')}</Tag>}
                      {you && !member.owner && (
                        <Button size="sm" onClick={leave}>
                          {t('members.leave')}
                        </Button>
                      )}
                      {!you && !member.owner && (
                        <Button
                          size="sm"
                          aria-label={t('members.removeNamed', {
                            email: member.email,
                          })}
                          onClick={() => remove(member)}
                        >
                          <Icon icon={UserMinus} />
                          {t('common.remove')}
                        </Button>
                      )}
                    </>
                  }
                />
              )
            })}
          </RowList>
        </Panel>
      }
      aside={
        <Panel title={t('members.addTitle')}>
          <AddMemberForm project={project} />
        </Panel>
      }
    />
  )
}
