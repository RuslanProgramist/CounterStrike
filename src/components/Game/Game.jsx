import { useState, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { PointerLockControls, Sky } from '@react-three/drei'
import { Physics } from '@react-three/cannon'
import GameScene from "./GameScene"
import HUD from '../UI/HUD'
import PauseMenu from '../UI/PauseMenu'
import BuyMenu from '../Menu/BuyMenu'
import WeaponModel from './WeaponModel'
import AWPScope from '../UI/AWPScope'
import { useGameStore } from '../../store/gameStore'

const Game = ({ onExit }) => {
  const [isPaused, setIsPaused] = useState(false)
  const [showBuyMenu, setShowBuyMenu] = useState(false)
  const controlsRef = useRef()
  const { settings } = useGameStore()

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Escape') {
        if (showBuyMenu) {
          setShowBuyMenu(false)
        } else {
          setIsPaused(prev => !prev)
        }
      }
      
      // Открыть магазин по B
      if (e.code === 'KeyB' && !isPaused) {
        setShowBuyMenu(prev => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isPaused, showBuyMenu])

  const handleResume = () => {
    setIsPaused(false)
    if (controlsRef.current) {
      controlsRef.current.lock()
    }
  }

  return (
    <div className="w-full h-full relative">
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ 
          fov: settings.fov, 
          position: [0, 1.6, 5] 
        }}
        className="game-canvas"
      >
        {/* Sky */}
        <Sky
          distance={450000}
          sunPosition={[100, 20, 100]}
          inclination={0.6}
          azimuth={0.25}
        />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[50, 50, 50]}
          intensity={0.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={200}
          shadow-camera-left={-50}
          shadow-camera-right={50}
          shadow-camera-top={50}
          shadow-camera-bottom={-50}
        />
        <hemisphereLight args={[0xffffff, 0x444444, 0.3]} />

        {/* Fog */}
        <fog attach="fog" args={['#87ceeb', 10, 150]} />

        {/* Physics */}
        <Physics gravity={[0, -20, 0]}>
          {/* Player Controls */}
          <PointerLockControls ref={controlsRef} />
          
          {/* Weapon Model */}
          <WeaponModel />
          
          {/* Game Scene */}
          <GameScene isPaused={isPaused || showBuyMenu} />
        </Physics>
      </Canvas>

      {/* AWP Scope */}
      {!isPaused && !showBuyMenu && <AWPScope />}

      {/* HUD */}
      {!isPaused && !showBuyMenu && <HUD />}

      {/* Buy Menu */}
      {showBuyMenu && !isPaused && (
        <BuyMenu onClose={() => setShowBuyMenu(false)} />
      )}

      {/* Pause Menu */}
      {isPaused && (
        <PauseMenu
          onResume={handleResume}
          onSettings={() => console.log('Settings from pause')}
          onExit={onExit}
        />
      )}
    </div>
  )
}

export default Game
