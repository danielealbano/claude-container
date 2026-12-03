import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { ModeProvider } from '@/components/ModeProvider'
import { ToastList, ToastProvider } from '@/components/ui/toast'
import { ShowcasePage } from '@/features/showcase/ShowcasePage'
import '@/lib/i18n'
import { applyMode, startingMode } from '@/lib/mode'
import '@/index.css'

applyMode(startingMode())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ModeProvider>
      <ToastProvider>
        <ShowcasePage />
        <ToastList />
      </ToastProvider>
    </ModeProvider>
  </StrictMode>,
)
