import { useBox } from '@react-three/cannon'

const Map = () => {
  // Boundary walls
  const wallProps = {
    mass: 0,
    material: { friction: 0.3 }
  }

  const [northWall] = useBox(() => ({
    ...wallProps,
    args: [100, 5, 0.5],
    position: [0, 2.5, -50]
  }))

  const [southWall] = useBox(() => ({
    ...wallProps,
    args: [100, 5, 0.5],
    position: [0, 2.5, 50]
  }))

  const [westWall] = useBox(() => ({
    ...wallProps,
    args: [0.5, 5, 100],
    position: [-50, 2.5, 0]
  }))

  const [eastWall] = useBox(() => ({
    ...wallProps,
    args: [0.5, 5, 100],
    position: [50, 2.5, 0]
  }))

  // Buildings
  const buildings = [
    { pos: [0, 3, 0], size: [10, 6, 10], color: '#8b7355' },
    { pos: [-20, 2.5, -15], size: [8, 5, 8], color: '#7a6449' },
    { pos: [20, 2, 15], size: [6, 4, 12], color: '#9b8465' },
    { pos: [-15, 3.5, 20], size: [12, 7, 6], color: '#8b7355' },
  ]

  const BuildingRefs = buildings.map((building, idx) => 
    useBox(() => ({
      ...wallProps,
      args: building.size,
      position: building.pos
    }))
  )

  // Obstacles (boxes)
  const obstacles = [
    { pos: [10, 0.75, -5], size: [1.5, 1.5, 1.5] },
    { pos: [-8, 0.6, 8], size: [1.2, 1.2, 1.2] },
    { pos: [15, 0.9, 10], size: [1.8, 1.8, 1.8] },
    { pos: [-12, 0.7, -12], size: [1.4, 1.4, 1.4] },
    { pos: [5, 0.8, -15], size: [1.6, 1.6, 1.6] },
    { pos: [-18, 0.65, 5], size: [1.3, 1.3, 1.3] },
    { pos: [8, 0.75, 18], size: [1.5, 1.5, 1.5] },
    { pos: [-5, 0.85, -8], size: [1.7, 1.7, 1.7] },
  ]

  const ObstacleRefs = obstacles.map((obs, idx) =>
    useBox(() => ({
      ...wallProps,
      args: obs.size,
      position: obs.pos
    }))
  )

  return (
    <group>
      {/* Walls */}
      <mesh ref={northWall} castShadow receiveShadow>
        <boxGeometry args={[100, 5, 0.5]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      <mesh ref={southWall} castShadow receiveShadow>
        <boxGeometry args={[100, 5, 0.5]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      <mesh ref={westWall} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 100]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      <mesh ref={eastWall} castShadow receiveShadow>
        <boxGeometry args={[0.5, 5, 100]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>

      {/* Buildings */}
      {buildings.map((building, idx) => (
        <mesh key={`building-${idx}`} ref={BuildingRefs[idx][0]} castShadow receiveShadow>
          <boxGeometry args={building.size} />
          <meshStandardMaterial 
            color={building.color}
            roughness={0.8}
          />
        </mesh>
      ))}

      {/* Obstacles */}
      {obstacles.map((obs, idx) => (
        <mesh key={`obstacle-${idx}`} ref={ObstacleRefs[idx][0]} castShadow receiveShadow>
          <boxGeometry args={obs.size} />
          <meshStandardMaterial 
            color="#8b6914"
            roughness={0.7}
          />
        </mesh>
      ))}

      {/* Trees */}
      {[
        [-25, 0, -25],
        [25, 0, -25],
        [-25, 0, 25],
        [25, 0, 25],
        [0, 0, -30],
        [30, 0, 0]
      ].map((pos, idx) => (
        <group key={`tree-${idx}`} position={pos}>
          {/* Trunk */}
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.4, 3, 8]} />
            <meshStandardMaterial color="#4a2511" />
          </mesh>
          {/* Leaves */}
          <mesh position={[0, 4, 0]} castShadow>
            <sphereGeometry args={[2, 8, 8]} />
            <meshStandardMaterial color="#228b22" />
          </mesh>
        </group>
      ))}

      {/* Lights */}
      {[
        [-15, 0, -15],
        [15, 0, -15],
        [-15, 0, 15],
        [15, 0, 15]
      ].map((pos, idx) => (
        <group key={`light-${idx}`} position={pos}>
          {/* Pole */}
          <mesh position={[0, 2, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 4, 8]} />
            <meshStandardMaterial color="#333333" metalness={0.6} />
          </mesh>
          {/* Lamp */}
          <mesh position={[0, 4.2, 0]}>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial 
              color="#ffffaa"
              emissive="#ffffaa"
              emissiveIntensity={1}
            />
          </mesh>
          {/* Light */}
          <pointLight position={[0, 4, 0]} intensity={0.5} distance={15} color="#ffffaa" />
        </group>
      ))}
    </group>
  )
}

export default Map
