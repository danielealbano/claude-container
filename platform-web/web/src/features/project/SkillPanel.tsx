import { Pencil, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/ActionMenu'
import { ConfirmDialog } from '@/components/ConfirmDialog'
import { DataState } from '@/components/DataState'
import { Icon } from '@/components/Icon'
import { Panel } from '@/components/Panel'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import { Button } from '@/components/ui/button'
import type { Skill } from '@/demo/types'
import { SkillDialog } from '@/features/project/SkillDialog'
import { useDemo } from '@/hooks/useDemo'

interface SkillPanelProps {
  projectId: string
}

export function SkillPanel({ projectId }: SkillPanelProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const [editing, setEditing] = useState<Skill | 'new' | null>(null)
  const [removing, setRemoving] = useState<Skill | null>(null)
  const edited = editing === 'new' ? null : editing
  const skills = state.skills.filter((skill) => skill.projectId === projectId)
  return (
    <Panel
      title={t('tools.skills')}
      description={t('tools.skillsText')}
      action={
        <Button size="sm" onClick={() => setEditing('new')}>
          <Icon icon={Plus} />
          {t('tools.addSkill')}
        </Button>
      }
    >
      <DataState
        empty={skills.length === 0 ? t('tools.skillsEmpty') : undefined}
      >
        <RowList>
          {skills.map((skill) => (
            <Row
              key={skill.id}
              title={skill.name}
              description={skill.description}
              trailing={
                <ActionMenu
                  label={t('tools.actionsFor', { name: skill.name })}
                  actions={[
                    {
                      id: 'edit',
                      label: t('common.edit'),
                      icon: Pencil,
                      onSelect: () => setEditing(skill),
                    },
                    {
                      id: 'remove',
                      label: t('common.remove'),
                      icon: Trash2,
                      danger: true,
                      onSelect: () => setRemoving(skill),
                    },
                  ]}
                />
              }
            />
          ))}
        </RowList>
      </DataState>
      <SkillDialog
        key={edited?.id ?? 'new'}
        projectId={projectId}
        skill={edited}
        open={editing !== null}
        onOpenChange={(open) => {
          if (!open) setEditing(null)
        }}
      />
      <ConfirmDialog
        open={removing !== null}
        onOpenChange={(open) => {
          if (!open) setRemoving(null)
        }}
        title={t('tools.removeTitle', { name: removing?.name })}
        text={t('tools.removeSkillText')}
        confirm={t('common.remove')}
        onConfirm={() => {
          if (removing) dispatch({ type: 'removeSkill', skillId: removing.id })
        }}
      />
    </Panel>
  )
}
