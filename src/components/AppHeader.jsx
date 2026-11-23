import { useEffect, useRef, useState } from 'react'
import { isMuted, setMuted } from '../audio/jingles'
import './AppHeader.css'

function isFullscreenActive() {
  return Boolean(document.fullscreenElement)
}

export function AppHeader({ onNavigateHome, onNavigateAbout }) {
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
    <header className="app-header">
      <span className="app-header-title">
        <span className="app-header-logo" aria-hidden="true">
          🦊
        </span>
        <span className="app-header-title-text">Mr Hamza Math Game</span>
      </span>

      <nav className="app-header-nav-links" aria-label="Primary">
        <button type="button" onClick={onNavigateHome}>
          🏠 Home
        </button>
        <button type="button" onClick={onNavigateAbout}>
          👨‍🏫 About Mr Hamza
        </button>
      </nav>

      <div className="app-header-actions">
        <button type="button" className="app-header-icon-btn" aria-label={muted ? 'Unmute sound' : 'Mute sound'} onClick={toggleMute}>
          {muted ? '🔇' : '🔊'}
        </button>
        <button
          type="button"
          className="app-header-icon-btn"
          aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          onClick={toggleFullscreen}
        >
          {fullscreen ? '⤡' : '⤢'}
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
              <li className="app-header-dropdown-divider" role="separator" />
              <li role="none">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false)
                    onNavigateAbout()
                  }}
                >
                  👨‍🏫 About Mr Hamza
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </header>
  )
}
