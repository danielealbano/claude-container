import { useDemo } from '@/hooks/useDemo'

export function useProject(projectId: string) {
  const { state } = useDemo()
  return state.projects.find((project) => project.id === projectId)
}
