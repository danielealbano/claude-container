import { use } from 'react'

import { ModeContext } from '@/components/ModeContext'

export function useMode() {
  const value = use(ModeContext)
  if (!value) throw new Error('useMode needs a ModeProvider')
  return value
}
