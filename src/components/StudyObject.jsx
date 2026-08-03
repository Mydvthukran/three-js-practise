import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'

// This component owns the visible object in the scene.
export function StudyObject({ color, geometryType, spinning }) {
  const meshRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  // useFrame updates the object every rendered frame.
  useFrame((state, delta) => {
    if (!meshRef.current) {
      return
    }

    if (spinning) {
      meshRef.current.rotation.x += delta * 0.7
      meshRef.current.rotation.y += delta * 0.9
    }

    // Hovering makes the object a little larger so the interaction is obvious.
    meshRef.current.scale.setScalar(isHovered ? 1.18 : 1)
  })

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, 0]}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
      onClick={() => {
        if (meshRef.current) {
          meshRef.current.rotation.y += Math.PI / 6
        }
      }}
    >
      {geometryType === 'sphere' ? (
        <sphereGeometry args={[1, 32, 32]} />
      ) : geometryType === 'torus' ? (
        <torusGeometry args={[0.85, 0.35, 16, 48]} />
      ) : (
        <boxGeometry args={[1.5, 1.5, 1.5]} />
      )}
      <meshStandardMaterial
        color={color}
        metalness={0.2}
        roughness={0.35}
        wireframe={isHovered}
      />
    </mesh>
  )
}