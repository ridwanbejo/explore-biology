import type { ThreeElements } from '@react-three/fiber'
import { BackSide, CylinderGeometry, Euler, FrontSide, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { ellipsoidValue, parametricGeometry, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import {
  bodyPoint,
  bodyRadius,
  CONTRACTILE_VACUOLES,
  FOOD_VACUOLES,
  grooveFactor,
  insideBody,
  MACRONUCLEUS,
  MICRONUCLEUS,
} from '../data/layout'

const UP = new Vector3(0, 1, 0)

/** Cell surface; `dimples` adds the fine pattern of surface depressions on the pellicle. */
export const shellGeometry = (scale: number, dimples: boolean) =>
  cached(`paramecium-shell-${scale}-${dimples}`, () =>
    parametricGeometry(
      (u, v, target) => {
        const s = v
        const phi = u * Math.PI * 2
        bodyPoint(s, phi, scale, true, target)
        if (dimples) {
          const k = 1 + 0.006 * Math.cos(phi * 70) * Math.cos(s * 110)
          target.x *= k
          target.z *= k
        }
      },
      240,
      170,
    ),
  )

/** Outward surface normal at (s, phi), by finite differences on the surface function. */
export function surfaceFrame(s: number, phi: number) {
  const p = bodyPoint(s, phi)
  const ps = bodyPoint(Math.min(s + 0.002, 1), phi).sub(p) // toward the posterior
  const pp = bodyPoint(s, phi + 0.002).sub(p)
  const normal = new Vector3().crossVectors(pp, ps).normalize()
  if (normal.dot(new Vector3(p.x, 0, p.z)) < 0) normal.negate()
  return { point: p, normal, posterior: ps.normalize() }
}

// ---------------------------------------------------------------------------
// Pellicle (+ trichocysts embedded just beneath it)
// ---------------------------------------------------------------------------
const trichocystGeometry = () => cached('paramecium-trichocyst-geo', () => smoothSphere(1, 10, 8))

function trichocystMatrices(): Matrix4[] {
  return cached('paramecium-trichocysts', () => {
    const rng = createRng(611)
    const q = new Quaternion()
    const out: Matrix4[] = []
    for (let i = 0; i < 520; i++) {
      const s = rand(rng, 0.03, 0.97)
      const phi = rng() * Math.PI * 2
      if (grooveFactor(s, phi) > 0.05) continue
      const { normal } = surfaceFrame(s, phi)
      const p = bodyPoint(s, phi, 0.95)
      q.setFromUnitVectors(UP, normal)
      out.push(new Matrix4().compose(p, q, new Vector3(0.022, 0.11, 0.022)))
    }
    return out
  })
}

export function Pellicle(props: ThreeElements['group']) {
  const shell = useOrganelleMaterial({
    color: '#8fb0e0',
    roughness: 0.4,
    clearcoat: 0.8,
    clearcoatRoughness: 0.3,
    sheen: 0.5,
    sheenColor: '#dbe8ff',
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
  const trichocyst = useOrganelleMaterial({ color: '#6d86b5', roughness: 0.5, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={shellGeometry(1, true)} material={shell} renderOrder={2} raycast={clippedMeshRaycast} />
      <InstancedParts geometry={trichocystGeometry()} material={trichocyst} matrices={trichocystMatrices()} clipped />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Cilia: rows over the whole surface, tilted in a wave pattern (metachronal waves)
// ---------------------------------------------------------------------------
export const ciliumGeometry = () => cached('paramecium-cilium-geo', () => new CylinderGeometry(0.008, 0.006, 1, 3, 1))

/** Matrix for one cilium rooted at (s, phi), leaning back by `lean` radians. */
export function ciliumMatrix(s: number, phi: number, length: number, lean: number): Matrix4 {
  const { point, normal, posterior } = surfaceFrame(s, phi)
  const dir = normal.clone().multiplyScalar(Math.cos(lean)).addScaledVector(posterior, Math.sin(lean)).normalize()
  const pos = point.addScaledVector(dir, length / 2)
  return new Matrix4().compose(pos, new Quaternion().setFromUnitVectors(UP, dir), new Vector3(1, length, 1))
}

function ciliaMatrices(): Matrix4[] {
  return cached('paramecium-cilia', () => {
    const rng = createRng(1234)
    const out: Matrix4[] = []
    const rows = 70
    for (let i = 1; i < rows; i++) {
      const s = i / rows
      const circumference = 2 * Math.PI * bodyRadius(s)
      const count = Math.max(6, Math.round(circumference * 9))
      for (let j = 0; j < count; j++) {
        const phi = ((j + (i % 2) * 0.5) / count) * Math.PI * 2
        if (grooveFactor(s, phi) > 0.08) continue // the oral groove has its own cilia
        // Neighbouring cilia beat slightly out of step, so the lean varies in travelling waves.
        const lean = 0.55 + 0.4 * Math.sin(s * Math.PI * 18 - phi * 3)
        out.push(ciliumMatrix(s, phi, rand(rng, 0.27, 0.36), lean))
      }
    }
    return out
  })
}

export function Cilia(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#5a6f8f', roughness: 0.6, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={ciliumGeometry()} material={material} matrices={ciliaMatrices()} clipped />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Cytoplasm: the inner wall seen through the cutaway, plus scattered granules
// ---------------------------------------------------------------------------
const granuleGeometry = () => cached('paramecium-granule-geo', () => smoothSphere(1, 12, 8))

function granuleMatrices(): Matrix4[] {
  return cached('paramecium-granules', () => {
    const rng = createRng(4321)
    const out: Matrix4[] = []
    const p = new Vector3()
    const q = new Quaternion()
    const e = new Euler()
    const avoidMacro = MACRONUCLEUS.radii.clone().addScalar(0.15)
    let guard = 0
    while (out.length < 70 && guard++ < 6000) {
      p.set(rand(rng, -1.9, 1.9), rand(rng, -4.6, 4.6), rand(rng, -1.3, 1.3))
      if (!insideBody(p, 0.82)) continue
      if (ellipsoidValue(p, avoidMacro, MACRONUCLEUS.position) < 1) continue
      if (p.distanceTo(MICRONUCLEUS.position) < 0.4) continue
      if (CONTRACTILE_VACUOLES.some((c) => c.position.distanceTo(p) < c.radius + c.armLength + 0.1)) continue
      if (FOOD_VACUOLES.some((f) => p.distanceTo(new Vector3(...f.position)) < f.radius + 0.15)) continue
      const size = rand(rng, 0.04, 0.09)
      q.setFromEuler(e.set(rng() * 3, rng() * 3, rng() * 3))
      out.push(new Matrix4().compose(p.clone(), q, new Vector3(size * 1.8, size, size)))
    }
    return out
  })
}

export function Cytoplasm(props: ThreeElements['group']) {
  const wall = useOrganelleMaterial({
    color: '#a9c4ec',
    emissive: '#a9c4ec',
    emissiveIntensity: 0.2,
    roughness: 0.9,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  const granules = useOrganelleMaterial({ color: '#b03a48', roughness: 0.5, clearcoat: 0.4 })
  return (
    <group {...props}>
      <mesh geometry={shellGeometry(0.97, false)} material={wall} raycast={clippedMeshRaycast} />
      <InstancedParts geometry={granuleGeometry()} material={granules} matrices={granuleMatrices()} />
    </group>
  )
}
