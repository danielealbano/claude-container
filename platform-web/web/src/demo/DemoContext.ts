import { createContext, type Dispatch } from 'react'

import type { DemoAction, DemoState } from '@/demo/types'

export interface DemoContextValue {
  state: DemoState
  dispatch: Dispatch<DemoAction>
}

export const DemoContext = createContext<DemoContextValue | null>(null)
