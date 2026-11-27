import { describe, it, expect } from 'vitest'
import { LENGTHS_BANK } from './lengths'

// Grade 3 chapter 5 ("Length") adds kilometers on top of Grade 2's cm/m.
describe('LENGTHS_BANK tier 3 — grade 3 chapter 5 coverage', () => {
  it('includes a kilometer prompt', () => {
    expect(LENGTHS_BANK['3'].some((q) => /\bkm\b/i.test(q.prompt))).toBe(true)
  })
})
