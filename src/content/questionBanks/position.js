import { q, row } from './visuals'

// Position — Grade 1 ch2: 1st/2nd/3rd..., left/right, before/after/between.
// Answers are the pictures themselves, so a child who can't read the
// animal's name yet can still play.

const PETS = row('🐶', '🐱', '🐭', '🐰', '🐸')
const WILD = row('🐢', '🐇', '🦊', '🐻')
const FRUIT = row('🍎', '🍌', '🍇', '🍊')
const DOTS = row('🔵', '🟢', '🟡', '🔴')
const CARS = row('🚗', '🚕', '🚌', '🚓', '🚑')
const SKY = row('⭐', '🌙', '☀️', '🌈')
const CHICKS = row('🐥', '🐣', '🐤', '🦆')
const SQUARES = row('🟥', '🟧', '🟨', '🟩', '🟦')
const FOOD = row('🍕', '🍔', '🌮', '🍟')
const ZOO = row('🦁', '🐯', '🐵', '🐼', '🐨')

export const POSITION_BANK = {
  1: [
    q('Who is 3rd from the left?', ['🐶', '🐱', '🐭', '🐰'], '🐭', PETS),
    q('Who is 1st from the left?', ['🐶', '🐱', '🐭', '🐸'], '🐶', PETS),
    q('Who is 2nd from the right?', ['🐱', '🐭', '🐰', '🐸'], '🐰', PETS),
    q('Who is last?', ['🐢', '🐇', '🦊', '🐻'], '🐻', WILD),
    q('Who is 1st?', ['🐢', '🐇', '🦊', '🐻'], '🐢', WILD),
    q('What is right before 🍇?', ['🍎', '🍌', '🍇', '🍊'], '🍌', FRUIT),
    q('What is right after 🍌?', ['🍎', '🍌', '🍇', '🍊'], '🍇', FRUIT),
    q('What is between 🟢 and 🔴?', ['🔵', '🟢', '🟡', '🔴'], '🟡', DOTS),
    q('What is between 🔵 and 🟡?', ['🔵', '🟢', '🟡', '🔴'], '🟢', DOTS),
    q('Where is the 🚌? Count from the left.', ['1st', '2nd', '3rd', '4th'], '3rd', CARS),
    q('Where is the 🚑? Count from the left.', ['2nd', '3rd', '4th', '5th'], '5th', CARS),
    q('Which is last?', ['⭐', '🌙', '☀️', '🌈'], '🌈', SKY),
    q('Which is 2nd?', ['⭐', '🌙', '☀️', '🌈'], '🌙', SKY),
    q('Who is 3rd from the left?', ['🐥', '🐣', '🐤', '🦆'], '🐤', CHICKS),
    q('Which is 4th from the left?', ['🟧', '🟨', '🟩', '🟦'], '🟩', SQUARES),
    q('Which is 4th from the right?', ['🟥', '🟧', '🟨', '🟩'], '🟧', SQUARES),
    q('What is right before 🌮?', ['🍕', '🍔', '🌮', '🍟'], '🍔', FOOD),
    q('Where is the 🐼? Count from the left.', ['2nd', '3rd', '4th', '5th'], '4th', ZOO),
    q('Who is right after 🐯?', ['🦁', '🐯', '🐵', '🐼'], '🐵', ZOO),
  ],
}
