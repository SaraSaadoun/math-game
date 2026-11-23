import { ADDITION_BANK } from './addition'
import { SUBTRACTION_BANK } from './subtraction'
import { MULTIPLICATION_1_5_BANK } from './multiplication-1-5'
import { MULTIPLICATION_6_10_BANK } from './multiplication-6-10'
import { randInt } from '../generators/utils'

const BANKS = {
  addition: ADDITION_BANK,
  subtraction: SUBTRACTION_BANK,
  'multiplication-1-5': MULTIPLICATION_1_5_BANK,
  'multiplication-6-10': MULTIPLICATION_6_10_BANK,
}

/**
 * Picks a question for `topicId`/`difficulty` from its curated bank,
 * avoiding anything in `usedPrompts` (this game's already-shown questions
 * for that topic) until the whole tier has been seen, at which point it
 * starts cycling again — so a child replaying the same task doesn't see an
 * obvious immediate repeat, but the bank doesn't need to be infinite.
 */
export function pickQuestion(topicId, difficulty, usedPrompts = []) {
  const bank = BANKS[topicId]
  if (!bank) throw new Error(`No question bank registered for topic "${topicId}"`)
  const tier = bank[difficulty] ?? bank[1]

  const unseen = tier.filter((q) => !usedPrompts.includes(q.prompt))
  const pool = unseen.length > 0 ? unseen : tier
  return pool[randInt(0, pool.length - 1)]
}
