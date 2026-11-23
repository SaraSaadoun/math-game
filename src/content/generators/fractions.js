import { randInt, buildChoices } from './utils'

const D3_FRACTIONS = [
  [2, 3],
  [3, 4],
  [3, 5],
  [4, 5],
]

export function generateFractions(difficulty) {
  let numerator
  let denominator
  if (difficulty === 3) {
    ;[numerator, denominator] = D3_FRACTIONS[randInt(0, D3_FRACTIONS.length - 1)]
  } else if (difficulty === 2) {
    numerator = 1
    denominator = randInt(0, 1) === 0 ? 3 : 4
  } else {
    numerator = 1
    denominator = 2
  }

  const cap = difficulty === 3 ? 60 : difficulty === 2 ? 40 : 20
  const n = randInt(1, Math.floor(cap / denominator)) * denominator
  const answer = (n * numerator) / denominator

  const choices = buildChoices(answer, (correct) => correct + randInt(-5, 5) || correct + 1)

  return { prompt: `${numerator}/${denominator} of ${n}`, choices, answer }
}
