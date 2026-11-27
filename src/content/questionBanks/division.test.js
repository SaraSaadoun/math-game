import { describe, it, expect } from 'vitest'
import { DIVISION_BANK } from './division'

// Grade 3 chapter 3 ("Division") introduces basic sharing/fact-family
// division; chapter 8 ("Division with Remainders") adds remainder-aware
// questions to the same tier-1 bank.
describe('DIVISION_BANK tier 1 — grade 3 chapter 3 coverage', () => {
  it('includes a basic division fact', () => {
    expect(DIVISION_BANK['1'].some((q) => /^\d+ ÷ \d+/.test(q.prompt))).toBe(true)
  })

  it('includes a sharing word problem', () => {
    expect(DIVISION_BANK['1'].some((q) => /shared equally/i.test(q.prompt))).toBe(true)
  })
})

describe('DIVISION_BANK tier 1 — grade 3 chapter 8 coverage', () => {
  it('includes a remainder prompt', () => {
    expect(DIVISION_BANK['1'].some((q) => /remainder/i.test(q.prompt))).toBe(true)
  })
})
