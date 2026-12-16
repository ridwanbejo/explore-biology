import { Vector3 } from 'three'

export type Rng = () => number

/**
 * Small, fast, seedable PRNG (mulberry32).
 * Every procedural asset uses a fixed seed so the cell looks identical on every load
 * (important for teaching material: "the lysosome on the right" must stay on the right).
 */
export function createRng(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const rand = (rng: Rng, min: number, max: number) => min + (max - min) * rng()

/** Uniformly distributed unit vector. */
export function randomDirection(rng: Rng, target = new Vector3()): Vector3 {
  const z = rng() * 2 - 1
  const theta = rng() * Math.PI * 2
  const s = Math.sqrt(1 - z * z)
  return target.set(s * Math.cos(theta), s * Math.sin(theta), z)
}

function hash3(x: number, y: number, z: number): number {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1274126177)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967295
}

const fade = (t: number) => t * t * (3 - 2 * t)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/** Smooth 3D value noise in the range [-1, 1]. */
export function valueNoise3(x: number, y: number, z: number): number {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const zi = Math.floor(z)
  const u = fade(x - xi)
  const v = fade(y - yi)
  const w = fade(z - zi)

  const x00 = mix(hash3(xi, yi, zi), hash3(xi + 1, yi, zi), u)
  const x10 = mix(hash3(xi, yi + 1, zi), hash3(xi + 1, yi + 1, zi), u)
  const x01 = mix(hash3(xi, yi, zi + 1), hash3(xi + 1, yi, zi + 1), u)
  const x11 = mix(hash3(xi, yi + 1, zi + 1), hash3(xi + 1, yi + 1, zi + 1), u)

  return mix(mix(x00, x10, v), mix(x01, x11, v), w) * 2 - 1
}

/** Fractal noise (sum of octaves) in roughly [-1, 1]. Used for organic membrane wobble. */
export function fbm3(x: number, y: number, z: number, octaves = 3): number {
  let sum = 0
  let amp = 0.5
  let freq = 1
  let norm = 0
  for (let i = 0; i < octaves; i++) {
    sum += amp * valueNoise3(x * freq + i * 17.31, y * freq + i * 9.17, z * freq + i * 3.71)
    norm += amp
    amp *= 0.5
    freq *= 2.03
  }
  return sum / norm
}
