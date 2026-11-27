import { q, count, tenFrame, numberLine, groups } from './visuals'

// Numbers to 10 — Grade 1 ch1: counting, "what makes N" (ten-frames),
// comparing, before/after, and zero.
export const NUMBERS_TO_10_BANK = {
  1: [
    q('How many apples?', [3, 4, 5, 6], 4, count('🍎', 4)),
    q('How many fish?', [5, 6, 7, 8], 7, count('🐟', 7)),
    q('How many stars?', [2, 3, 4, 5], 3, count('⭐', 3)),
    q('How many balloons?', [4, 5, 6, 7], 5, count('🎈', 5)),
    q('How many ducks?', [6, 7, 8, 9], 8, count('🦆', 8)),
    q('How many cupcakes?', [8, 9, 10, 7], 10, count('🧁', 10)),
    q('How many bees?', [5, 6, 7, 9], 6, count('🐝', 6)),
    q('What makes 10? 6 + ? = 10', [2, 3, 4, 5], 4, tenFrame(6)),
    q('What makes 10? 7 + ? = 10', [1, 2, 3, 4], 3, tenFrame(7)),
    q('What makes 8? 5 + ? = 8', [2, 3, 4, 5], 3, tenFrame(5, 8)),
    q('What makes 7? 4 + ? = 7', [1, 2, 3, 4], 3, tenFrame(4, 7)),
    q('What makes 6? 2 + ? = 6', [2, 3, 4, 5], 4, tenFrame(2, 6)),
    q('What comes after 7?', [6, 8, 9, 5], 8, numberLine(5, 9, 8)),
    q('What comes after 4?', [3, 4, 5, 6], 5, numberLine(2, 6, 5)),
    q('What comes before 3?', [1, 2, 4, 5], 2, numberLine(1, 5, 2)),
    q('Which is bigger: 9 or 6?', [9, 6, 7, 8], 9),
    q('Which is bigger: 3 or 5?', [3, 5, 4, 2], 5),
    q('Which is smaller: 8 or 2?', [8, 2, 5, 6], 2),
    q('3 + 0 = ?', [0, 2, 3, 4], 3),
    q('5 - 5 = ?', [0, 1, 5, 10], 0, groups('🍪', 5, '-', 5)),
  ],
}
