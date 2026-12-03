import { daysSince } from '@/demo/time'
import type {
  DemoState,
  FileEntry,
  Process,
  Project,
  Session,
} from '@/demo/types'

export const archiveAfterDays = 15
export const remindDaysBefore = 3

export function isArchived(session: Session): boolean {
  return daysSince(session.changedAt) >= archiveAfterDays
}

export function daysUntilArchive(session: Session): number | null {
  const left = archiveAfterDays - daysSince(session.changedAt)
  return left > 0 && left <= remindDaysBefore ? left : null
}

export function activeSessions(state: DemoState, projectId: string): Session[] {
  return state.sessions.filter(
    (session) => session.projectId === projectId && !isArchived(session),
  )
}

export function archivedSessions(
  state: DemoState,
  projectId: string,
): Session[] {
  return state.sessions.filter(
    (session) => session.projectId === projectId && isArchived(session),
  )
}

export function countProcesses(processes: Process[]): number {
  return processes.reduce(
    (total, process) => total + 1 + countProcesses(process.children),
    0,
  )
}

export function tasksOf(session: Session): Process[] {
  return session.processes.filter((process) => process.task)
}

export function accountLabel(state: DemoState, accountId: string): string {
  const account = state.accounts.find((entry) => entry.id === accountId)
  return account ? account.email : accountId
}

export function isOwner(state: DemoState, projectId: string): boolean {
  const project = state.projects.find((entry) => entry.id === projectId)
  return (
    project?.members.some(
      (member) => member.owner && member.email === state.user,
    ) ?? false
  )
}

export function ownedFirst(state: DemoState): Project[] {
  return [
    ...state.projects.filter((project) => isOwner(state, project.id)),
    ...state.projects.filter((project) => !isOwner(state, project.id)),
  ]
}

export function isMember(state: DemoState, projectId: string): boolean {
  const project = state.projects.find((entry) => entry.id === projectId)
  return project?.members.some((member) => member.email === state.user) ?? false
}

export function needsYou(state: DemoState, projectId: string): boolean {
  return (
    activeSessions(state, projectId).some(
      (session) => session.state === 'needsYou',
    ) ||
    state.linkRequests.some((request) =>
      state.sessions.some(
        (session) =>
          session.id === request.sessionId && session.projectId === projectId,
      ),
    )
  )
}

export function entriesAt(
  entries: FileEntry[],
  path: string[],
): FileEntry[] | undefined {
  const [head, ...rest] = path
  if (head === undefined) return entries
  const folder = entries.find((entry) => entry.name === head)
  return folder?.children ? entriesAt(folder.children, rest) : undefined
}
