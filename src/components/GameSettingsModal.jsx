import { Modal } from './Modal'
import { Button } from './Button'
import './GameSettingsModal.css'

const DIFFICULTIES = [
  { value: 1, label: 'Easy' },
  { value: 2, label: 'Medium' },
  { value: 3, label: 'Hard' },
]

export function GameSettingsModal({
  open,
  onClose,
  gradeLabel,
  taskLabel,
  timePerQuestion,
  onChangeTime,
  timeMin,
  timeMax,
  timeStep,
  numberOfQuestions,
  onChangeNumberOfQuestions,
  questionsMin,
  questionsMax,
  questionsStep,
  difficulty,
  onChangeDifficulty,
  onPlay,
  onChangeTask,
}) {
  return (
    <Modal open={open} onClose={onClose} title="Set up your game">
      <div className="settings-modal">
        <div className="settings-modal-header">
          <span className="settings-modal-badge">
            {gradeLabel} · {taskLabel}
          </span>
          <h2 className="settings-modal-title">Set up your game</h2>
          <p className="settings-modal-subtitle">A few quick choices, then you're off.</p>
        </div>

        <div className="settings-modal-body">
          <div className="settings-row">
            <span className="settings-row-label">⏱ Time per question</span>
            <div className="settings-stepper">
              <button
                type="button"
                aria-label="Decrease time"
                onClick={() => onChangeTime(-timeStep)}
                disabled={timePerQuestion <= timeMin}
              >
                −
              </button>
              <span className="settings-stepper-value">{timePerQuestion}s</span>
              <button
                type="button"
                aria-label="Increase time"
                onClick={() => onChangeTime(timeStep)}
                disabled={timePerQuestion >= timeMax}
              >
                +
              </button>
            </div>
          </div>

          <div className="settings-row">
            <span className="settings-row-label">📝 Number of questions</span>
            <div className="settings-stepper">
              <button
                type="button"
                aria-label="Decrease number of questions"
                onClick={() => onChangeNumberOfQuestions(-questionsStep)}
                disabled={numberOfQuestions <= questionsMin}
              >
                −
              </button>
              <span className="settings-stepper-value">{numberOfQuestions}</span>
              <button
                type="button"
                aria-label="Increase number of questions"
                onClick={() => onChangeNumberOfQuestions(questionsStep)}
                disabled={numberOfQuestions >= questionsMax}
              >
                +
              </button>
            </div>
          </div>

          <div className="settings-row">
            <span className="settings-row-label">🎯 Difficulty</span>
          </div>
          <div className="difficulty-pills" role="group" aria-label="Difficulty">
            {DIFFICULTIES.map((d) => (
              <button
                key={d.value}
                type="button"
                className={difficulty === d.value ? 'is-selected' : ''}
                aria-pressed={difficulty === d.value}
                onClick={() => onChangeDifficulty(d.value)}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="settings-modal-footer">
          <Button variant="primary" size="lg" className="settings-modal-play" onClick={onPlay}>
            🚀 Let's play!
          </Button>
          <Button variant="ghost" onClick={onChangeTask}>
            ← Change task
          </Button>
        </div>
      </div>
    </Modal>
  )
}
