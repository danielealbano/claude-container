import { useTranslation } from 'react-i18next'

import { Text } from '@/components/Text'
import { TextLink } from '@/components/TextLink'

const partRoutes = {
  mcp: '/projects/$projectId/mcp',
  plugins: '/projects/$projectId/plugins',
  skills: '/projects/$projectId/skills',
} as const

interface ManageLinkProps {
  projectId: string
  part: keyof typeof partRoutes
}

export function ManageLink({ projectId, part }: ManageLinkProps) {
  const { t } = useTranslation()
  return (
    <Text size="small">
      <TextLink to={partRoutes[part]} params={{ projectId }}>
        {t('session.manage')}
      </TextLink>
    </Text>
  )
}
