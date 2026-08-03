import { Canvas } from '@react-three/fiber'

import { StudyObject } from './StudyObject.jsx'

// This file focuses only on the Three.js scene setup.
export function Scene({ color, geometryType, spinning, lightStrength }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      {/* A dark background makes the material color easier to see. */}
      <color attach="background" args={['#0b1020']} />
      {/* Fog gives the scene a little depth. */}
      <fog attach="fog" args={['#0b1020', 6, 12]} />
      <ambientLight intensity={0.35 + lightStrength * 0.15} />
      <directionalLight position={[3, 4, 5]} intensity={lightStrength} />
      <pointLight position={[-3, -2, 3]} intensity={lightStrength * 1.4} color={color} />
      {/* GridHelper acts like a floor guide while learning 3D space. */}
      <gridHelper args={[12, 12, '#25304d', '#182036']} position={[0, -2, 0]} />
      <StudyObject color={color} geometryType={geometryType} spinning={spinning} />
    </Canvas>
  )
}