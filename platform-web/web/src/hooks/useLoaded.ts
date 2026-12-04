import { useEffect, useState } from 'react'

import type { Loaded } from '@/lib/loaded'

interface Held<S, T> {
  source: S
  loaded: Loaded<T>
}

const loading: Loaded<never> = { status: 'loading' }

export function useLoaded<S, T>(
  source: S,
  load: (source: S) => Promise<T>,
  release?: (value: T) => void,
): Loaded<T> {
  const [held, setHeld] = useState<Held<S, T> | null>(null)
  useEffect(() => {
    let current = true
    let ready: { value: T } | null = null
    load(source).then(
      (value) => {
        if (!current) {
          release?.(value)
          return
        }
        ready = { value }
        setHeld({ source, loaded: { status: 'ready', value } })
      },
      () => {
        if (current) setHeld({ source, loaded: { status: 'failed' } })
      },
    )
    return () => {
      current = false
      if (ready) release?.(ready.value)
    }
  }, [source, load, release])
  return held?.source === source ? held.loaded : loading
}
