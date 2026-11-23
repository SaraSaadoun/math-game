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

describe('topicsForGrade', () => {
  it('returns exactly the expected subset per grade', () => {
    const g1Ids = topicsForGrade('g1').map((t) => t.id)
    expect(g1Ids.sort()).toEqual(['addition', 'subtraction'])

    const g6Ids = topicsForGrade('g6').map((t) => t.id).sort()
    expect(g6Ids).toEqual(['division', 'fractions'])
  })
})
