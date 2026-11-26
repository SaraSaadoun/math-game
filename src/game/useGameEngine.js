import { useCallback, useEffect, useReducer, useRef } from 'react'
import { randInt } from '../content/generators/utils'
import { pickQuestion } from '../content/questionBanks'
import { getTopic, topicsForGrade, difficultyForGrade } from '../content/topics'

const FEEDBACK_DELAY_MS = 900
const TICK_MS = 1000
export const DEFAULT_TIME_PER_QUESTION = 30
export const DEFAULT_NUMBER_OF_QUESTIONS = 5
export const DEFAULT_DIFFICULTY = 2

function resolveTopicAndDifficulty(selection) {
  if (selection.mode === 'topic') {
    return { topicId: selection.topicId, difficulty: selection.difficulty }
  }
  if (selection.topicId === 'mixed') {
    const topics = topicsForGrade(selection.gradeId)
    const topic = topics[randInt(0, topics.length - 1)]
    return { topicId: topic.id, difficulty: selection.difficulty ?? difficultyForGrade(topic, selection.gradeId) }
  }
  const topic = getTopic(selection.topicId)
  return { topicId: selection.topicId, difficulty: selection.difficulty ?? difficultyForGrade(topic, selection.gradeId) }
}

function drawQuestion(selection, usedPrompts) {
  const { topicId, difficulty } = resolveTopicAndDifficulty(selection)
  const used = usedPrompts[topicId] ?? []
  return { ...pickQuestion(topicId, difficulty, used), topicId, difficulty }
}

function makeInitialState(players, selection) {
  return {
    players: players.map((p) => ({ ...p, score: 0 })),
    turnIndex: 0,
    questionsAnswered: 0,
    totalQuestions: players.length * (selection.numberOfQuestions ?? DEFAULT_NUMBER_OF_QUESTIONS),
    currentQuestion: drawQuestion(selection, {}),
    usedPrompts: {},
    phase: 'asking',
    selectedChoice: null,
    timeLeft: selection.timePerQuestion ?? DEFAULT_TIME_PER_QUESTION,
  }
}

function reducer(state, action) {
  switch (action.type) {
    case 'submit': {
      if (state.phase !== 'asking') return state
      const isCorrect = action.choice === state.currentQuestion.answer
      const players = state.players.map((p, i) =>
        i === state.turnIndex ? { ...p, score: p.score + (isCorrect ? 1 : 0) } : p,
      )
      return { ...state, players, phase: isCorrect ? 'correct' : 'wrong', selectedChoice: action.choice }
    }
    case 'tick': {
      if (state.phase !== 'asking') return state
      if (state.timeLeft <= 1) return { ...state, timeLeft: 0, phase: 'wrong' }
      return { ...state, timeLeft: state.timeLeft - 1 }
    }
    case 'advance': {
      if (state.phase !== 'correct' && state.phase !== 'wrong') return state
      const prevTopic = state.currentQuestion.topicId
      const usedPrompts = {
        ...state.usedPrompts,
        [prevTopic]: [...(state.usedPrompts[prevTopic] ?? []), state.currentQuestion.prompt],
      }
      const questionsAnswered = state.questionsAnswered + 1
      if (questionsAnswered >= state.totalQuestions) {
        return { ...state, questionsAnswered, usedPrompts, phase: 'finished' }
      }
      return {
        ...state,
        questionsAnswered,
        usedPrompts,
        turnIndex: (state.turnIndex + 1) % state.players.length,
        currentQuestion: drawQuestion(action.selection, usedPrompts),
        phase: 'asking',
        selectedChoice: null,
        timeLeft: action.selection.timePerQuestion ?? DEFAULT_TIME_PER_QUESTION,
      }
    }
    default:
      return state
  }
}

/**
 * Owns the full turn-based game loop: player rotation, scoring, question
 * draws (from the curated question banks, resolved from `selection` each
 * turn), a per-question countdown, and the finished condition.
 * `players`/`selection` are read once, at mount, via useReducer's lazy init.
 */
export function useGameEngine(players, selection) {
  const [state, dispatch] = useReducer(reducer, undefined, () => makeInitialState(players, selection))
  const timeoutRef = useRef(null)

  const submitAnswer = useCallback((choice) => {
    dispatch({ type: 'submit', choice })
  }, [])

  useEffect(() => {
    if (state.phase === 'correct' || state.phase === 'wrong') {
      timeoutRef.current = setTimeout(() => {
        dispatch({ type: 'advance', selection })
      }, FEEDBACK_DELAY_MS)
      return () => clearTimeout(timeoutRef.current)
    }
  }, [state.phase, selection])

  useEffect(() => {
    if (state.phase !== 'asking') return
    const interval = setInterval(() => dispatch({ type: 'tick' }), TICK_MS)
    return () => clearInterval(interval)
  }, [state.phase, state.questionsAnswered])

  return {
    players: state.players,
    currentPlayer: state.players[state.turnIndex],
    currentQuestion: state.currentQuestion,
    phase: state.phase,
    selectedChoice: state.selectedChoice,
    questionNumber: state.questionsAnswered + 1,
    totalQuestions: state.totalQuestions,
    timeLeft: state.timeLeft,
    timePerQuestion: selection.timePerQuestion ?? DEFAULT_TIME_PER_QUESTION,
    submitAnswer,
  }
}
