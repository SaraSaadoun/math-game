import { q, compare } from './visuals'

// Capacity — Grade 2 ch7: mL, dL and L, which container holds more, and
// adding amounts.

const SAME = '🟰 all the same'

export const CAPACITY_BANK = {
  1: [
    q('Which holds the most?', ['🥛 cup', '🍶 bottle', '🥄 spoon', SAME], '🍶 bottle', compare(['🥛', '200 mL'], ['🍶', '1 L'], ['🥄', '5 mL'])),
    q('Which holds the least?', ['🥛 cup', '🍶 bottle', '🥄 spoon', SAME], '🥄 spoon', compare(['🥛', '200 mL'], ['🍶', '1 L'], ['🥄', '5 mL'])),
    q('Which holds the most?', ['🪣 bucket', '🫖 teapot', '☕ mug', SAME], '🪣 bucket', compare(['🪣', '10 L'], ['🫖', '1 L'], ['☕', '300 mL'])),
    q('Which holds the most?', ['🫙 jar', '🍶 bottle', '🥛 glass', SAME], '🍶 bottle', compare(['🫙', '750 mL'], ['🍶', '1 L'], ['🥛', '250 mL'])),
    q('Which two hold the same?', ['🥤 and 🧃', '🥫 and 🥤', '🥫 and 🧃', 'none'], '🥤 and 🧃', compare(['🥫', '300 mL'], ['🥤', '2 dL'], ['🧃', '200 mL'])),
    q('1 L = ? mL', [10, 100, 1000, 10000], 1000),
    q('1 L = ? dL', [1, 10, 100, 1000], 10),
    q('1 dL = ? mL', [10, 100, 1000, 1], 100),
    q('5 dL = ? mL', [50, 500, 5000, 5], 500),
    q('10 dL = ? L', [1, 10, 100, 0], 1),
    q('2000 mL = ? L', [1, 2, 20, 200], 2),
    q('3 L = ? dL', [3, 30, 300, 13], 30),
    q('How much in all, in mL?', [2500, 2050, 500, 2000], 2500, compare(['🫗', '2 L'], ['🫗', '500 mL'])),
    q('How much in all, in L?', [3, 4, 5, 2], 4, compare(['🍶', '1 L'], ['🪣', '3 L'])),
    q('How much in all, in mL?', [500, 400, 600, 5000], 500, compare(['🥛', '200 mL'], ['🥛', '300 mL'])),
    q('🫖 1 L. Pour out 400 mL. How much is left?', ['600 mL', '1400 mL', '400 mL', '500 mL'], '600 mL'),
    q('How many 5 dL cups fill 1 L?', [2, 5, 10, 1], 2),
    q('About how much does a 🪣 bucket hold?', ['10 L', '10 mL', '1 mL', '5 mL'], '10 L'),
  ],
}
