// A small, fixed roster of characters. Each pairs one emoji with a
// dedicated palette color (see theme.css --char-1..8) so every student's
// pick reads as a distinct, consistent "token" throughout the game.
export const CHARACTERS = [
  { id: 'fox', emoji: '🦊', label: 'Fox', color: 'var(--char-1)' },
  { id: 'lion', emoji: '🦁', label: 'Lion', color: 'var(--char-2)' },
  { id: 'frog', emoji: '🐸', label: 'Frog', color: 'var(--char-3)' },
  { id: 'penguin', emoji: '🐧', label: 'Penguin', color: 'var(--char-4)' },
  { id: 'unicorn', emoji: '🦄', label: 'Unicorn', color: 'var(--char-5)' },
  { id: 'tiger', emoji: '🐯', label: 'Tiger', color: 'var(--char-6)' },
  { id: 'dragon', emoji: '🐲', label: 'Dragon', color: 'var(--char-7)' },
  { id: 'koala', emoji: '🐨', label: 'Koala', color: 'var(--char-8)' },
]

export function getCharacter(id) {
  return CHARACTERS.find((c) => c.id === id)
}
