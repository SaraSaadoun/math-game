import { describe, it, expect } from 'vitest'
import { ADDITION_BANK } from './addition'

// Grade 1 chapter 3 ("Addition") calls out addition-with-zero and
// "addition stories" (word problems) as their own lessons — these pin down
// that tier 1 actually includes that coverage, not just plain number facts.
describe('ADDITION_BANK tier 1 — grade 1 chapter 3 coverage', () => {
  it('includes an addition-with-zero prompt', () => {
    expect(ADDITION_BANK['1'].some((q) => /\b0\s*\+|\+\s*0\b/.test(q.prompt))).toBe(true)
  })

  it('includes an addition-story (word problem) prompt', () => {
    expect(ADDITION_BANK['1'].some((q) => /[A-Za-z]+\s+[A-Za-z]+\s+[A-Za-z]+/.test(q.prompt))).toBe(true)
  })
})

// Grade 2 chapter 2 ("Vertical Addition") spans no-carry up through 3-digit
// multi-carry sums — tier 2 should cover both ends, not just the 2-digit
// middle it already had.
describe('ADDITION_BANK tier 2 — grade 2 chapter 2 coverage', () => {
  it('includes a 3-digit sum', () => {
    expect(ADDITION_BANK['2'].some((q) => /^\d{3} \+ \d{3}$/.test(q.prompt))).toBe(true)
  })
})

// Grade 3 chapter 4 ("Addition and Subtraction") adds 4-digit numbers on
// top of tier 3's existing 3-digit sums.
describe('ADDITION_BANK tier 3 — grade 3 chapter 4 coverage', () => {
  it('includes a 4-digit sum', () => {
    expect(ADDITION_BANK['3'].some((q) => /\d{4} \+ \d{4}/.test(q.prompt))).toBe(true)
  })
})
