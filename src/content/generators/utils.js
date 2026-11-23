export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function shuffle(array) {
  const copy = [...array]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/**
 * Builds a 4-choice answer set: the correct value plus distractors produced
 * by `makeDistractor(correct)`, retried until they're unique and plausible.
 */
export function buildChoices(correct, makeDistractor, count = 4) {
  const values = new Set([correct])
  let attempts = 0
  while (values.size < count && attempts < 50) {
    const candidate = makeDistractor(correct)
    if (candidate !== correct && candidate >= 0) values.add(candidate)
    attempts++
  }
  return shuffle([...values])
}
