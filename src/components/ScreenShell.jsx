import './ScreenShell.css'

/**
 * Common content wrapper every screen uses. The scenic sky/hills backdrop
 * itself is rendered once, globally, in App.jsx (full-viewport, behind
 * everything) — this just lays out a screen's own buttons/cards on top of it.
 */
export function ScreenShell({ className = '', children }) {
  return <div className={`scene-content ${className}`.trim()}>{children}</div>
}
