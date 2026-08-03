// Shared lesson data lives here so the UI files stay small and focused.
export const colorOptions = [
  { label: 'Ocean', value: '#4f8cff' },
  { label: 'Sunset', value: '#ff8c42' },
  { label: 'Mint', value: '#5ce1a6' },
  { label: 'Rose', value: '#ff6b8b' },
]

// Each note explains one concept that appears in the app.
export const studyNotes = [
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
    description: 'Ambient, directional, and point lights make the object readable.',
  },
  {
    title: 'Events',
    description: 'Hover and click handlers make the scene interactive.',
  },
  {
    title: 'React state',
    description: 'State drives the selected object, color, and scene settings.',
  },
]

// Geometry options are separated so the beginner can compare shapes easily.
export const geometryOptions = [
  { label: 'Cube', value: 'box' },
  { label: 'Sphere', value: 'sphere' },
  { label: 'Torus', value: 'torus' },
]

export function getGeometryLabel(geometryType) {
  return geometryOptions.find((option) => option.value === geometryType)?.label ?? 'Cube'
}