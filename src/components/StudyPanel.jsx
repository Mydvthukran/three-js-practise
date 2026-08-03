import { colorOptions, geometryOptions, getGeometryLabel, studyNotes } from '../data/threeStudyData.js'

// This panel explains the lesson and exposes the learning controls.
export function StudyPanel({
  geometryType,
  selectedColor,
  spinning,
  lightStrength,
  onGeometryChange,
  onColorChange,
  onSpinToggle,
  onLightChange,
}) {
  return (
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
              onClick={() => onGeometryChange(option.value)}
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
              onClick={() => onColorChange(option.value)}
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
            onClick={onSpinToggle}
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
            onChange={(event) => onLightChange(Number(event.target.value))}
          />
        </label>
      </div>

      <p className="hint">
        Tip: change one setting at a time and read the matching code in App.jsx so
        you can connect the UI with the Three.js concepts.
      </p>

      <p className="hint">
        Current object: {getGeometryLabel(geometryType)}.
      </p>
    </section>
  )
}