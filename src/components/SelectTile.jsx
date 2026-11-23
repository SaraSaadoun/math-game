import './SelectTile.css'

export function SelectTile({ label, sublabel, icon, color, selected, comingSoon, ...props }) {
  return (
    <button
      type="button"
      className={`select-tile ${selected ? 'is-selected' : ''} ${comingSoon ? 'is-coming-soon' : ''}`}
      style={{ '--tile-accent': color }}
      aria-pressed={selected}
      disabled={comingSoon}
      {...props}
    >
      {comingSoon && <span className="select-tile-ribbon">Coming soon</span>}
      <span className="select-tile-badge" aria-hidden="true">
        {icon ?? ''}
      </span>
      <span className="select-tile-label">{label}</span>
      {sublabel && <span className="select-tile-sublabel">{sublabel}</span>}
    </button>
  )
}
