import type { ThreeElements } from '@react-three/fiber'
import { Vector3 } from 'three'
import { CELL_RADII, CENTROSOME_POSITION, NUCLEUS_CENTER, NUCLEUS_RADII } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import {
  clampIntoEllipsoid,
  ellipsoidSurfacePoint,
  mergedTubes,
  pushOutOfEllipsoid,
  randomPointInEllipsoid,
} from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, fbm3, rand, randomDirection } from '../../../engine/lib/random'

const NUCLEUS_AVOID = NUCLEUS_RADII.clone().addScalar(0.3)

// ---------------------------------------------------------------------------
// Microtubules: radiate from the centrosome to the cell periphery
// ---------------------------------------------------------------------------
export const microtubuleGeometry = () =>
  cached('microtubules', () => {
    const rng = createRng(9001)
    const dir = new Vector3()
    const paths: Vector3[][] = []
    for (let i = 0; i < 30; i++) {
      randomDirection(rng, dir)
      dir.z *= 0.5
      dir.normalize()
      const start = CENTROSOME_POSITION.clone().addScaledVector(dir, 0.3)
      const end = ellipsoidSurfacePoint(dir.clone().add(CENTROSOME_POSITION.clone().multiplyScalar(0.15)).normalize(), CELL_RADII, 0.9)
      const pts = [start]
      for (const t of [0.25, 0.5, 0.75]) {
        const p = start.clone().lerp(end, t)
        p.x += rand(rng, -0.15, 0.15)
        p.y += rand(rng, -0.15, 0.15)
        p.z += rand(rng, -0.1, 0.1)
        pushOutOfEllipsoid(p, NUCLEUS_CENTER, NUCLEUS_AVOID)
        clampIntoEllipsoid(p, CELL_RADII, 0.9)
        pts.push(p)
      }
      pts.push(end)
      paths.push(pts)
    }
    return mergedTubes(paths, 0.028, { tubularSegments: 48, radialSegments: 6 })
  })

// ---------------------------------------------------------------------------
// Microfilaments (actin): a dense cortex under the membrane plus a few interior strands
// ---------------------------------------------------------------------------
export const microfilamentGeometry = () =>
  cached('microfilaments', () => {
    const rng = createRng(5150)
    const paths: Vector3[][] = []
    const d0 = new Vector3()
    const axis = new Vector3()
    const tmp = new Vector3()

    for (let i = 0; i < 46; i++) {
      randomDirection(rng, d0)
      randomDirection(rng, tmp)
      axis.crossVectors(d0, tmp).normalize()
      const span = rand(rng, 0.5, 1.1)
      const pts: Vector3[] = []
      for (let s = 0; s <= 9; s++) {
        const dir = d0.clone().applyAxisAngle(axis, (s / 9) * span)
        const wobble = 0.02 * fbm3(dir.x * 6 + i, dir.y * 6, dir.z * 6)
        pts.push(ellipsoidSurfacePoint(dir, CELL_RADII, 0.915 + wobble))
      }
      paths.push(pts)
    }

    const dir = new Vector3()
    for (let i = 0; i < 14; i++) {
      const start = randomPointInEllipsoid(rng, CELL_RADII, 0.75)
      pushOutOfEllipsoid(start, NUCLEUS_CENTER, NUCLEUS_AVOID)
      randomDirection(rng, dir)
      const side = new Vector3().crossVectors(dir, new Vector3(0, 0, 1)).normalize()
      const pts: Vector3[] = []
      for (let s = 0; s < 8; s++) {
        const p = start.clone().addScaledVector(dir, s * 0.22).addScaledVector(side, Math.sin(s * 1.3 + i) * 0.08)
        clampIntoEllipsoid(p, CELL_RADII, 0.9)
        pts.push(p)
      }
      paths.push(pts)
    }
    return mergedTubes(paths, 0.012, { tubularSegments: 40, radialSegments: 4 })
  })

// ---------------------------------------------------------------------------
// Intermediate filaments: wavy ropes from the nuclear envelope out to the cortex
// ---------------------------------------------------------------------------
export const intermediateFilamentGeometry = () =>
  cached('intermediate-filaments', () => {
    const rng = createRng(777)
    const paths: Vector3[][] = []
    const dir = new Vector3()
    const jitter = new Vector3()
    for (let i = 0; i < 20; i++) {
      randomDirection(rng, dir)
      dir.z *= 0.6
      dir.normalize()
      const start = new Vector3(dir.x * NUCLEUS_RADII.x, dir.y * NUCLEUS_RADII.y, dir.z * NUCLEUS_RADII.z)
        .multiplyScalar(1.03)
        .add(NUCLEUS_CENTER)
      const outward = dir.clone().addScaledVector(randomDirection(rng, jitter), 0.6).normalize()
      if (outward.x < -0.2) outward.x = Math.abs(outward.x) // most of the cell lies to the right of the nucleus
      const end = ellipsoidSurfacePoint(outward, CELL_RADII, 0.9)
      const side = new Vector3().subVectors(end, start).cross(new Vector3(0, 0, 1)).normalize()
      const pts: Vector3[] = []
      for (let s = 0; s <= 8; s++) {
        const t = s / 8
        const p = start
          .clone()
          .lerp(end, t)
          .addScaledVector(side, Math.sin(t * Math.PI * 3 + i) * 0.18 * Math.sin(t * Math.PI))
        if (s > 0) pushOutOfEllipsoid(p, NUCLEUS_CENTER, NUCLEUS_AVOID)
        clampIntoEllipsoid(p, CELL_RADII, 0.9)
        pts.push(p)
      }
      paths.push(pts)
    }
    return mergedTubes(paths, 0.02, { tubularSegments: 56, radialSegments: 5 })
  })

export function Microtubules(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#cbb89d', roughness: 0.5, clearcoat: 0.3 })
  return (
    <group {...props}>
      <mesh geometry={microtubuleGeometry()} material={material} />
    </group>
  )
}

export function Microfilaments(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#7cb342', roughness: 0.55 })
  return (
    <group {...props}>
      <mesh geometry={microfilamentGeometry()} material={material} />
    </group>
  )
}

export function IntermediateFilaments(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#b07aa1', roughness: 0.55 })
  return (
    <group {...props}>
      <mesh geometry={intermediateFilamentGeometry()} material={material} />
    </group>
  )
}
