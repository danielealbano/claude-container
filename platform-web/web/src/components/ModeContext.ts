import { createContext } from 'react'

import type { Mode, Theme } from '@/lib/mode'

export interface ModeContextValue {
  theme: Theme
  mode: Mode
  setTheme: (theme: Theme) => void
}

export const ModeContext = createContext<ModeContextValue | null>(null)
