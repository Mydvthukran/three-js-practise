import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

// These are the material colors a beginner can switch between while learning.
const colorOptions = [
  { label: 'Ocean', value: '#4f8cff' },
  { label: 'Sunset', value: '#ff8c42' },
  { label: 'Mint', value: '#5ce1a6' },
  { label: 'Rose', value: '#ff6b8b' },
]

// Short notes that explain the main Three.js / React Three Fiber ideas in this file.
const studyNotes = [
  {
    title: 'Canvas',
    description: 'Canvas creates the 3D scene and connects React to Three.js.',
  },
  {
    title: 'Mesh',
    description: 'A mesh is a visible object made from geometry plus a material.',
  },
  {
    title: 'useFrame',
    description: 'useFrame runs on every animation frame and updates rotation.',
  },
  {
    title: 'Lights',
    description: 'Ambient, directional, and point lights make the cube readable.',
  },
  {
    title: 'Events',
    description: 'Hover and click handlers make the scene interactive.',
  },
  {
    title: 'useState + useEffect',
    description: 'React state drives the selected object, color, and settings.',
  },
]

const geometryOptions = [
  { label: 'Cube', value: 'box' },
  { label: 'Sphere', value: 'sphere' },
  { label: 'Torus', value: 'torus' },
]

function getGeometryLabel(geometryType) {
  return geometryOptions.find((option) => option.value === geometryType)?.label ?? 'Cube'
}

// The cube is the simplest object to study because its geometry is easy to see.
function StudyObject({ color, geometryType, spinning }) {
  const meshRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  // useFrame runs on every rendered frame, which is how we animate the object.
  useFrame((state, delta) => {
    if (!meshRef.current) {
      return
    }

    if (spinning) {
      meshRef.current.rotation.x += delta * 0.7
      meshRef.current.rotation.y += delta * 0.9
    }

    meshRef.current.scale.setScalar(isHovered ? 1.18 : 1)
  })

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, 0]}
      // Pointer events work on Three.js objects just like they do in the browser.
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

// The scene is separated into its own component so each Three.js idea stays focused.
function Scene({ color, geometryType, spinning, lightStrength }) {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <color attach="background" args={['#0b1020']} />
      {/* Fog helps you notice depth and distance in a 3D scene. */}
      <fog attach="fog" args={['#0b1020', 6, 12]} />
      <ambientLight intensity={0.35 + lightStrength * 0.15} />
      <directionalLight position={[3, 4, 5]} intensity={lightStrength} />
      <pointLight position={[-3, -2, 3]} intensity={lightStrength * 1.4} color={color} />
      {/* GridHelper gives a floor reference, which is useful when learning 3D space. */}
      <gridHelper args={[12, 12, '#25304d', '#182036']} position={[0, -2, 0]} />
      <StudyObject color={color} geometryType={geometryType} spinning={spinning} />
    </Canvas>
  )
}

function App() {
  const [selectedColor, setSelectedColor] = useState(colorOptions[0].value)
  const [geometryType, setGeometryType] = useState('box')
  const [spinning, setSpinning] = useState(true)
  const [lightStrength, setLightStrength] = useState(1.4)

  return (
    <main className="app-shell">
      <section className="study-panel">
        <p className="eyebrow">Three.js study space</p>
        <h1>Three.js feature lab for beginners</h1>
        <p className="lede">
          This version is written to help you learn the building blocks of a 3D
          scene: geometry, material, lighting, animation, and interaction.
        </p>

        <div className="palette-card">
          <span className="section-label">What to notice</span>
          <div className="concept-grid">
            {studyNotes.map((note) => (
              <article key={note.title} className="concept-card">
                <h2>{note.title}</h2>
                <p>{note.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="palette-card">
          <span className="section-label">Geometry</span>
          <div className="palette-grid">
            {geometryOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className={option.value === geometryType ? 'swatch active' : 'swatch'}
                onClick={() => setGeometryType(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="palette-card">
          <span className="section-label">Material color</span>
          <div className="palette-grid">
            {colorOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className={option.value === selectedColor ? 'swatch active' : 'swatch'}
                style={{ '--swatch-color': option.value }}
                onClick={() => setSelectedColor(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="palette-card control-stack">
          <span className="section-label">Scene controls</span>
          <label className="toggle-row">
            <span>Auto rotate</span>
            <button
              type="button"
              className={spinning ? 'toggle active' : 'toggle'}
              onClick={() => setSpinning((value) => !value)}
            >
              {spinning ? 'On' : 'Off'}
            </button>
          </label>
          <label className="slider-row">
            <span>Light intensity</span>
            <input
              type="range"
              min="0.4"
              max="2.4"
              step="0.1"
              value={lightStrength}
              onChange={(event) => setLightStrength(Number(event.target.value))}
            />
          </label>
        </div>

        <p className="hint">
          Tip: change one setting at a time and read the matching code in App.jsx
          so you can connect the UI with the Three.js concepts.
        </p>
      </section>

      <section className="canvas-panel" aria-label="Interactive 3D scene">
        <Scene
          color={selectedColor}
          geometryType={geometryType}
          spinning={spinning}
          lightStrength={lightStrength}
        />
        <div className="scene-caption">
          <strong>{getGeometryLabel(geometryType)}</strong>
          <span>Hover the object to preview wireframe, click to nudge rotation.</span>
        </div>
      </section>
    </main>
  )
}

export default App