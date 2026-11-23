import { generateAddition } from './addition'
import { generateSubtraction } from './subtraction'
import { generateMultiplication } from './multiplication'
import { generateDivision } from './division'
import { generateFractions } from './fractions'

const GENERATORS = {
  addition: generateAddition,
  subtraction: generateSubtraction,
  multiplication: generateMultiplication,
  division: generateDivision,
  fractions: generateFractions,
}

export function generateQuestion(topicId, difficulty) {
  const generate = GENERATORS[topicId]
  if (!generate) throw new Error(`No generator registered for topic "${topicId}"`)
  return generate(difficulty)
}
