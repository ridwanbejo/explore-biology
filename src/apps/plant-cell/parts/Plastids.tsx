import type { ReactNode } from 'react'
import type { ThreeElements } from '@react-three/fiber'
import { BackSide, BoxGeometry, CylinderGeometry, FrontSide, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import { CHLOROPLASTS, type ChloroplastPlacement, PLASTID } from '../data/layout'

const lensGeometry = () => cached('plant-chloroplast-lens', () => smoothSphere(1, 40, 28))
const LENS_SCALE = new Vector3(PLASTID.halfLength, PLASTID.halfThickness, PLASTID.halfDepth)

/** Puts children in a chloroplast's frame: unit-sized lens, rotated in the view plane, scaled by size. */
function Placed({ placement, children }: { placement: ChloroplastPlacement; children: ReactNode }) {
  return (
    <group position={placement.position} rotation={[0, 0, (placement.rotationDeg * Math.PI) / 180]} scale={placement.size}>
      {children}
    </group>
  )
}

// ---------------------------------------------------------------------------
// Chloroplast body: two-membrane envelope outside, stroma inside
// ---------------------------------------------------------------------------
export function Chloroplasts(props: ThreeElements['group']) {
  const envelope = useOrganelleMaterial({ color: '#4fae4f', roughness: 0.4, clearcoat: 0.6, side: FrontSide, clipped: true })
  const stroma = useOrganelleMaterial({
    color: '#bfe6a4',
    emissive: '#4f8f3a',
    emissiveIntensity: 0.22,
    roughness: 0.85,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group {...props}>
      {CHLOROPLASTS.map((c, i) => (
        <Placed key={i} placement={c}>
          <mesh geometry={lensGeometry()} material={envelope} scale={LENS_SCALE} raycast={clippedMeshRaycast} />
          <mesh geometry={lensGeometry()} material={stroma} scale={LENS_SCALE.clone().multiplyScalar(0.96)} raycast={clippedMeshRaycast} />
        </Placed>
      ))}
    </group>
  )
}

// ---------------------------------------------------------------------------
// Thylakoids: stacks of discs (grana) joined by thin stromal lamellae
// ---------------------------------------------------------------------------
const discGeometry = () => cached('plant-thylakoid-disc', () => new CylinderGeometry(1, 1, 0.042, 22, 1))
const lamellaGeometry = () => cached('plant-thylakoid-lamella', () => new BoxGeometry(1, 1, 1))

interface Granum {
  x: number
  z: number
  discs: number
  radius: number
}

/** Grana layout in unit-chloroplast space (positions kept clear of the lens edge). */
function granaLayout(): Granum[] {
  return cached('plant-grana', () => {
    const rng = createRng(555)
    const out: Granum[] = []
    for (const z of [-0.38, 0, 0.38]) {
      for (const x of [-0.62, -0.31, 0, 0.31, 0.62]) {
        if ((x / 0.7) ** 2 + (z / 0.45) ** 2 > 1) continue
        out.push({
          x: x + rand(rng, -0.04, 0.04),
          z: z + rand(rng, -0.04, 0.04),
          discs: 4 + Math.floor(rng() * 4),
          radius: rand(rng, 0.12, 0.16),
        })
      }
    }
    return out
  })
}

const DISC_SPACING = 0.085

function discMatrices(): Matrix4[] {
  return cached('plant-thylakoid-discs', () => {
    const out: Matrix4[] = []
    const q = new Quaternion()
    for (const g of granaLayout()) {
      for (let i = 0; i < g.discs; i++) {
        const y = (i - (g.discs - 1) / 2) * DISC_SPACING
        out.push(new Matrix4().compose(new Vector3(g.x, y, g.z), q, new Vector3(g.radius, 1, g.radius)))
      }
    }
    return out
  })
}

/** Stromal lamellae: flat sheets that link neighbouring grana. */
function lamellaMatrices(): Matrix4[] {
  return cached('plant-thylakoid-lamellae', () => {
    const grana = granaLayout()
    const out: Matrix4[] = []
    const q = new Quaternion()
    grana.forEach((a, i) => {
      grana.forEach((b, j) => {
        if (j <= i) return
        const d = Math.hypot(a.x - b.x, a.z - b.z)
        if (d > 0.45) return
        const mid = new Vector3((a.x + b.x) / 2, ((i % 3) - 1) * 0.03, (a.z + b.z) / 2)
        const angle = Math.atan2(b.z - a.z, b.x - a.x)
        q.setFromAxisAngle(new Vector3(0, 1, 0), -angle)
        out.push(new Matrix4().compose(mid, q.clone(), new Vector3(d, 0.016, 0.05)))
      })
    })
    return out
  })
}

export function Thylakoids(props: ThreeElements['group']) {
  const disc = useOrganelleMaterial({ color: '#2b8a3a', emissive: '#0f4a1c', emissiveIntensity: 0.25, roughness: 0.5, clearcoat: 0.5, clipped: true })
  const lamella = useOrganelleMaterial({ color: '#3fa04a', roughness: 0.55, clipped: true })
  return (
    <group {...props}>
      {CHLOROPLASTS.map((c, i) => (
        <Placed key={i} placement={c}>
          <InstancedParts geometry={discGeometry()} material={disc} matrices={discMatrices()} clipped />
          <InstancedParts geometry={lamellaGeometry()} material={lamella} matrices={lamellaMatrices()} clipped />
        </Placed>
      ))}
    </group>
  )
}

// ---------------------------------------------------------------------------
// Starch grains: membrane-less granules in the stroma
// ---------------------------------------------------------------------------
const grainGeometry = () => cached('plant-starch-grain', () => new IcosahedronGeometry(1, 2))
const GRAINS: { position: [number, number, number]; scale: [number, number, number] }[] = [
  { position: [-0.78, 0.01, 0.03], scale: [0.17, 0.1, 0.12] },
  { position: [0.74, -0.01, -0.08], scale: [0.15, 0.09, 0.11] },
]

export function StarchGrains(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#f6f1dc', roughness: 0.55, clearcoat: 0.3, clipped: true })
  return (
    <group {...props}>
      {CHLOROPLASTS.map((c, i) => (
        <Placed key={i} placement={c}>
          {GRAINS.map((g, k) => (
            <mesh key={k} geometry={grainGeometry()} material={material} position={g.position} scale={g.scale} raycast={clippedMeshRaycast} />
          ))}
        </Placed>
      ))}
    </group>
  )
}
