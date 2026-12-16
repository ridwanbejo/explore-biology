import { type BufferGeometry, Vector3, type Vector3Tuple } from 'three'
import { cached } from '../../../engine/lib/cache'
import { parametricGeometry } from '../../../engine/lib/geometry'

/**
 * Amoeba layout, mapped from the labelled diagram (viewed from the side that faces the camera).
 *
 * The cell is one star-shaped surface: a rounded body of radius BODY_R0 plus a handful of blunt
 * lobes (pseudopods) that sit where the lobes are in the diagram. Because the surface is a single
 * function of direction, the membrane, the ectoplasm layer and the endoplasm wall are all the same
 * outline at different scales, and the inside test for placing organelles is exact.
 *
 * Amoeba proteus is 220-760 µm long, so 1 unit is roughly 70 µm here. Pseudopods are not fixed
 * structures: the diagram shows one moment, and the real cell reshapes constantly.
 */

/** The cell is flattened front-to-back, like an amoeba crawling on a slide. */
export const Z_SCALE = 0.5
export const BODY_R0 = 2.6

/** How much of the outline is drawn as ectoplasm: the clear outer layer. */
export const SHELL = { membrane: 1, ectoplasm: 0.955, endoplasm: 0.86 } as const

export interface Lobe {
  /** Direction in the picture plane, degrees anticlockwise from +X. */
  angle: number
  /** Distance from the centre to the tip of the lobe. */
  tip: number
  /** Angular half-width in radians. */
  width: number
}

/** Lobes read off the diagram: the top one is the labelled "pseudopod". */
export const LOBES: Lobe[] = [
  { angle: 103, tip: 4.5, width: 0.5 },
  { angle: 153, tip: 5.0, width: 0.45 },
  { angle: 197, tip: 4.9, width: 0.3 },
  { angle: 222, tip: 4.5, width: 0.3 },
  { angle: 274, tip: 4.3, width: 0.55 },
  { angle: 326, tip: 4.2, width: 0.42 },
  { angle: 3, tip: 5.4, width: 0.55 },
  { angle: 43, tip: 3.3, width: 0.3 },
  { angle: 128, tip: 3.4, width: 0.26 },
]

const ELEVATION_STRETCH = 2 // lobes are thicker in z than they are wide, so they read as rounded fingers
const NORM = 6 // soft-maximum exponent, merges lobes smoothly into the body
const LOBE_RAD = LOBES.map((l) => ({ ...l, angle: (l.angle * Math.PI) / 180 }))

const wrapPi = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

/**
 * Radius of the outline in direction `dir` (a unit vector in "unflattened" space:
 * z has not been multiplied by Z_SCALE yet).
 */
export function reachAt(dir: Vector3): number {
  const phi = Math.atan2(dir.y, dir.x)
  const el = Math.asin(Math.min(Math.max(dir.z, -1), 1)) / ELEVATION_STRETCH
  let sum = BODY_R0 ** NORM
  for (const l of LOBE_RAD) {
    const dphi = wrapPi(phi - l.angle)
    const a = Math.hypot(dphi, el)
    sum += (l.tip * Math.exp(-((a / l.width) ** 3))) ** NORM
  }
  return sum ** (1 / NORM)
}

/** Point on the outline along `dir`, scaled by `scale` (< 1 is inside the cell). */
export function surfacePoint(dir: Vector3, scale = 1, target = new Vector3()): Vector3 {
  const r = reachAt(dir) * scale
  return target.set(dir.x * r, dir.y * r, dir.z * r * Z_SCALE)
}

const tmp = new Vector3()

/** True if p lies inside the outline scaled by `margin`. */
export function insideCell(p: Vector3, margin = 1): boolean {
  tmp.set(p.x, p.y, p.z / Z_SCALE)
  const rho = tmp.length()
  if (rho === 0) return true
  return rho < reachAt(tmp.divideScalar(rho)) * margin
}

/** Triangles whose centre is farther out than this belong to a pseudopod rather than the body. */
export const PSEUDOPOD_REACH = 3.1

const shellKey = (scale: number) => `amoeba-shell-${scale}`

/** The full outline surface at `scale`, with outward-facing triangles. */
export function shellGeometry(scale: number): BufferGeometry {
  return cached(shellKey(scale), () => {
    const dir = new Vector3()
    return parametricGeometry(
      (u, v, target) => {
        const phi = u * Math.PI * 2
        const theta = (1 - v) * Math.PI
        dir.set(Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta))
        surfacePoint(dir, scale, target)
      },
      200,
      130,
    )
  })
}

/**
 * Half of a shell: only the triangles that belong to a pseudopod (`lobes = true`),
 * or only the ones on the body. The two halves share vertices, so the seam is invisible.
 */
export function shellPart(scale: number, lobes: boolean): BufferGeometry {
  return cached(`${shellKey(scale)}-${lobes ? 'lobes' : 'body'}`, () => {
    const src = shellGeometry(scale)
    const pos = src.attributes.position
    const index = src.index!
    const kept: number[] = []
    const c = new Vector3()
    const p = new Vector3()
    for (let t = 0; t < index.count; t += 3) {
      c.set(0, 0, 0)
      for (let k = 0; k < 3; k++) c.add(p.fromBufferAttribute(pos, index.getX(t + k)))
      c.divideScalar(3)
      c.z /= Z_SCALE
      const rho = c.length()
      const isLobe = rho > 0 && reachAt(c.divideScalar(rho)) > PSEUDOPOD_REACH
      if (isLobe === lobes) kept.push(index.getX(t), index.getX(t + 1), index.getX(t + 2))
    }
    const g = src.clone()
    g.setIndex(kept)
    return g
  })
}

// ---------------------------------------------------------------------------
// Organelles
// ---------------------------------------------------------------------------

export const NUCLEUS = { position: new Vector3(-0.1, -0.6, 0), radii: new Vector3(0.95, 0.95, 0.55) }

export const CONTRACTILE_VACUOLE = { position: new Vector3(1.75, 0.75, 0.15), radius: 0.62 }

export interface FoodVacuolePlacement {
  position: Vector3Tuple
  radius: number
  /** Number of pieces of prey inside. */
  pieces: number
  /** What the prey is: green algae, or darker animal prey and debris. */
  kind: 'alga' | 'prey'
}

/** Food vacuoles, placed where the diagram shows them (a dark mass in the largest). */
export const FOOD_VACUOLES: FoodVacuolePlacement[] = [
  { position: [-1.3, 0.45, 0.1], radius: 0.34, pieces: 2, kind: 'alga' },
  { position: [3.25, 0.55, -0.1], radius: 0.5, pieces: 3, kind: 'prey' },
  { position: [2.5, -1.7, 0.05], radius: 0.5, pieces: 5, kind: 'prey' },
  { position: [-2.6, 0.9, 0], radius: 0.22, pieces: 1, kind: 'alga' },
  { position: [0.4, 1.9, -0.1], radius: 0.22, pieces: 1, kind: 'prey' },
]

/** Point on the outline of the lobe at `angleDeg`, `fraction` of the way out (0 = centre, 1 = surface). */
export function lobePoint(angleDeg: number, fraction: number, z = 0): Vector3Tuple {
  const a = (angleDeg * Math.PI) / 180
  const dir = new Vector3(Math.cos(a), Math.sin(a), 0)
  const r = reachAt(dir) * fraction
  return [dir.x * r, dir.y * r, z]
}
