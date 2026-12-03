import type { TerminalLine } from '@/components/Terminal'
import type { SelectOption } from '@/components/ui/select'
import type { SessionState } from '@/demo/types'

export const sessionStates: SessionState[] = [
  'working',
  'needsYou',
  'idle',
  'stopped',
]

export const sampleProject = 'billing-service'

export const sampleMembers = ['ada', 'grace', 'linus']

export const sampleProjects = ['billing-service', 'data-pipeline', 'mobile-app']

export const sampleUser = 'ada@example.com'

export const sampleCommand = 'npm run dev'

export const sampleAddress = 'https://mcp.example.com/mcp'

export const sampleSessions: {
  name: string
  state: SessionState
  folder: string
}[] = [
  { name: 'fix-invoice-rounding', state: 'working', folder: '/workspace/api' },
  { name: 'review-migration', state: 'needsYou', folder: '/workspace/db' },
  { name: 'update-readme', state: 'idle', folder: '/workspace' },
]

export const defaultAccount = 'ada'

export const sampleAccounts: SelectOption[] = [
  { value: 'ada', label: 'ada@example.com' },
  { value: 'team', label: 'team@example.com' },
]

export const sampleLines: TerminalLine[] = [
  { id: 'command', tone: 'prompt', text: 'npm test' },
  { id: 'header', tone: 'dim', text: 'billing-service@1.4.0 test' },
  { id: 'passed', tone: 'live', text: '42 tests passed' },
  { id: 'skipped', tone: 'attention', text: '1 test skipped' },
]
