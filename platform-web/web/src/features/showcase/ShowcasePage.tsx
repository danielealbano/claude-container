import { Folder, FolderOpen, Plus, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AccountAnchor } from '@/components/AccountAnchor'
import { AnchorButton } from '@/components/AnchorButton'
import { AppShell } from '@/components/AppShell'
import { BottomBar } from '@/components/BottomBar'
import { BottomNavAnchor } from '@/components/BottomNavAnchor'
import { Icon } from '@/components/Icon'
import { ModeSwitch } from '@/components/ModeSwitch'
import { PageHeader } from '@/components/PageHeader'
import { QuickMark } from '@/components/QuickMark'
import { SharedMark } from '@/components/SharedMark'
import { Sidebar } from '@/components/Sidebar'
import { SidebarAnchor } from '@/components/SidebarAnchor'
import { SidebarGroup } from '@/components/SidebarGroup'
import { TopBar } from '@/components/TopBar'
import { Button } from '@/components/ui/button'
import { Wordmark } from '@/components/Wordmark'
import { ButtonsSection } from '@/features/showcase/ButtonsSection'
import { sampleProjects, sampleUser } from '@/features/showcase/data'
import { FilesSection } from '@/features/showcase/FilesSection'
import { FormsSection } from '@/features/showcase/FormsSection'
import { HeaderSection } from '@/features/showcase/HeaderSection'
import { ListsSection } from '@/features/showcase/ListsSection'
import { MetersSection } from '@/features/showcase/MetersSection'
import { StatusSection } from '@/features/showcase/StatusSection'
import { TabsSection } from '@/features/showcase/TabsSection'
import { TerminalSection } from '@/features/showcase/TerminalSection'
import { TypeSection } from '@/features/showcase/TypeSection'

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
            <AccountAnchor
              href="#components"
              name={sampleUser}
              caption={t('showcase.nav.accountCaption')}
            />
          }
        >
          <SidebarGroup
            title={t('showcase.nav.yourProjects')}
            action={
              <AnchorButton
                href="#components"
                variant="ghost"
                size="iconSm"
                aria-label={t('showcase.nav.newProject')}
              >
                <Icon icon={Plus} />
              </AnchorButton>
            }
          >
            {sampleProjects.map((project) => (
              <SidebarAnchor
                key={project.name}
                icon={Folder}
                href="#components"
                data-status={project.active ? 'active' : undefined}
                trailing={
                  <>
                    {project.active && (
                      <QuickMark label={t('showcase.nav.quickDefault')} />
                    )}
                    {project.shared && (
                      <SharedMark label={t('showcase.nav.shared')} />
                    )}
                  </>
                }
              >
                {project.name}
              </SidebarAnchor>
            ))}
          </SidebarGroup>
        </Sidebar>
      }
      header={<TopBar brand={<Wordmark />} />}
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
            {t('showcase.nav.account')}
          </BottomNavAnchor>
        </BottomBar>
      }
    >
      <PageHeader title={t('showcase.title')} titleAction={<ModeSwitch />} />
      <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3">
        <ButtonsSection />
        <MetersSection />
        <StatusSection />
        <ListsSection />
        <TabsSection />
        <FormsSection />
        <HeaderSection />
        <FilesSection />
        <TypeSection />
        <TerminalSection />
      </div>
    </AppShell>
  )
}
