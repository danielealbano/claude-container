import { Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Columns } from '@/components/Columns'
import { Notice } from '@/components/Notice'
import type { Project } from '@/demo/types'
import { McpServerPanel } from '@/features/project/McpServerPanel'
import { PluginPanel } from '@/features/project/PluginPanel'
import { SkillPanel } from '@/features/project/SkillPanel'

interface ToolsTabProps {
  project: Project
}

export function ToolsTab({ project }: ToolsTabProps) {
  const { t } = useTranslation()
  return (
    <>
      <Notice icon={Users}>{t('tools.shared')}</Notice>
      <McpServerPanel projectId={project.id} />
      <Columns>
        <SkillPanel projectId={project.id} />
        <PluginPanel projectId={project.id} />
      </Columns>
    </>
  )
}
