import { useRef, useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useBox } from '@react-three/cannon'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

const Enemy = ({ position, team = 't' }) => {
  const { camera } = useThree()
  const { takeDamage, addKill, player } = useGameStore()
  
  const [health, setHealth] = useState(100)
  const [isDead, setIsDead] = useState(false)
  const [hitFlash, setHitFlash] = useState(false)
  
  const groupRef = useRef()
  const [bodyRef] = useBox(() => ({
    mass: 0,
    args: [0.6, 1.8, 0.4],
    position: [...position, 0.9]
  }))

  // Цвета для команд
  const teamColors = {
    ct: { body: '#1e40af', vest: '#3b82f6', helmet: '#1e3a8a' },
    t: { body: '#991b1b', vest: '#dc2626', helmet: '#7c2d12' }
  }
  const colors = teamColors[team]

  const state = useRef('patrol') // patrol, chase, attack
  const patrolPoints = useRef([
    new THREE.Vector3(position[0] + 5, 0, position[2] + 5),
    new THREE.Vector3(position[0] - 5, 0, position[2] - 5),
    new THREE.Vector3(position[0] + 5, 0, position[2] - 5),
    new THREE.Vector3(position[0] - 5, 0, position[2] + 5),
  ])
  const currentPatrolIndex = useRef(0)
  const lastShootTime = useRef(0)

  useFrame((_, delta) => {
    if (isDead || !groupRef.current) return

    // Не атаковать союзников
    if (player.team === team) return

    const enemyPos = new THREE.Vector3(
      groupRef.current.position.x,
      0,
      groupRef.current.position.z
    )
    const playerPos = new THREE.Vector3(
      camera.position.x,
      0,
      camera.position.z
    )
    const distance = enemyPos.distanceTo(playerPos)

    // AI State Machine
    if (distance < 25) {
      if (distance < 20) {
        state.current = 'attack'
      } else {
        state.current = 'chase'
      }
    } else {
      state.current = 'patrol'
    }

    // Behavior based on state
    switch (state.current) {
      case 'patrol':
        patrol(delta)
        break
      case 'chase':
        chase(delta, playerPos)
        break
      case 'attack':
        attack(delta, playerPos)
        break
    }
  })

  const patrol = (delta) => {
    if (!groupRef.current) return
    
    const targetPoint = patrolPoints.current[currentPatrolIndex.current]
    const currentPos = new THREE.Vector3(
      groupRef.current.position.x,
      0,
      groupRef.current.position.z
    )
    const direction = new THREE.Vector3().subVectors(targetPoint, currentPos)
    
    if (direction.length() < 1) {
      currentPatrolIndex.current = (currentPatrolIndex.current + 1) % patrolPoints.current.length
    } else {
      direction.normalize()
      groupRef.current.position.x += direction.x * 1.5 * delta
      groupRef.current.position.z += direction.z * 1.5 * delta
      groupRef.current.lookAt(targetPoint.x, groupRef.current.position.y, targetPoint.z)
    }
  }

  const chase = (delta, playerPos) => {
    if (!groupRef.current) return
    
    const direction = new THREE.Vector3(
      playerPos.x - groupRef.current.position.x,
      0,
      playerPos.z - groupRef.current.position.z
    )
    direction.normalize()
    
    groupRef.current.position.x += direction.x * 2.5 * delta
    groupRef.current.position.z += direction.z * 2.5 * delta
    groupRef.current.lookAt(playerPos.x, groupRef.current.position.y, playerPos.z)
  }

  const attack = (delta, playerPos) => {
    if (!groupRef.current) return
    
    groupRef.current.lookAt(playerPos.x, groupRef.current.position.y, playerPos.z)
    
    // Shoot at player
    const now = Date.now()
    if (now - lastShootTime.current > 2000) {
      if (Math.random() > 0.5) {
        takeDamage(5)
        lastShootTime.current = now
      }
    }
  }

  const handleHit = (damage) => {
    const newHealth = health - damage
    setHealth(newHealth)
    
    // Flash effect
    setHitFlash(true)
    setTimeout(() => setHitFlash(false), 100)
    
    if (newHealth <= 0) {
      setIsDead(true)
      addKill(damage >= 100) // Headshot if damage >= 100
      
      // Respawn after 5 seconds
      setTimeout(() => {
        setHealth(100)
        setIsDead(false)
        if (groupRef.current) {
          groupRef.current.position.set(...position)
        }
      }, 5000)
    }
  }

  // Expose hit function to parent
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.userData.takeDamage = handleHit
      groupRef.current.userData.team = team
    }
  }, [team])

  if (isDead) return null

  return (
    <group ref={groupRef} position={position}>
      {/* Body - Тактический жилет */}
      <mesh ref={bodyRef} castShadow receiveShadow>
        <boxGeometry args={[0.6, 1.2, 0.4]} />
        <meshStandardMaterial 
          color={hitFlash ? '#ffffff' : colors.vest}
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.4, 0]} castShadow receiveShadow userData={{ isHead: true }}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial 
          color={hitFlash ? '#ffffff' : '#fbbf24'}
          roughness={0.8}
        />
      </mesh>

      {/* Helmet */}
      <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 0.15, 0.3]} />
        <meshStandardMaterial 
          color={hitFlash ? '#ffffff' : colors.helmet}
          roughness={0.4}
          metalness={0.6}
        />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.4, 0.5, 0]} castShadow>
        <boxGeometry args={[0.15, 0.7, 0.15]} />
        <meshStandardMaterial color={hitFlash ? '#ffffff' : colors.body} />
      </mesh>
      <mesh position={[0.4, 0.5, 0]} castShadow>
        <boxGeometry args={[0.15, 0.7, 0.15]} />
        <meshStandardMaterial color={hitFlash ? '#ffffff' : colors.body} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.15, -0.3, 0]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshStandardMaterial color={hitFlash ? '#ffffff' : colors.body} />
      </mesh>
      <mesh position={[0.15, -0.3, 0]} castShadow>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshStandardMaterial color={hitFlash ? '#ffffff' : colors.body} />
      </mesh>

      {/* Team Badge */}
      <mesh position={[0, 0.8, 0.21]} castShadow>
        <circleGeometry args={[0.08, 16]} />
        <meshBasicMaterial color={team === 'ct' ? '#3b82f6' : '#dc2626'} />
      </mesh>

      {/* Health bar */}
      <mesh position={[0, 2, 0]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.8, 0.1]} />
        <meshBasicMaterial color="#ff0000" />
      </mesh>
      <mesh position={[0, 2, 0.01]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.8 * (health / 100), 0.1]} />
        <meshBasicMaterial color="#00ff00" />
      </mesh>
    </group>
  )
}

export default Enemy
