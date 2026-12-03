import { useNavigate } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { demoNow } from '@/demo/time'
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
      session: {
        id,
        projectId: project.id,
        name,
        folder: `${name}/`,
        accountId: account.id,
        state: 'idle',
        context: 0,
        changedAt: demoNow,
        processes: [],
        transcript: [
          { id: 'a', tone: 'dim', text: `~/projects/${project.id}/${name}` },
        ],
      },
    })
    void navigate({
      to: '/projects/$projectId/sessions/$sessionId',
      params: { projectId: project.id, sessionId: id },
    })
  }
}
