import { useNavigate } from '@tanstack/react-router'
import { Mail, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Columns } from '@/components/Columns'
import { Cluster } from '@/components/Cluster'
import { Icon } from '@/components/Icon'
import { Notice } from '@/components/Notice'
import { Panel } from '@/components/Panel'
import { SpaceMeter } from '@/components/SpaceMeter'
import { SwitchField } from '@/components/SwitchField'
import { Text } from '@/components/Text'
import { Button } from '@/components/ui/button'
import { isOwner } from '@/demo/selectors'
import type { Project } from '@/demo/types'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'

interface SettingsTabProps {
  project: Project
}

export function SettingsTab({ project }: SettingsTabProps) {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const notify = useNotify()
  const [deleting, setDeleting] = useState(false)

  function deleteProject() {
    void navigate({ to: '/projects' })
    dispatch({ type: 'deleteProject', projectId: project.id })
    notify(t('settings.deleted', { project: project.name }))
  }

  return (
    <>
      <Columns stretch>
        <Panel title={t('settings.quickTitle')}>
          <SwitchField
            label={t('settings.quickSwitch')}
            description={t('settings.quickText')}
            checked={state.quickProjectId === project.id}
            onCheckedChange={(checked) =>
              dispatch({
                type: 'setQuickProject',
                projectId: checked ? project.id : null,
              })
            }
          />
        </Panel>
        <Panel title={t('settings.spaceTitle')}>
          <SpaceMeter
            label={t('settings.spaceUsed')}
            usedGb={project.usedGb}
            capGb={project.capGb}
          />
          {project.spaceRequested ? (
            <Notice icon={Mail}>{t('settings.spaceRequested')}</Notice>
          ) : (
            <Button
              onClick={() =>
                dispatch({ type: 'requestSpace', projectId: project.id })
              }
            >
              {t('settings.requestSpace')}
            </Button>
          )}
          <Text size="small" tone="faint">
            {t('settings.spaceNote')}
          </Text>
        </Panel>
      </Columns>
      {isOwner(state, project.id) && (
        <Panel
          tone="danger"
          title={t('settings.deleteTitle')}
          description={t('settings.deleteText')}
          action={
            !deleting && (
              <Button variant="danger" onClick={() => setDeleting(true)}>
                <Icon icon={Trash2} />
                {t('settings.delete')}
              </Button>
            )
          }
        >
          {deleting && (
            <>
              <Text tone="danger" weight="strong">
                {t('settings.deleteConfirmText')}
              </Text>
              <Cluster>
                <Button variant="danger" onClick={deleteProject}>
                  <Icon icon={Trash2} />
                  {t('settings.deleteConfirm', { project: project.name })}
                </Button>
                <Button variant="ghost" onClick={() => setDeleting(false)}>
                  {t('common.cancel')}
                </Button>
              </Cluster>
            </>
          )}
        </Panel>
      )}
    </>
  )
}
