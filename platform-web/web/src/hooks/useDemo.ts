import { use } from 'react'

import { DemoContext } from '@/demo/DemoContext'

export function useDemo() {
  const value = use(DemoContext)
  if (!value) throw new Error('useDemo needs a DemoProvider')
  return value
}
