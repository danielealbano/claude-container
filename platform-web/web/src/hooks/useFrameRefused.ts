import { type RefCallback, useCallback, useState } from 'react'

export function useFrameRefused(
  origin: string,
): [RefCallback<HTMLIFrameElement>, boolean] {
  const [refused, setRefused] = useState(false)
  const ref = useCallback(
    (frame: HTMLIFrameElement | null) => {
      if (!frame) return
      const page = frame.ownerDocument
      function onViolation(event: SecurityPolicyViolationEvent) {
        if (
          event.effectiveDirective === 'frame-src' &&
          event.blockedURI.startsWith(origin)
        ) {
          setRefused(true)
        }
      }
      page.addEventListener('securitypolicyviolation', onViolation)
      return () =>
        page.removeEventListener('securitypolicyviolation', onViolation)
    },
    [origin],
  )
  return [ref, refused]
}
