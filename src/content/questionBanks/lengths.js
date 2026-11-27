import { q, compare, pictograph, ruler, route } from './visuals'

// Lengths. Tier 1 = Grade 1 ch5 (longer/shorter, measuring with
// paperclips and hand-spans), tier 2 = Grade 2 ch5 (cm and m, rulers,
// adding lengths), tier 3 = Grade 3 ch5 (km and m, routes).

const SAME = '🟰 all the same'
const clips = (...rows) => pictograph('Measured with 📎', rows.map(([label, n]) => [label, '📎', n]))
const spans = (...rows) => pictograph('Measured with ✋', rows.map(([label, n]) => [label, '✋', n]))

export const LENGTHS_BANK = {
  1: [
    q('Which is the longest?', ['🔑 key', '🚌 bus', '✏️ pencil', SAME], '🚌 bus', compare(['🔑', 'key'], ['🚌', 'bus'], ['✏️', 'pencil'])),
    q('Which is the shortest?', ['🚗 car', '🔑 key', '🚪 door', SAME], '🔑 key', compare(['🚗', 'car'], ['🔑', 'key'], ['🚪', 'door'])),
    q('Which is the tallest?', ['🦒 giraffe', '🐱 cat', '🐶 dog', SAME], '🦒 giraffe', compare(['🦒', 'giraffe'], ['🐱', 'cat'], ['🐶', 'dog'])),
    q('Which is the shortest?', ['🥄 spoon', '🧹 broom', '🛏️ bed', SAME], '🥄 spoon', compare(['🥄', 'spoon'], ['🧹', 'broom'], ['🛏️', 'bed'])),
    q('Which is the tallest?', ['🌳 tree', '🌷 flower', '🍄 mushroom', SAME], '🌳 tree', compare(['🌳', 'tree'], ['🌷', 'flower'], ['🍄', 'mushroom'])),
    q('Which is the longest?', ['🖍️ crayon', '🛹 skateboard', '🚂 train', SAME], '🚂 train', compare(['🖍️', 'crayon'], ['🛹', 'skateboard'], ['🚂', 'train'])),
    q('Which is the longest?', ['✏️ pencil', '🖍️ crayon', '🔑 key', SAME], '✏️ pencil', clips(['✏️ pencil', 5], ['🖍️ crayon', 3], ['🔑 key', 2])),
    q('Which is the shortest?', ['🐍 snake', '🐛 worm', '🦎 lizard', SAME], '🐛 worm', clips(['🐍 snake', 8], ['🐛 worm', 3], ['🦎 lizard', 5])),
    q('Which is the longest?', ['🧣 scarf', '🎀 ribbon', '🧵 thread', SAME], '🎀 ribbon', clips(['🧣 scarf', 4], ['🎀 ribbon', 9], ['🧵 thread', 6])),
    q('How many 📎 long is the pencil?', [5, 6, 7, 8], 6, clips(['✏️ pencil', 6])),
    q('How many 📎 long is the spoon?', [3, 4, 5, 6], 4, clips(['🥄 spoon', 4])),
    q('How many 📎 long is the brush?', [6, 7, 8, 9], 7, clips(['🖌️ brush', 7])),
    q('Which two are the same length?', ['🔑 and 🧷', '🔑 and ✏️', '✏️ and 🧷', 'none'], '🔑 and 🧷', clips(['🔑 key', 3], ['✏️ pencil', 5], ['🧷 pin', 3])),
    q('How much longer is the snake than the worm?', [4, 5, 6, 11], 5, clips(['🐍 snake', 8], ['🐛 worm', 3])),
    q('Which is the longest?', ['🪢 rope', '🎀 ribbon', '🧣 scarf', SAME], '🎀 ribbon', spans(['🪢 rope', 6], ['🎀 ribbon', 9], ['🧣 scarf', 4])),
    q('How many ✋ long is the bed?', [7, 8, 9, 10], 8, spans(['🛏️ bed', 8])),
    q('Which is the shortest?', ['🚪 door', '🪟 window', '🖼️ picture', SAME], '🖼️ picture', spans(['🚪 door', 7], ['🪟 window', 5], ['🖼️ picture', 3])),
    q('Which two are the same length?', ['📏 and 🪥', '📏 and 🥢', '🪥 and 🥢', 'none'], '📏 and 🥢', spans(['📏 ruler', 2], ['🪥 brush', 1], ['🥢 sticks', 2])),
  ],
  2: [
    q('How long is the pencil?', ['7 cm', '8 cm', '9 cm', '10 cm'], '8 cm', ruler('✏️', 8)),
    q('How long is the crayon?', ['4 cm', '5 cm', '6 cm', '7 cm'], '5 cm', ruler('🖍️', 5)),
    q('How long is the key?', ['5 cm', '6 cm', '7 cm', '12 cm'], '6 cm', ruler('🔑', 6)),
    q('How long is the brush?', ['10 cm', '11 cm', '12 cm', '9 cm'], '11 cm', ruler('🖌️', 11)),
    q('100 cm = ? m', [1, 10, 100, 2], 1),
    q('3 m = ? cm', [30, 300, 3000, 130], 300),
    q('200 cm = ? m', [1, 2, 20, 200], 2),
    q('4 m = ? cm', [40, 400, 4000, 140], 400),
    q('500 cm = ? m', [5, 50, 500, 15], 5),
    q('Which rope is the longest?', ['3 m', '150 cm', '2 m', SAME], '3 m', compare(['🪢', '3 m'], ['🪢', '150 cm'], ['🪢', '2 m'])),
    q('Which is the shortest?', ['90 cm', '1 m', '2 m', SAME], '90 cm', compare(['🧣', '90 cm'], ['🎀', '1 m'], ['🪢', '2 m'])),
    q('Put them end to end. How long in all?', ['100 cm', '110 cm', '120 cm', '130 cm'], '120 cm', compare(['🟫', '80 cm'], ['🟫', '40 cm'])),
    q('Put them end to end. How long in all?', ['260 cm', '280 cm', '180 cm', '100 cm'], '280 cm', compare(['🪢', '2 m'], ['🪢', '80 cm'])),
    q('Put them end to end. How long in all?', ['16 cm', '8 cm', '18 cm', '14 cm'], '16 cm', compare(['✏️', '12 cm'], ['🧽', '4 cm'])),
    q('How much longer is 🟥 than 🟦?', ['7 cm', '8 cm', '13 cm', '83 cm'], '7 cm', compare(['🟥', '45 cm'], ['🟦', '38 cm'])),
    q('How tall is a 🚪 door?', ['2 m', '2 cm', '20 m', '200 m'], '2 m'),
    q('How long is a ✏️ pencil?', ['15 cm', '15 m', '150 m', '1 cm'], '15 cm'),
    q('1 m = ? cm', [10, 100, 1000, 1], 100),
  ],
  3: [
    q('1 km = ? m', [10, 100, 1000, 10000], 1000),
    q('3 km = ? m', [300, 3000, 30000, 30], 3000),
    q('5 km = ? m', [500, 5000, 50000, 50], 5000),
    q('6 km = ? m', [600, 6000, 60000, 60], 6000),
    q('4000 m = ? km', [4, 40, 400, 4000], 4),
    q('2500 m = ?', ['2 km 500 m', '25 km', '2 km 50 m', '250 km'], '2 km 500 m'),
    q('1 km 200 m = ? m', [1200, 1020, 12000, 1002], 1200),
    q('1000 m − 300 m = ?', ['700 m', '1300 m', '300 m', '70 m'], '700 m'),
    q('Which road is the longest?', ['2 km', '1800 m', '1500 m', SAME], '2 km', compare(['🛣️', '2 km'], ['🛣️', '1800 m'], ['🛣️', '1500 m'])),
    q('Which route is the shortest?', ['A', 'B', 'C', SAME], 'A', compare(['🚶', 'A: 900 m'], ['🚴', 'B: 1 km'], ['🛴', 'C: 1200 m'])),
    q('Which is longer: 4 km or 4000 m?', ['4 km', '4000 m', 'the same', '400 m'], 'the same'),
    q('How far from 🏠 to 🏫?', ['1 km', '200 m', '10 km', '1 km 100 m'], '1 km', route(['🏠', '🏪', '🏫'], ['400 m', '600 m'])),
    q('How far from 🏠 to 🏫?', ['1 km 500 m', '1 km 50 m', '15 km', '600 m'], '1 km 500 m', route(['🏠', '🏞️', '🏫'], ['1 km', '500 m'])),
    q('How far from 🏠 to 🏥?', ['5 km', '6 km', '7 km', '3 km'], '7 km', route(['🏠', '⛽', '🏥'], ['5 km', '2 km'])),
    q('🚆 5 km, then 3 km more. How far in all?', ['7 km', '8 km', '15 km', '2 km'], '8 km'),
    q('Sara walks 750 m there and 750 m back. How far?', ['1 km 500 m', '1 km 50 m', '15 km', '750 m'], '1 km 500 m'),
    q('🏃 A lap is 400 m. 5 laps = ?', ['2 km', '4 km', '1 km 400 m', '500 m'], '2 km'),
    q('How far is a car trip to the next city?', ['50 km', '50 cm', '50 m', '5 cm'], '50 km'),
  ],
}
