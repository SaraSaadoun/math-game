import { describe, it, expect } from 'vitest'
import { CLOCK_BANK } from './clock'

// Grade 3 chapter 2 ("Time and Duration") adds time-before (not just
// time-after) and shorter units (seconds) to tier 3.
describe('CLOCK_BANK tier 3 — grade 3 chapter 2 coverage', () => {
  it('includes a time-before prompt', () => {
    expect(CLOCK_BANK['3'].some((q) => /did it start/i.test(q.prompt))).toBe(true)
  })

  it('includes a seconds prompt', () => {
    expect(CLOCK_BANK['3'].some((q) => /seconds/i.test(q.prompt))).toBe(true)
  })
})
