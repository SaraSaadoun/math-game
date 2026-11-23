import { describe, it, expect } from 'vitest'
import { generateDivision } from './division'

describe('generateDivision', () => {
  for (const difficulty of [1, 2, 3]) {
    it(`difficulty ${difficulty}: always divides exactly, no remainder`, () => {
      for (let i = 0; i < 50; i++) {
        const { prompt, choices, answer } = generateDivision(difficulty)

        expect(new Set(choices).size).toBe(4)
        expect(choices).toContain(answer)
        expect(Number.isInteger(answer)).toBe(true)

        const [dividend, divisor] = prompt.split(' / ').map(Number)
        expect(dividend % divisor).toBe(0)
        expect(dividend / divisor).toBe(answer)
      }
    })
  }

  it('difficulty 3 mirrors the multiplication d3 tiers (2-9 divisor, 11-20 quotient)', () => {
    for (let i = 0; i < 50; i++) {
      const { prompt, answer } = generateDivision(3)
      const [, divisor] = prompt.split(' / ').map(Number)
      expect(divisor).toBeGreaterThanOrEqual(2)
      expect(divisor).toBeLessThanOrEqual(9)
      expect(answer).toBeGreaterThanOrEqual(11)
      expect(answer).toBeLessThanOrEqual(20)
    }
  })
})
