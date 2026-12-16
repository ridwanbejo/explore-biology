import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, fbm3, rand } from '../../../engine/lib/random'
import { CONTRACTILE_VACUOLE, FOOD_VACUOLES, NUCLEUS } from '../data/layout'

const sphereGeometry = () => cached('amoeba-inner-sphere', () => smoothSphere(1, 36, 26))
const smallSphere = () => cached('amoeba-inner-small', () => smoothSphere(1, 12, 9))

// ---------------------------------------------------------------------------
// Nucleus: flattened disc, thick wall, granular chromatin (the dots in the diagram)
// ---------------------------------------------------------------------------
const nucleusGeometry = () =>
  cached('amoeba-nucleus', () => displaceAlongNormals(smoothSphere(1, 56, 40), (p) => 0.035 * fbm3(p.x * 3, p.y * 3 + 7, p.z * 3)))

function chromatinMatrices(): Matrix4[] {
  return cached('amoeba-chromatin', () => {
    const rng = createRng(2024)
    const out: Matrix4[] = []
    const q = new Quaternion()
    const p = new Vector3()
    while (out.length < 120) {
      p.set(rand(rng, -1, 1), rand(rng, -1, 1), rand(rng, -1, 1))
      if (p.lengthSq() > 0.62) continue
      const size = rand(rng, 0.05, 0.1)
      const at = new Vector3(p.x * NUCLEUS.radii.x, p.y * NUCLEUS.radii.y, p.z * NUCLEUS.radii.z)
      out.push(new Matrix4().compose(at, q, new Vector3(size, size, size)))
    }
    return out
  })
}

export function Nucleus(props: ThreeElements['group']) {
  const envelope = useOrganelleMaterial({
    color: '#7b6f99',
    roughness: 0.5,
    clearcoat: 0.4,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
  const inside = useOrganelleMaterial({
    color: '#a99fc4',
    emissive: '#5a4f7a',
    emissiveIntensity: 0.25,
    roughness: 0.9,
    side: BackSide,
    clipped: true,
  })
  const chromatin = useOrganelleMaterial({ color: '#40365c', roughness: 0.55, clearcoat: 0.3, clipped: true })
  return (
    <group position={NUCLEUS.position} {...props}>
      <mesh geometry={nucleusGeometry()} material={envelope} scale={NUCLEUS.radii} renderOrder={2} raycast={clippedMeshRaycast} />
      <mesh geometry={nucleusGeometry()} material={inside} scale={NUCLEUS.radii.clone().multiplyScalar(0.94)} raycast={clippedMeshRaycast} />
      <InstancedParts geometry={smallSphere()} material={chromatin} matrices={chromatinMatrices()} clipped />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Contractile vacuole: clear sphere with refilling vesicles around it
// ---------------------------------------------------------------------------
function vesicleMatrices(): Matrix4[] {
  return cached('amoeba-cv-vesicles', () => {
    const rng = createRng(77)
    const out: Matrix4[] = []
    const q = new Quaternion()
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + rng() * 0.4
      const d = CONTRACTILE_VACUOLE.radius + rand(rng, 0.14, 0.34)
      const size = rand(rng, 0.06, 0.12)
      const at = new Vector3(Math.cos(a) * d, Math.sin(a) * d, rand(rng, -0.25, 0.25)).add(CONTRACTILE_VACUOLE.position)
      out.push(new Matrix4().compose(at, q, new Vector3(size, size, size)))
    }
    return out
  })
}

export function ContractileVacuole(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#cfe9f5',
    roughness: 0.12,
    clearcoat: 1,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
  const vesicles = useOrganelleMaterial({
    color: '#dff1f9',
    roughness: 0.12,
    clearcoat: 1,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh
        geometry={sphereGeometry()}
        material={material}
        position={CONTRACTILE_VACUOLE.position}
        scale={CONTRACTILE_VACUOLE.radius}
        renderOrder={2}
        raycast={clippedMeshRaycast}
      />
      <InstancedParts geometry={smallSphere()} material={vesicles} matrices={vesicleMatrices()} clipped />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Food vacuoles: translucent bubbles holding pieces of prey
// ---------------------------------------------------------------------------
function contentMatrices(kind: 'alga' | 'prey'): Matrix4[] {
  return cached(`amoeba-food-${kind}`, () => {
    const rng = createRng(kind === 'alga' ? 31 : 53)
    const out: Matrix4[] = []
    const q = new Quaternion()
    for (const f of FOOD_VACUOLES) {
      if (f.kind !== kind) continue
      for (let i = 0; i < f.pieces; i++) {
        const a = rng() * Math.PI * 2
        const d = f.pieces === 1 ? 0 : f.radius * rand(rng, 0.15, 0.5)
        const size = f.radius * (f.pieces === 1 ? 0.5 : rand(rng, 0.22, 0.38))
        const at = new Vector3(f.position[0] + Math.cos(a) * d, f.position[1] + Math.sin(a) * d, f.position[2] + rand(rng, -0.1, 0.1) * f.radius)
        out.push(new Matrix4().compose(at, q, new Vector3(size, size * 0.85, size)))
      }
    }
    return out
  })
}

export function FoodVacuoles(props: ThreeElements['group']) {
  const shell = useOrganelleMaterial({
    color: '#c9dca0',
    roughness: 0.15,
    clearcoat: 1,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
  const alga = useOrganelleMaterial({ color: '#4f9a3a', roughness: 0.5, clearcoat: 0.4, clipped: true })
  const prey = useOrganelleMaterial({ color: '#4a3b2b', roughness: 0.55, clearcoat: 0.3, clipped: true })
  return (
    <group {...props}>
      {FOOD_VACUOLES.map((f, i) => (
        <mesh
          key={i}
          geometry={sphereGeometry()}
          material={shell}
          position={f.position}
          scale={f.radius}
          renderOrder={2}
          raycast={clippedMeshRaycast}
        />
      ))}
      <InstancedParts geometry={smallSphere()} material={alga} matrices={contentMatrices('alga')} clipped />
      <InstancedParts geometry={smallSphere()} material={prey} matrices={contentMatrices('prey')} clipped />
    </group>
  )
}
