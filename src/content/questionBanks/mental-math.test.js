import { describe, it, expect } from 'vitest'
import { MENTAL_MATH_BANK } from './mental-math'

// Grade 3 chapter 7 ("Mental Math") scales Grade 2's strategies up to
// bigger numbers and adds subtraction strategies.
describe('MENTAL_MATH_BANK tier 2 — grade 3 chapter 7 coverage', () => {
  it('includes a 3-digit mental-math prompt', () => {
    expect(MENTAL_MATH_BANK['2'].some((q) => /\d{3}/.test(q.prompt))).toBe(true)
  })

  it('includes a subtraction strategy prompt', () => {
    expect(MENTAL_MATH_BANK['2'].some((q) => /-/.test(q.prompt))).toBe(true)
  })
})
