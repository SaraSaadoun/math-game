import { useEffect, useState } from 'react'

const STORAGE_KEY = 'mr-hamza-math-game:theme'

function systemPrefersDark() {
  return typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-color-scheme: dark)')?.matches)
}

function readStoredTheme() {
  if (typeof window === 'undefined') return null
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    return null
  }
}

function initialTheme() {
  return readStoredTheme() ?? (systemPrefersDark() ? 'dark' : 'light')
}

/**
 * Light/dark theme, applied as `data-theme` on <html> so every component's
 * CSS variables (see theme.css) switch together, and persisted across visits.
 */
export function useTheme() {
  const [theme, setTheme] = useState(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // Storage unavailable (private mode, etc.) — theme still applies for this session.
    }
  }, [theme])

  function toggleTheme() {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }

  return { theme, toggleTheme }
}
