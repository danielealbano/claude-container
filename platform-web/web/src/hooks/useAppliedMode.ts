import { useSyncExternalStore } from 'react'

import { appliedMode, type Mode, watchAppliedMode } from '@/lib/mode'

export function useAppliedMode(): Mode {
  return useSyncExternalStore(watchAppliedMode, appliedMode)
}
