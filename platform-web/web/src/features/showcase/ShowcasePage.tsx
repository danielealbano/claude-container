import { Folder, FolderOpen, LayoutGrid, Plus, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AppShell } from '@/components/AppShell'
import { BottomBar } from '@/components/BottomBar'
import { BottomNavAnchor } from '@/components/BottomNavAnchor'
import { Icon } from '@/components/Icon'
import { ModeSwitch } from '@/components/ModeSwitch'
import { PageHeader } from '@/components/PageHeader'
import { Sidebar } from '@/components/Sidebar'
import { SidebarAnchor } from '@/components/SidebarAnchor'
import { SidebarGroup } from '@/components/SidebarGroup'
import { Text } from '@/components/Text'
import { TopBar } from '@/components/TopBar'
import { Button } from '@/components/ui/button'
import { Wordmark } from '@/components/Wordmark'
import { ButtonsSection } from '@/features/showcase/ButtonsSection'
import { sampleProjects, sampleUser } from '@/features/showcase/data'
import { FormsSection } from '@/features/showcase/FormsSection'
import { ListsSection } from '@/features/showcase/ListsSection'
import { MetersSection } from '@/features/showcase/MetersSection'
import { StatusSection } from '@/features/showcase/StatusSection'
import { TabsSection } from '@/features/showcase/TabsSection'
import { TerminalSection } from '@/features/showcase/TerminalSection'
import { TypeSection } from '@/features/showcase/TypeSection'
import { WindowsSection } from '@/features/showcase/WindowsSection'

export function ShowcasePage() {
  const { t } = useTranslation()
  return (
    <AppShell
      sidebar={
        <Sidebar
          brand={<Wordmark />}
          label={t('showcase.nav.main')}
          action={
            <Button variant="primary" wide>
              <Icon icon={Plus} />
              {t('showcase.nav.newQuick')}
            </Button>
          }
          footer={
            <>
              <ModeSwitch variant="row" />
              <Text size="small" tone="faint" className="truncate px-5 py-2">
                {sampleUser}
              </Text>
            </>
          }
        >
          <SidebarAnchor
            icon={LayoutGrid}
            href="#components"
            data-status="active"
          >
            {t('showcase.nav.components')}
          </SidebarAnchor>
          <SidebarAnchor icon={FolderOpen} href="#components">
            {t('showcase.nav.projects')}
          </SidebarAnchor>
          <SidebarAnchor icon={UserRound} href="#components">
            {t('showcase.nav.accounts')}
          </SidebarAnchor>
          <SidebarGroup title={t('showcase.nav.yourProjects')}>
            {sampleProjects.map((project) => (
              <SidebarAnchor key={project} icon={Folder} href="#components">
                {project}
              </SidebarAnchor>
            ))}
          </SidebarGroup>
        </Sidebar>
      }
      header={
        <TopBar brand={<Wordmark />} actions={<ModeSwitch variant="icon" />} />
      }
      bottom={
        <BottomBar label={t('showcase.nav.main')}>
          <BottomNavAnchor
            icon={FolderOpen}
            href="#components"
            data-status="active"
          >
            {t('showcase.nav.projects')}
          </BottomNavAnchor>
          <BottomNavAnchor icon={Plus} href="#components">
            {t('showcase.nav.quick')}
          </BottomNavAnchor>
          <BottomNavAnchor icon={UserRound} href="#components">
            {t('showcase.nav.accounts')}
          </BottomNavAnchor>
        </BottomBar>
      }
    >
      <PageHeader
        title={t('showcase.title')}
        description={t('showcase.description')}
      />
      <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
        <ButtonsSection />
        <MetersSection />
        <StatusSection />
        <ListsSection />
        <TabsSection />
        <WindowsSection />
        <FormsSection />
        <TypeSection />
        <TerminalSection />
      </div>
    </AppShell>
  )
}
