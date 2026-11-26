import { CHARACTERS } from '../../content/characters'
import { CharacterAvatar } from '../../components/CharacterAvatar'
import './PlayerRow.css'

export function PlayerRow({
  index,
  player,
  takenCharacterIds,
  isOpen,
  onToggleOpen,
  onNameChange,
  onPickCharacter,
  onRemove,
  canRemove,
  nameIsDuplicate,
}) {
  const character = CHARACTERS.find((c) => c.id === player.characterId)

  return (
    <li className={`player-card ${isOpen ? 'is-open' : ''}`}>
      {canRemove && (
        <button type="button" className="player-card-remove" aria-label="Remove player" onClick={onRemove}>
          ✕
        </button>
      )}

      <span className="player-card-badge">{index + 1}</span>

      <button
        type="button"
        className="player-card-avatar-trigger"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        aria-label={character ? `Change character, currently ${character.label}` : 'Pick a character'}
      >
        <CharacterAvatar character={character} size="lg" />
        <span className="player-card-edit-badge" aria-hidden="true">
          ✎
        </span>
      </button>

      <input
        type="text"
        className="player-card-input"
        placeholder={`Player ${index + 1} name`}
        value={player.name}
        maxLength={16}
        onChange={(e) => onNameChange(e.target.value)}
      />

      {nameIsDuplicate && <p className="player-card-hint">Two players can't share a name</p>}

      {isOpen && (
        <div className="player-card-picker" role="group" aria-label="Choose a character">
          {CHARACTERS.map((c) => {
            const takenByOther = takenCharacterIds.has(c.id) && player.characterId !== c.id
            return (
              <button
                key={c.id}
                type="button"
                disabled={takenByOther}
                onClick={() => onPickCharacter(c.id)}
                aria-label={c.label}
                title={takenByOther ? `${c.label} is already taken` : c.label}
              >
                <CharacterAvatar character={c} size="md" selected={player.characterId === c.id} muted={takenByOther} />
              </button>
            )
          })}
        </div>
      )}
    </li>
  )
}
