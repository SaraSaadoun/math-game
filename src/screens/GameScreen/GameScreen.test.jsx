import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import { GameScreen } from './GameScreen'

const PLAYERS = [
  { id: 'p1', name: 'Alice', characterId: 'fox' },
  { id: 'p2', name: 'Bob', characterId: 'lion' },
]
const SELECTION = { mode: 'topic', topicId: 'addition', difficulty: 1 }

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

function getPrompt() {
  return screen.getByTestId('question-prompt').textContent
}

function correctAnswerButton() {
  const prompt = getPrompt()
  const [a, b] = prompt.split(' + ').map(Number)
  return screen.getByRole('button', { name: String(a + b) })
}

function wrongAnswerButton() {
  const prompt = getPrompt()
  const [a, b] = prompt.split(' + ').map(Number)
  const correct = a + b
  return screen.getAllByRole('button', { name: /^\d+$/ }).find((btn) => btn.textContent !== String(correct))
}

describe('GameScreen', () => {
  it('a correct tap scores the asking player and advances to the next player', () => {
    render(<GameScreen players={PLAYERS} selection={SELECTION} onFinished={vi.fn()} />)

    expect(screen.getByLabelText('Alice score')).toHaveTextContent('0')

    fireEvent.click(correctAnswerButton())
    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(screen.getByLabelText('Alice score')).toHaveTextContent('1')
    expect(screen.getByLabelText('Bob score')).toHaveTextContent('0')
    expect(screen.getByText(/Bob's turn/)).toBeInTheDocument()
  })

  it('a wrong tap advances the turn without scoring', () => {
    render(<GameScreen players={PLAYERS} selection={SELECTION} onFinished={vi.fn()} />)

    fireEvent.click(wrongAnswerButton())
    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(screen.getByLabelText('Alice score')).toHaveTextContent('0')
    expect(screen.getByLabelText('Bob score')).toHaveTextContent('0')
    expect(screen.getByText(/Bob's turn/)).toBeInTheDocument()
  })

  it('the progress readout counts up correctly', () => {
    render(<GameScreen players={PLAYERS} selection={SELECTION} onFinished={vi.fn()} />)

    expect(screen.getByTestId('progress-count')).toHaveTextContent(`1 / ${PLAYERS.length * 5}`)

    fireEvent.click(wrongAnswerButton())
    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(screen.getByTestId('progress-count')).toHaveTextContent(`2 / ${PLAYERS.length * 5}`)
  })
})
