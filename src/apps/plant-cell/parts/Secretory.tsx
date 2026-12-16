import type { ThreeElements } from '@react-three/fiber'
import { DoubleSide, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { mergeAll, mergedTubes, parametricGeometry, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import { ER_SHEETS, erSheetNormal, erSheetPoint, GOLGI_VESICLES, NUCLEUS, scatterInCytoplasm } from '../data/layout'

const IDENTITY = new Quaternion()
const sphere = () => cached('plant-secretory-sphere', () => smoothSphere(1, 16, 12))
const bead = () => cached('plant-ribosome-bead', () => new IcosahedronGeometry(1, 1))

// ---------------------------------------------------------------------------
// Rough ER: stacked cisternae wrapped around the nucleus
// ---------------------------------------------------------------------------
const roughErGeometry = () =>
  cached('plant-rough-er', () => mergeAll(ER_SHEETS.map((s) => parametricGeometry((u, v, t) => erSheetPoint(s, u, v, t), 56, 36))))

export function RoughER(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#e0a63e', roughness: 0.5, clearcoat: 0.5, side: DoubleSide, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={roughErGeometry()} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Ribosomes: studding the rough ER on both faces, and free in the cytosol
// ---------------------------------------------------------------------------
function ribosomeMatrices(): Matrix4[] {
  return cached('plant-ribosomes', () => {
    const rng = createRng(808)
    const out: Matrix4[] = []
    const p = new Vector3()
    const n = new Vector3()
    for (const sheet of ER_SHEETS) {
      for (let i = 0; i < 70; i++) {
        const u = rng()
        const v = rng()
        erSheetPoint(sheet, u, v, p)
        erSheetNormal(sheet, u, v, n)
        const side = i % 2 === 0 ? 1 : -1 // both faces of the cisterna
        p.addScaledVector(n, 0.04 * side)
        if (p.z > 0.4) continue
        const s = rand(rng, 0.045, 0.06)
        out.push(new Matrix4().compose(p.clone(), IDENTITY, new Vector3(s, s, s)))
      }
    }
    for (const q of scatterInCytoplasm(909, 90)) {
      const s = rand(rng, 0.045, 0.06)
      out.push(new Matrix4().compose(q, IDENTITY, new Vector3(s, s, s)))
    }
    return out
  })
}

export function Ribosomes(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#4d3b6e', roughness: 0.5, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={bead()} material={material} matrices={ribosomeMatrices()} clipped />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Smooth ER: a network of tubules leading off from the rough ER
// ---------------------------------------------------------------------------
const smoothErGeometry = () =>
  cached('plant-smooth-er', () => {
    const rng = createRng(321)
    const paths: Vector3[][] = []
    for (let i = 0; i < 15; i++) {
      const az = rand(rng, -0.6, 0.2)
      const el = rand(rng, 0.45, 1.1)
      const ce = Math.cos(el)
      const p = new Vector3(
        NUCLEUS.center.x + NUCLEUS.radii.x * 1.14 * ce * Math.cos(az),
        NUCLEUS.center.y + NUCLEUS.radii.y * 1.14 * Math.sin(el),
        NUCLEUS.center.z + NUCLEUS.radii.z * 1.14 * ce * Math.sin(az),
      )
      const path = [p.clone()]
      for (let k = 0; k < 5; k++) {
        p.add(new Vector3(rand(rng, 0.05, 0.5), rand(rng, 0.05, 0.45), rand(rng, -0.3, 0.3)))
        p.set(Math.min(p.x, 6.2), Math.min(p.y, 4.1), Math.min(Math.max(p.z, -1.8), 0.3))
        path.push(p.clone())
      }
      paths.push(path)
    }
    return mergedTubes(paths, 0.06, { radialSegments: 6 })
  })

export function SmoothER(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#e3743c', roughness: 0.45, clearcoat: 0.6, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={smoothErGeometry()} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Vesicles
// ---------------------------------------------------------------------------
function golgiVesicleMatrices(): Matrix4[] {
  return cached('plant-golgi-vesicles', () =>
    GOLGI_VESICLES.map((v) => new Matrix4().compose(new Vector3(...v.position), IDENTITY, new Vector3(v.radius, v.radius, v.radius))),
  )
}

export function GolgiVesicles(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#e46f86', roughness: 0.35, clearcoat: 0.8, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={sphere()} material={material} matrices={golgiVesicleMatrices()} clipped />
    </group>
  )
}

function smallVesicleMatrices(): Matrix4[] {
  return cached('plant-small-vesicles', () => {
    const rng = createRng(77)
    return scatterInCytoplasm(77, 18).map((p) => {
      const r = rand(rng, 0.07, 0.12)
      return new Matrix4().compose(p, IDENTITY, new Vector3(r, r, r))
    })
  })
}

export function SmallVesicles(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#ffd54a', roughness: 0.3, clearcoat: 0.9, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={sphere()} material={material} matrices={smallVesicleMatrices()} clipped />
    </group>
  )
}
