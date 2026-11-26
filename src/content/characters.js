// A small, fixed roster of characters. Each pairs one math-symbol mascot
// illustration with a dedicated palette color (see theme.css --char-1..8)
// so every student's pick reads as a distinct, consistent "token"
// throughout the game.
import plusIcon from '../assets/characters/plus.svg'
import minusIcon from '../assets/characters/minus.svg'
import timesIcon from '../assets/characters/times.svg'
import divideIcon from '../assets/characters/divide.svg'
import equalsIcon from '../assets/characters/equals.svg'
import piIcon from '../assets/characters/pi.svg'

export const CHARACTERS = [
  { id: 'plus', icon: plusIcon, label: 'Plus', color: 'var(--char-1)' },
  { id: 'minus', icon: minusIcon, label: 'Minus', color: 'var(--char-2)' },
  { id: 'times', icon: timesIcon, label: 'Times', color: 'var(--char-3)' },
  { id: 'divide', icon: divideIcon, label: 'Divide', color: 'var(--char-4)' },
  { id: 'equals', icon: equalsIcon, label: 'Equals', color: 'var(--char-5)' },
  { id: 'pi', icon: piIcon, label: 'Pi', color: 'var(--char-6)' },
]

export function getCharacter(id) {
  return CHARACTERS.find((c) => c.id === id)
}
