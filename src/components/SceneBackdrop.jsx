import { Sparkle } from './Sparkle'
import './SceneBackdrop.css'

/**
 * Decorative sky/clouds/hills layer shared by every screen, giving the app
 * one consistent "Sunny Meadow" world instead of a plain background.
 * Purely decorative — screens place their own content on top of it.
 */
export function SceneBackdrop() {
  return (
    <div className="scene-sky" aria-hidden="true">
      <div className="scene-cloud scene-cloud-a" />
      <div className="scene-cloud scene-cloud-b" />
      <div className="scene-cloud scene-cloud-c" />
      <div className="scene-hill scene-hill-back" />
      <div className="scene-hill scene-hill-front" />
      <Sparkle top="10%" left="6%" size={20} color="var(--sun)" delay={0} />
      <Sparkle top="22%" right="8%" size={16} color="var(--pink)" delay={0.6} />
      <Sparkle top="60%" left="4%" size={14} color="var(--sky)" delay={1.1} />
    </div>
  )
}
