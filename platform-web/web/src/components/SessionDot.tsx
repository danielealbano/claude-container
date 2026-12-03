import { StatusDot } from '@/components/StatusDot'
import type { SessionState } from '@/demo/types'
import { sessionTones } from '@/lib/sessionTones'

interface SessionDotProps {
  state: SessionState
}

export function SessionDot({ state }: SessionDotProps) {
  return <StatusDot tone={sessionTones[state]} pulse={state === 'working'} />
}
