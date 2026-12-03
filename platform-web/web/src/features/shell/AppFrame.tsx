import { Navigate, Outlet } from '@tanstack/react-router'
import { FolderOpen, Plus, UserRound } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AccountLink } from '@/components/AccountLink'
import { AppShell } from '@/components/AppShell'
import { BottomBar } from '@/components/BottomBar'
import { BottomNavButton } from '@/components/BottomNavButton'
import { BottomNavLink } from '@/components/BottomNavLink'
import { Icon } from '@/components/Icon'
import { Sidebar } from '@/components/Sidebar'
import { TopBar } from '@/components/TopBar'
import { Button } from '@/components/ui/button'
import { WordmarkLink } from '@/components/WordmarkLink'
import { ProjectLinks } from '@/features/shell/ProjectLinks'
import { useDemo } from '@/hooks/useDemo'
import { useQuickSession } from '@/hooks/useQuickSession'

export function AppFrame() {
  const { t } = useTranslation()
  const { state } = useDemo()
  const startQuickSession = useQuickSession()
  if (!state.signedIn) return <Navigate to="/sign-in" />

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
            <AccountLink
              to="/accounts"
              name={state.user}
              caption={t('nav.accountCaption')}
            />
          }
        >
          <ProjectLinks />
        </Sidebar>
      }
      header={<TopBar brand={<WordmarkLink to="/projects" />} />}
      bottom={
        <BottomBar label={t('nav.main')}>
          <BottomNavLink icon={FolderOpen} to="/projects">
            {t('nav.projects')}
          </BottomNavLink>
          <BottomNavButton icon={Plus} onClick={startQuickSession}>
            {t('nav.quick')}
          </BottomNavButton>
          <BottomNavLink icon={UserRound} to="/accounts">
            {t('nav.account')}
          </BottomNavLink>
        </BottomBar>
      }
    >
      <Outlet />
    </AppShell>
  )
}
