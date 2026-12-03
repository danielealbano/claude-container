import { createFileRoute } from '@tanstack/react-router'

import { AppFrame } from '@/features/shell/AppFrame'

export const Route = createFileRoute('/_app')({
  component: AppFrame,
})
