import { describe, it, expect } from 'vitest'
import { generateMultiplication } from './multiplication'

describe('generateMultiplication', () => {
  it('difficulty 1: tables 1-5', () => {
    for (let i = 0; i < 50; i++) {
      const { prompt, choices, answer } = generateMultiplication(1)
      expect(new Set(choices).size).toBe(4)
      expect(choices).toContain(answer)

      const [a, b] = prompt.split(' x ').map(Number)
      expect(a * b).toBe(answer)
      expect(a).toBeGreaterThanOrEqual(1)
      expect(a).toBeLessThanOrEqual(5)
      expect(b).toBeGreaterThanOrEqual(1)
      expect(b).toBeLessThanOrEqual(10)
    }
  })

  it('difficulty 2: tables 1-10', () => {
    for (let i = 0; i < 50; i++) {
      const { prompt, choices, answer } = generateMultiplication(2)
      expect(new Set(choices).size).toBe(4)
      expect(choices).toContain(answer)

      const [a, b] = prompt.split(' x ').map(Number)
      expect(a * b).toBe(answer)
      expect(a).toBeGreaterThanOrEqual(1)
      expect(a).toBeLessThanOrEqual(10)
      expect(b).toBeGreaterThanOrEqual(1)
      expect(b).toBeLessThanOrEqual(10)
    }
  })

  it('difficulty 3: 2-digit x 1-digit (11-20 x 2-9)', () => {
    for (let i = 0; i < 50; i++) {
      const { prompt, choices, answer } = generateMultiplication(3)
      expect(new Set(choices).size).toBe(4)
      expect(choices).toContain(answer)

      const [a, b] = prompt.split(' x ').map(Number)
      expect(a * b).toBe(answer)
      expect(a).toBeGreaterThanOrEqual(11)
      expect(a).toBeLessThanOrEqual(20)
      expect(b).toBeGreaterThanOrEqual(2)
      expect(b).toBeLessThanOrEqual(9)
    }
  })
})
