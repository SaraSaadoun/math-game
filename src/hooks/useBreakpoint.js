import { useEffect, useState } from 'react'

// Matches the breakpoints used across the CSS (see styles/theme.css comments
// in each screen's stylesheet): phone < 600w, tablet 600-1023, laptop+ 1024+.
// Landscape-but-short phones (e.g. 812x375) count as "phone" too, since the
// limiting dimension there is height, not width.
const QUERIES = {
  laptop: '(min-width: 1024px)',
  tablet: '(min-width: 600px)',
  shortHeight: '(max-height: 500px)',
}

function readBreakpoint() {
  // No matchMedia (e.g. a test environment with no real viewport) — default
  // to the most constrained tier rather than assuming the most space.
  if (typeof window === 'undefined' || !window.matchMedia) return 'phone'
  if (window.matchMedia(QUERIES.laptop).matches) return 'laptop'
  if (window.matchMedia(QUERIES.tablet).matches) return 'tablet'
  return 'phone'
}

/**
 * Tracks the current responsive tier so screens can size grids/pager pages
 * to the space actually available instead of a hard-coded constant (see
 * plans/UI-UX-AUDIT-v3.1.md root cause #3).
 */
export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState(readBreakpoint)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mqls = Object.values(QUERIES).map((q) => window.matchMedia(q))
    const update = () => setBreakpoint(readBreakpoint())
    mqls.forEach((mql) => mql.addEventListener('change', update))
    update()
    return () => mqls.forEach((mql) => mql.removeEventListener('change', update))
  }, [])

  return breakpoint
}
