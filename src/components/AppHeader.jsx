import { useEffect, useRef, useState } from 'react'
import { isMuted, setMuted } from '../audio/jingles'
import './AppHeader.css'

function isFullscreenActive() {
  return Boolean(document.fullscreenElement)
}

export function AppHeader({ onNavigateHome, onNavigateAbout, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [muted, setMutedState] = useState(() => isMuted())
  const [fullscreen, setFullscreen] = useState(() => isFullscreenActive())
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return

    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false)
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  useEffect(() => {
    function handleFullscreenChange() {
      setFullscreen(isFullscreenActive())
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  function toggleMute() {
    const next = !muted
    setMutedState(next)
    setMuted(next)
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }

  return (
    <header className="app-header content-width">
      <span className="app-header-title">
        <span className="app-header-title-text">Mr Hamza Math Game</span>
      </span>

      <div className="app-header-actions">
        <button
          type="button"
          className="app-header-icon-btn"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <div className="app-header-menu" ref={menuRef}>
          <button
            type="button"
            className="app-header-burger"
            aria-haspopup="true"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>

          {open && (
            <ul className="app-header-dropdown" role="menu">
              <li role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false)
                    onNavigateHome()
                  }}
                >
                  🏠 Home
                </button>
              </li>
              <li role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false)
                    onNavigateAbout()
                  }}
                >
                  ℹ️ About Mr Hamza
                </button>
              </li>
              <li className="app-header-dropdown-divider" role="separator" />
              <li role="none">
                <button type="button" role="menuitem" onClick={toggleMute}>
                  {muted ? '🔇 Unmute sound' : '🔊 Mute sound'}
                </button>
              </li>
              <li role="none">
                <button type="button" role="menuitem" onClick={toggleFullscreen}>
                  {fullscreen ? '⤡ Exit fullscreen' : '⤢ Fullscreen'}
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </header>
  )
}
