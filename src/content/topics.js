// Topic definitions. `grades` lists the grades a topic applies to, in
// increasing order of difficulty — a topic's difficulty for a given grade
// is just that grade's position in the list (capped at 3). This means
// adding a grade to a topic is the only change needed to extend it.
export const TOPICS = [
  {
    id: 'addition',
    label: 'Addition',
    icon: '➕',
    color: 'var(--grass)',
    grades: ['g1', 'g2', 'g3'],
  },
  {
    id: 'subtraction',
    label: 'Subtraction',
    icon: '➖',
    color: 'var(--coral)',
    grades: ['g1', 'g2', 'g3'],
  },
  {
    id: 'numbers-to-10',
    label: 'Numbers to 10',
    icon: '🔢',
    color: 'var(--sky)',
    grades: ['g1'],
  },
  {
    id: 'numbers-to-20',
    label: 'Numbers to 20',
    icon: '🔟',
    color: 'var(--char-5)',
    grades: ['g1'],
  },
  {
    id: 'numbers-to-1000',
    label: 'Numbers to 1000',
    icon: '💯',
    color: 'var(--char-6)',
    grades: ['g2'],
  },
  {
    id: 'three-number-ops',
    label: '3-Number Operations',
    icon: '🧮',
    color: 'var(--char-3)',
    grades: ['g1'],
  },
  {
    id: 'mental-math',
    label: 'Mental Math',
    icon: '🧠',
    color: 'var(--char-4)',
    grades: ['g2', 'g3'],
  },
  {
    id: 'lengths',
    label: 'Lengths',
    icon: '📏',
    color: 'var(--char-7)',
    grades: ['g1', 'g2', 'g3'],
  },
  {
    id: 'capacity',
    label: 'Capacity',
    icon: '🪣',
    color: 'var(--char-8)',
    grades: ['g2'],
  },
  {
    id: 'position',
    label: 'Position',
    icon: '📍',
    color: 'var(--char-2)',
    grades: ['g1'],
  },
  {
    id: 'data-representation',
    label: 'Graphs & Data',
    icon: '📊',
    color: 'var(--char-1)',
    grades: ['g1', 'g2', 'g3'],
  },
  {
    id: 'clock',
    label: 'Reading the Clock',
    icon: '🕐',
    color: 'var(--sun)',
    grades: ['g1', 'g2', 'g3'],
  },
  {
    id: 'multiplication-1-5',
    label: 'Times tables 1-5',
    icon: '✖️',
    color: 'var(--sun)',
    grades: ['g2', 'g3'],
  },
  {
    id: 'multiplication-6-10',
    label: 'Times tables 6-10',
    icon: '✖️',
    color: 'var(--char-6)',
    grades: ['g3'],
  },
  {
    id: 'multiplication',
    label: 'Multiplication',
    icon: '🔢',
    color: 'var(--char-3)',
    grades: ['g3'],
  },
  {
    id: 'numbers-to-10000',
    label: 'Numbers to 100,000',
    icon: '🏢',
    color: 'var(--char-5)',
    grades: ['g3'],
  },
  {
    id: 'division',
    label: 'Division',
    icon: '➗',
    color: 'var(--sky)',
    grades: ['g3', 'g4', 'g5', 'g6'],
  },
  {
    id: 'fractions',
    label: 'Fractions',
    icon: '🍕',
    color: 'var(--char-5)',
    grades: ['g4', 'g5', 'g6'],
  },
]

export function getTopic(id) {
  return TOPICS.find((t) => t.id === id)
}

export function topicsForGrade(gradeId) {
  return TOPICS.filter((t) => t.grades.includes(gradeId))
}

/** A topic's difficulty (1-3) for a given grade, or null if it doesn't apply. */
export function difficultyForGrade(topic, gradeId) {
  const index = topic.grades.indexOf(gradeId)
  if (index === -1) return null
  return Math.min(index + 1, 3)
}
