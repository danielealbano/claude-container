import { useDemo } from '@/hooks/useDemo'

export function useSession(projectId: string, sessionId: string) {
  const { state } = useDemo()
  return state.sessions.find(
    (session) => session.id === sessionId && session.projectId === projectId,
  )
}
