import { useState } from 'react'
import { AppHeader } from './components/AppHeader'
import { SceneBackdrop } from './components/SceneBackdrop'
import { SetupScreen } from './screens/SetupScreen/SetupScreen'
import { TopicScreen } from './screens/TopicScreen/TopicScreen'
import { GameScreen } from './screens/GameScreen/GameScreen'
import { ResultsScreen } from './screens/ResultsScreen/ResultsScreen'
import { AboutScreen } from './screens/AboutScreen/AboutScreen'

function App() {
  const [players, setPlayers] = useState(null)
  const [selection, setSelection] = useState(null)
  const [finalScores, setFinalScores] = useState(null)
  const [view, setView] = useState('game')

  // A hard reset to Setup, reachable from anywhere — including mid-game,
  // where it doubles as "exit the running game".
  function goHome() {
    setPlayers(null)
    setSelection(null)
    setFinalScores(null)
    setView('game')
  }

  // Keeps the same roster and jumps straight back to grade/task selection,
  // instead of making everyone re-enter their names.
  function playAgain() {
    setSelection(null)
    setFinalScores(null)
    setView('game')
  }

  let content
  if (view === 'about') {
    content = <AboutScreen onBack={() => setView('game')} />
  } else if (!players) {
    content = <SetupScreen onContinue={setPlayers} />
  } else if (!selection) {
    content = <TopicScreen onContinue={setSelection} />
  } else if (!finalScores) {
    content = <GameScreen players={players} selection={selection} onFinished={setFinalScores} onExit={goHome} />
  } else {
    content = <ResultsScreen players={finalScores} onPlayAgain={playAgain} onReturnHome={goHome} />
  }

  return (
    <div className="app-shell">
      <SceneBackdrop />
      <AppHeader onNavigateHome={goHome} onNavigateAbout={() => setView('about')} />
      <div className="stage">{content}</div>
    </div>
  )
}

export default App
