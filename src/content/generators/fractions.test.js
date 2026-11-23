import { describe, it, expect } from 'vitest'
import { generateFractions } from './fractions'

function parsePrompt(prompt) {
  const match = prompt.match(/^(\d+)\/(\d+) of (\d+)$/)
  expect(match).not.toBeNull()
  const [, numerator, denominator, n] = match
  return { numerator: Number(numerator), denominator: Number(denominator), n: Number(n) }
}

describe('generateFractions', () => {
  it('difficulty 1: 1/2 of an even number <= 20', () => {
    for (let i = 0; i < 50; i++) {
      const { prompt, choices, answer } = generateFractions(1)
      const { numerator, denominator, n } = parsePrompt(prompt)

      expect(new Set(choices).size).toBe(4)
      expect(choices).toContain(answer)
      expect(numerator).toBe(1)
      expect(denominator).toBe(2)
      expect(n % 2).toBe(0)
      expect(n).toBeLessThanOrEqual(20)
      expect(answer).toBe((n * numerator) / denominator)
    }
  })

  it('difficulty 2: 1/3 or 1/4 of a suitable multiple <= 40', () => {
    for (let i = 0; i < 50; i++) {
      const { prompt, choices, answer } = generateFractions(2)
      const { numerator, denominator, n } = parsePrompt(prompt)

      expect(new Set(choices).size).toBe(4)
      expect(choices).toContain(answer)
      expect(numerator).toBe(1)
      expect([3, 4]).toContain(denominator)
      expect(n % denominator).toBe(0)
      expect(n).toBeLessThanOrEqual(40)
      expect(answer).toBe((n * numerator) / denominator)
    }
  })

  it('difficulty 3: fractions like 2/3, 3/4 of a suitable multiple <= 60', () => {
    for (let i = 0; i < 50; i++) {
      const { prompt, choices, answer } = generateFractions(3)
      const { numerator, denominator, n } = parsePrompt(prompt)

      expect(new Set(choices).size).toBe(4)
      expect(choices).toContain(answer)
      expect(numerator).toBeGreaterThan(1)
      expect(numerator).toBeLessThan(denominator)
      expect(n % denominator).toBe(0)
      expect(n).toBeLessThanOrEqual(60)
      expect(answer).toBe((n * numerator) / denominator)
    }
  })
})
