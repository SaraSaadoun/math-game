import { describe, it, expect } from 'vitest'
import { TOPICS, topicsForGrade, difficultyForGrade } from './topics'

describe('difficultyForGrade', () => {
  it('returns null for a grade the topic does not cover', () => {
    const addition = TOPICS.find((t) => t.id === 'addition')
    expect(difficultyForGrade(addition, 'g6')).toBeNull()
  })

  it('returns 1/2/3 in order for grades it does cover', () => {
    const addition = TOPICS.find((t) => t.id === 'addition')
    expect(difficultyForGrade(addition, 'g1')).toBe(1)
    expect(difficultyForGrade(addition, 'g2')).toBe(2)
    expect(difficultyForGrade(addition, 'g3')).toBe(3)
  })

  it('caps difficulty at 3 even for a topic spanning 4+ grades', () => {
    const fractions = TOPICS.find((t) => t.id === 'fractions')
    expect(fractions.grades.length).toBeGreaterThanOrEqual(1)
    const division = TOPICS.find((t) => t.id === 'division')
    expect(division.grades).toEqual(['g3', 'g4', 'g5', 'g6'])
    expect(difficultyForGrade(division, 'g3')).toBe(1)
    expect(difficultyForGrade(division, 'g4')).toBe(2)
    expect(difficultyForGrade(division, 'g5')).toBe(3)
    expect(difficultyForGrade(division, 'g6')).toBe(3)
  })
})

// New curriculum-aligned topics from plans/questions_bank/ — each pins down
// the topic's id/grades/difficulty before its bank is written.
describe('new topics', () => {
  it.each([
    ['numbers-to-10', ['g1']],
    ['numbers-to-20', ['g1']],
    ['numbers-to-1000', ['g2']],
    ['three-number-ops', ['g1']],
    ['mental-math', ['g2', 'g3']],
    ['lengths', ['g1', 'g2', 'g3']],
    ['capacity', ['g2']],
    ['position', ['g1']],
    ['data-representation', ['g1', 'g2', 'g3']],
    ['clock', ['g1', 'g2', 'g3']],
    ['multiplication', ['g3']],
    ['numbers-to-10000', ['g3']],
  ])('%s is registered for grades %j', (id, grades) => {
    const topic = TOPICS.find((t) => t.id === id)
    expect(topic).toBeDefined()
    expect(topic.grades).toEqual(grades)
    grades.forEach((g, i) => expect(difficultyForGrade(topic, g)).toBe(i + 1))
  })
})

describe('topicsForGrade', () => {
  // These are superset checks, not exact lists: as the curriculum-aligned
  // question banks are added (see plans/questions_bank/), more topics will
  // register themselves for g1/g6, and this test shouldn't need editing
  // every time one does.
  it('includes at least the core arithmetic topics per grade', () => {
    const g1Ids = topicsForGrade('g1').map((t) => t.id)
    expect(g1Ids).toEqual(expect.arrayContaining(['addition', 'subtraction']))

    const g6Ids = topicsForGrade('g6').map((t) => t.id)
    expect(g6Ids).toEqual(expect.arrayContaining(['division', 'fractions']))
  })
})
