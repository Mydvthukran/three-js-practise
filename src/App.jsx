import { useState } from 'react'

import { Scene } from './components/Scene.jsx'
import { StudyPanel } from './components/StudyPanel.jsx'
import { colorOptions, geometryOptions } from './data/threeStudyData.js'

function App() {
  const [selectedColor, setSelectedColor] = useState(colorOptions[0].value)
  const [geometryType, setGeometryType] = useState(geometryOptions[0].value)
  const [spinning, setSpinning] = useState(true)
  const [lightStrength, setLightStrength] = useState(1.4)

  return (
    <main className="app-shell">
      {/* The left panel explains the concepts, so the code is easier to study. */}
      <StudyPanel
        geometryType={geometryType}
        selectedColor={selectedColor}
        spinning={spinning}
        lightStrength={lightStrength}
        onGeometryChange={setGeometryType}
        onColorChange={setSelectedColor}
        onSpinToggle={() => setSpinning((value) => !value)}
        onLightChange={setLightStrength}
      />

      {/* The right panel renders the actual Three.js scene. */}
      <section className="canvas-panel" aria-label="Interactive 3D scene">
        <Scene
          color={selectedColor}
          geometryType={geometryType}
          spinning={spinning}
          lightStrength={lightStrength}
        />
      </section>
    </main>
  )
}

export default App