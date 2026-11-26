import { useState } from 'react'
import { useTheme } from './theme/useTheme'
import { AppHeader } from './components/AppHeader'
import { SceneBackdrop } from './components/SceneBackdrop'
import { SetupScreen } from './screens/SetupScreen/SetupScreen'
import { TopicScreen } from './screens/TopicScreen/TopicScreen'
import { GameScreen } from './screens/GameScreen/GameScreen'
import { ResultsScreen } from './screens/ResultsScreen/ResultsScreen'
import { AboutScreen } from './screens/AboutScreen/AboutScreen'

function App() {
  const { theme, toggleTheme } = useTheme()
  const [screen, setScreen] = useState('setup')
  const [aboutOpen, setAboutOpen] = useState(false)
  const [players, setPlayers] = useState([])
  const [selection, setSelection] = useState(null)
  const [finalScores, setFinalScores] = useState(null)

  // A hard reset to Setup, reachable from anywhere — including mid-game,
  // where it doubles as "exit the running game".
  function goHome() {
    setAboutOpen(false)
    setPlayers([])
    setSelection(null)
    setFinalScores(null)
    setScreen('setup')
  }

  // From the grade screen's "← Players" back control: unlike goHome, this
  // keeps the roster so nobody has to re-type their name (audit P3-4).
  function backToSetup() {
    setScreen('setup')
  }

  function confirmPlayers(newPlayers) {
    setPlayers(newPlayers)
    setScreen('topic')
  }

  function startGame(newSelection) {
    setSelection(newSelection)
    setScreen('game')
  }

  function finishGame(scores) {
    setFinalScores(scores)
    setScreen('results')
  }

  // Replays with the exact same grade/task/settings — no re-picking.
  function playAgain() {
    setFinalScores(null)
    setScreen('game')
  }

  // Keeps the same roster but goes back to grade/task selection, instead of
  // making everyone re-enter their names the way "Return home" does
  // (audit P3-5).
  function changeGrade() {
    setSelection(null)
    setFinalScores(null)
    setScreen('topic')
  }

  let content
  if (aboutOpen) {
    content = <AboutScreen onBack={() => setAboutOpen(false)} />
  } else if (screen === 'setup') {
    content = <SetupScreen initialPlayers={players} onContinue={confirmPlayers} />
  } else if (screen === 'topic') {
    content = <TopicScreen onBack={backToSetup} onContinue={startGame} />
  } else if (screen === 'game') {
    content = <GameScreen players={players} selection={selection} onFinished={finishGame} onExit={goHome} />
  } else {
    content = <ResultsScreen players={finalScores} onPlayAgain={playAgain} onChangeGrade={changeGrade} onReturnHome={goHome} />
  }

  return (
    <div className="app-shell">
      <SceneBackdrop />
      <AppHeader
        onNavigateHome={goHome}
        onNavigateAbout={() => setAboutOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <div className="stage content-width">{content}</div>
    </div>
  )
}

export default App
