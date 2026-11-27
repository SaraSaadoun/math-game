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
    // Keep the browser-level hints in step with the app theme: the
    // color-scheme meta stops mobile "auto dark" from re-colouring the page,
    // and theme-color tints the phone's status/address bar to match.
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', `only ${theme}`)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b0e2f' : '#fdfbff')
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
