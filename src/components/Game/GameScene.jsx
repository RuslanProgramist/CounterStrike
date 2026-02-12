import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useBox, usePlane } from '@react-three/cannon'
import Map from './Map'
import Player from './Player'
import Enemy from './Enemy'
import { useGameStore } from '../../store/gameStore'

const GameScene = ({ isPaused }) => {
  const { player } = useGameStore()

  // Ground
  const [groundRef] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
  }))

  // Enemy positions for CT team
  const ctPositions = [
    [15, 0, -15],
    [20, 0, -10],
    [18, 0, -20],
    [25, 0, -15],
  ]

  // Enemy positions for T team
  const tPositions = [
    [-15, 0, 15],
    [-20, 0, 10],
    [-18, 0, 20],
    [-25, 0, 15],
  ]

  // Mixed positions
  const mixedPositions = [
    [10, 0, -25],
    [-10, 0, 25],
    [25, 0, 10],
    [-25, 0, -10],
  ]

  return (
    <group>
      {/* Ground */}
      <mesh ref={groundRef} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#666666" />
      </mesh>

      {/* Map */}
      <Map />

      {/* Player */}
      <Player isPaused={isPaused} />

      {/* CT Enemies (show only if player is T) */}
      {player.team === 't' && ctPositions.map((pos, idx) => (
        <Enemy key={`ct-${idx}`} position={pos} team="ct" />
      ))}

      {/* T Enemies (show only if player is CT) */}
      {player.team === 'ct' && tPositions.map((pos, idx) => (
        <Enemy key={`t-${idx}`} position={pos} team="t" />
      ))}

      {/* Mixed enemies */}
      {player.team && mixedPositions.map((pos, idx) => {
        const enemyTeam = player.team === 'ct' ? 't' : 'ct'
        return <Enemy key={`mixed-${idx}`} position={pos} team={enemyTeam} />
      })}
    </group>
  )
}

export default GameScene
