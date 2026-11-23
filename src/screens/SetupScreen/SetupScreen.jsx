import { useState } from 'react'
import { CHARACTERS } from '../../content/characters'
import { Button } from '../../components/Button'
import { AboutMrHamza } from '../../components/AboutMrHamza'
import { Sparkle } from '../../components/Sparkle'
import { ScreenShell } from '../../components/ScreenShell'
import { PlayerRow } from './PlayerRow'
import './SetupScreen.css'

const MIN_PLAYERS = 1
const MAX_PLAYERS = CHARACTERS.length

function nextDefaultCharacterId(takenIds) {
  const free = CHARACTERS.find((c) => !takenIds.includes(c.id))
  return free ? free.id : CHARACTERS[0].id
}

function makePlayer(takenIds) {
  return { id: crypto.randomUUID(), name: '', characterId: nextDefaultCharacterId(takenIds) }
}

export function SetupScreen({ onContinue }) {
  const [players, setPlayers] = useState([makePlayer([])])
  const [openRowId, setOpenRowId] = useState(null)

  const takenCharacterIds = new Set(players.map((p) => p.characterId).filter(Boolean))

  function updatePlayer(id, patch) {
    setPlayers((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  }

  function addPlayer() {
    if (players.length >= MAX_PLAYERS) return
    setPlayers((prev) => [...prev, makePlayer(prev.map((p) => p.characterId).filter(Boolean))])
  }

  function removePlayer(id) {
    setPlayers((prev) => prev.filter((p) => p.id !== id))
    if (openRowId === id) setOpenRowId(null)
  }

  const trimmedNames = players.map((p) => p.name.trim().toLowerCase())
  const duplicateIndexes = new Set()
  trimmedNames.forEach((name, i) => {
    if (!name) return
    const firstIndex = trimmedNames.indexOf(name)
    if (firstIndex !== i) {
      duplicateIndexes.add(i)
      duplicateIndexes.add(firstIndex)
    }
  })

  const isValid =
    players.length >= MIN_PLAYERS &&
    duplicateIndexes.size === 0 &&
    players.every((p) => p.name.trim().length > 0 && p.characterId)

  return (
    <ScreenShell className="setup-screen">
      <header className="setup-header">
        <Sparkle top="-6px" left="12%" size={20} color="var(--sun)" delay={0} />
        <Sparkle top="6px" right="14%" size={16} color="var(--pink)" delay={0.6} />
        <Sparkle top="40px" left="4%" size={14} color="var(--sky)" delay={1.2} />
        <h1 className="setup-title">
          <span className="setup-title-accent">Mr Hamza</span> Math Game
        </h1>
        <p className="setup-subtitle">Add your players and pick a character for each one.</p>
      </header>

      <ul className="player-grid">
        {players.map((player, index) => (
          <PlayerRow
            key={player.id}
            index={index}
            player={player}
            takenCharacterIds={takenCharacterIds}
            isOpen={openRowId === player.id}
            nameIsDuplicate={duplicateIndexes.has(index)}
            canRemove={players.length > MIN_PLAYERS}
            onToggleOpen={() => setOpenRowId((prev) => (prev === player.id ? null : player.id))}
            onNameChange={(name) => updatePlayer(player.id, { name })}
            onPickCharacter={(characterId) => {
              updatePlayer(player.id, { characterId })
              setOpenRowId(null)
            }}
            onRemove={() => removePlayer(player.id)}
          />
        ))}

        {players.length < MAX_PLAYERS && (
          <li className="player-card player-card-add">
            <button type="button" className="player-card-add-btn" onClick={addPlayer}>
              <span className="player-card-add-circle">+</span>
              <span>Add player</span>
            </button>
          </li>
        )}
      </ul>

      <Button variant="primary" size="lg" className="continue-btn" disabled={!isValid} onClick={() => onContinue(players)}>
        Continue
      </Button>

      <AboutMrHamza />
    </ScreenShell>
  )
}
