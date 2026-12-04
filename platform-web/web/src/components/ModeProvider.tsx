import {
  type ReactNode,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react'

import { ModeContext } from '@/components/ModeContext'
import {
  applyMode,
  modeOf,
  rememberTheme,
  startingTheme,
  viewerMode,
  watchViewerMode,
} from '@/lib/mode'

interface ModeProviderProps {
  children: ReactNode
}

export function ModeProvider({ children }: ModeProviderProps) {
  const [theme, setTheme] = useState(startingTheme)
  const viewer = useSyncExternalStore(watchViewerMode, viewerMode)
  const mode = modeOf(theme, viewer)
  useEffect(() => {
    applyMode(mode)
  }, [mode])
  useEffect(() => {
    rememberTheme(theme)
  }, [theme])
  const value = useMemo(() => ({ theme, mode, setTheme }), [theme, mode])
  return <ModeContext value={value}>{children}</ModeContext>
}
