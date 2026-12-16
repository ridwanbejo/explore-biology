import { Vector3, type Vector3Tuple } from 'three'

/**
 * Scene layout, mapped from the 2D reference diagram ("Typical human cell").
 *
 * Units: 1 unit ≈ 1.7 µm if the cell is ~20 µm across. Organelle sizes are exaggerated
 * relative to the cell (as in the textbook figure) so they read clearly.
 * Axes: +X right, +Y up, +Z toward the viewer. The cell is flattened in Z like a cell
 * spread on a culture dish. The cutaway plane slices along Z.
 */

export const CELL_RADII = new Vector3(6, 4.8, 2.6)

export const NUCLEUS_CENTER = new Vector3(-2.5, 0.1, 0)
export const NUCLEUS_RADII = new Vector3(2, 2, 1.7)

export const NUCLEOLUS_POSITION = new Vector3(-2.85, -0.2, 0.15)
export const NUCLEOLUS_RADIUS = 0.55

export const GOLGI_POSITION = new Vector3(-2.7, -2.95, 0)

export const SMOOTH_ER_CENTER = new Vector3(1.1, -0.9, 0)
export const SMOOTH_ER_EXTENT = new Vector3(0.9, 0.7, 0.45)

export const CENTROSOME_POSITION = new Vector3(1.6, 1.4, 0.1)

export const VACUOLE_POSITION = new Vector3(-0.5, -3.55, 0)

export interface MitochondrionPlacement {
  position: Vector3Tuple
  /** Direction of the long axis in the XY plane, degrees from +X. */
  axisDeg: number
  /** Extra tilt about X, degrees. */
  tiltDeg?: number
  scale?: number
}

export const MITOCHONDRIA: MitochondrionPlacement[] = [
  { position: [0.4, 3.15, 0.1], axisDeg: 20 },
  { position: [2.6, 2.85, 0], axisDeg: -25, tiltDeg: 10 },
  { position: [4.45, 0.1, 0], axisDeg: 95, scale: 0.95 },
  { position: [2.3, -0.1, -1.0], axisDeg: 60, tiltDeg: -15, scale: 0.9 },
]

export interface SpherePlacement {
  position: Vector3Tuple
  radius: number
}

export const LYSOSOMES: SpherePlacement[] = [
  { position: [3.0, -1.5, 0.1], radius: 0.3 },
  { position: [3.45, -2.05, -0.15], radius: 0.24 },
  { position: [2.75, -2.35, 0.25], radius: 0.27 },
]

export const PEROXISOMES: SpherePlacement[] = [
  { position: [0.75, -3.55, 0.2], radius: 0.26 },
  { position: [1.35, -3.25, -0.15], radius: 0.22 },
  { position: [3.1, 1.6, 0.1], radius: 0.25 },
]

export const GOLGI_VESICLES: SpherePlacement[] = [
  { position: [-1.65, -3.25, 0.1], radius: 0.11 },
  { position: [-3.75, -3.05, -0.1], radius: 0.1 },
  { position: [-2.2, -3.85, 0.1], radius: 0.12 },
  { position: [-2.9, -3.75, 0.05], radius: 0.09 },
  { position: [-1.6, -2.6, 0.3], radius: 0.1 },
  { position: [-3.9, -2.4, 0.2], radius: 0.09 },
  { position: [-1.5, -2.95, 0.35], radius: 0.08 },
]

export interface SecretoryVesiclePlacement {
  /** Direction from the cell centre; the vesicle sits at `depth` × the membrane radius. */
  direction: Vector3Tuple
  depth: number
  radius: number
}

export const SECRETORY_VESICLES: SecretoryVesiclePlacement[] = [
  // Fusing with the plasma membrane (exocytosis)
  { direction: [0.42, -0.9, 0.05], depth: 0.955, radius: 0.32 },
  // On its way to the membrane
  { direction: [0.3, -0.92, 0.2], depth: 0.82, radius: 0.22 },
]
