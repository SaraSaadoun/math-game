import { useState } from 'react'
import { GRADES, getGrade } from '../../content/grades'
import { topicsForGrade } from '../../content/topics'
import { DEFAULT_TIME_PER_QUESTION, DEFAULT_NUMBER_OF_QUESTIONS, DEFAULT_DIFFICULTY } from '../../game/useGameEngine'
import { SelectTile } from '../../components/SelectTile'
import { Button } from '../../components/Button'
import { GameSettingsModal } from '../../components/GameSettingsModal'
import { ScreenShell } from '../../components/ScreenShell'
import { usePager } from '../../components/usePager'
import { PagerControls } from '../../components/PagerControls'
import { useBreakpoint } from '../../hooks/useBreakpoint'
import './TopicScreen.css'

const TIME_STEP = 5
const TIME_MIN = 10
const TIME_MAX = 60

const QUESTIONS_STEP = 1
const QUESTIONS_MIN = 3
const QUESTIONS_MAX = 10

// Tasks always show as a 2x2 grid, so 4 per page everywhere.
const TASKS_PER_PAGE = 4

export function TopicScreen({ onBack, onContinue }) {
  const [gradeId, setGradeId] = useState(null)
  const [gradeTopicId, setGradeTopicId] = useState(null)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [timePerQuestion, setTimePerQuestion] = useState(DEFAULT_TIME_PER_QUESTION)
  const [numberOfQuestions, setNumberOfQuestions] = useState(DEFAULT_NUMBER_OF_QUESTIONS)
  const [difficulty, setDifficulty] = useState(DEFAULT_DIFFICULTY)
  const breakpoint = useBreakpoint()

  const grade = gradeId ? getGrade(gradeId) : null
  const gradeTopics = gradeId ? topicsForGrade(gradeId) : []

  const isValid = Boolean(gradeId && gradeTopicId)
  const taskLabel =
    gradeTopicId === 'mixed' ? '🎲 Mix' : gradeTopics.find((t) => t.id === gradeTopicId)?.label ?? ''

  // On laptop+ there's room for all 6 grades in a 3x2 grid (and both task
  // tiles in a 2x2), so paging would hide cards for no reason (audit P1-5,
  // P1-6). Phones keep paging at 4 per page.
  const gradesPerPage = breakpoint === 'laptop' ? GRADES.length : 4
  const gradePager = usePager(GRADES, gradesPerPage)
  const taskCards = [{ id: 'mixed', label: 'Mix', icon: '🎲' }, ...gradeTopics]
  const taskPager = usePager(taskCards, TASKS_PER_PAGE)

  function handleBack() {
    setGradeId(null)
    setGradeTopicId(null)
  }

  function adjustTime(delta) {
    setTimePerQuestion((v) => Math.min(TIME_MAX, Math.max(TIME_MIN, v + delta)))
  }

  function adjustNumberOfQuestions(delta) {
    setNumberOfQuestions((v) => Math.min(QUESTIONS_MAX, Math.max(QUESTIONS_MIN, v + delta)))
  }

  function handlePlay() {
    onContinue({
      mode: 'grade',
      gradeId,
      topicId: gradeTopicId,
      timePerQuestion,
      numberOfQuestions,
      difficulty,
    })
  }

  return (
    <ScreenShell className="topic-screen">
      {!gradeId && (
        <>
          {onBack && (
            <button type="button" className="grade-back" onClick={onBack}>
              ← Players
            </button>
          )}

          <header className="topic-header">
            <h1 className="topic-title">Pick what to practice</h1>
          </header>

          <div className="tile-grid" role="group" aria-label="Choose a grade">
            {gradePager.pageItems.map((g) => (
              <SelectTile
                key={g.id}
                label={g.label}
                sublabel={g.blurb}
                icon={g.badge}
                color={g.color}
                comingSoon={!g.enabled}
                onClick={() => {
                  setGradeId(g.id)
                  setGradeTopicId(null)
                }}
              />
            ))}
          </div>

          <PagerControls
            label="Grade page"
            page={gradePager.page}
            pageCount={gradePager.pageCount}
            onPrev={gradePager.prev}
            onNext={gradePager.next}
            onGoTo={gradePager.goTo}
          />
        </>
      )}

      {grade && (
        <div className="grade-detail" style={{ '--tile-accent': grade.color }}>
          <button type="button" className="grade-back" onClick={handleBack}>
            ← Back
          </button>

          <h1 className="grade-detail-page-title">Pick what to practice</h1>

          <div className="grade-detail-layout">
            <div className="grade-detail-main">
              <div className="grade-detail-heading">
                <span className="grade-detail-badge">{grade.badge}</span>
                <div>
                  <h2 className="grade-detail-title">{grade.label}</h2>
                  <p className="grade-detail-subtitle">{grade.blurb}</p>
                </div>
              </div>

              <Button variant="primary" size="lg" className="start-btn" disabled={!isValid} onClick={() => setSettingsOpen(true)}>
                Start game
              </Button>
              <p className="start-btn-hint">Next: set your time, questions & difficulty</p>
            </div>

            <div className="grade-detail-tasks">
              <div className="task-tile-list" role="group" aria-label="Choose a task">
                {taskPager.pageItems.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`task-tile ${gradeTopicId === t.id ? 'is-selected' : ''}`}
                    style={t.color ? { '--tile-accent': t.color } : undefined}
                    onClick={() => setGradeTopicId(t.id)}
                  >
                    <span className="task-tile-icon">{t.icon}</span>
                    <span className="task-tile-label">{t.label}</span>
                  </button>
                ))}
              </div>

              <PagerControls
                label="Task page"
                page={taskPager.page}
                pageCount={taskPager.pageCount}
                onPrev={taskPager.prev}
                onNext={taskPager.next}
                onGoTo={taskPager.goTo}
              />
            </div>
          </div>
        </div>
      )}

      <GameSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        gradeLabel={grade?.label ?? ''}
        taskLabel={taskLabel}
        timePerQuestion={timePerQuestion}
        onChangeTime={adjustTime}
        timeMin={TIME_MIN}
        timeMax={TIME_MAX}
        timeStep={TIME_STEP}
        numberOfQuestions={numberOfQuestions}
        onChangeNumberOfQuestions={adjustNumberOfQuestions}
        questionsMin={QUESTIONS_MIN}
        questionsMax={QUESTIONS_MAX}
        questionsStep={QUESTIONS_STEP}
        difficulty={difficulty}
        onChangeDifficulty={setDifficulty}
        onPlay={handlePlay}
        onChangeTask={() => setSettingsOpen(false)}
      />
    </ScreenShell>
  )
}
