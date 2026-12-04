import { type RefCallback, useCallback, useState } from 'react'

export function useNear<E extends Element>(): [RefCallback<E>, boolean] {
  const [near, setNear] = useState(false)
  const watch = useCallback((element: E | null) => {
    if (!element) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setNear(true)
      },
      { rootMargin: '100% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [watch, near]
}
