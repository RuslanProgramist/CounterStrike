import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGameStore } from '../../store/gameStore'

const WeaponModel = () => {
  const { camera } = useThree()
  const { currentWeapon, weapons } = useGameStore()
  const weaponRef = useRef()
  
  const weapon = weapons[currentWeapon]
  
  // Weapon sway animation
  const swayRef = useRef({ x: 0, y: 0 })
  const bobRef = useRef(0)
  
  useFrame((state, delta) => {
    if (!weaponRef.current) return
    
    // Walking bob animation
    bobRef.current += delta * 8
    const bobY = Math.sin(bobRef.current) * 0.01
    const bobX = Math.cos(bobRef.current * 0.5) * 0.005
    
    // Smooth sway
    swayRef.current.x += (Math.random() - 0.5) * 0.002
    swayRef.current.y += (Math.random() - 0.5) * 0.002
    swayRef.current.x *= 0.95
    swayRef.current.y *= 0.95
    
    // Apply to weapon
    weaponRef.current.position.x = 0.3 + bobX + swayRef.current.x
    weaponRef.current.position.y = -0.2 + bobY + swayRef.current.y
    weaponRef.current.position.z = -0.5
    
    // Follow camera rotation
    weaponRef.current.rotation.copy(camera.rotation)
  })
  
  // Different weapon models based on type
  const renderWeapon = () => {
    switch (currentWeapon) {
      case 'ak47':
        return (
          <group ref={weaponRef}>
            {/* AK-47 Receiver */}
            <mesh position={[0, 0, -0.3]}>
              <boxGeometry args={[0.08, 0.12, 0.7]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
            </mesh>
            
            {/* Upper receiver */}
            <mesh position={[0, 0.05, -0.3]}>
              <boxGeometry args={[0.07, 0.04, 0.6]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* Wooden stock */}
            <mesh position={[0, -0.02, 0.15]}>
              <boxGeometry args={[0.05, 0.08, 0.3]} />
              <meshStandardMaterial color="#4a2511" roughness={0.8} />
            </mesh>
            
            {/* Wooden handguard */}
            <mesh position={[0, -0.03, -0.45]}>
              <boxGeometry args={[0.06, 0.06, 0.35]} />
              <meshStandardMaterial color="#5a3520" roughness={0.7} />
            </mesh>
            
            {/* Magazine */}
            <mesh position={[0, -0.15, -0.1]}>
              <boxGeometry args={[0.06, 0.2, 0.15]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Magazine curve */}
            <mesh position={[0, -0.23, -0.05]} rotation={[0.2, 0, 0]}>
              <boxGeometry args={[0.05, 0.08, 0.12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Barrel */}
            <mesh position={[0, 0.02, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.5, 12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Gas tube */}
            <mesh position={[0, 0.06, -0.45]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.008, 0.008, 0.4, 8]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* Front sight */}
            <mesh position={[0, 0.08, -0.8]}>
              <boxGeometry args={[0.02, 0.04, 0.02]} />
              <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.5} />
            </mesh>
            
            {/* Rear sight */}
            <mesh position={[0, 0.08, -0.05]}>
              <boxGeometry args={[0.03, 0.02, 0.04]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Pistol grip */}
            <mesh position={[0, -0.1, 0.02]} rotation={[0.3, 0, 0]}>
              <boxGeometry args={[0.04, 0.14, 0.08]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
            </mesh>
            
            {/* Trigger guard */}
            <mesh position={[0, -0.08, -0.05]}>
              <torusGeometry args={[0.03, 0.008, 8, 12, Math.PI]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.8} />
            </mesh>
          </group>
        )
        
      case 'm4a4':
        return (
          <group ref={weaponRef}>
            {/* M4A4 Upper receiver */}
            <mesh position={[0, 0, -0.3]}>
              <boxGeometry args={[0.08, 0.12, 0.7]} />
              <meshStandardMaterial color="#3a3a3a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* Lower receiver */}
            <mesh position={[0, -0.08, -0.2]}>
              <boxGeometry args={[0.07, 0.08, 0.5]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
            </mesh>
            
            {/* Telescopic stock */}
            <mesh position={[0, -0.02, 0.15]}>
              <boxGeometry args={[0.04, 0.08, 0.25]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.6} roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.01, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.15, 8]} />
              <meshStandardMaterial color="#3a3a3a" metalness={0.7} />
            </mesh>
            
            {/* Magazine */}
            <mesh position={[0, -0.15, -0.1]}>
              <boxGeometry args={[0.05, 0.2, 0.12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Barrel */}
            <mesh position={[0, 0.02, -0.7]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.5, 12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Handguard rail system */}
            <mesh position={[0, 0, -0.45]}>
              <boxGeometry args={[0.06, 0.06, 0.4]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
            </mesh>
            
            {/* Top rail */}
            <mesh position={[0, 0.08, -0.2]}>
              <boxGeometry args={[0.04, 0.02, 0.5]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Red dot sight */}
            <mesh position={[0, 0.12, -0.15]}>
              <boxGeometry args={[0.05, 0.04, 0.08]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.13, -0.15]}>
              <cylinderGeometry args={[0.015, 0.015, 0.06, 8]} />
              <meshStandardMaterial color="#aa0000" transparent opacity={0.6} emissive="#ff0000" emissiveIntensity={0.8} />
            </mesh>
            
            {/* Front sight */}
            <mesh position={[0, 0.08, -0.8]}>
              <boxGeometry args={[0.015, 0.03, 0.015]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Flash hider */}
            <mesh position={[0, 0.02, -0.95]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.015, 0.08, 6]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} />
            </mesh>
            
            {/* Pistol grip */}
            <mesh position={[0, -0.13, 0.02]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.04, 0.15, 0.08]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
            </mesh>
          </group>
        )
        
      case 'awp':
        return (
          <group ref={weaponRef}>
            {/* AWP Main body */}
            <mesh position={[0, 0, -0.35]}>
              <boxGeometry args={[0.12, 0.15, 0.9]} />
              <meshStandardMaterial color="#2d5016" roughness={0.6} />
            </mesh>
            
            {/* Upper receiver detail */}
            <mesh position={[0, 0.06, -0.35]}>
              <boxGeometry args={[0.08, 0.05, 0.7]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
            </mesh>
            
            {/* Wooden stock */}
            <mesh position={[0, -0.03, 0.2]}>
              <boxGeometry args={[0.08, 0.12, 0.4]} />
              <meshStandardMaterial color="#4a2511" roughness={0.8} />
            </mesh>
            
            {/* Cheek rest */}
            <mesh position={[0, 0.08, 0.15]}>
              <boxGeometry args={[0.07, 0.04, 0.25]} />
              <meshStandardMaterial color="#5a3520" roughness={0.7} />
            </mesh>
            
            {/* Bolt handle */}
            <mesh position={[0.08, 0.05, -0.1]}>
              <boxGeometry args={[0.04, 0.015, 0.08]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.9} />
            </mesh>
            <mesh position={[0.08, 0.05, -0.05]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.01, 0.01, 0.05, 8]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.9} />
            </mesh>
            
            {/* Scope mount */}
            <mesh position={[0, 0.1, -0.2]}>
              <boxGeometry args={[0.06, 0.03, 0.3]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Scope body */}
            <mesh position={[0, 0.15, -0.2]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.04, 0.04, 0.3, 16]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Scope lens front */}
            <mesh position={[0, 0.15, -0.35]}>
              <cylinderGeometry args={[0.045, 0.045, 0.02, 16]} />
              <meshStandardMaterial color="#000000" metalness={1} roughness={0} />
            </mesh>
            <mesh position={[0, 0.15, -0.36]}>
              <circleGeometry args={[0.04, 32]} />
              <meshStandardMaterial color="#001144" metalness={0.9} transparent opacity={0.7} />
            </mesh>
            
            {/* Scope lens rear */}
            <mesh position={[0, 0.15, -0.05]}>
              <cylinderGeometry args={[0.045, 0.045, 0.02, 16]} />
              <meshStandardMaterial color="#000000" metalness={1} roughness={0} />
            </mesh>
            
            {/* Scope adjustment turrets */}
            <mesh position={[0, 0.2, -0.15]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.03, 8]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} />
            </mesh>
            <mesh position={[0.05, 0.15, -0.15]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.015, 0.015, 0.03, 8]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} />
            </mesh>
            
            {/* Barrel */}
            <mesh position={[0, 0, -0.9]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.022, 0.022, 0.7, 16]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Muzzle brake */}
            <mesh position={[0, 0, -1.3]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.028, 0.022, 0.1, 6]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.9} />
            </mesh>
            
            {/* Bipod legs */}
            <mesh position={[-0.06, -0.08, -0.7]}>
              <boxGeometry args={[0.015, 0.2, 0.015]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} />
            </mesh>
            <mesh position={[0.06, -0.08, -0.7]}>
              <boxGeometry args={[0.015, 0.2, 0.015]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} />
            </mesh>
            
            {/* Bipod feet */}
            <mesh position={[-0.06, -0.18, -0.7]}>
              <sphereGeometry args={[0.012, 8, 8]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            <mesh position={[0.06, -0.18, -0.7]}>
              <sphereGeometry args={[0.012, 8, 8]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Magazine */}
            <mesh position={[0, -0.1, -0.35]}>
              <boxGeometry args={[0.06, 0.12, 0.2]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Trigger guard */}
            <mesh position={[0, -0.08, -0.15]}>
              <torusGeometry args={[0.035, 0.008, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.8} />
            </mesh>
          </group>
        )
        
      case 'deagle':
        return (
          <group ref={weaponRef}>
            {/* Desert Eagle Frame */}
            <mesh position={[0, 0, -0.15]}>
              <boxGeometry args={[0.06, 0.1, 0.25]} />
              <meshStandardMaterial color="#3a3a3a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Slide */}
            <mesh position={[0, 0.03, -0.15]}>
              <boxGeometry args={[0.05, 0.05, 0.28]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Slide serrations */}
            <mesh position={[0, 0.055, -0.05]}>
              <boxGeometry args={[0.051, 0.01, 0.08]} />
              <meshStandardMaterial color="#0a0a0a" metalness={0.95} />
            </mesh>
            
            {/* Barrel */}
            <mesh position={[0, 0, -0.38]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 0.18, 12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Muzzle */}
            <mesh position={[0, 0, -0.48]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.014, 0.04, 8]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.85} />
            </mesh>
            
            {/* Grip */}
            <mesh position={[0, -0.08, 0]} rotation={[0.3, 0, 0]}>
              <boxGeometry args={[0.04, 0.13, 0.06]} />
              <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
            </mesh>
            
            {/* Grip texture panels */}
            <mesh position={[-0.021, -0.08, 0]} rotation={[0.3, 0, 0]}>
              <boxGeometry args={[0.002, 0.10, 0.05]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            <mesh position={[0.021, -0.08, 0]} rotation={[0.3, 0, 0]}>
              <boxGeometry args={[0.002, 0.10, 0.05]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            
            {/* Magazine */}
            <mesh position={[0, -0.12, -0.02]}>
              <boxGeometry args={[0.035, 0.1, 0.08]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Trigger guard */}
            <mesh position={[0, -0.05, -0.08]}>
              <torusGeometry args={[0.025, 0.006, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.85} />
            </mesh>
            
            {/* Trigger */}
            <mesh position={[0, -0.06, -0.08]}>
              <boxGeometry args={[0.012, 0.03, 0.01]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} />
            </mesh>
            
            {/* Front sight */}
            <mesh position={[0, 0.08, -0.42]}>
              <boxGeometry args={[0.015, 0.025, 0.015]} />
              <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.8} />
            </mesh>
            
            {/* Rear sight */}
            <mesh position={[0, 0.08, -0.05]}>
              <boxGeometry args={[0.03, 0.02, 0.015]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Hammer */}
            <mesh position={[0, 0.04, 0.02]} rotation={[-0.3, 0, 0]}>
              <boxGeometry args={[0.015, 0.03, 0.01]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.85} />
            </mesh>
            
            {/* Safety lever */}
            <mesh position={[-0.032, 0.01, 0.01]}>
              <boxGeometry args={[0.01, 0.015, 0.03]} />
              <meshStandardMaterial color="#aa0000" metalness={0.7} />
            </mesh>
          </group>
        )
        
      case 'mp9':
        return (
          <group ref={weaponRef}>
            {/* MP9 Body */}
            <mesh position={[0, 0, -0.25]}>
              <boxGeometry args={[0.07, 0.1, 0.5]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />
            </mesh>
            
            {/* Upper receiver */}
            <mesh position={[0, 0.04, -0.25]}>
              <boxGeometry args={[0.06, 0.04, 0.45]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.85} roughness={0.2} />
            </mesh>
            
            {/* Stock */}
            <mesh position={[0, -0.01, 0.05]}>
              <boxGeometry args={[0.04, 0.06, 0.15]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.4} />
            </mesh>
            
            {/* Magazine */}
            <mesh position={[0, -0.13, -0.15]}>
              <boxGeometry args={[0.05, 0.16, 0.12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Barrel */}
            <mesh position={[0, 0.01, -0.55]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 0.15, 12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Muzzle brake */}
            <mesh position={[0, 0.01, -0.63]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.015, 0.012, 0.03, 8]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.85} />
            </mesh>
            
            {/* Top rail */}
            <mesh position={[0, 0.08, -0.2]}>
              <boxGeometry args={[0.04, 0.015, 0.35]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Red dot sight */}
            <mesh position={[0, 0.11, -0.15]}>
              <boxGeometry args={[0.045, 0.04, 0.06]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.115, -0.15]}>
              <cylinderGeometry args={[0.01, 0.01, 0.05, 8]} />
              <meshStandardMaterial color="#ff0000" transparent opacity={0.7} emissive="#ff0000" emissiveIntensity={0.9} />
            </mesh>
            
            {/* Front sight */}
            <mesh position={[0, 0.08, -0.55]}>
              <boxGeometry args={[0.015, 0.02, 0.015]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Foregrip */}
            <mesh position={[0, -0.08, -0.35]}>
              <boxGeometry args={[0.045, 0.1, 0.08]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.7} />
            </mesh>
            
            {/* Pistol grip */}
            <mesh position={[0, -0.09, -0.02]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.04, 0.12, 0.07]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.6} />
            </mesh>
            
            {/* Trigger guard */}
            <mesh position={[0, -0.06, -0.1]}>
              <torusGeometry args={[0.03, 0.007, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.8} />
            </mesh>
          </group>
        )
      
      case 'glock':
        return (
          <group ref={weaponRef}>
            {/* Glock Frame */}
            <mesh position={[0, 0, -0.14]}>
              <boxGeometry args={[0.055, 0.09, 0.22]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.5} roughness={0.6} />
            </mesh>
            
            {/* Slide */}
            <mesh position={[0, 0.025, -0.14]}>
              <boxGeometry args={[0.05, 0.045, 0.24]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Slide serrations */}
            <mesh position={[0, 0.048, -0.05]}>
              <boxGeometry args={[0.051, 0.008, 0.06]} />
              <meshStandardMaterial color="#0a0a0a" metalness={0.95} />
            </mesh>
            
            {/* Barrel */}
            <mesh position={[0, 0, -0.3]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.011, 0.011, 0.14, 12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Grip */}
            <mesh position={[0, -0.07, 0]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.038, 0.12, 0.055]} />
              <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
            </mesh>
            
            {/* Grip texture */}
            <mesh position={[-0.02, -0.07, 0]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.002, 0.09, 0.045]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            <mesh position={[0.02, -0.07, 0]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.002, 0.09, 0.045]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            
            {/* Magazine */}
            <mesh position={[0, -0.11, -0.02]}>
              <boxGeometry args={[0.032, 0.12, 0.07]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Trigger guard */}
            <mesh position={[0, -0.04, -0.07]}>
              <torusGeometry args={[0.022, 0.005, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.8} />
            </mesh>
            
            {/* Trigger */}
            <mesh position={[0, -0.05, -0.07]}>
              <boxGeometry args={[0.01, 0.025, 0.008]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.85} />
            </mesh>
            
            {/* Front sight */}
            <mesh position={[0, 0.07, -0.28]}>
              <boxGeometry args={[0.012, 0.02, 0.012]} />
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
            </mesh>
            
            {/* Rear sight */}
            <mesh position={[0, 0.07, -0.04]}>
              <boxGeometry args={[0.025, 0.018, 0.012]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.8} />
            </mesh>
            
            {/* Glock logo area */}
            <mesh position={[0.026, 0.03, -0.1]}>
              <boxGeometry args={[0.001, 0.02, 0.06]} />
              <meshStandardMaterial color="#444444" metalness={0.6} />
            </mesh>
          </group>
        )
      
      case 'usp':
        return (
          <group ref={weaponRef}>
            {/* USP Frame */}
            <mesh position={[0, 0, -0.14]}>
              <boxGeometry args={[0.052, 0.088, 0.22]} />
              <meshStandardMaterial color="#3a3a3a" metalness={0.8} roughness={0.3} />
            </mesh>
            
            {/* Slide */}
            <mesh position={[0, 0.025, -0.14]}>
              <boxGeometry args={[0.048, 0.042, 0.24]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Slide serrations */}
            <mesh position={[0, 0.047, -0.05]}>
              <boxGeometry args={[0.049, 0.007, 0.08]} />
              <meshStandardMaterial color="#0a0a0a" metalness={0.95} />
            </mesh>
            
            {/* Suppressor */}
            <mesh position={[0, 0, -0.38]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.018, 0.018, 0.22, 16]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.15} />
            </mesh>
            
            {/* Suppressor ridges */}
            {[...Array(5)].map((_, i) => (
              <mesh key={i} position={[0, 0, -0.29 - i * 0.04]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.019, 0.019, 0.006, 16]} />
                <meshStandardMaterial color="#0a0a0a" metalness={0.95} />
              </mesh>
            ))}
            
            {/* Barrel (inside suppressor) */}
            <mesh position={[0, 0, -0.28]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.011, 0.011, 0.1, 12]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
            </mesh>
            
            {/* Grip */}
            <mesh position={[0, -0.07, 0]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.036, 0.115, 0.052]} />
              <meshStandardMaterial color="#2a2a2a" roughness={0.7} />
            </mesh>
            
            {/* Grip texture */}
            <mesh position={[-0.019, -0.07, 0]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.002, 0.088, 0.042]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            <mesh position={[0.019, -0.07, 0]} rotation={[0.25, 0, 0]}>
              <boxGeometry args={[0.002, 0.088, 0.042]} />
              <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
            </mesh>
            
            {/* Magazine */}
            <mesh position={[0, -0.1, -0.02]}>
              <boxGeometry args={[0.03, 0.09, 0.065]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>
            
            {/* Trigger guard */}
            <mesh position={[0, -0.04, -0.07]}>
              <torusGeometry args={[0.022, 0.005, 8, 16, Math.PI]} />
              <meshStandardMaterial color="#3a3a3a" metalness={0.85} />
            </mesh>
            
            {/* Trigger */}
            <mesh position={[0, -0.05, -0.07]}>
              <boxGeometry args={[0.01, 0.024, 0.008]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} />
            </mesh>
            
            {/* Front sight */}
            <mesh position={[0, 0.068, -0.26]}>
              <boxGeometry args={[0.012, 0.018, 0.012]} />
              <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.7} />
            </mesh>
            
            {/* Rear sight */}
            <mesh position={[0, 0.068, -0.04]}>
              <boxGeometry args={[0.024, 0.016, 0.012]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.85} />
            </mesh>
            
            {/* Hammer */}
            <mesh position={[0, 0.035, 0.015]} rotation={[-0.3, 0, 0]}>
              <boxGeometry args={[0.014, 0.028, 0.009]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.85} />
            </mesh>
          </group>
        )
        
        
      default:
        return (
          <group ref={weaponRef}>
            {/* Generic pistol (Glock style) */}
            <mesh position={[0, 0, -0.12]}>
              <boxGeometry args={[0.05, 0.08, 0.2]} />
              <meshStandardMaterial color="#2a2a2a" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.02, -0.12]}>
              <boxGeometry args={[0.045, 0.04, 0.2]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} />
            </mesh>
            <mesh position={[0, 0, -0.28]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 0.12, 12]} />
              <meshStandardMaterial color="#1a1a1a" metalness={0.9} />
            </mesh>
            <mesh position={[0, -0.06, 0]} rotation={[0.2, 0, 0]}>
              <boxGeometry args={[0.035, 0.1, 0.05]} />
              <meshStandardMaterial color="#2a2a2a" roughness={0.7} />
            </mesh>
          </group>
        )
    }
  }
  
  return (
    <>
      {renderWeapon()}
    </>
  )
}

export default WeaponModel
