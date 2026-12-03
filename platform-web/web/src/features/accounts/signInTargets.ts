import type { TerminalLine } from '@/components/Terminal'
import type { ToolId } from '@/demo/types'

export type SignInTarget =
  | { kind: 'claude'; accountId: string | null }
  | { kind: 'tool'; toolId: ToolId }

export const toolOrder: ToolId[] = [
  'gitGithub',
  'gitAzure',
  'gh',
  'az',
  'gcloud',
]

export const toolsWithoutCommand: ToolId[] = ['gitAzure']

export function newAccountEmail(index: number): string {
  return `ada.${index + 1}@example.com`
}

export const toolTranscripts: Record<ToolId, TerminalLine[]> = {
  gitGithub: [
    {
      id: 'a',
      tone: 'dim',
      text: '$ git-credential-manager github login --device',
    },
  ],
  gitAzure: [],
  gh: [{ id: 'a', tone: 'dim', text: '$ gh auth login' }],
  az: [
    { id: 'a', tone: 'dim', text: '$ az login' },
    { id: 'b', tone: 'dim', text: '' },
    {
      id: 'c',
      tone: 'ink',
      text: 'To sign in, use a web browser to open the page https://login.microsoft.com/device and enter the code XXXXXXXXX to authenticate.',
    },
    { id: 'd', tone: 'dim', text: '' },
  ],
  gcloud: [{ id: 'a', tone: 'dim', text: '$ gcloud auth login' }],
}
