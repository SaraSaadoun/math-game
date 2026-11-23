import { describe, it, expect } from 'vitest'
import { generateAddition } from './addition'

describe('generateAddition', () => {
  for (const difficulty of [1, 2, 3]) {
    it(`difficulty ${difficulty}: produces valid, correct questions`, () => {
      for (let i = 0; i < 50; i++) {
        const { prompt, choices, answer } = generateAddition(difficulty)

        expect(new Set(choices).size).toBe(4)
        expect(choices).toContain(answer)

        const [a, b] = prompt.split(' + ').map(Number)
        expect(a + b).toBe(answer)
      }
    })
  }
})
