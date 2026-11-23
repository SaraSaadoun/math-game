import { describe, it, expect } from 'vitest'
import { generateQuestion } from './index'

describe('generateQuestion', () => {
  it.each(['addition', 'subtraction', 'multiplication', 'division', 'fractions'])(
    'delegates to the %s generator and returns a well-formed question',
    (topicId) => {
      const question = generateQuestion(topicId, 1)
      expect(question).toHaveProperty('prompt')
      expect(question.choices).toHaveLength(4)
      expect(question.choices).toContain(question.answer)
    },
  )

  it('throws for an unknown topic id', () => {
    expect(() => generateQuestion('geometry', 1)).toThrow()
  })
})
