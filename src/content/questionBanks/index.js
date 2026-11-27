import { ADDITION_BANK } from './addition'
import { SUBTRACTION_BANK } from './subtraction'
import { MULTIPLICATION_1_5_BANK } from './multiplication-1-5'
import { MULTIPLICATION_6_10_BANK } from './multiplication-6-10'
import { NUMBERS_TO_10_BANK } from './numbers-to-10'
import { NUMBERS_TO_20_BANK } from './numbers-to-20'
import { NUMBERS_TO_1000_BANK } from './numbers-to-1000'
import { THREE_NUMBER_OPS_BANK } from './three-number-ops'
import { MENTAL_MATH_BANK } from './mental-math'
import { LENGTHS_BANK } from './lengths'
import { CAPACITY_BANK } from './capacity'
import { POSITION_BANK } from './position'
import { DATA_REPRESENTATION_BANK } from './data-representation'
import { CLOCK_BANK } from './clock'
import { MULTIPLICATION_BANK } from './multiplication'
import { NUMBERS_TO_10000_BANK } from './numbers-to-10000'
import { DIVISION_BANK } from './division'
import { randInt } from '../generators/utils'
import { questionKey } from './visuals'

export { questionKey }

export const BANKS = {
  addition: ADDITION_BANK,
  subtraction: SUBTRACTION_BANK,
  'multiplication-1-5': MULTIPLICATION_1_5_BANK,
  'multiplication-6-10': MULTIPLICATION_6_10_BANK,
  multiplication: MULTIPLICATION_BANK,
  division: DIVISION_BANK,
  'numbers-to-10': NUMBERS_TO_10_BANK,
  'numbers-to-20': NUMBERS_TO_20_BANK,
  'numbers-to-1000': NUMBERS_TO_1000_BANK,
  'numbers-to-10000': NUMBERS_TO_10000_BANK,
  'three-number-ops': THREE_NUMBER_OPS_BANK,
  'mental-math': MENTAL_MATH_BANK,
  lengths: LENGTHS_BANK,
  capacity: CAPACITY_BANK,
  position: POSITION_BANK,
  'data-representation': DATA_REPRESENTATION_BANK,
  clock: CLOCK_BANK,
}

/**
 * Picks a question for `topicId`/`difficulty` from its curated bank,
 * avoiding anything in `usedPrompts` (the `questionKey`s of this game's
 * already-shown questions for that topic) until the whole tier has been seen, at which point it
 * starts cycling again — so a child replaying the same task doesn't see an
 * obvious immediate repeat, but the bank doesn't need to be infinite.
 */
export function pickQuestion(topicId, difficulty, usedPrompts = []) {
  const bank = BANKS[topicId]
  if (!bank) throw new Error(`No question bank registered for topic "${topicId}"`)
  // A topic may not define every tier (e.g. a single-grade topic only has
  // tier 1): fall back to the nearest tier *below* the request, so asking
  // for tier 3 of a 1-2 bank serves tier 2 rather than dropping to tier 1.
  let tierKey = Math.max(1, Math.min(3, Number(difficulty) || 1))
  while (tierKey > 1 && !bank[tierKey]) tierKey--
  const tier = bank[tierKey]

  const unseen = tier.filter((q) => !usedPrompts.includes(questionKey(q)))
  const pool = unseen.length > 0 ? unseen : tier
  return { ...pool[randInt(0, pool.length - 1)], tier: tierKey }
}
