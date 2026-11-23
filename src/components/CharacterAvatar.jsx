import './CharacterAvatar.css'

/**
 * Renders a character's emoji on its token color. Used for the picker grid,
 * roster rows, the turn rail, and the scoreboard — the same visual token
 * everywhere a student appears.
 */
export function CharacterAvatar({ character, size = 'md', selected = false, muted = false, ...props }) {
  const classes = ['char-avatar', `char-avatar-${size}`, selected && 'is-selected', muted && 'is-muted']
    .filter(Boolean)
    .join(' ')

  if (!character) {
    return (
      <div className={classes} style={{ background: 'rgba(58, 53, 80, 0.08)' }} {...props}>
        <span className="char-avatar-placeholder">?</span>
      </div>
    )
  }

  return (
    <div className={classes} style={{ background: character.color }} {...props}>
      <span role="img" aria-label={character.label}>
        {character.emoji}
      </span>
    </div>
  )
}
