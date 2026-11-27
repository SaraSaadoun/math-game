import { describe, it, expect } from 'vitest'
import { DATA_REPRESENTATION_BANK } from './data-representation'

// Grade 3 chapter 6 ("Organizing Data") adds tally marks on top of
// Grade 1/2's pictograph/survey-number questions.
describe('DATA_REPRESENTATION_BANK tier 3 — grade 3 chapter 6 coverage', () => {
  it('includes a tally-marks prompt', () => {
    expect(DATA_REPRESENTATION_BANK['3'].some((q) => /tally/i.test(q.prompt))).toBe(true)
  })
})
