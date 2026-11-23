import { randInt, buildChoices } from './utils'

// Exact division only: pick a divisor and quotient, then multiply to get
// the dividend, so there's never a remainder. Ranges mirror multiplication.
export function generateDivision(difficulty) {
  let divisor
  let quotient
  if (difficulty === 3) {
    divisor = randInt(2, 9)
    quotient = randInt(11, 20)
  } else {
    const tableMax = difficulty === 2 ? 10 : 5
    divisor = randInt(1, tableMax)
    quotient = randInt(1, 10)
  }
  const dividend = divisor * quotient
  const answer = quotient

  const choices = buildChoices(answer, (correct) => correct + randInt(-10, 10) || correct + 1)

  return { prompt: `${dividend} / ${divisor}`, choices, answer }
}
