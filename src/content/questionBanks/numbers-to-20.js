import { q, blocks, numberLine } from './visuals'

// Numbers greater than 10 — Grade 1 ch7: "ten and some ones" (base-ten
// blocks), the number line, comparing (including numbers past 20), and a
// few sums in the teens.
export const NUMBERS_TO_20_BANK = {
  1: [
    q('17 = 1 ten and ? ones', [6, 7, 8, 17], 7, blocks(0, 1, 7)),
    q('14 = 1 ten and ? ones', [3, 4, 5, 14], 4, blocks(0, 1, 4)),
    q('19 = 1 ten and ? ones', [8, 9, 10, 19], 9, blocks(0, 1, 9)),
    q('16 = 1 ten and ? ones', [5, 6, 7, 16], 6, blocks(0, 1, 6)),
    q('12 = 1 ten and ? ones', [1, 2, 3, 12], 2, blocks(0, 1, 2)),
    q('What number is this?', [13, 31, 4, 12], 13, blocks(0, 1, 3)),
    q('What number is this?', [20, 2, 10, 22], 20, blocks(0, 2, 0)),
    q('What number is this?', [18, 81, 9, 17], 18, blocks(0, 1, 8)),
    q('What comes after 19?', [18, 20, 21, 9], 20, numberLine(17, 21, 20)),
    q('What comes after 11?', [10, 12, 13, 21], 12, numberLine(9, 13, 12)),
    q('What comes before 20?', [18, 19, 21, 10], 19, numberLine(17, 21, 19)),
    q('What comes before 15?', [13, 14, 16, 5], 14, numberLine(12, 16, 14)),
    q('What comes after 20?', [19, 21, 22, 10], 21, numberLine(18, 22, 21)),
    q('Which number is missing?', [12, 13, 14, 15], 13, numberLine(11, 15, 13)),
    q('Which is bigger: 23 or 18?', [23, 18, 20, 21], 23),
    q('Which is bigger: 16 or 25?', [16, 25, 20, 19], 25),
    q('Which is smaller: 22 or 29?', [22, 29, 25, 27], 22),
    q('Which is bigger: 15 or 12?', [15, 12, 13, 14], 15),
    q('13 + 5 = ?', [17, 18, 19, 16], 18),
    q('18 - 6 = ?', [11, 12, 13, 10], 12),
  ],
}
