import { describe, it, expect } from 'vitest'
import { SUBTRACTION_BANK } from './subtraction'

// Grade 1 chapter 4 ("Subtraction") calls out subtraction-with-zero, the
// word "difference", and "subtraction stories" (word problems) as their own
// lessons — these pin down that tier 1 actually includes that coverage.
describe('SUBTRACTION_BANK tier 1 — grade 1 chapter 4 coverage', () => {
  it('includes a subtraction-with-zero prompt', () => {
    expect(SUBTRACTION_BANK['1'].some((q) => /-\s*0\b/.test(q.prompt))).toBe(true)
  })

  it('includes a "difference" prompt', () => {
    expect(SUBTRACTION_BANK['1'].some((q) => /difference/i.test(q.prompt))).toBe(true)
  })

  it('includes a subtraction-story (word problem) prompt', () => {
    expect(SUBTRACTION_BANK['1'].some((q) => /[A-Za-z]+\s+[A-Za-z]+\s+[A-Za-z]+/.test(q.prompt))).toBe(true)
  })
})

// Grade 2 chapter 3 ("Vertical Subtraction") adds 3-digit borrowing and the
// subtraction/addition fact-family relationship — tier 2 should cover both.
describe('SUBTRACTION_BANK tier 2 — grade 2 chapter 3 coverage', () => {
  it('includes a 3-digit subtraction', () => {
    expect(SUBTRACTION_BANK['2'].some((q) => /^\d{3} - \d{3}$/.test(q.prompt))).toBe(true)
  })

  it('includes a fact-family (subtraction/addition relation) prompt', () => {
    expect(SUBTRACTION_BANK['2'].some((q) => /addition|checks this|\+/.test(q.prompt))).toBe(true)
  })
})

// Grade 3 chapter 4 ("Addition and Subtraction") adds 4-digit numbers on
// top of tier 3's existing 3-digit differences.
describe('SUBTRACTION_BANK tier 3 — grade 3 chapter 4 coverage', () => {
  it('includes a 4-digit subtraction', () => {
    expect(SUBTRACTION_BANK['3'].some((q) => /\d{4} - \d{4}/.test(q.prompt))).toBe(true)
  })
})
