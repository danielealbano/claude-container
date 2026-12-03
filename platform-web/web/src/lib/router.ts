import { createMemoryHistory, createRouter } from '@tanstack/react-router'

import { NotFound } from '@/components/NotFound'
import { hashFromPath, pathFromHash } from '@/lib/artifactLocation'
import { routeTree } from '@/routeTree.gen'

export function createAppRouter() {
  const history = createMemoryHistory({
    initialEntries: [pathFromHash(window.location.hash)],
  })
  const router = createRouter({
    routeTree,
    history,
    defaultNotFoundComponent: NotFound,
  })
  router.subscribe('onResolved', ({ toLocation, pathChanged }) => {
    const name = hashFromPath(toLocation.pathname)
    if (window.location.hash !== `#${name}`) window.location.hash = name
    if (pathChanged) window.scrollTo({ top: 0 })
  })
  window.addEventListener('hashchange', () => {
    const path = pathFromHash(window.location.hash)
    if (router.state.location.pathname !== path) router.history.push(path)
  })
  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createAppRouter>
  }
}
