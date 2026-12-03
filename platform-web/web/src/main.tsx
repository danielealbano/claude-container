import { RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { ModeProvider } from '@/components/ModeProvider'
import { ToastList, ToastProvider } from '@/components/ui/toast'
import { DemoProvider } from '@/demo/DemoProvider'
import '@/lib/i18n'
import { applyMode, startingMode } from '@/lib/mode'
import { createAppRouter } from '@/lib/router'
import '@/index.css'

applyMode(startingMode())

const router = createAppRouter()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ModeProvider>
      <ToastProvider>
        <DemoProvider>
          <RouterProvider router={router} />
        </DemoProvider>
        <ToastList />
      </ToastProvider>
    </ModeProvider>
  </StrictMode>,
)
