import { describe, it, expect, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ResultsScreen } from './ResultsScreen'

const PLAYERS = [
  { id: 'p1', name: 'Alice', characterId: 'fox', score: 5 },
  { id: 'p2', name: 'Bob', characterId: 'lion', score: 9 },
  { id: 'p3', name: 'Cleo', characterId: 'frog', score: 3 },
]

describe('ResultsScreen', () => {
  it('puts the highest score in the 1st-place podium slot', () => {
    render(<ResultsScreen players={PLAYERS} onPlayAgain={vi.fn()} />)

    const firstPlace = screen.getByTestId('podium-rank-1')
    expect(within(firstPlace).getByText('Bob')).toBeInTheDocument()
    expect(within(firstPlace).queryByText('Alice')).not.toBeInTheDocument()
    expect(within(firstPlace).queryByText('Cleo')).not.toBeInTheDocument()
  })

  it('puts tied players together on the shared top podium spot', () => {
    const tied = [
      { id: 'p1', name: 'Alice', characterId: 'fox', score: 7 },
      { id: 'p2', name: 'Bob', characterId: 'lion', score: 7 },
      { id: 'p3', name: 'Cleo', characterId: 'frog', score: 3 },
    ]
    render(<ResultsScreen players={tied} onPlayAgain={vi.fn()} />)

    const firstPlace = screen.getByTestId('podium-rank-1')
    expect(within(firstPlace).getByText('Alice')).toBeInTheDocument()
    expect(within(firstPlace).getByText('Bob')).toBeInTheDocument()
    expect(screen.queryByTestId('podium-rank-2')).not.toBeInTheDocument()
    const thirdPlace = screen.getByTestId('podium-rank-3')
    expect(within(thirdPlace).getByText('Cleo')).toBeInTheDocument()
  })

  it('tags every podium slot with its rank, ties sharing the same tag', () => {
    const tied = [
      { id: 'p1', name: 'Alice', characterId: 'fox', score: 7 },
      { id: 'p2', name: 'Bob', characterId: 'lion', score: 7 },
      { id: 'p3', name: 'Cleo', characterId: 'frog', score: 3 },
    ]
    render(<ResultsScreen players={tied} onPlayAgain={vi.fn()} />)

    const firstPlace = screen.getByTestId('podium-rank-1')
    expect(within(firstPlace).getAllByText(/1st/)).toHaveLength(2)
    const thirdPlace = screen.getByTestId('podium-rank-3')
    expect(within(thirdPlace).getByText(/3rd/)).toBeInTheDocument()
  })

  it('shows a solo congratulatory card instead of a podium for a single player', () => {
    render(<ResultsScreen players={[{ id: 'p1', name: 'Alice', characterId: 'fox', score: 4 }]} onPlayAgain={vi.fn()} />)

    expect(screen.queryByTestId('podium-rank-1')).not.toBeInTheDocument()
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('4 pts')).toBeInTheDocument()
  })

  it('calls onPlayAgain when "Play again" is clicked', async () => {
    const onPlayAgain = vi.fn()
    const user = userEvent.setup()
    render(<ResultsScreen players={PLAYERS} onPlayAgain={onPlayAgain} />)

    await user.click(screen.getByRole('button', { name: 'Play again' }))
    expect(onPlayAgain).toHaveBeenCalled()
  })
})
