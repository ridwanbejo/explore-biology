import type { ThreeElements } from '@react-three/fiber'
import {
  BackSide,
  type BufferGeometry,
  CapsuleGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  FrontSide,
  IcosahedronGeometry,
  MathUtils,
  Matrix4,
  Mesh,
  Quaternion,
  SphereGeometry,
  Vector3,
} from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import {
  bendAroundZ,
  displaceAlongNormals,
  ellipsoidValue,
  mergeAll,
  mergedTubes,
  parametricGeometry,
  smoothSphere,
} from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { seededSurfaceSampler } from '../../../engine/lib/sampler'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, fbm3, rand, randomDirection } from '../../../engine/lib/random'
import { GOLGI_POSITION, LYSOSOME, NUCLEOLUS, NUCLEUS_CENTER, NUCLEUS_RADII, PHAGOSOME } from '../data/layout'

// ---------------------------------------------------------------------------
// Nucleus with permanently condensed chromosomes
// ---------------------------------------------------------------------------
const envelopeGeometry = () =>
  cached('euglena-nucleus', () =>
    displaceAlongNormals(smoothSphere(1, 80, 56), (p) => 0.03 * fbm3(p.x * 2.4 + 7, p.y * 2.4, p.z * 2.4)),
  )

const INNER_SCALE = NUCLEUS_RADII.clone().multiplyScalar(0.95)

/** Short, thick, lumpy chromosome threads: condensed even between divisions in euglenids. */
const chromosomeGeometry = () =>
  cached('euglena-chromosomes', () => {
    const rng = createRng(777)
    const bounds = NUCLEUS_RADII.clone().multiplyScalar(0.8)
    const nucleolusLocal = NUCLEOLUS.position.clone().sub(NUCLEUS_CENTER)
    const dir = new Vector3()
    const paths: Vector3[][] = []
    while (paths.length < 42) {
      const p = new Vector3(rand(rng, -1, 1) * bounds.x, rand(rng, -1, 1) * bounds.y, rand(rng, -1, 1) * bounds.z)
      if (ellipsoidValue(p, bounds) > 1 || p.distanceTo(nucleolusLocal) < NUCLEOLUS.radius + 0.12) continue
      randomDirection(rng, dir)
      const pts = [p.clone()]
      for (let s = 0; s < 3; s++) {
        dir.add(randomDirection(rng, new Vector3()).multiplyScalar(0.6)).normalize()
        pts.push(pts[pts.length - 1].clone().addScaledVector(dir, 0.11))
      }
      paths.push(pts)
    }
    return mergedTubes(paths, 0.045, { tubularSegments: 16, radialSegments: 6 })
  })

