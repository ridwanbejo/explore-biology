import { Vector3, type Vector3Tuple } from 'three'
import { createRng, rand } from '../../../engine/lib/random'

/** The cell body: a slightly flattened ellipsoid at the origin. */
export const SOMA = { radii: new Vector3(2.3, 2.0, 1.8) }

export const NUCLEUS = { position: new Vector3(0.1, 0, 0), radius: 1.0 }
export const NUCLEOLUS = { position: new Vector3(0.28, 0.1, 0.05), radius: 0.33 }

/** Golgi stack beside the nucleus. */
export const GOLGI = { position: new Vector3(-0.9, -1.15, -0.2), layers: 5 }

/** Axon geometry along +X. */
export const HILLOCK = { x0: 1.9, x1: 3.5, rStart: 0.8, rEnd: 0.26 }
export const AXON = { x0: 3.5, x1: 17, radius: 0.26 }
export const MYELIN = { count: 5, start: 4.1, pitch: 2.5, length: 2.0, radius: 0.5 }
/** Gaps between myelin segments: the nodes of Ranvier. */
export const NODE_XS = Array.from({ length: MYELIN.count - 1 }, (_, i) => MYELIN.start + MYELIN.pitch * i + MYELIN.length + (MYELIN.pitch - MYELIN.length) / 2)
export const NODE_LENGTH = MYELIN.pitch - MYELIN.length

const v = (x: number, y: number, z = 0) => new Vector3(x, y, z)

export interface Branch {
  points: Vector3[]
  radius: number
}

/** Dendritic tree: trunks leave the soma on the left, branches thin out as they split. */
export const DENDRITES: Branch[] = [
  { points: [v(-1.9, 0.6), v(-3.4, 1.4, 0.1), v(-5, 2.2)], radius: 0.3 },
  { points: [v(-3.4, 1.4, 0.1), v(-4.2, 2.8, 0.2), v(-4.8, 4.0)], radius: 0.17 },
  { points: [v(-5, 2.2), v(-6.4, 3.2, 0.2), v(-7.6, 3.6)], radius: 0.15 },
  { points: [v(-5, 2.2), v(-6.6, 1.9, -0.1), v(-8, 1.5, 0.2)], radius: 0.15 },
  { points: [v(-2.1, -0.1), v(-4, -0.2, -0.2), v(-6, -0.6), v(-7.8, -0.4, 0.1)], radius: 0.28 },
  { points: [v(-6, -0.6), v(-7, -1.8, 0.2), v(-8.2, -2.4)], radius: 0.14 },
  { points: [v(-4, -0.2, -0.2), v(-5, 1.0, 0.1), v(-5.6, 1.9)], radius: 0.13 },
  { points: [v(-1.7, -1.0), v(-3, -2.4, 0.1), v(-4.4, -3.6), v(-5.2, -5.0, 0.2)], radius: 0.28 },
  { points: [v(-3, -2.4, 0.1), v(-4.8, -2.5, -0.1), v(-6.2, -3.0, 0.1)], radius: 0.15 },
  { points: [v(-4.4, -3.6), v(-6, -4.3, 0.2), v(-7.2, -4.4)], radius: 0.13 },
  { points: [v(-0.6, 1.7), v(-1.0, 3.2, 0.1), v(-1.2, 4.6)], radius: 0.26 },
  { points: [v(-1.0, 3.2, 0.1), v(-2.4, 4.2, -0.1), v(-3.4, 5.3)], radius: 0.13 },
  { points: [v(-1.2, 4.6), v(-0.2, 5.8, 0.1), v(0.4, 6.8)], radius: 0.13 },
]

/** Axon terminal branches (telodendria) and the bulb (bouton) at the end of each. */
export const TELODENDRIA: Branch[] = [
  { points: [v(17, 0), v(18.2, 0.9), v(19.3, 1.6, 0.1)], radius: 0.12 },
  { points: [v(17, 0), v(18.4, 0), v(19.5, 0)], radius: 0.12 },
  { points: [v(17, 0), v(18.2, -0.9), v(19.3, -1.6, -0.1)], radius: 0.12 },
]
export const BOUTON_RADIUS = 0.4
export const BOUTONS: Vector3[] = [v(19.55, 1.7, 0.1), v(19.95, 0), v(19.55, -1.7, -0.1)]

/** Where each part's camera target and label sit. */
export const FOCUS: Record<string, { focus: Vector3Tuple; distance: number; label?: Vector3Tuple }> = {
  dendrite: { focus: [-5, 1.5, 0], distance: 11, label: [-6.6, 3.4, 0.3] },
  dendriticSpine: { focus: [-3.6, 1.6, 0.1], distance: 4.5, label: [-4.2, 2.3, 0.3] },
  soma: { focus: [0, 0, 0], distance: 8, label: [0, 2.3, 0.3] },
  nucleus: { focus: [0.1, 0, 0], distance: 4.2, label: [0.1, 1.2, 0.2] },
  nucleolus: { focus: [0.28, 0.1, 0.05], distance: 2.4, label: [0.5, 0.5, 0.3] },
  nissl: { focus: [-1.0, 0.9, -0.4], distance: 5, label: [-1.1, 1.5, 0.4] },
  mitochondrion: { focus: [0.9, -1.0, -0.3], distance: 4.5, label: [1.2, -1.7, 0.2] },
  golgi: { focus: [-0.9, -1.15, -0.2], distance: 3.6, label: [-0.9, -1.8, 0.3] },
  neurofilament: { focus: [8, 0, 0], distance: 10, label: [8, 0.5, 0.3] },
  axonHillock: { focus: [2.7, 0, 0], distance: 5, label: [2.7, 1.1, 0.3] },
  axon: { focus: [11, 0, 0], distance: 11, label: [14.5, 0.6, 0.3] },
  myelin: { focus: [8.5, 0, 0], distance: 8.5, label: [7.4, 0.9, 0.3] },
  nodeOfRanvier: { focus: [NODE_XS[1], 0, 0], distance: 4.5, label: [NODE_XS[1], -0.8, 0.3] },
  axonTerminal: { focus: [18.6, 0, 0], distance: 7, label: [18.6, 2.2, 0.3] },
  synapticVesicle: { focus: [19.7, 1.4, 0.1], distance: 2.6, label: [19.9, 2.5, 0.3] },
}

/** Points sampled inside the soma but outside the nucleus (for Nissl bodies and mitochondria). */
export function somaPoints(seed: number, count: number, minR: number, maxR: number): Vector3[] {
  const rng = createRng(seed)
  const out: Vector3[] = []
  let guard = 0
  while (out.length < count && guard++ < 5000) {
    const p = new Vector3(rand(rng, -1, 1), rand(rng, -1, 1), rand(rng, -1, 1))
    const r = p.length()
    if (r < minR || r > maxR) continue
    const at = new Vector3(p.x * SOMA.radii.x, p.y * SOMA.radii.y, p.z * SOMA.radii.z)
    // keep clear of the nucleus and the Golgi stack
    if (at.distanceTo(NUCLEUS.position) < NUCLEUS.radius + 0.25) continue
    if (at.distanceTo(GOLGI.position) < 0.9) continue
    out.push(at)
  }
  return out
}
