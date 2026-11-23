import { randInt, buildChoices } from './utils'

const RANGES = { 1: [1, 10], 2: [5, 50], 3: [10, 200] }

export function generateAddition(difficulty) {
  const [min, max] = RANGES[difficulty] ?? RANGES[1]
  const a = randInt(min, max)
  const b = randInt(min, max)
  const answer = a + b

  const choices = buildChoices(answer, (correct) => correct + randInt(-10, 10) || correct + 1)

  return { prompt: `${a} + ${b}`, choices, answer }
}
