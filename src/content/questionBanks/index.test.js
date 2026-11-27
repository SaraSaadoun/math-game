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

import { VISUAL_TYPES, formatTime, questionKey } from './visuals'
import { TOPICS } from '../topics'

const words = (prompt) => prompt.split(/\s+/).filter(Boolean).length

// The grade that plays each bank tier: a topic's grades list is in tier order.
function gradeForTier(topicId, tier) {
  const topic = TOPICS.find((t) => t.id === topicId)
  return topic?.grades[Number(tier) - 1]
}

describe('question pictures and wording', () => {
  for (const [topicId, bank] of Object.entries(BANKS)) {
    for (const [tier, questions] of Object.entries(bank)) {
      const grade = gradeForTier(topicId, tier)

      it(`${topicId} tier ${tier}: every visual is a known type and matches its answer`, () => {
        for (const q of questions) {
          if (!q.visual) continue
          const v = q.visual
          expect(VISUAL_TYPES).toContain(v.type)
          if (v.type === 'clock' && v.clocks.length === 1 && q.prompt === 'What time is it?') {
            expect(formatTime(v.clocks[0].h, v.clocks[0].m)).toBe(q.answer)
          }
          if (v.type === 'clock') {
            for (const c of v.clocks) {
              expect(c.h).toBeGreaterThanOrEqual(1)
              expect(c.h).toBeLessThanOrEqual(12)
              expect(c.m).toBeGreaterThanOrEqual(0)
              expect(c.m).toBeLessThan(60)
            }
          }
          if (v.type === 'count' && /^How many \w+\?$/.test(q.prompt)) expect(q.answer).toBe(v.n)
          if (v.type === 'groups' && /How many/.test(q.prompt)) {
            expect(q.answer).toBe(v.op === '+' ? v.a + v.b : v.a - v.b)
          }
          if (v.type === 'groups' && /^\d+ [+-] \d+$/.test(q.prompt)) {
            expect(q.prompt).toBe(`${v.a} ${v.op} ${v.b}`)
          }
          if (v.type === 'array' && /^\d+ x \d+$/.test(q.prompt)) {
            expect(q.answer).toBe(v.rows * v.cols)
          }
          if (v.type === 'tenframe') expect(q.answer).toBe(v.total - v.filled)
          if (v.type === 'row') expect(new Set(v.items).size).toBe(v.items.length)
        }
      })

      it(`${topicId} tier ${tier}: no question repeats`, () => {
        const keys = questions.map(questionKey)
        expect(new Set(keys).size).toBe(keys.length)
      })

      it(`${topicId} tier ${tier}: has at least 18 questions (curriculum plan bank size)`, () => {
        expect(questions.length).toBeGreaterThanOrEqual(18)
      })

      // A game, not a worksheet: pictures carry the detail, prompts stay short.
      const maxWords = grade === 'g1' ? 10 : 14
      it(`${topicId} tier ${tier}: prompts are at most ${maxWords} words`, () => {
        const long = questions.filter((q) => words(q.prompt) > maxWords).map((q) => q.prompt)
        expect(long).toEqual([])
      })
    }
  }
})

describe('visualFor', () => {
  it('redraws Grade 2+ sums as column sums, like the book', async () => {
    const { visualFor } = await import('./visuals')
    expect(visualFor({ prompt: '138 + 256' }, 'addition', 2)).toEqual({ type: 'vertical', a: 138, op: '+', b: 256 })
    expect(visualFor({ prompt: '34 x 6' }, 'multiplication', 1)).toEqual({ type: 'vertical', a: 34, op: 'x', b: 6 })
  })

  it('leaves Grade 1 facts and word problems as they are', async () => {
    const { visualFor } = await import('./visuals')
    expect(visualFor({ prompt: '10 + 3' }, 'addition', 1)).toBeNull()
    expect(visualFor({ prompt: 'Omar has 156 stickers. He gets 127 more. How many now?' }, 'addition', 2)).toBeNull()
  })
})
