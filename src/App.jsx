import { Routes, Route, Navigate } from 'react-router-dom'
import { useGameState } from './hooks/useGameState'
import Landing from './pages/Landing'
import StoryMap from './pages/StoryMap'
import ChatPlay from './pages/ChatPlay'
import ParentDashboard from './pages/ParentDashboard'

function App() {
  const {
    state,
    setPlayerName,
    completeDay,
    recordAnswer,
    updateConceptMastery,
    resetGame,
  } = useGameState()

  return (
    <Routes>
      <Route
        path="/"
        element={<Landing gameState={state} setPlayerName={setPlayerName} />}
      />
      <Route
        path="/map"
        element={
          state.playerName
            ? <StoryMap gameState={state} />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/play/:day"
        element={
          state.playerName
            ? <ChatPlay
                gameState={state}
                recordAnswer={recordAnswer}
                updateConceptMastery={updateConceptMastery}
                completeDay={completeDay}
              />
            : <Navigate to="/" replace />
        }
      />
      <Route
        path="/dashboard"
        element={
          <ParentDashboard
            gameState={state}
            resetGame={resetGame}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
