import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useGameStore } from '../../store/gameStore'
import * as THREE from 'three'

const Player = ({ isPaused }) => {
  const { camera, scene } = useThree()
  const { shoot, reload, switchWeapon, toggleScope, currentWeapon, weapons, player, isScoped } = useGameStore()
  
  const keysPressed = useRef({})
  const velocity = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const isShooting = useRef(false)
  const lastShotTime = useRef(0)
  const raycaster = useRef(new THREE.Raycaster())

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.code] = true
      
      // Weapon switching
      const weaponKeys = Object.keys(weapons)
      if (e.code === 'Digit1' && weaponKeys[0]) switchWeapon(weaponKeys[0])
      if (e.code === 'Digit2' && weaponKeys[1]) switchWeapon(weaponKeys[1])
      if (e.code === 'Digit3' && weaponKeys[2]) switchWeapon(weaponKeys[2])
      if (e.code === 'Digit4' && weaponKeys[3]) switchWeapon(weaponKeys[3])
      if (e.code === 'Digit5' && weaponKeys[4]) switchWeapon(weaponKeys[4])
      if (e.code === 'Digit6' && weaponKeys[5]) switchWeapon(weaponKeys[5])
      if (e.code === 'Digit7' && weaponKeys[6]) switchWeapon(weaponKeys[6])
      
      // Mouse wheel weapon switching
      // Reload
      if (e.code === 'KeyR') reload()
    }

    const handleKeyUp = (e) => {
      keysPressed.current[e.code] = false
    }

    const handleMouseDown = (e) => {
      if (e.button === 0) { // Left click - shoot
        isShooting.current = true
      }
      if (e.button === 2) { // Right click - scope (AWP)
        e.preventDefault()
        if (currentWeapon === 'awp') {
          toggleScope()
        }
      }
    }

    const handleMouseUp = (e) => {
      if (e.button === 0) {
        isShooting.current = false
      }
    }
    
    // Prevent context menu on right click
    const handleContextMenu = (e) => {
      e.preventDefault()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('contextmenu', handleContextMenu)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('contextmenu', handleContextMenu)
    }
  }, [reload, switchWeapon, toggleScope, currentWeapon])

  useFrame((state, delta) => {
    if (isPaused) return

    const weapon = weapons[currentWeapon]
    const speed = keysPressed.current['ShiftLeft'] ? 8 : 5
    
    // AWP Scope zoom effect
    if (currentWeapon === 'awp' && isScoped) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, 15, delta * 5) // Zoom in
    } else {
      camera.fov = THREE.MathUtils.lerp(camera.fov, 90, delta * 5) // Zoom out
    }
    camera.updateProjectionMatrix()
    
    // Movement
    direction.current.set(0, 0, 0)
    
    if (keysPressed.current['KeyW']) direction.current.z = -1
    if (keysPressed.current['KeyS']) direction.current.z = 1
    if (keysPressed.current['KeyA']) direction.current.x = -1
    if (keysPressed.current['KeyD']) direction.current.x = 1
    
    if (direction.current.length() > 0) {
      direction.current.normalize()
      direction.current.applyQuaternion(camera.quaternion)
      direction.current.y = 0
      direction.current.normalize()
      
      velocity.current.copy(direction.current).multiplyScalar(speed * delta)
      camera.position.add(velocity.current)
    }

    // Boundary limits
    camera.position.x = Math.max(-45, Math.min(45, camera.position.x))
    camera.position.z = Math.max(-45, Math.min(45, camera.position.z))
    camera.position.y = 1.6

    // Shooting
    if (isShooting.current && weapon.currentAmmo > 0) {
      const now = Date.now()
      const fireInterval = 60000 / weapon.fireRate // Convert RPM to ms
      
      if (now - lastShotTime.current >= fireInterval) {
        shoot()
        lastShotTime.current = now
        
        // Raycast to detect hits
        raycaster.current.setFromCamera(new THREE.Vector2(0, 0), camera)
        const intersects = raycaster.current.intersectObjects(scene.children, true)
        
        for (const intersect of intersects) {
          let obj = intersect.object
          // Traverse up to find group with takeDamage
          while (obj.parent && !obj.userData.takeDamage) {
            obj = obj.parent
          }
          
          if (obj.userData.takeDamage && obj.userData.team !== player.team) {
            // Calculate damage (headshot bonus)
            let damage = weapon.damage
            if (intersect.object.userData.isHead) {
              damage = weapon.damage * 4 // Headshot multiplier
            }
            obj.userData.takeDamage(damage)
            break // Hit first enemy
          }
        }
        
        // Play sound effect
        playShootSound()
      }
    }
  })

  const playShootSound = () => {
    // Simple procedural gunshot sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()
    
    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)
    
    oscillator.type = 'square'
    oscillator.frequency.setValueAtTime(200, audioContext.currentTime)
    oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.1)
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
    
    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.1)
  }

  return null // Player is the camera
}

export default Player
