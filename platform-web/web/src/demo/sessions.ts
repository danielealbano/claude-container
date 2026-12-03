import { demoNow } from '@/demo/time'
import type { ContainerUse, Session } from '@/demo/types'

export const startingContainer: ContainerUse = {
  cpuUsed: 0.1,
  cpuCap: 2,
  memoryUsedGb: 0.4,
  memoryCapGb: 4,
}

interface NewSession {
  id: string
  projectId: string
  name: string
  folder: string
  accountId: string
}

export function newSession(input: NewSession): Session {
  const path = `~/projects/${input.projectId}/${input.folder.replace(/\/+$/, '')}`
  return {
    ...input,
    state: 'idle',
    context: 0,
    changedAt: demoNow,
    container: startingContainer,
    processes: [],
    transcript: [{ id: 'a', tone: 'dim', text: path }],
    shell: [{ id: 'a', tone: 'dim', text: path }],
  }
}
