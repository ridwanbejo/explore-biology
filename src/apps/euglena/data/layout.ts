import { CatmullRomCurve3, Vector3, type Vector3Tuple } from 'three'
import { cached } from '../../../engine/lib/cache'

/**
 * Euglena layout, mapped from the general euglenid body-plan diagram (anterior at the top).
 *
 * The body is a spindle along Y: rounded front with the canal opening, tapering to a pointed tail.
 * Euglenids are typically 5–50 µm long (Leander et al. 2017), so 1 unit ≈ 4–5 µm here.
 * Internal structures are enlarged so they read clearly, as in the diagram.
 */

export const BODY = {
  top: 4.4, // y of the anterior end (canal opening)
  length: 9.8,
  radius: 2.2, // widest half-width
  depthScale: 0.8, // cells are slightly flattened front-to-back
  strips: 24, // pellicular strips (photosynthetic species have 16–120)
  twist: 1.2, // helical turns of each strip along the body
}

/** s = 0 at the anterior end, 1 at the posterior tip. */
export const bodyY = (s: number) => BODY.top - BODY.length * s
export const bodyS = (y: number) => (BODY.top - y) / BODY.length

/** Normalised half-width along the body. */
export function bodyProfile(s: number): number {
  const c = Math.min(Math.max(s, 0), 1)
  if (c < 0.3) return 0.13 + 0.87 * Math.pow(Math.sin((c / 0.3) * (Math.PI / 2)), 0.7)
  return Math.pow((1 - c) / 0.7, 0.75)
}

export const bodyRadius = (s: number) => BODY.radius * bodyProfile(s)

/** Angle offset that makes the strips spiral along the cell. */
export const stripPhase = (s: number) => s * BODY.twist * Math.PI * 2

/**
 * Point on the cell surface (scale 1) or inside it (scale < 1).
 * phi is the angle around the long axis: 0 → +X, π/2 → +Z (toward the viewer).
 */
export function bodyPoint(s: number, phi: number, scale = 1, ridges = true, target = new Vector3()): Vector3 {
  const ridge = ridges ? 1 + 0.022 * Math.cos(BODY.strips * (phi + stripPhase(s))) : 1
  const r = bodyRadius(s) * scale * ridge
  return target.set(Math.cos(phi) * r, bodyY(s), Math.sin(phi) * r * BODY.depthScale)
}

/** Is p inside the body, shrunk by `margin` (fraction of the local radius)? */
export function insideBody(p: Vector3, margin = 0.9): boolean {
  const s = bodyS(p.y)
  if (s < 0 || s > 1) return false
  const r = bodyRadius(s) * margin
  return p.x * p.x + (p.z / BODY.depthScale) ** 2 <= r * r
}

// ---------------------------------------------------------------------------
// Anterior apparatus
// ---------------------------------------------------------------------------

export const RESERVOIR = { x: 0.15, canalTop: BODY.top, canalBottom: 3.75, bottom: 2.55, radius: 0.5 }
export const BASAL_BODIES = new Vector3(0.15, 2.72, 0)
export const FEEDING_APPARATUS = { x: -0.47, top: 3.85, bottom: 2.2 }
export const EYESPOT_POSITION = new Vector3(0.68, 3.25, 0.15)
export const CONTRACTILE_VACUOLE = { position: new Vector3(0.82, 2.45, -0.05), radius: 0.34 }

/** Path of the emergent dorsal flagellum: from the basal body, up the canal, then trailing to the left. */
export const dorsalFlagellumCurve = () =>
  cached('euglena-dorsal-curve', () => {
    const control: Vector3Tuple[] = [
      [0.15, 2.72, 0],
      [0.12, 3.4, 0],
      [0.1, 4.05, 0],
      [0.05, 4.6, 0.05],
      [-0.3, 5.35, 0.2],
      [-1.1, 5.9, 0.3],
      [-2.1, 5.7, 0.2],
      [-2.8, 4.9, 0],
      [-3.1, 3.7, -0.2],
      [-3.0, 2.4, -0.1],
      [-3.4, 1.1, 0.1],
      [-3.2, -0.2, 0.2],
      [-3.6, -1.5, 0],
      [-3.3, -2.8, -0.1],
      [-3.7, -3.9, 0],
    ]
    return new CatmullRomCurve3(
      control.map((c) => new Vector3(...c)),
      false,
      'catmullrom',
      0.5,
    )
  })

/** Curve parameter where the flagellum leaves the canal (first point above the cell apex). */
export const flagellumExitT = () =>
  cached('euglena-dorsal-exit', () => {
    const curve = dorsalFlagellumCurve()
    const p = new Vector3()
    for (let i = 0; i <= 400; i++) {
      const t = i / 400
      curve.getPointAt(t, p)
      if (p.y > BODY.top) return t
    }
    return 0.25
  })

/** Curve parameter closest to a given height inside the reservoir. */
export function flagellumTAtY(y: number): number {
  const curve = dorsalFlagellumCurve()
  const p = new Vector3()
  let best = 0
  let bestD = Infinity
  for (let i = 0; i <= 200; i++) {
    const t = (i / 200) * 0.3
    curve.getPointAt(t, p)
    const d = Math.abs(p.y - y)
    if (d < bestD) {
      bestD = d
      best = t
    }
  }
  return best
}

export const PARAXIAL_SWELLING_Y = 3.25

// ---------------------------------------------------------------------------
// Interior
// ---------------------------------------------------------------------------

export const NUCLEUS_CENTER = new Vector3(0, -0.35, 0)
export const NUCLEUS_RADII = new Vector3(1.0, 1.05, 0.85)
export const NUCLEOLUS = { position: new Vector3(0.05, -0.4, 0.05), radius: 0.3 }

export const GOLGI_POSITION = new Vector3(0.95, 1.5, 0.1)
export const PHAGOSOME = { position: new Vector3(-1.25, 0.95, -0.1), radius: 0.3 }
export const LYSOSOME = { position: new Vector3(-1.55, 0.55, 0.15), radius: 0.14 }

export interface ChloroplastPlacement {
  position: Vector3
  /** In-plane rotation (radians); the cut-open face always points at the viewer (+Z). */
  rotation: number
  /** Half-length of the plastid (world units). */
  size: number
}

function chloroplast(s: number, side: 1 | -1, k: number, z: number, rotDeg: number, size: number): ChloroplastPlacement {
  return {
    position: new Vector3(side * bodyRadius(s) * k, bodyY(s), z),
    rotation: (rotDeg * Math.PI) / 180,
    size,
  }
}

/** Disc-shaped plastids around the nucleus and toward the tail, as in the diagram. */
export const CHLOROPLASTS: ChloroplastPlacement[] = [
  chloroplast(0.26, -1, 0.62, 0.15, 20, 0.5),
  chloroplast(0.48, 1, 0.7, -0.1, 90, 0.48),
  chloroplast(0.48, -1, 0.7, 0.1, 90, 0.48),
  chloroplast(0.36, 1, 0.7, 0.2, -25, 0.45),
  chloroplast(0.64, 1, 0.55, 0.1, 70, 0.38),
  chloroplast(0.64, -1, 0.55, -0.15, 110, 0.38),
  chloroplast(0.77, 1, 0.35, 0, 80, 0.3),
  chloroplast(0.85, -1, 0.3, 0.05, 95, 0.24),
]

/** Unit chloroplast proportions (multiplied by placement.size). */
export const PLASTID_SHAPE = { halfLength: 1, halfThickness: 0.42, halfDepth: 0.85 }
