import { Quaternion, Vector3, type Vector3Tuple } from 'three'
import { cached } from '../../../engine/lib/cache'
import { createRng, rand } from '../../../engine/lib/random'
import { solveAxis, superellipsoidValue } from '../../../engine/lib/superellipsoid'

/**
 * Plant-cell layout, mapped from the labelled "plant cell structure" diagram.
 *
 * Units: 1 unit ≈ 4 µm if the cell is a ~60 µm parenchyma cell. Organelles (and the wall) are
 * enlarged so they read clearly, as in the textbook figure.
 * Axes: +X right, +Y up, +Z toward the viewer. The cutaway plane slices along Z, so the model
 * opens like the diagram: the front is removed and you look into the cell.
 */

/** Plant cells are boxy, not round: the wall holds them in shape (superellipsoid, n = 2/e = 5). */
export const SHAPE_E = 0.4

/** Outer face of the cell wall. The wall is drawn far thicker than life so that it is visible. */
export const WALL = { half: new Vector3(7.4, 5.2, 4.6), thickness: 0.5 }

/** Inner face of the wall = outer face of the plasma membrane. */
export const INNER_HALF = WALL.half.clone().subScalar(WALL.thickness)
export const MEMBRANE_HALF = INNER_HALF.clone().subScalar(0.05)
export const CYTOPLASM_HALF = INNER_HALF.clone().subScalar(0.12)

export const VACUOLE = { center: new Vector3(-1.8, 0.4, -0.4), radii: new Vector3(3.1, 2.9, 2.6) }
export const NUCLEUS = { center: new Vector3(3.7, -0.6, -0.2), radii: new Vector3(1.75, 1.85, 1.6) }
export const NUCLEOLUS = { position: new Vector3(3.85, -0.75, 0.05), radius: 0.5 }

export interface ChloroplastPlacement {
  position: Vector3Tuple
  /** In-plane rotation (degrees) of the long axis. */
  rotationDeg: number
  /** Half-length along the long axis. */
  size: number
}

export const CHLOROPLASTS: ChloroplastPlacement[] = [
  { position: [-5.5, 2.5, 0.05], rotationDeg: 40, size: 1.3 },
  { position: [0.4, 3.95, 0.1], rotationDeg: -6, size: 1.2 },
  { position: [-5.3, -2.6, 0.1], rotationDeg: 25, size: 1.15 },
]
/** Unit chloroplast proportions (multiplied by placement.size). */
export const PLASTID = { halfLength: 1, halfThickness: 0.42, halfDepth: 0.78 }

export interface MitochondrionPlacement {
  position: Vector3Tuple
  axisDeg: number
  tiltDeg?: number
}
export const MITOCHONDRIA: MitochondrionPlacement[] = [
  { position: [2.5, 3.65, 0.1], axisDeg: 5 },
  { position: [6.0, 1.9, 0.05], axisDeg: 80, tiltDeg: 8 },
  { position: [4.9, -3.8, 0.1], axisDeg: -12 },
  { position: [-3.4, -4.0, 0.1], axisDeg: 0, tiltDeg: -10 },
]

export const PEROXISOMES: { position: Vector3Tuple; radius: number }[] = [
  { position: [-5.7, 0.1, 0.1], radius: 0.3 },
  { position: [2.0, -3.4, 0.15], radius: 0.26 },
  { position: [-3.2, 4.05, 0.05], radius: 0.28 },
]

export const GOLGI = { position: [-0.3, -3.5, 0.1] as Vector3Tuple, scale: 1.15 }
export const GOLGI_VESICLES: { position: Vector3Tuple; radius: number }[] = [
  { position: [-1.7, -3.3, 0.15], radius: 0.11 },
  { position: [0.9, -2.9, -0.05], radius: 0.1 },
  { position: [-1.2, -4.2, 0.1], radius: 0.12 },
  { position: [0.6, -4.2, 0.1], radius: 0.09 },
  { position: [1.3, -3.6, 0.2], radius: 0.1 },
  { position: [-1.9, -2.85, 0.05], radius: 0.09 },
  { position: [-0.6, -2.75, 0.2], radius: 0.08 },
]

// ---------------------------------------------------------------------------
// Endoplasmic reticulum around the nucleus
// ---------------------------------------------------------------------------

export interface ErSheet {
  /** Distance factor from the nucleus surface (1 = on the envelope). */
  k: number
  az: [number, number]
  el: [number, number]
  seed: number
}

/** Stacked cisternae wrapped around the side of the nucleus that faces away from the vacuole. */
export const ER_SHEETS: ErSheet[] = [
  { k: 1.22, az: [-1.35, 1.35], el: [-0.95, 0.85], seed: 1 },
  { k: 1.4, az: [-1.25, 1.25], el: [-0.85, 0.75], seed: 2 },
  { k: 1.58, az: [-1.1, 1.1], el: [-0.7, 0.62], seed: 3 },
]

