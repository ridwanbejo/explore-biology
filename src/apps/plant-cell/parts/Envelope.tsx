import type { ThreeElements } from '@react-three/fiber'
import { BackSide, CylinderGeometry, DoubleSide, Matrix4, Quaternion, TorusGeometry, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, randomDirection } from '../../../engine/lib/random'
import { superellipsoidGeometry, superellipsoidNormal, superellipsoidRayPoint } from '../../../engine/lib/superellipsoid'
import { CYTOPLASM_HALF, INNER_HALF, MEMBRANE_HALF, plasmodesmata, quaternionFromY, SHAPE_E, WALL } from '../data/layout'

const shell = (key: string, half: Vector3) => cached(key, () => superellipsoidGeometry(half, SHAPE_E))

// ---------------------------------------------------------------------------
// Cell wall: outer face (seen from outside) and inner face (seen through the cutaway)
// ---------------------------------------------------------------------------
export function CellWall(props: ThreeElements['group']) {
  const outer = useOrganelleMaterial({ color: '#3f9a45', roughness: 0.7, clearcoat: 0.1, side: DoubleSide, clipped: true })
  const inner = useOrganelleMaterial({
    color: '#86c985',
    emissive: '#2f7a37',
    emissiveIntensity: 0.18,
    roughness: 0.85,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh geometry={shell('plant-wall-outer', WALL.half)} material={outer} raycast={clippedMeshRaycast} />
      <mesh geometry={shell('plant-wall-inner', INNER_HALF)} material={inner} raycast={clippedMeshRaycast} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Plasma membrane: a translucent shell just inside the wall, studded with cellulose synthase rosettes
// ---------------------------------------------------------------------------
const rosetteGeometry = () => cached('plant-rosette-geo', () => new TorusGeometry(0.1, 0.035, 6, 12))

/** Rosette-shaped cellulose synthase complexes sit in the plasma membrane and spin out cellulose. */
function rosetteMatrices(): Matrix4[] {
  return cached('plant-rosettes', () => {
    const rng = createRng(4242)
    const out: Matrix4[] = []
    const dir = new Vector3()
    const p = new Vector3()
    const n = new Vector3()
    const q = new Quaternion()
    const one = new Vector3(1, 1, 1)
    const Z = new Vector3(0, 0, 1)
    let guard = 0
    while (out.length < 260 && guard++ < 6000) {
      randomDirection(rng, dir)
      superellipsoidRayPoint(dir, MEMBRANE_HALF, SHAPE_E, 0.995, p)
      if (p.z > 0.2) continue // keep them on the part of the membrane the cutaway reveals
      superellipsoidNormal(p, MEMBRANE_HALF, SHAPE_E, n)
      q.setFromUnitVectors(Z, n)
      out.push(new Matrix4().compose(p, q, one))
    }
    return out
  })
}

export function PlasmaMembrane(props: ThreeElements['group']) {
  const membrane = useOrganelleMaterial({
    color: '#ffd83d',
    roughness: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.25,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    side: DoubleSide,
    clipped: true,
  })
  const rosette = useOrganelleMaterial({ color: '#c99a1d', roughness: 0.55, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={shell('plant-membrane', MEMBRANE_HALF)} material={membrane} renderOrder={2} raycast={clippedMeshRaycast} />
      <InstancedParts geometry={rosetteGeometry()} material={rosette} matrices={rosetteMatrices()} clipped />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Cytoplasm: the cytosol, a thin layer pressed against the wall by the vacuole
// ---------------------------------------------------------------------------
export function Cytoplasm(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#a9def0',
    emissive: '#5fb2d3',
    emissiveIntensity: 0.2,
    roughness: 0.9,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh geometry={shell('plant-cytoplasm', CYTOPLASM_HALF)} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Plasmodesmata: channels through the wall, each lined by plasma membrane around an ER-derived desmotubule
// ---------------------------------------------------------------------------
const sleeveGeometry = () => cached('plant-pd-sleeve', () => new CylinderGeometry(0.17, 0.17, WALL.thickness + 0.55, 14, 1))
const desmotubuleGeometry = () => cached('plant-pd-desmotubule', () => new CylinderGeometry(0.06, 0.06, WALL.thickness + 1.1, 10, 1))

function channelMatrices(): Matrix4[] {
  return cached('plant-pd-matrices', () => {
    const one = new Vector3(1, 1, 1)
    return plasmodesmata().map((c) => new Matrix4().compose(c.position, quaternionFromY(c.normal), one))
  })
}

export function Plasmodesmata(props: ThreeElements['group']) {
  const sleeve = useOrganelleMaterial({
    color: '#fff3a8',
    roughness: 0.3,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.85,
    clipped: true,
  })
  const tube = useOrganelleMaterial({ color: '#e8873a', roughness: 0.45, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={sleeveGeometry()} material={sleeve} matrices={channelMatrices()} clipped />
      <InstancedParts geometry={desmotubuleGeometry()} material={tube} matrices={channelMatrices()} clipped />
    </group>
  )
}
