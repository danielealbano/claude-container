import type { SessionState } from '@/demo/types'

export const sessionTones = {
  working: 'live',
  needsYou: 'attention',
  idle: 'neutral',
  stopped: 'neutral',
} as const satisfies Record<SessionState, 'live' | 'attention' | 'neutral'>
