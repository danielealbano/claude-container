import { Navigate, Outlet } from '@tanstack/react-router'
import { FolderOpen, LogOut, Plus, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AppShell } from '@/components/AppShell'
import { BottomBar } from '@/components/BottomBar'
import { BottomNavButton } from '@/components/BottomNavButton'
import { BottomNavLink } from '@/components/BottomNavLink'
import { Icon } from '@/components/Icon'
import { IconButton } from '@/components/IconButton'
import { ModeSwitch } from '@/components/ModeSwitch'
import { Sidebar } from '@/components/Sidebar'
import { SidebarButton } from '@/components/SidebarButton'
import { SidebarLink } from '@/components/SidebarLink'
import { Text } from '@/components/Text'
import { TopBar } from '@/components/TopBar'
import { Button } from '@/components/ui/button'
import { WordmarkLink } from '@/components/WordmarkLink'
import { isOwner } from '@/demo/selectors'
import { ProjectLinks } from '@/features/shell/ProjectLinks'
import { useDemo } from '@/hooks/useDemo'
import { useQuickSession } from '@/hooks/useQuickSession'

export function AppFrame() {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const startQuickSession = useQuickSession()
  if (!state.signedIn) return <Navigate to="/sign-in" />

  const yours = state.projects.filter((project) => isOwner(state, project.id))
  const shared = state.projects.filter((project) => !isOwner(state, project.id))
  const signOut = () => dispatch({ type: 'signOut' })

  return (
    <AppShell
      sidebar={
        <Sidebar
          brand={<WordmarkLink to="/projects" />}
          label={t('nav.main')}
          action={
            <Button variant="primary" wide onClick={startQuickSession}>
              <Icon icon={Plus} />
              {t('nav.quickSession')}
            </Button>
          }
          footer={
            <>
              <ModeSwitch variant="row" />
              <SidebarButton icon={LogOut} onClick={signOut}>
                {t('nav.signOut')}
              </SidebarButton>
              <Text size="small" tone="faint" className="truncate px-5 py-2">
                {state.user}
              </Text>
            </>
          }
        >
          <SidebarLink
            icon={FolderOpen}
            to="/projects"
            activeOptions={{ exact: true }}
          >
            {t('nav.projects')}
          </SidebarLink>
          <SidebarLink icon={UserRound} to="/accounts">
            {t('nav.accounts')}
          </SidebarLink>
          <ProjectLinks title={t('nav.yours')} projects={yours} />
          <ProjectLinks title={t('nav.shared')} projects={shared} />
        </Sidebar>
      }
      header={
        <TopBar
          brand={<WordmarkLink to="/projects" />}
          actions={
            <>
              <ModeSwitch variant="icon" />
              <IconButton
                icon={LogOut}
                label={t('nav.signOut')}
                onClick={signOut}
              />
            </>
          }
        />
      }
      bottom={
        <BottomBar label={t('nav.main')}>
          <BottomNavLink icon={FolderOpen} to="/projects">
            {t('nav.projects')}
          </BottomNavLink>
          <BottomNavButton icon={Plus} onClick={startQuickSession}>
            {t('nav.quick')}
          </BottomNavButton>
          <BottomNavLink icon={UserRound} to="/accounts">
            {t('nav.accounts')}
          </BottomNavLink>
        </BottomBar>
      }
    >
      <Outlet />
    </AppShell>
  )
}
