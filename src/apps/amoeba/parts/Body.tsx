import type { ThreeElements } from '@react-three/fiber'
import { BackSide, BoxGeometry, FrontSide, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import {
  CONTRACTILE_VACUOLE,
  FOOD_VACUOLES,
  insideCell,
  NUCLEUS,
  SHELL,
  shellGeometry,
  shellPart,
} from '../data/layout'

// ---------------------------------------------------------------------------
// Membrane (body) and pseudopods: the two halves of the same translucent outer skin
// ---------------------------------------------------------------------------
function useSkin(color: string, opacity: number) {
  return useOrganelleMaterial({
    color,
    roughness: 0.25,
    clearcoat: 0.8,
    clearcoatRoughness: 0.25,
    sheen: 0.4,
    sheenColor: '#e6eef5',
    transparent: true,
    opacity,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
}

export function Membrane(props: ThreeElements['group']) {
  const material = useSkin('#b7c8d6', 0.3)
  return (
    <group {...props}>
      <mesh geometry={shellPart(SHELL.membrane, false)} material={material} renderOrder={3} raycast={clippedMeshRaycast} />
    </group>
  )
}

export function PseudopodSkin(props: ThreeElements['group']) {
  const material = useSkin('#9fb7c9', 0.4)
  return (
    <group {...props}>
      <mesh geometry={shellPart(SHELL.membrane, true)} material={material} renderOrder={3} raycast={clippedMeshRaycast} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Ectoplasm: the clear outer layer, seen as a band around the cut edge
// ---------------------------------------------------------------------------
export function Ectoplasm(props: ThreeElements['group']) {
  const wall = useOrganelleMaterial({
    color: '#dfe9ee',
    emissive: '#dfe9ee',
    emissiveIntensity: 0.22,
    roughness: 0.6,
    clearcoat: 0.5,
    side: BackSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh geometry={shellGeometry(SHELL.ectoplasm)} material={wall} raycast={clippedMeshRaycast} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Endoplasm: the granular inner wall plus granules and crystals
// ---------------------------------------------------------------------------
const granuleGeometry = () => cached('amoeba-granule-geo', () => smoothSphere(1, 10, 8))
const crystalGeometry = () => cached('amoeba-crystal-geo', () => new BoxGeometry(1, 1, 0.35))

/** Positions free of the nucleus, the contractile vacuole and the food vacuoles. */
function freeSpot(p: Vector3): boolean {
  const n = NUCLEUS
  const dx = (p.x - n.position.x) / (n.radii.x + 0.2)
  const dy = (p.y - n.position.y) / (n.radii.y + 0.2)
  const dz = (p.z - n.position.z) / (n.radii.z + 0.2)
  if (dx * dx + dy * dy + dz * dz < 1) return false
  if (p.distanceTo(CONTRACTILE_VACUOLE.position) < CONTRACTILE_VACUOLE.radius + 0.35) return false
  return !FOOD_VACUOLES.some((f) => p.distanceTo(new Vector3(...f.position)) < f.radius + 0.12)
}

function specks(count: number, seed: number, minSize: number, maxSize: number, elongate: number): Matrix4[] {
  const rng = createRng(seed)
  const out: Matrix4[] = []
  const p = new Vector3()
  const q = new Quaternion()
  let guard = 0
  while (out.length < count && guard++ < 40000) {
    p.set(rand(rng, -5.2, 5.5), rand(rng, -4.4, 4.5), rand(rng, -1.3, 1.3))
    if (!insideCell(p, SHELL.endoplasm * 0.93) || !freeSpot(p)) continue
    q.setFromAxisAngle(new Vector3(0, 0, 1), rng() * Math.PI * 2)
    const size = rand(rng, minSize, maxSize)
    out.push(new Matrix4().compose(p.clone(), q, new Vector3(size * elongate, size, size)))
  }
  return out
}

export function Endoplasm(props: ThreeElements['group']) {
  const wall = useOrganelleMaterial({
    color: '#b9b29d',
    emissive: '#b9b29d',
    emissiveIntensity: 0.2,
    roughness: 0.9,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  const granules = useOrganelleMaterial({ color: '#7d765f', roughness: 0.6, clearcoat: 0.3, clipped: true })
  const crystals = useOrganelleMaterial({ color: '#e6e1d0', roughness: 0.25, clearcoat: 0.8, clipped: true })
  const granuleMatrices = cached('amoeba-granules', () => specks(380, 4711, 0.03, 0.075, 1.2))
  const crystalMatrices = cached('amoeba-crystals', () => specks(70, 9091, 0.06, 0.11, 1.6))
  return (
    <group {...props}>
      <mesh geometry={shellGeometry(SHELL.endoplasm)} material={wall} raycast={clippedMeshRaycast} />
      <InstancedParts geometry={granuleGeometry()} material={granules} matrices={granuleMatrices} clipped />
      <InstancedParts geometry={crystalGeometry()} material={crystals} matrices={crystalMatrices} clipped />
    </group>
  )
}
