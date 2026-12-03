import { type ReactNode, useEffect, useMemo, useState } from 'react'

import { ModeContext } from '@/components/ModeContext'
import { applyMode, rememberMode, startingMode } from '@/lib/mode'

interface ModeProviderProps {
  children: ReactNode
}

export function ModeProvider({ children }: ModeProviderProps) {
  const [mode, setMode] = useState(startingMode)
  useEffect(() => {
    applyMode(mode)
    rememberMode(mode)
  }, [mode])
  const value = useMemo(() => ({ mode, setMode }), [mode])
  return <ModeContext value={value}>{children}</ModeContext>
}
