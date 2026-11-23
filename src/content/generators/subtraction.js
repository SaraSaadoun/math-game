import { randInt, buildChoices } from './utils'

const RANGES = { 1: [1, 20], 2: [10, 60], 3: [20, 200] }

export function generateSubtraction(difficulty) {
  const [min, max] = RANGES[difficulty] ?? RANGES[1]
  const a = randInt(min, max)
  const b = randInt(min, a)
  const answer = a - b

  const choices = buildChoices(answer, (correct) => {
    const offset = randInt(-10, 10)
    const candidate = correct + offset
    return candidate < 0 ? correct + Math.abs(offset) + 1 : candidate
  })

  return { prompt: `${a} - ${b}`, choices, answer }
}
