import { type ReactNode, useMemo, useReducer } from 'react'

import { startingState } from '@/demo/data'
import { DemoContext } from '@/demo/DemoContext'
import { demoReducer } from '@/demo/reducer'

interface DemoProviderProps {
  children: ReactNode
}

export function DemoProvider({ children }: DemoProviderProps) {
  const [state, dispatch] = useReducer(demoReducer, startingState)
  const value = useMemo(() => ({ state, dispatch }), [state])
  return <DemoContext value={value}>{children}</DemoContext>
}
