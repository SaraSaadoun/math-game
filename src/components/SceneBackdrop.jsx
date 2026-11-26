import { Sparkle } from './Sparkle'
import './SceneBackdrop.css'

/**
 * Decorative backdrop shared by every screen: a soft glow low on the page
 * plus a scattered, colorful field of twinkling sparkles, sitting on top of
 * the body's own `--page-gradient` wash (see global.css). Purely decorative
 * — screens place their own content on top of it, and every sparkle here
 * sits near an edge so it reads as background texture rather than
 * competing with whatever's in the centered content column.
 */
export function SceneBackdrop() {
  return (
    <div className="scene-sky" aria-hidden="true">
      <div className="scene-glow" />

      <Sparkle top="6%" left="8%" size={16} color="var(--brand-orange)" delay={0} />
      <Sparkle top="9%" right="9%" size={20} color="var(--brand-violet)" delay={0.3} />
      <Sparkle top="17%" left="28%" size={12} color="var(--sky)" delay={0.9} />
      <Sparkle top="24%" right="24%" size={14} color="var(--pink)" delay={0.5} />
      <Sparkle top="31%" left="5%" size={11} color="var(--grass)" delay={1.4} />
      <Sparkle top="38%" right="5%" size={15} color="var(--sun)" delay={0.2} />
      <Sparkle top="47%" left="15%" size={13} color="var(--coral)" delay={1.8} />
      <Sparkle top="54%" right="31%" size={12} color="var(--char-5)" delay={0.7} />
      <Sparkle top="63%" left="46%" size={10} color="var(--char-7)" delay={2.1} />
      <Sparkle top="70%" right="11%" size={16} color="var(--char-6)" delay={0.4} />
      <Sparkle bottom="20%" left="9%" size={14} color="var(--brand-pink)" delay={1.0} />
      <Sparkle bottom="12%" right="17%" size={18} color="var(--brand-violet)" delay={0.6} />
      <Sparkle bottom="28%" left="37%" size={11} color="var(--sky)" delay={1.6} />
      <Sparkle bottom="7%" right="42%" size={13} color="var(--sun)" delay={0.9} />
    </div>
  )
}
