import { Vector3, type Vector3Tuple } from 'three'

/**
 * Paramecium layout, mapped from the labelled diagram (anterior at the top).
 *
 * The body is a slipper-shaped spindle along Y: rounded front, tapering to a blunt point behind.
 * P. caudatum is 170–330 µm long, so 1 unit ≈ 25 µm here. Organelles are enlarged
 * relative to the cell so they read clearly, as in the diagram.
 *
 * The oral side faces +X: the oral groove is pressed into the body surface on that side and runs
 * obliquely from the front of the cell to about its middle, where it leads into the buccal
 * overture and cell mouth. The cutaway (along Z) slices the cell lengthwise through the groove.
 */

export const BODY = {
  top: 5,
  length: 10,
  radius: 2.0,
  depthScale: 0.7, // slightly flattened
}

export const bodyY = (s: number) => BODY.top - BODY.length * s
export const bodyS = (y: number) => (BODY.top - y) / BODY.length

/** Normalised half-width: rounded front, blunt-pointed back. */
export function bodyProfile(s: number): number {
  const c = Math.min(Math.max(s, 0), 1)
  if (c < 0.5) return Math.pow(Math.sin((c / 0.5) * (Math.PI / 2)), 0.55)
  return Math.pow((1 - c) / 0.5, 0.6)
}

export const bodyRadius = (s: number) => BODY.radius * bodyProfile(s)

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1)
  return t * t * (3 - 2 * t)
}

export const GROOVE = { start: 0.16, end: 0.56 }

/** Angle (around the long axis) of the groove's centre line: oblique across the oral side. */
export const grooveAngle = (s: number) => 0.1 - (s - GROOVE.start) * 0.6

/** How deep the groove presses into the body (fraction of the local radius). */
export const grooveDepth = (s: number) =>
  0.34 * smooth(GROOVE.start, 0.3, s) * (1 - smooth(0.5, GROOVE.end, s)) + 0.08 * Math.exp(-(((s - 0.5) / 0.04) ** 2))

export const grooveWidth = (s: number) => 0.62 - 0.45 * (s - GROOVE.start)

const wrapAngle = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

/** 0..1 profile of the groove depression at (s, phi). */
export function grooveFactor(s: number, phi: number): number {
  const d = wrapAngle(phi - grooveAngle(s)) / grooveWidth(s)
  return grooveDepth(s) * Math.exp(-d * d)
}

/**
 * Point on the cell surface (scale 1) or inside it (scale < 1).
 * phi is the angle around the long axis: 0 → +X (oral side), π/2 → +Z (toward the viewer).
 */
export function bodyPoint(s: number, phi: number, scale = 1, groove = true, target = new Vector3()): Vector3 {
  const r = bodyRadius(s) * scale * (groove ? 1 - grooveFactor(s, phi) : 1)
  return target.set(Math.cos(phi) * r, bodyY(s), Math.sin(phi) * r * BODY.depthScale)
}

export function insideBody(p: Vector3, margin = 0.9): boolean {
  const s = bodyS(p.y)
  if (s < 0 || s > 1) return false
  const r = bodyRadius(s) * margin
  return p.x * p.x + (p.z / BODY.depthScale) ** 2 <= r * r
}

// ---------------------------------------------------------------------------
// Oral apparatus and anal pore
// ---------------------------------------------------------------------------

export const OVERTURE_S = 0.53
/** Where the groove opens into the buccal cavity. */
export const overturePoint = () => bodyPoint(OVERTURE_S, grooveAngle(OVERTURE_S), 1.0)
/** Path of the buccal cavity: from the overture, inward and backward to the cell mouth. */
export const buccalPath = (): Vector3[] => [
  overturePoint(),
  bodyPoint(0.56, grooveAngle(0.56), 0.74, false),
  bodyPoint(0.6, grooveAngle(0.6) - 0.25, 0.52, false),
]
export const cytostomePoint = () => buccalPath()[2]

export const ANAL_PORE = { s: 0.74, phi: -0.05 }

// ---------------------------------------------------------------------------
// Interior
// ---------------------------------------------------------------------------

export const MACRONUCLEUS = { position: new Vector3(-0.45, -0.1, 0), radii: new Vector3(0.7, 1.15, 0.55) }
export const MICRONUCLEUS = { position: new Vector3(0.28, 0.85, 0.15), radius: 0.2 }

/** The two contractile vacuoles near the back (dorsal) surface, one at each end. */
export const CONTRACTILE_VACUOLES: { position: Vector3; radius: number; armLength: number }[] = [
  { position: new Vector3(-0.67, bodyY(0.2), -0.3), radius: 0.3, armLength: 0.55 },
  { position: new Vector3(-0.62, bodyY(0.72), -0.25), radius: 0.28, armLength: 0.5 },
]
export const RADIATING_CANALS_PER_VACUOLE = 7

export interface FoodVacuolePlacement {
  position: Vector3Tuple
  radius: number
  /** 0 = freshly formed (full), 1 = digested and shrunken. */
  digestion: number
}

/** Food vacuoles along the cyclosis route, from the cell mouth around to the anal pore. */
export const FOOD_VACUOLES: FoodVacuolePlacement[] = [
  { position: [0.8, -1.3, -0.18], radius: 0.3, digestion: 0 }, // just pinched off at the cell mouth
  { position: [0.3, -3.0, 0.1], radius: 0.26, digestion: 0.15 },
  { position: [-0.15, -3.7, -0.05], radius: 0.22, digestion: 0.25 },
  { position: [-0.9, 1.5, 0.15], radius: 0.25, digestion: 0.4 },
  { position: [-0.35, 3.3, 0.1], radius: 0.27, digestion: 0.5 },
  { position: [0.4, 2.3, 0.0], radius: 0.28, digestion: 0.65 },
  { position: [0.35, 1.25, -0.1], radius: 0.24, digestion: 0.8 },
  { position: [0.95, -2.42, 0.0], radius: 0.2, digestion: 1 }, // spent, at the anal pore
]
