import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useGameEngine } from './useGameEngine'
import { topicsForGrade } from '../content/topics'

const PLAYERS = [
  { id: 'p1', name: 'Alice', characterId: 'fox' },
  { id: 'p2', name: 'Bob', characterId: 'lion' },
  { id: 'p3', name: 'Cleo', characterId: 'frog' },
]

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

function answerAndAdvance(result, choice) {
  act(() => {
    result.current.submitAnswer(choice)
  })
  act(() => {
    vi.advanceTimersByTime(5000)
  })
}

describe('useGameEngine', () => {
  it('rotates turnIndex in order and loops back to the first player', () => {
    const selection = { mode: 'topic', topicId: 'addition', difficulty: 1 }
    const { result } = renderHook(() => useGameEngine(PLAYERS, selection))

    const order = [result.current.currentPlayer.id]
    for (let i = 0; i < PLAYERS.length * 2; i++) {
      answerAndAdvance(result, null)
      if (result.current.phase === 'finished') break
      order.push(result.current.currentPlayer.id)
    }

    expect(order.slice(0, 4)).toEqual(['p1', 'p2', 'p3', 'p1'])
  })

  it('increments the score only for the player who was asked', () => {
    const selection = { mode: 'topic', topicId: 'addition', difficulty: 1 }
    const { result } = renderHook(() => useGameEngine(PLAYERS, selection))

    const correctAnswer = result.current.currentQuestion.answer
    answerAndAdvance(result, correctAnswer)

    expect(result.current.players.find((p) => p.id === 'p1').score).toBe(1)
    expect(result.current.players.find((p) => p.id === 'p2').score).toBe(0)
    expect(result.current.players.find((p) => p.id === 'p3').score).toBe(0)

    // Next turn (p2): answer wrong on purpose.
    const wrongChoice = result.current.currentQuestion.choices.find((c) => c !== result.current.currentQuestion.answer)
    answerAndAdvance(result, wrongChoice)

    expect(result.current.players.find((p) => p.id === 'p1').score).toBe(1)
    expect(result.current.players.find((p) => p.id === 'p2').score).toBe(0)
    expect(result.current.players.find((p) => p.id === 'p3').score).toBe(0)
  })

  it('a "mixed" grade selection only ever draws topics valid for that grade', () => {
    const selection = { mode: 'grade', gradeId: 'g1', topicId: 'mixed' }
    const validIds = topicsForGrade('g1').map((t) => t.id)
    const { result } = renderHook(() => useGameEngine(PLAYERS, selection))

    expect(validIds).toContain(result.current.currentQuestion.topicId)

    for (let i = 0; i < 10; i++) {
      answerAndAdvance(result, null)
      if (result.current.phase === 'finished') break
      expect(validIds).toContain(result.current.currentQuestion.topicId)
    }
  })

  it('reaches phase: "finished" after exactly players.length * 5 questions by default', () => {
    const selection = { mode: 'topic', topicId: 'addition', difficulty: 1 }
    const { result } = renderHook(() => useGameEngine(PLAYERS, selection))
    const total = PLAYERS.length * 5

    for (let i = 0; i < total - 1; i++) {
      answerAndAdvance(result, null)
      expect(result.current.phase).not.toBe('finished')
    }

    answerAndAdvance(result, null)
    expect(result.current.phase).toBe('finished')
  })

  it('honors an explicit numberOfQuestions per player instead of the default of 5', () => {
    const selection = { mode: 'topic', topicId: 'addition', difficulty: 1, numberOfQuestions: 2 }
    const { result } = renderHook(() => useGameEngine(PLAYERS, selection))
    const total = PLAYERS.length * 2

    for (let i = 0; i < total - 1; i++) {
      answerAndAdvance(result, null)
      expect(result.current.phase).not.toBe('finished')
    }

    answerAndAdvance(result, null)
    expect(result.current.phase).toBe('finished')
  })

  it('an explicit difficulty overrides the grade-derived difficulty, even for a "mixed" grade selection', () => {
    const selection = { mode: 'grade', gradeId: 'g1', topicId: 'addition', difficulty: 3 }
    const { result } = renderHook(() => useGameEngine(PLAYERS, selection))

    expect(result.current.currentQuestion.difficulty).toBe(3)
  })

  it('tracks which choice the current player selected, for per-choice feedback styling', () => {
    const selection = { mode: 'topic', topicId: 'addition', difficulty: 1 }
    const { result } = renderHook(() => useGameEngine(PLAYERS, selection))

    const wrongChoice = result.current.currentQuestion.choices.find((c) => c !== result.current.currentQuestion.answer)
    act(() => {
      result.current.submitAnswer(wrongChoice)
    })

    expect(result.current.selectedChoice).toBe(wrongChoice)
  })
})
