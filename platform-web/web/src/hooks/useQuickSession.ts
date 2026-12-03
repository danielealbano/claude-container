import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { newSession } from '@/demo/sessions'
import { useDemo } from '@/hooks/useDemo'
import { useNotify } from '@/hooks/useNotify'
import { quickSessionName, uniqueSlug } from '@/lib/slug'

export function useQuickSession() {
  const { t } = useTranslation()
  const { state, dispatch } = useDemo()
  const navigate = useNavigate()
  const notify = useNotify()
  return () => {
    const project = state.projects.find(
      (entry) => entry.id === state.quickProjectId,
    )
    const account = state.accounts.find((entry) => entry.loggedIn)
    if (!project) {
      notify(t('nav.quickSessionNone'))
      return
    }
    if (!account) {
      notify(t('nav.quickSessionNoAccount'))
      return
    }
    const name = quickSessionName(new Date())
    const id = uniqueSlug(
      name,
      state.sessions.map((session) => session.id),
    )
    dispatch({
      type: 'startSession',
      session: newSession({
        id,
        projectId: project.id,
        name,
        folder: `${name}/`,
        accountId: account.id,
      }),
    })
    void navigate({
      to: '/projects/$projectId/sessions/$sessionId',
      params: { projectId: project.id, sessionId: id },
    })
  }
}
