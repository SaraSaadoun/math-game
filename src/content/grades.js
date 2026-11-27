// Grade definitions. Enabled grades cycle through the three brand accent
// hues (violet -> pink -> orange) for their badge/tile accent; locked grades
// show a lock badge instead of a number and read "Coming soon".
export const GRADES = [
  { id: 'g1', label: 'Grade 1', blurb: 'Counting, adding & subtracting to 20', color: 'var(--brand-orange)', badge: '1', enabled: true },
  { id: 'g2', label: 'Grade 2', blurb: 'Numbers to 1000, adding & subtracting', color: 'var(--brand-pink)', badge: '2', enabled: true },
  { id: 'g3', label: 'Grade 3', blurb: 'Times tables, division & big numbers', color: 'var(--brand-violet)', badge: '3', enabled: true },
  { id: 'g4', label: 'Grade 4', blurb: 'Coming soon', color: 'var(--ink-soft)', badge: '🔒', enabled: false },
  { id: 'g5', label: 'Grade 5', blurb: 'Coming soon', color: 'var(--ink-soft)', badge: '🔒', enabled: false },
  { id: 'g6', label: 'Grade 6', blurb: 'Coming soon', color: 'var(--ink-soft)', badge: '🔒', enabled: false },
]

export function getGrade(id) {
  return GRADES.find((g) => g.id === id)
}