/** Point on ER sheet `s` at parameters (u, v) ∈ [0, 1]², with gentle ripples. */
export function erSheetPoint(s: ErSheet, u: number, v: number, target = new Vector3()): Vector3 {
  const az = s.az[0] + (s.az[1] - s.az[0]) * u
  const el = s.el[0] + (s.el[1] - s.el[0]) * v
  const k = s.k + 0.05 * Math.sin(az * 5 + s.seed) * Math.cos(el * 4 + s.seed * 2)
  const ce = Math.cos(el)
  return target.set(
    NUCLEUS.center.x + NUCLEUS.radii.x * k * ce * Math.cos(az),
    NUCLEUS.center.y + NUCLEUS.radii.y * k * Math.sin(el),
    NUCLEUS.center.z + NUCLEUS.radii.z * k * ce * Math.sin(az),
  )
}

/** Outward direction (from the nucleus centre) of sheet `s` at (u, v). */
export function erSheetNormal(s: ErSheet, u: number, v: number, target = new Vector3()): Vector3 {
  erSheetPoint(s, u, v, target)
  return target.sub(NUCLEUS.center).normalize()
}

// ---------------------------------------------------------------------------
// Scatter helpers
// ---------------------------------------------------------------------------

const KEEP_OUT: { c: Vector3; r: number }[] = [
  ...CHLOROPLASTS.map((c) => ({ c: new Vector3(...c.position), r: c.size + 0.5 })),
  ...MITOCHONDRIA.map((m) => ({ c: new Vector3(...m.position), r: 1.1 })),
  ...PEROXISOMES.map((p) => ({ c: new Vector3(...p.position), r: p.radius + 0.5 })),
  { c: new Vector3(...GOLGI.position), r: 1.9 },
]

/** Is p in open cytoplasm (not inside the vacuole, nucleus/ER zone, or another organelle)? */
export function inOpenCytoplasm(p: Vector3, wallMargin = 0.35): boolean {
  const inner = INNER_HALF.clone().subScalar(wallMargin)
  if (superellipsoidValue(p, inner, SHAPE_E) > 1) return false
  const v = p.clone().sub(VACUOLE.center)
  if ((v.x / VACUOLE.radii.x) ** 2 + (v.y / VACUOLE.radii.y) ** 2 + (v.z / VACUOLE.radii.z) ** 2 < 1.15) return false
  const n = p.clone().sub(NUCLEUS.center)
  if ((n.x / NUCLEUS.radii.x) ** 2 + (n.y / NUCLEUS.radii.y) ** 2 + (n.z / NUCLEUS.radii.z) ** 2 < 1.35) return false
  return KEEP_OUT.every((k) => p.distanceTo(k.c) > k.r)
}

/** Seeded random points in open cytoplasm, in the slab the cutaway shows (z from -1.4 to 0.35). */
export function scatterInCytoplasm(seed: number, count: number, zRange: [number, number] = [-1.4, 0.35]): Vector3[] {
  const rng = createRng(seed)
  const out: Vector3[] = []
  let guard = 0
  while (out.length < count && guard++ < count * 400) {
    const p = new Vector3(rand(rng, -7, 7), rand(rng, -5, 5), rand(rng, zRange[0], zRange[1]))
    if (inOpenCytoplasm(p)) out.push(p)
  }
  return out
}

// ---------------------------------------------------------------------------
// Plasmodesmata: channels through the wall (pit fields on the top and side faces)
// ---------------------------------------------------------------------------

export interface PlasmodesmaChannel {
  /** Centre of the channel, in the middle of the wall thickness. */
  position: Vector3
  /** Outward direction (the channel runs along it). */
  normal: Vector3
}

const MID_HALF = WALL.half.clone().subScalar(WALL.thickness / 2)
const CLUSTER = [
  [-0.3, 0],
  [0, 0.32],
  [0.32, 0.02],
  [0.12, -0.34],
] as const

export const plasmodesmata = (): PlasmodesmaChannel[] =>
  cached('plant-cell-plasmodesmata', () => {
    const out: PlasmodesmaChannel[] = []
    const add = (axis: 'x' | 'y', sign: 1 | -1, a: number, b: number) => {
      for (const [da, db] of CLUSTER) {
        const p = solveAxis(MID_HALF, SHAPE_E, axis, sign, a + da, b + db)
        const normal = new Vector3(axis === 'x' ? sign : 0, axis === 'y' ? sign : 0, 0)
        out.push({ position: p, normal })
      }
    }
    // top face: (x, z)
    for (const x of [-4.1, -0.4, 3.3]) add('y', 1, x, -1.3)
    // side faces: (y, z)
    for (const y of [2.3, -1.6]) add('x', -1, y, -0.9)
    for (const y of [1.0, -3.0]) add('x', 1, y, -0.9)
    return out
  })

export const Y_AXIS = new Vector3(0, 1, 0)
export const quaternionFromY = (normal: Vector3) => new Quaternion().setFromUnitVectors(Y_AXIS, normal)
