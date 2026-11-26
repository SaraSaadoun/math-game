import './Sparkle.css'

export function Sparkle({ top, left, right, bottom, size = 22, color = 'var(--sun)', delay = 0 }) {
  return (
    <svg
      className="sparkle"
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={{ top, left, right, bottom, animationDelay: `${delay}s` }}
    >
      <path
        d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
        fill={color}
      />
    </svg>
  )
}
