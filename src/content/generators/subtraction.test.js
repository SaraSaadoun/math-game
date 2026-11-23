import { describe, it, expect } from 'vitest'
import { generateSubtraction } from './subtraction'

describe('generateSubtraction', () => {
  for (const difficulty of [1, 2, 3]) {
    it(`difficulty ${difficulty}: produces valid, correct, non-negative questions`, () => {
      for (let i = 0; i < 50; i++) {
        const { prompt, choices, answer } = generateSubtraction(difficulty)

        expect(new Set(choices).size).toBe(4)
        expect(choices).toContain(answer)
        expect(answer).toBeGreaterThanOrEqual(0)

        const [a, b] = prompt.split(' - ').map(Number)
        expect(a - b).toBe(answer)
        expect(a).toBeGreaterThanOrEqual(b)
      }
    })
  }
})
