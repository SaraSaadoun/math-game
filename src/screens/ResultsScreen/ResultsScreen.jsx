import { useEffect } from 'react'
import { CharacterAvatar } from '../../components/CharacterAvatar'
import { getCharacter } from '../../content/characters'
import { Button } from '../../components/Button'
import { ScreenShell } from '../../components/ScreenShell'
import { usePager } from '../../components/usePager'
import { PagerControls } from '../../components/PagerControls'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import { playWinJingle } from '../../audio/jingles'
import './ResultsScreen.css'

const RANK_MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' }
const RANK_ORDINALS = { 1: '1st', 2: '2nd', 3: '3rd' }

// Standard competition ranking: tied scores share a rank, and the next
// distinct score's rank skips ahead by the number of players tied above it.
function rankPlayers(players) {
  const sorted = [...players].sort((a, b) => b.score - a.score)
  let lastScore = null
  let lastRank = 0
  return sorted.map((player, i) => {
    const rank = player.score === lastScore ? lastRank : i + 1
    lastScore = player.score
    lastRank = rank
    return { ...player, rank }
  })
}

function groupByRank(ranked) {
  const groups = new Map()
  for (const player of ranked) {
    if (!groups.has(player.rank)) groups.set(player.rank, [])
    groups.get(player.rank).push(player)
  }
  return groups
}

function PodiumGroup({ players, rank }) {
  const tied = players.length > 1
  // Medal first, then the (possibly tied) ordinal: "🥇 T-1st", not the
  // garbled-looking "T-🥇 1st".
  const ordinal = `${tied ? 'T-' : ''}${RANK_ORDINALS[rank] ?? `${rank}th`}`
  const tag = RANK_MEDALS[rank] ? `${RANK_MEDALS[rank]} ${ordinal}` : ordinal
  return (
    // Tied players sit in a row, not stacked — stacking made a tied 2nd
    // place grow taller than 1st on narrow screens (audit P1-16).
    <div className={`podium-group ${tied ? 'is-tied' : ''}`}>
      {players.map((p) => (
        <div key={p.id} className="podium-player">
          <CharacterAvatar character={getCharacter(p.characterId)} size={tied ? 'lg' : 'xl'} />
          <div className="podium-ground-shadow" aria-hidden="true" />
          <span className={`podium-rank-tag ${rank === 1 ? 'is-first' : ''}`}>{tag}</span>
          <p className="podium-name">{p.name}</p>
          <p className="podium-score">{p.score} pts</p>
        </div>
      ))}
    </div>
  )
}

export function ResultsScreen({ players, onPlayAgain, onChangeGrade, onReturnHome }) {
  useEffect(() => {
    playWinJingle()
  }, [])

  // Computed unconditionally (and harmlessly empty for a solo game) so
  // usePager — a hook — is never called behind the early return below.
  const breakpoint = useBreakpoint()
  const restPerPage = breakpoint === 'laptop' ? 6 : 3
  const ranked = rankPlayers(players)
  const groups = groupByRank(ranked)
  const rest = ranked.filter((p) => p.rank > 3)
  const restPager = usePager(rest, restPerPage)

  if (players.length === 1) {
    const [solo] = players
    return (
      <ScreenShell className="results-screen">
        <h1 className="results-title">Great practice!</h1>
        <div className="solo-card pill-card">
          <CharacterAvatar character={getCharacter(solo.characterId)} size="xl" />
          <p className="podium-name">{solo.name}</p>
          <p className="solo-score">{solo.score} pts</p>
          <p className="solo-encouragement">You've got this, keep practicing!</p>
        </div>
        <div className="results-actions">
          <Button variant="primary" size="lg" onClick={onPlayAgain}>
            Play again
          </Button>
          <div className="results-actions-secondary">
            <Button variant="ghost" onClick={onChangeGrade}>
              Change grade
            </Button>
            <Button variant="ghost" onClick={onReturnHome}>
              Return home
            </Button>
          </div>
        </div>
      </ScreenShell>
    )
  }

  return (
    <ScreenShell className="results-screen">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className={`confetti-piece confetti-${i % 6}`} style={{ '--i': i }} />
        ))}
      </div>

      <h1 className="results-title">Game over!</h1>

      <div className="podium">
        {groups.has(2) ? (
          <div className="podium-slot podium-slot-2 pill-card" data-testid="podium-rank-2">
            <PodiumGroup players={groups.get(2)} rank={2} />
          </div>
        ) : (
          // An empty spacer, same slot in the flex order, so 1st stays
          // centered even when there's no 2nd place (audit P1-15).
          <div className="podium-slot podium-slot-2 podium-slot-empty" aria-hidden="true" />
        )}
        <div className="podium-slot podium-slot-1 pill-card" data-testid="podium-rank-1">
          <PodiumGroup players={groups.get(1)} rank={1} />
        </div>
        {groups.has(3) ? (
          <div className="podium-slot podium-slot-3 pill-card" data-testid="podium-rank-3">
            <PodiumGroup players={groups.get(3)} rank={3} />
          </div>
        ) : (
          <div className="podium-slot podium-slot-3 podium-slot-empty" aria-hidden="true" />
        )}
      </div>

      {rest.length > 0 && (
        <>
          <ol className="results-list">
            {restPager.pageItems.map((p) => {
              const tied = groups.get(p.rank).length > 1
              return (
                <li key={p.id} className="results-list-item pill-card">
                  <span className="results-list-rank">{tied ? `T-${p.rank}` : p.rank}</span>
                  <CharacterAvatar character={getCharacter(p.characterId)} size="sm" />
                  <span className="results-list-name">{p.name}</span>
                  <span className="results-list-score">{p.score} pts</span>
                </li>
              )
            })}
          </ol>
          <PagerControls
            label="Results page"
            page={restPager.page}
            pageCount={restPager.pageCount}
            onPrev={restPager.prev}
            onNext={restPager.next}
            onGoTo={restPager.goTo}
          />
        </>
      )}

      <div className="results-actions">
        <Button variant="primary" size="lg" onClick={onPlayAgain}>
          Play again
        </Button>
        <div className="results-actions-secondary">
          <Button variant="ghost" onClick={onChangeGrade}>
            Change grade
          </Button>
          <Button variant="ghost" onClick={onReturnHome}>
            Return home
          </Button>
        </div>
      </div>
    </ScreenShell>
  )
}
