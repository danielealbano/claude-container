import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Disclosure } from '@/components/Disclosure'
import { DisclosureGroup } from '@/components/DisclosureGroup'
import { Panel } from '@/components/Panel'
import { Section } from '@/components/Section'
import { SpaceMeter } from '@/components/SpaceMeter'
import { Text } from '@/components/Text'
import { TextLink } from '@/components/TextLink'
import { Button } from '@/components/ui/button'
import { UsageMeter } from '@/components/UsageMeter'
import { countProcesses } from '@/demo/selectors'
import type { Project, Session } from '@/demo/types'
import { ContainerMeters } from '@/features/project/ContainerMeters'
import { McpServerRows } from '@/features/project/McpServerRows'
import { PluginRows } from '@/features/project/PluginRows'
import { ProcessesDialog } from '@/features/project/ProcessesDialog'
import { ProcessList } from '@/features/project/ProcessList'
import { useDemo } from '@/hooks/useDemo'

interface SessionSideProps {
  project: Project
  session: Session
}

export function SessionSide({ project, session }: SessionSideProps) {
  const { t } = useTranslation()
  const { state } = useDemo()
  const [listing, setListing] = useState(false)
  const account = state.accounts.find((entry) => entry.id === session.accountId)
  const container = state.containers.find(
    (entry) => entry.projectId === project.id,
  )
  const tasks = countProcesses(session.processes)
  const waiting = state.mcpServers.filter(
    (server) =>
      server.projectId === project.id && server.needsSignIn && !server.signedIn,
  ).length
  return (
    <Panel title={t('session.around')} gap="none">
      <DisclosureGroup open={['tasks', 'usage']}>
        <Disclosure
          value="tasks"
          title={t('session.tasks')}
          summary={t('sessions.tasks', { count: tasks })}
        >
          <ProcessList sessionId={session.id} processes={session.processes} />
          <Button size="sm" onClick={() => setListing(true)}>
            {t('session.allProcesses')}
          </Button>
        </Disclosure>
        <Disclosure
          value="usage"
          title={t('session.usage')}
          summary={
            session.context === null
              ? t('session.contextUnread')
              : t('session.contextSummary', {
                  value: Math.round(session.context * 100),
                })
          }
        >
          <UsageMeter label={t('session.context')} fraction={session.context} />
          <UsageMeter
            label={t('session.week', { account: account?.email })}
            fraction={account?.weekUsage ?? null}
          />
          <UsageMeter
            label={t('session.fable')}
            fraction={account?.fableUsage ?? null}
          />
          <Text size="small" tone="faint">
            {t('session.dashNote')}
          </Text>
        </Disclosure>
        <Disclosure
          value="tools"
          title={t('session.mcp')}
          summary={t('session.signInsNeeded', { count: waiting })}
        >
          <Section title={t('tools.mcp')}>
            <McpServerRows projectId={project.id} />
          </Section>
          <Section title={t('tools.plugins')}>
            <PluginRows projectId={project.id} />
          </Section>
          <Text size="small">
            <TextLink
              to="/projects/$projectId/tools"
              params={{ projectId: project.id }}
            >
              {t('session.manage')}
            </TextLink>
          </Text>
        </Disclosure>
        <Disclosure
          value="container"
          title={t('session.container')}
          summary={
            container?.running ? t('container.running') : t('container.stopped')
          }
        >
          <ContainerMeters projectId={project.id} />
          <SpaceMeter
            label={t('project.space')}
            usedGb={project.usedGb}
            capGb={project.capGb}
          />
        </Disclosure>
      </DisclosureGroup>
      <ProcessesDialog
        projectId={project.id}
        open={listing}
        onOpenChange={setListing}
      />
    </Panel>
  )
}
