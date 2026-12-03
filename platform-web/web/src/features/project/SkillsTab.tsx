import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ActionMenu } from '@/components/ActionMenu'
import { Panel } from '@/components/Panel'
import { Split } from '@/components/Split'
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
  const [editing, setEditing] = useState<string | null>(null)

  function remove(skill: Skill) {
    dispatch({ type: 'removeSkill', skillId: skill.id })
    notify(t('tools.removed', { name: skill.name }))
  }

  return (
    <Split
      main={
        <Panel title={t('tools.skills')} description={t('tools.skillsText')}>
          <SkillRows
            projectId={project.id}
            trailing={(skill) => (
              <ActionMenu
                label={t('tools.actionsFor', { name: skill.name })}
                actions={[
                  {
                    id: 'edit',
                    label: t('common.edit'),
                    icon: Pencil,
                    onSelect: () => setEditing(skill.id),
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
      }
      aside={
        <Panel title={t('skillForm.addTitle')}>
          <SkillForm projectId={project.id} />
        </Panel>
      }
    />
  )
}
