import { useEffect, useRef, useState } from 'react'
import { CHARACTERS } from '../../content/characters'
import { Button } from '../../components/Button'
import { Sparkle } from '../../components/Sparkle'
import { ScreenShell } from '../../components/ScreenShell'
import { usePager } from '../../components/usePager'
import { PagerControls } from '../../components/PagerControls'
import { AboutFooterLink } from '../../components/AboutFooterLink'
import { PlayerRow } from './PlayerRow'
import astroMascot from '../../assets/astro-mascot.svg'
import './SetupScreen.css'

const MIN_PLAYERS = 1
const MAX_PLAYERS = CHARACTERS.length
// Always a 4-space (2x2) grid per page: 1 default player, the next empty
// space is the "add player" tile, and the rest stay empty until filled.
const PLAYERS_PER_PAGE = 4
const ADD_SLOT = { id: '__add__' }

function nextDefaultCharacterId(takenIds) {
  const free = CHARACTERS.find((c) => !takenIds.includes(c.id))
  return free ? free.id : CHARACTERS[0].id
}

function makePlayer(takenIds) {
  return { id: crypto.randomUUID(), name: '', characterId: nextDefaultCharacterId(takenIds) }
}

export function SetupScreen({ onContinue, initialPlayers }) {
  // Seeded from the roster already entered, if any — so navigating back here
  // (e.g. the grade screen's "← Players") doesn't make everyone re-type
  // their name (audit P3-4).
  const [players, setPlayers] = useState(() =>
    initialPlayers && initialPlayers.length ? initialPlayers : [makePlayer([])],
  )
  const [openRowId, setOpenRowId] = useState(null)
  const canAddMore = players.length < MAX_PLAYERS
  // The grid's "slots": every player, plus one more slot for the add-player
  // tile (immediately after the last player) when there's room for another.
  const slots = canAddMore ? [...players, ADD_SLOT] : players
  const pager = usePager(slots, PLAYERS_PER_PAGE)
  const prevCountRef = useRef(players.length)

  // Jump to the page that holds the add-player tile (right after the last
  // player), so it's always immediately reachable — including the case
  // where the player just added filled the page exactly, which pushes the
  // add tile onto a fresh next page. Runs as an effect, after `pager` has
  // recomputed for the new slot count — doing this inline in addPlayer
  // would clamp against the *old* page count instead.
  useEffect(() => {
    if (players.length > prevCountRef.current) {
      pager.goTo(Math.floor(players.length / PLAYERS_PER_PAGE))
    }
    prevCountRef.current = players.length
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [players.length])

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

  // Points at (and can jump to) whichever player is blocking Continue,
  // instead of leaving a disabled button with no explanation — especially
  // important once players are paginated, since the problem player may be
  // on a different page than the one showing (audit P2-3, P2-4).
  let validationHint = null
  if (!isValid) {
    const emptyIndex = players.findIndex((p) => p.name.trim().length === 0)
    const problemIndex = emptyIndex !== -1 ? emptyIndex : duplicateIndexes.size > 0 ? Math.min(...duplicateIndexes) : -1
    if (problemIndex !== -1) {
      const problemPage = Math.floor(problemIndex / PLAYERS_PER_PAGE)
      const message =
        emptyIndex !== -1
          ? `Type a name for Player ${problemIndex + 1}`
          : `Player ${problemIndex + 1} shares a name with another player`
      validationHint = { message, page: problemPage, onPage: problemPage === pager.page }
    }
  }

  return (
    <ScreenShell className="setup-screen">
      <header className="setup-header">
        <Sparkle top="-10px" left="1%" size={20} color="var(--sun)" delay={0} />
        <Sparkle top="-4px" right="2%" size={16} color="var(--pink)" delay={0.6} />
        <Sparkle top="46px" left="-2%" size={14} color="var(--sky)" delay={1.2} />

        {/* Astro is laid out *beside* the title, not floated over the page —
            a real flex item that claims its own space and shrinks with the
            title's own responsive type scale, so he's part of the hero at
            every size instead of a corner decoration that has to hide
            whenever there's no empty margin left to float in. */}
        <div className="setup-hero">
          <img src={astroMascot} alt="" aria-hidden="true" className="setup-mascot" />
          <div className="setup-hero-text">
            <h1 className="setup-title">
              <span className="setup-title-accent">Mr Hamza</span> Math Game
            </h1>
            <p className="setup-subtitle">Add your players and pick a character for each one.</p>
          </div>
        </div>
      </header>

      <ul className="player-grid">
        {Array.from({ length: PLAYERS_PER_PAGE }, (_, i) => pager.pageItems[i] ?? null).map((slot, i) => {
          if (slot === null) {
            return <li key={`empty-${i}`} className="player-slot player-slot-empty" aria-hidden="true" />
          }

          if (slot.id === ADD_SLOT.id) {
            return (
              <li key="add" className="player-slot player-slot-add">
                <button type="button" className="add-player-btn" onClick={addPlayer}>
                  <span className="add-player-btn-icon">+</span>
                  <span className="add-player-btn-label">Add player</span>
                </button>
              </li>
            )
          }

          const player = slot
          const index = players.indexOf(player)
          return (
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
          )
        })}
      </ul>

      <PagerControls
        className="player-grid-pager"
        label="Player page"
        page={pager.page}
        pageCount={pager.pageCount}
        onPrev={pager.prev}
        onNext={pager.next}
        onGoTo={pager.goTo}
      />

      {validationHint && (
        <p className="continue-hint">
          {validationHint.message}
          {!validationHint.onPage && (
            <button type="button" className="continue-hint-jump" onClick={() => pager.goTo(validationHint.page)}>
              Take me there
            </button>
          )}
        </p>
      )}

      <Button variant="primary" size="lg" className="continue-btn" disabled={!isValid} onClick={() => onContinue(players)}>
        Continue
      </Button>

      <AboutFooterLink />
    </ScreenShell>
  )
}