export function Nucleus(props: ThreeElements['group']) {
  const envelope = useOrganelleMaterial({ color: '#d9a35a', roughness: 0.45, clearcoat: 0.5, side: FrontSide, clipped: true })
  const nucleoplasm = useOrganelleMaterial({
    color: '#efd3a0',
    emissive: '#5a3a14',
    emissiveIntensity: 0.25,
    roughness: 0.85,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  const chromosomes = useOrganelleMaterial({ color: '#9c5a2e', roughness: 0.6, side: DoubleSide, clipped: true })
  return (
    <group position={NUCLEUS_CENTER} {...props}>
      <mesh geometry={envelopeGeometry()} material={envelope} scale={NUCLEUS_RADII} raycast={clippedMeshRaycast} />
      <mesh geometry={envelopeGeometry()} material={nucleoplasm} scale={INNER_SCALE} raycast={clippedMeshRaycast} />
      <mesh geometry={chromosomeGeometry()} material={chromosomes} raycast={clippedMeshRaycast} />
    </group>
  )
}

const nucleolusGeometry = () =>
  cached('euglena-nucleolus', () =>
    displaceAlongNormals(smoothSphere(1, 40, 28), (p) => 0.08 * fbm3(p.x * 3, p.y * 3 + 2, p.z * 3)),
  )

export function Nucleolus(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#d4572a', roughness: 0.6, clearcoat: 0.3 })
  return (
    <group position={NUCLEOLUS.position} {...props}>
      <mesh geometry={nucleolusGeometry()} material={material} scale={NUCLEOLUS.radius} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Endoplasmic reticulum: curved cisternae hugging the nucleus, with ribosomes
// ---------------------------------------------------------------------------
const ER_SHEETS: { radius: number; arc: [number, number]; height: number }[] = [
  { radius: 1.2, arc: [55, 125], height: 0.55 },
  { radius: 1.35, arc: [60, 120], height: 0.5 },
  { radius: 1.5, arc: [65, 115], height: 0.45 },
  { radius: 1.2, arc: [195, 230], height: 0.45 },
  { radius: 1.35, arc: [198, 228], height: 0.4 },
]

export const erGeometry = () =>
  cached('euglena-er', () =>
    mergeAll(
      ER_SHEETS.map((sheet, i) =>
        parametricGeometry(
          (u, v, target) => {
            const a = MathUtils.degToRad(MathUtils.lerp(sheet.arc[0], sheet.arc[1], u))
            const zt = v * 2 - 1
            const taper = 0.15 + 0.85 * Math.pow(Math.sin(Math.PI * u), 0.35)
            const r = sheet.radius + 0.06 * fbm3(Math.cos(a) * 2 + i, Math.sin(a) * 2, zt)
            target.set(
              NUCLEUS_CENTER.x + Math.cos(a) * r,
              NUCLEUS_CENTER.y + Math.sin(a) * r * 1.05,
              NUCLEUS_CENTER.z + zt * sheet.height * taper,
            )
          },
          32,
          10,
        ),
      ),
    ),
  )

const erRibosomeGeometry = () => cached('euglena-er-ribosome', () => new IcosahedronGeometry(0.026, 0))

function erRibosomeMatrices(): Matrix4[] {
  return cached('euglena-er-ribosomes', () => {
    const rng = createRng(909)
    const sampler = seededSurfaceSampler(new Mesh(erGeometry()), rng)
    const p = new Vector3()
    const n = new Vector3()
    const q = new Quaternion()
    const one = new Vector3(1, 1, 1)
    return Array.from({ length: 320 }, () => {
      sampler.sample(p, n)
      return new Matrix4().compose(p.clone().addScaledVector(n, rng() < 0.5 ? -0.03 : 0.03), q, one)
    })
  })
}

export function EndoplasmicReticulum(props: ThreeElements['group']) {
  const sheets = useOrganelleMaterial({ color: '#b0607e', roughness: 0.45, clearcoat: 0.4, side: DoubleSide })
  const ribosomes = useOrganelleMaterial({ color: '#7a2335', roughness: 0.5 })
  return (
    <group {...props}>
      <mesh geometry={erGeometry()} material={sheets} />
      <InstancedParts geometry={erRibosomeGeometry()} material={ribosomes} matrices={erRibosomeMatrices()} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Golgi: an elaborate stack with many cisternae (as in euglenids)
// ---------------------------------------------------------------------------
const golgiGeometry = () =>
  cached('euglena-golgi', () => {
    const count = 7
    const spacing = 0.085
    const a = new Color('#bfe3f7')
    const b = new Color('#3f8fcf')
    const c = new Color()
    const parts: BufferGeometry[] = []
    for (let i = 0; i < count; i++) {
      const length = 0.95 - i * 0.04
      const depth = 0.55 - i * 0.02
      const g = new SphereGeometry(1, 48, 10)
      const pos = g.attributes.position
      for (let v = 0; v < pos.count; v++) {
        const x = pos.getX(v)
        const t = Math.abs(x)
        pos.setXYZ(
          v,
          x * (length / 2),
          pos.getY(v) * 0.028 * (1 + 2.2 * t ** 8) + ((count - 1) / 2 - i) * spacing,
          pos.getZ(v) * (depth / 2),
        )
      }
      c.lerpColors(a, b, i / (count - 1))
      const colors = new Float32Array(pos.count * 3)
      for (let v = 0; v < pos.count; v++) c.toArray(colors, v * 3)
      g.setAttribute('color', new Float32BufferAttribute(colors, 3))
      parts.push(g)
    }
    return bendAroundZ(mergeAll(parts), 1.3)
  })

export function Golgi(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.4, clearcoat: 0.7 })
  return (
    <group position={GOLGI_POSITION} rotation={[0.2, 0.3, -0.35]} {...props}>
      <mesh geometry={golgiGeometry()} material={material} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Phagosome and lysosome
// ---------------------------------------------------------------------------
const sphereGeometry = () => cached('euglena-sphere', () => smoothSphere(1, 32, 24))
const preyGeometry = () => cached('euglena-prey', () => new CapsuleGeometry(0.07, 0.18, 6, 12))

export function Phagosome(props: ThreeElements['group']) {
  const membrane = useOrganelleMaterial({
    color: '#e8b9a8',
    roughness: 0.25,
    clearcoat: 0.9,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  })
  const content = useOrganelleMaterial({ color: '#a77a64', roughness: 0.6 })
  return (
    <group position={PHAGOSOME.position} {...props}>
      <mesh geometry={preyGeometry()} material={content} rotation={[0.3, 0.2, 0.9]} />
      <mesh geometry={sphereGeometry()} material={membrane} scale={PHAGOSOME.radius} renderOrder={1} />
    </group>
  )
}

export function Lysosome(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#f1c7d6', roughness: 0.3, clearcoat: 0.8 })
  return (
    <group position={LYSOSOME.position} {...props}>
      <mesh geometry={sphereGeometry()} material={material} scale={LYSOSOME.radius} />
    </group>
  )
}
