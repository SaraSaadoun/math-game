import { randInt, buildChoices } from './utils'

export function generateMultiplication(difficulty) {
  let a
  let b
  if (difficulty === 3) {
    a = randInt(11, 20)
    b = randInt(2, 9)
  } else {
    const tableMax = difficulty === 2 ? 10 : 5
    a = randInt(1, tableMax)
    b = randInt(1, 10)
  }
  const answer = a * b

  const choices = buildChoices(answer, (correct) => correct + randInt(-10, 10) || correct + 1)

  return { prompt: `${a} x ${b}`, choices, answer }
}
