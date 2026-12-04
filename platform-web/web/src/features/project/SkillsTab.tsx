import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/ActionMenu'
import { AddButton } from '@/components/AddButton'
import { AddRow } from '@/components/AddRow'
import { Panel } from '@/components/Panel'
import type { Project, Skill } from '@/demo/types'
import { SkillForm } from '@/features/project/SkillForm'
import { SkillRows } from '@/features/project/SkillRows'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'

interface SkillsTabProps {
  project: Project
}

export function SkillsTab({ project }: SkillsTabProps) {
  const { t } = useTranslation()
  const { dispatch } = useDemo()
  const notify = useNotify()
  const [adding, setAdding] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)

  function remove(skill: Skill) {
    dispatch({ type: 'removeSkill', skillId: skill.id })
    notify(t('tools.removed', { name: skill.name }))
  }

  return (
    <Panel
      title={t('tools.skills')}
      description={t('tools.skillsText')}
      action={
        !adding && (
          <AddButton
            label={t('skillForm.addTitle')}
            onClick={() => {
              setEditing(null)
              setAdding(true)
            }}
          />
        )
      }
    >
      <SkillRows
        projectId={project.id}
        first={
          adding && (
            <AddRow title={t('skillForm.newTitle')}>
              <SkillForm
                projectId={project.id}
                onDone={() => setAdding(false)}
              />
            </AddRow>
          )
        }
        trailing={(skill) => (
          <ActionMenu
            label={t('tools.actionsFor', { name: skill.name })}
            actions={[
              {
                id: 'edit',
                label: t('common.edit'),
                icon: Pencil,
                onSelect: () => {
                  setAdding(false)
                  setEditing(skill.id)
                },
              },
              {
                id: 'remove',
                label: t('common.remove'),
                icon: Trash2,
                danger: true,
                onSelect: () => remove(skill),
              },
            ]}
          />
        )}
        detail={(skill) =>
          editing === skill.id && (
            <SkillForm
              projectId={project.id}
              skill={skill}
              onDone={() => setEditing(null)}
            />
          )
        }
      />
    </Panel>
  )
}
