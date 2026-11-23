import { useEffect } from 'react'
import { CharacterAvatar } from '../../components/CharacterAvatar'
import { getCharacter } from '../../content/characters'
import { Button } from '../../components/Button'
import { AboutFooterLink } from '../../components/AboutFooterLink'
import { ScreenShell } from '../../components/ScreenShell'
import { playWinJingle } from '../../audio/jingles'
import './ResultsScreen.css'

const RANK_TAGS = { 1: '🥇 1st', 2: '🥈 2nd', 3: '🥉 3rd' }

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
  return (
    <>
      {players.map((p) => (
        <div key={p.id} className="podium-player">
          <CharacterAvatar character={getCharacter(p.characterId)} size="xl" />
          <div className="podium-ground-shadow" aria-hidden="true" />
          <span className={`podium-rank-tag ${rank === 1 ? 'is-first' : ''}`}>{RANK_TAGS[rank] ?? `${rank}th`}</span>
          <p className="podium-name">{p.name}</p>
          <p className="podium-score">{p.score} pts</p>
        </div>
      ))}
    </>
  )
}

export function ResultsScreen({ players, onPlayAgain, onReturnHome }) {
  useEffect(() => {
    playWinJingle()
  }, [])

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
          <Button variant="ghost" onClick={onReturnHome}>
            Return home
          </Button>
        </div>
        <AboutFooterLink />
      </ScreenShell>
    )
  }

  const ranked = rankPlayers(players)
  const groups = groupByRank(ranked)
  const rest = ranked.filter((p) => p.rank > 3)

  return (
    <ScreenShell className="results-screen">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className={`confetti-piece confetti-${i % 6}`} style={{ '--i': i }} />
        ))}
      </div>

      <h1 className="results-title">Game over!</h1>

      <div className="podium">
        {groups.has(2) && (
          <div className="podium-slot podium-slot-2 pill-card" data-testid="podium-rank-2">
            <PodiumGroup players={groups.get(2)} rank={2} />
          </div>
        )}
        <div className="podium-slot podium-slot-1 pill-card" data-testid="podium-rank-1">
          <PodiumGroup players={groups.get(1)} rank={1} />
        </div>
        {groups.has(3) && (
          <div className="podium-slot podium-slot-3 pill-card" data-testid="podium-rank-3">
            <PodiumGroup players={groups.get(3)} rank={3} />
          </div>
        )}
      </div>

      {rest.length > 0 && (
        <ol className="results-list">
          {rest.map((p) => (
            <li key={p.id} className="results-list-item pill-card">
              <span className="results-list-rank">{p.rank}</span>
              <CharacterAvatar character={getCharacter(p.characterId)} size="sm" />
              <span className="results-list-name">{p.name}</span>
              <span className="results-list-score">{p.score} pts</span>
            </li>
          ))}
        </ol>
      )}

      <div className="results-actions">
        <Button variant="primary" size="lg" onClick={onPlayAgain}>
          Play again
        </Button>
        <Button variant="ghost" onClick={onReturnHome}>
          Return home
        </Button>
      </div>

      <AboutFooterLink />
    </ScreenShell>
  )
}
