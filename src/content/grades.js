// Grade definitions. Each gets a dedicated accent color so grade tiles read
// like a set of distinct trading cards rather than identical grey cards.
export const GRADES = [
  { id: 'g1', label: 'Grade 1', blurb: 'Counting & adding to 20', color: 'var(--char-2)', enabled: true },
  { id: 'g2', label: 'Grade 2', blurb: 'Adding, subtracting & times tables 1-5', color: 'var(--char-8)', enabled: true },
  { id: 'g3', label: 'Grade 3', blurb: 'Times tables up to 10', color: 'var(--char-5)', enabled: true },
  { id: 'g4', label: 'Grade 4', blurb: 'Bigger numbers & fractions', color: 'var(--char-1)', enabled: false },
  { id: 'g5', label: 'Grade 5', blurb: 'Fractions & tricky division', color: 'var(--char-6)', enabled: false },
  { id: 'g6', label: 'Grade 6', blurb: 'Fractions of bigger numbers', color: 'var(--char-3)', enabled: false },
]

export function getGrade(id) {
  return GRADES.find((g) => g.id === id)
}
