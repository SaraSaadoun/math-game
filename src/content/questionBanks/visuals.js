// Builders for the optional `visual` a question can carry. The game renders
// it above the prompt (see components/QuestionVisual.jsx), so a prompt can
// stay a few words ("What time is it?") and the picture does the rest.
//
// Every builder returns plain data — no JSX — so banks stay data files and
// the bank tests can check a visual against its answer.

/** A bank question: prompt, 4 choices, the answer, and an optional visual. */
export function q(prompt, choices, answer, visual) {
  return visual ? { prompt, choices, answer, visual } : { prompt, choices, answer }
}

/** "4:05" style time string, the format clock answers use. */
export function formatTime(h, m = 0) {
  return `${h}:${String(m).padStart(2, '0')}`
}

/** One analog clock face. */
export const clock = (h, m = 0) => ({ type: 'clock', clocks: [{ h, m }] })

/** Several labelled clock faces in a row, e.g. a start and an end time. */
export const clocks = (...faces) => ({ type: 'clock', clocks: faces.map(([h, m, label]) => ({ h, m, label })) })

/** `n` copies of an emoji to count, `perRow` to a row. */
export const count = (emoji, n, perRow = 5) => ({ type: 'count', emoji, n, perRow })

/** Two groups joined (`+`), or one group with some crossed out (`-`). */
export const groups = (emoji, a, op, b) => ({ type: 'groups', emoji, a, op, b })

/** A ten-frame (or a shorter frame of `total` cells) with `filled` dots. */
export const tenFrame = (filled, total = 10) => ({ type: 'tenframe', filled, total })

/** A row of pictures read left to right, for position questions. */
export const row = (...items) => ({ type: 'row', items })

/** Numbers `from`..`to` on a line, with `mark` shown as "?". */
export const numberLine = (from, to, mark) => ({ type: 'numberline', from, to, mark })

/** Base-ten blocks: hundreds flats, tens rods and ones cubes. */
export const blocks = (hundreds, tens, ones) => ({ type: 'blocks', hundreds, tens, ones })

/**
 * A pictograph: one row per [label, icon, count]. Also used for
 * non-standard measuring (a row of 📎 per object). `note` says what one
 * icon stands for ("⭐ = 2 books").
 */
export const pictograph = (title, rows, note) => ({
  type: 'pictograph',
  title,
  rows: rows.map(([label, icon, n]) => ({ label, icon, n })),
  ...(note ? { note } : {}),
})

/** A horizontal bar graph: one bar per [label, value]. */
export const bars = (title, rows) => ({ type: 'bars', title, rows: rows.map(([label, value]) => ({ label, value })) })

/** Tally marks: one row per [label, count]. */
export const tally = (title, rows) => ({ type: 'tally', title, rows: rows.map(([label, n]) => ({ label, n })) })

/** Picture cards side by side: [icon, caption] each. */
export const compare = (...items) => ({ type: 'compare', items: items.map(([icon, label]) => ({ icon, label })) })

/** An object lying along a centimeter ruler, starting at 0. */
export const ruler = (icon, cm) => ({ type: 'ruler', icon, cm })

/** A route: stops (icons) joined by labelled legs. */
export const route = (stops, legs) => ({ type: 'route', stops, legs })

/** `rows` x `cols` grid of an emoji — a times-table array. */
export const array = (emoji, rows, cols) => ({ type: 'array', emoji, rows, cols })

/** `total` items to share out between the given people. */
export const share = (emoji, total, people) => ({ type: 'share', emoji, total, people })

/** Stacked column sum, the way the book writes vertical +, - and x. */
export const vertical = (a, op, b) => ({ type: 'vertical', a, op, b })

export const VISUAL_TYPES = [
  'clock',
  'count',
  'groups',
  'tenframe',
  'row',
  'numberline',
  'blocks',
  'pictograph',
  'bars',
  'tally',
  'compare',
  'ruler',
  'route',
  'array',
  'share',
  'vertical',
]

/**
 * A question's identity for no-repeat tracking. Several questions share a
 * prompt and differ only by picture ("What time is it?" over different
 * clocks), so the prompt alone isn't enough.
 */
export function questionKey(question) {
  return question.visual ? `${question.prompt}|${JSON.stringify(question.visual)}` : question.prompt
}

const COLUMN_TOPICS = { addition: 2, subtraction: 2, multiplication: 1 }

/**
 * The picture to show for a question: its own `visual`, or — for the
 * book's "vertical" chapters (Grade 2+ addition/subtraction, Grade 3
 * multiplication) — the plain sum redrawn as a stacked column sum.
 */
export function visualFor(question, topicId, tier) {
  if (question.visual) return question.visual
  const minTier = COLUMN_TOPICS[topicId]
  if (!minTier || tier < minTier) return null
  const m = question.prompt.match(/^(\d+) ([+\-x]) (\d+)(?: = \?)?$/)
  if (!m || Math.max(Number(m[1]), Number(m[3])) < 10) return null
  return vertical(Number(m[1]), m[2], Number(m[3]))
}

/** A short text version of the picture, for screen readers. */
export function describeVisual(visual) {
  switch (visual.type) {
    case 'clock':
      return visual.clocks.map((c) => `${c.label ? `${c.label}: ` : ''}a clock showing ${formatTime(c.h, c.m)}`).join(', ')
    case 'count':
      return `${visual.n} ${visual.emoji}`
    case 'groups':
      return visual.op === '-'
        ? `${visual.a} ${visual.emoji}, ${visual.b} crossed out`
        : `${visual.a} ${visual.emoji} and ${visual.b} ${visual.emoji}`
    case 'tenframe':
      return `a frame of ${visual.total} boxes, ${visual.filled} filled`
    case 'row':
      return `from left to right: ${visual.items.join(' ')}`
    case 'numberline':
      return `number line from ${visual.from} to ${visual.to} with one number missing`
    case 'blocks':
      return `${visual.hundreds} hundreds, ${visual.tens} tens and ${visual.ones} ones blocks`
    case 'pictograph':
      return `${visual.title ? `${visual.title}: ` : ''}${visual.rows.map((r) => `${r.label} ${r.n} ${r.icon}`).join(', ')}${visual.note ? `. ${visual.note}` : ''}`
    case 'bars':
    case 'tally':
      return `${visual.title ? `${visual.title}: ` : ''}${visual.rows.map((r) => `${r.label} ${r.value ?? r.n}`).join(', ')}`
    case 'compare':
      return visual.items.map((i) => `${i.icon} ${i.label ?? ''}`.trim()).join(', ')
    case 'ruler':
      return `${visual.icon} on a ruler, from 0 to ${visual.cm} cm`
    case 'route':
      return visual.stops.map((s, i) => (i === 0 ? s : `${visual.legs[i - 1]} to ${s}`)).join(', ')
    case 'array':
      return `${visual.rows} rows of ${visual.cols} ${visual.emoji}`
    case 'share':
      return `${visual.total} ${visual.emoji} to share between ${visual.people.length} people`
    case 'vertical':
      return `${visual.a} ${visual.op} ${visual.b}, written in columns`
    default:
      return ''
  }
}
