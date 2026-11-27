import { useEffect } from 'react'
import { useGameEngine } from '../../game/useGameEngine'
import { CharacterAvatar } from '../../components/CharacterAvatar'
import { getCharacter } from '../../content/characters'
import { ScreenShell } from '../../components/ScreenShell'
import { QuestionVisual } from '../../components/QuestionVisual'
import { playCorrectJingle, playWrongJingle } from '../../audio/jingles'
import './GameScreen.css'

// Plain facts ("7 x 8") read best at hero size; longer prompts, and any
// prompt sharing the card with a picture, step the type down so the card
// still fits above the answers.
function promptSizeClass(prompt, hasVisual) {
  if (prompt.length > 90 || prompt.includes('\n')) return 'is-long'
  if (hasVisual || prompt.length > 30) return 'is-medium'
  return ''
}

const CHEERS = ['🎉 Great job!', '🌟 Super star!', '🚀 Awesome!', '🦄 Brilliant!', '🔥 On fire!', '🏆 Champion!', '💎 Amazing!']
const ENCOURAGEMENTS = ['💪 Good try!', '🌈 So close!', '🙌 Keep going!', '🐢 Nice try!']
const CONFETTI = ['🎉', '⭐', '✨', '🌟', '🎈', '💖', '🎊', '⭐']

/** A cheer that changes from question to question but stays put while one is shown. */
function pick(list, seed) {
  return list[seed % list.length]
}

function ConfettiBurst() {
  return (
    <div className="cheer-burst" aria-hidden="true">
      {CONFETTI.map((piece, i) => (
        <span key={i} className="cheer-piece" style={{ '--a': `${(360 / CONFETTI.length) * i}deg`, '--i': i }}>
          {piece}
        </span>
      ))}
    </div>
  )
}

export function GameScreen({ players, selection, onFinished, onExit }) {
  const engine = useGameEngine(players, selection)
  const {
    phase,
    currentPlayer,
    currentQuestion,
    players: enginePlayers,
    questionNumber,
    totalQuestions,
    timeLeft,
    timePerQuestion,
    selectedChoice,
    submitAnswer,
  } = engine

  useEffect(() => {
    if (phase === 'finished') onFinished(enginePlayers)
  }, [phase, enginePlayers, onFinished])

  useEffect(() => {
    if (phase === 'correct') playCorrectJingle()
    if (phase === 'wrong') playWrongJingle()
  }, [phase])

  // Lets players on a laptop answer with the keyboard instead of only the
  // mouse/touch (audit P3-6) — 1-4 picks the answer in that position.
  useEffect(() => {
    if (phase !== 'asking') return
    function handleKeyDown(e) {
      const index = Number(e.key) - 1
      if (index < 0 || index >= currentQuestion.choices.length) return
      submitAnswer(currentQuestion.choices[index])
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [phase, currentQuestion, submitAnswer])

  if (phase === 'finished') return null

  const progressPct = Math.round(((questionNumber - 1) / totalQuestions) * 100)
  const timePct = Math.round((timeLeft / timePerQuestion) * 100)

  return (
    <ScreenShell className="game-screen">
      <div className="hud-bar">
        <button type="button" className="exit-game-btn pill-card" onClick={onExit} aria-label="Exit game">
          ✕
        </button>

        <div className="progress-pill pill-card">
          <span className="progress-star" aria-hidden="true">⭐</span>
          <span className="progress-count" data-testid="progress-count">
            {questionNumber} / {totalQuestions}
          </span>
          <span className="progress-track">
            <span className="progress-fill" style={{ width: `${progressPct}%` }} />
          </span>
        </div>

        <ul className="turn-rail pill-card" aria-label="Turn order">
          {enginePlayers.map((p) => {
            const isCurrent = p.id === currentPlayer.id
            return (
              <li key={p.id} className={`turn-rail-item ${isCurrent ? 'is-current' : ''}`}>
                <CharacterAvatar character={getCharacter(p.characterId)} size="sm" selected={isCurrent} />
                <span className="turn-rail-score" aria-label={`${p.name} score`}>
                  {p.score}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="question-card">
        <span className="level-badge">Level {currentQuestion.difficulty}</span>
        <QuestionVisual key={currentQuestion.key} visual={currentQuestion.visual} />
        <p
          className={`question-prompt ${promptSizeClass(currentQuestion.prompt, !!currentQuestion.visual)} ${
            currentQuestion.visual?.type === 'vertical' ? 'visually-hidden' : ''
          }`}
          data-testid="question-prompt"
        >
          {currentQuestion.prompt}
        </p>
        {phase === 'correct' && <ConfettiBurst />}
        <div className="timer-track" aria-hidden="true">
          <div className={`timer-fill ${timeLeft <= 5 ? 'is-low' : ''}`} style={{ width: `${timePct}%` }} />
        </div>
        <span className="timer-readout" data-testid="time-left">⏱ {timeLeft}s</span>
      </div>

      <div className="current-player-banner">
        <CharacterAvatar character={getCharacter(currentPlayer.characterId)} size="xl" />
        <div className="player-ground-shadow" aria-hidden="true" />
        <p className="current-player-name">{currentPlayer.name}'s turn!</p>
      </div>

      <div className="answer-grid" role="group" aria-label="Answer choices">
        {currentQuestion.choices.map((choice, i) => {
          const isAnswered = phase !== 'asking'
          const isCorrectChoice = choice === currentQuestion.answer
          const isSelected = choice === selectedChoice
          const state = !isAnswered
            ? 'idle'
            : isCorrectChoice
              ? 'correct'
              : isSelected
                ? 'wrong'
                : 'faded'
          return (
            <button
              key={choice}
              type="button"
              className={`answer-btn answer-btn-${i % 4} answer-btn-${state}`}
              disabled={isAnswered}
              onClick={() => submitAnswer(choice)}
            >
              <span className={`answer-icon answer-icon-${i % 4}`} aria-hidden="true" />
              <span className="answer-value">{choice}</span>
              {state === 'correct' && (
                <span className="answer-mark answer-mark-correct" aria-hidden="true">
                  ✓
                </span>
              )}
              {state === 'wrong' && (
                <span className="answer-mark answer-mark-wrong" aria-hidden="true">
                  ✕
                </span>
              )}
            </button>
          )
        })}
      </div>

      <p className="feedback" role="status">
        {phase === 'correct' && (
          <span className="feedback-correct">
            {pick(CHEERS, questionNumber)} {currentQuestion.answer} is right.
          </span>
        )}
        {phase === 'wrong' && (
          <span className="feedback-wrong">
            {pick(ENCOURAGEMENTS, questionNumber)} {currentQuestion.answer} was right.
          </span>
        )}
      </p>
    </ScreenShell>
  )
}
