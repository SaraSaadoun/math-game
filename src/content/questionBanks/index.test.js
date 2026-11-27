import { describe, it, expect } from 'vitest'
import { pickQuestion, BANKS } from './index'

describe('pickQuestion', () => {
  it('throws for an unregistered topic id', () => {
    expect(() => pickQuestion('geometry', 1)).toThrow()
  })

  for (const [topicId, bank] of Object.entries(BANKS)) {
    for (const tier of Object.keys(bank)) {
      it(`returns a well-formed question for ${topicId} tier ${tier}`, () => {
        const question = pickQuestion(topicId, Number(tier))
        expect(typeof question.prompt).toBe('string')
        expect(question.prompt.length).toBeGreaterThan(0)
        expect(question.choices).toHaveLength(4)
        expect(new Set(question.choices).size).toBe(4)
        expect(question.choices).toContain(question.answer)
      })
    }
  }
})

describe('every registered bank is well-formed', () => {
  for (const [topicId, bank] of Object.entries(BANKS)) {
    for (const [tier, questions] of Object.entries(bank)) {
      it(`${topicId} tier ${tier}: every question has a unique 4-choice set containing the answer exactly once`, () => {
        expect(questions.length).toBeGreaterThan(0)
        for (const q of questions) {
          expect(typeof q.prompt).toBe('string')
          expect(q.prompt.length).toBeGreaterThan(0)
          expect(q.choices).toHaveLength(4)
          expect(new Set(q.choices).size).toBe(4)
          expect(q.choices.filter((c) => c === q.answer)).toHaveLength(1)
        }
      })
    }
  }
})
