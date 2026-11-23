import { AboutMrHamza } from '../../components/AboutMrHamza'
import { Button } from '../../components/Button'
import { ScreenShell } from '../../components/ScreenShell'
import './AboutScreen.css'

export function AboutScreen({ onBack }) {
  return (
    <ScreenShell className="about-screen">
      <AboutMrHamza />
      <Button variant="ghost" onClick={onBack}>
        ← Back to the game
      </Button>
    </ScreenShell>
  )
}
