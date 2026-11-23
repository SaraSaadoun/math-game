import { useState } from 'react'
import { GRADES, getGrade } from '../../content/grades'
import { topicsForGrade } from '../../content/topics'
import { DEFAULT_TIME_PER_QUESTION } from '../../game/useGameEngine'
import { SelectTile } from '../../components/SelectTile'
import { Button } from '../../components/Button'
import { AboutFooterLink } from '../../components/AboutFooterLink'
import { ScreenShell } from '../../components/ScreenShell'
import './TopicScreen.css'

const TIME_STEP = 5
const TIME_MIN = 10
const TIME_MAX = 60

export function TopicScreen({ onContinue }) {
  // "By Topic" is hidden for now (only grades 1-3 are in scope) — the tab
  // bar/branch below is kept so re-enabling it later is a small flip, not a
  // rewrite.
  const tab = 'grade'

  const [gradeId, setGradeId] = useState(null)
  const [gradeTopicId, setGradeTopicId] = useState(null)
  const [timePerQuestion, setTimePerQuestion] = useState(DEFAULT_TIME_PER_QUESTION)

  const grade = gradeId ? getGrade(gradeId) : null
  const gradeTopics = gradeId ? topicsForGrade(gradeId) : []

  const isValid = Boolean(gradeId && gradeTopicId)

  function handleStart() {
    onContinue({ mode: 'grade', gradeId, topicId: gradeTopicId, timePerQuestion })
  }

  function handleBack() {
    setGradeId(null)
    setGradeTopicId(null)
  }

  function adjustTime(delta) {
    setTimePerQuestion((v) => Math.min(TIME_MAX, Math.max(TIME_MIN, v + delta)))
  }

  return (
    <ScreenShell className="topic-screen">
      {!gradeId && (
        <>
          <header className="topic-header">
            <h1 className="topic-title">Pick what to practice</h1>
          </header>

          <div className="tab-toggle pill-card" role="tablist">
            <button type="button" role="tab" aria-selected={tab === 'grade'} className="is-active">
              By Grade
            </button>
          </div>

          <div className="tile-grid" role="group" aria-label="Choose a grade">
            {GRADES.map((g) => (
              <SelectTile
                key={g.id}
                label={g.label}
                sublabel={g.blurb}
                color={g.color}
                comingSoon={!g.enabled}
                onClick={() => {
                  setGradeId(g.id)
                  setGradeTopicId(null)
                }}
              />
            ))}
          </div>
        </>
      )}

      {grade && (
        <div className="grade-detail" style={{ '--tile-accent': grade.color }}>
          <button type="button" className="grade-back" onClick={handleBack}>
            ← Back
          </button>

          <span className="grade-detail-title-badge">
            <h1 className="grade-detail-title">{grade.label}</h1>
          </span>
          <p className="grade-detail-subtitle">{grade.blurb}</p>

          <div className="chip-row" role="group" aria-label="Choose a task">
            <button
              type="button"
              className={`chip ${gradeTopicId === 'mixed' ? 'is-selected' : ''}`}
              onClick={() => setGradeTopicId('mixed')}
            >
              🎲 General mix
            </button>
            {gradeTopics.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`chip ${gradeTopicId === t.id ? 'is-selected' : ''}`}
                onClick={() => setGradeTopicId(t.id)}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          <div className="timer-stepper pill-card">
            <span className="timer-stepper-label">⏱ Time per question</span>
            <button type="button" onClick={() => adjustTime(-TIME_STEP)} disabled={timePerQuestion <= TIME_MIN} aria-label="Decrease time">
              −
            </button>
            <span className="timer-stepper-value">{timePerQuestion}s</span>
            <button type="button" onClick={() => adjustTime(TIME_STEP)} disabled={timePerQuestion >= TIME_MAX} aria-label="Increase time">
              +
            </button>
          </div>

          <Button variant="primary" size="lg" className="start-btn" disabled={!isValid} onClick={handleStart}>
            Start game
          </Button>
        </div>
      )}

      <AboutFooterLink />
    </ScreenShell>
  )
}
