import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MainMenu from './components/Menu/MainMenu'
import Game from './components/Game/Game'
import SettingsMenu from './components/Menu/SettingsMenu'
import ControlsMenu from './components/Menu/ControlsMenu'
import LoadingScreen from './components/UI/LoadingScreen'
import TeamSelect from './components/Menu/TeamSelect'
import { useGameStore } from './store/gameStore'

function App() {
  const [gameState, setGameState] = useState('menu') // menu, settings, controls, teamSelect, loading, playing
  const [isLoading, setIsLoading] = useState(false)
  const { setPlayerTeam } = useGameStore()

  const startGame = async () => {
    setGameState('teamSelect')
  }

  const handleTeamSelected = async (team) => {
    setPlayerTeam(team)
    setGameState('loading')
    setIsLoading(true)
    
    // Симуляция загрузки ресурсов
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsLoading(false)
    setGameState('playing')
  }

  const exitToMenu = () => {
    setGameState('menu')
  }

  const showSettings = () => {
    setGameState('settings')
  }

  const showControls = () => {
    setGameState('controls')
  }

  return (
    <div className="w-screen h-screen overflow-hidden bg-cs-darker">
      <AnimatePresence mode="wait">
        {gameState === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MainMenu
              onStartGame={startGame}
              onSettings={showSettings}
              onControls={showControls}
            />
          </motion.div>
        )}

        {gameState === 'settings' && (
          <motion.div
            key="settings"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <SettingsMenu onBack={exitToMenu} />
          </motion.div>
        )}

        {gameState === 'controls' && (
          <motion.div
            key="controls"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
          >
            <ControlsMenu onBack={exitToMenu} />
          </motion.div>
        )}

        {gameState === 'teamSelect' && (
          <motion.div
            key="teamSelect"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
          >
            <TeamSelect onTeamSelected={handleTeamSelected} onBack={exitToMenu} />
          </motion.div>
        )}

        {gameState === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <LoadingScreen />
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            <Game onExit={exitToMenu} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
