import { useEffect } from 'react'
import { useLocation } from 'react-router'

export function ScrollToTop() {
  const { hash, pathname, search } = useLocation()

  useEffect(() => {
    if (hash) {
      let anchor = hash.slice(1)

      try {
        anchor = decodeURIComponent(anchor)
      }
      catch {
        // A malformed fragment can still be a literal element ID.
      }

      const frame = window.requestAnimationFrame(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })

      return () => window.cancelAnimationFrame(frame)
    }

    window.scrollTo({ behavior: 'auto', left: 0, top: 0 })
  }, [hash, pathname, search])

  return null
}
