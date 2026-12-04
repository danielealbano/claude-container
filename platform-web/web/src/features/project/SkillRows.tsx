import { Sparkles } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { DataState } from '@/components/DataState'
import { Icon } from '@/components/Icon'
import { Row } from '@/components/Row'
import { RowList } from '@/components/RowList'
import type { Skill } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'

interface SkillRowsProps {
  projectId: string
  first?: ReactNode
  trailing?: (skill: Skill) => ReactNode
  detail?: (skill: Skill) => ReactNode
}

export function SkillRows({
  projectId,
  first,
  trailing,
  detail,
}: SkillRowsProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const skills = state.skills.filter((skill) => skill.projectId === projectId)
  return (
    <DataState
      empty={skills.length === 0 && !first ? t('tools.skillsEmpty') : undefined}
    >
      <RowList>
        {first}
        {skills.map((skill) => (
          <Row
            key={skill.id}
            leading={<Icon icon={Sparkles} className="text-ink-2" />}
            title={skill.name}
            description={skill.description}
            trailing={trailing?.(skill)}
          >
            {detail?.(skill)}
          </Row>
        ))}
      </RowList>
    </DataState>
  )
}
