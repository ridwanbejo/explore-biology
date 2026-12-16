import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide, Matrix4, Quaternion, TorusGeometry, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, fbm3, randomDirection } from '../../../engine/lib/random'
import { Nucleolus as NucleolusBody } from '../../human-cell/organelles/Nucleolus'
import { NUCLEOLUS, NUCLEUS } from '../data/layout'

const nucleusGeometry = () =>
  cached('plant-nucleus', () =>
    displaceAlongNormals(smoothSphere(1, 80, 56), (p) => 0.025 * fbm3(p.x * 2.2, p.y * 2.2 + 4, p.z * 2.2)),
  )

const poreGeometry = () => cached('plant-nuclear-pore', () => new TorusGeometry(0.07, 0.026, 6, 14))

function poreMatrices(): Matrix4[] {
  return cached('plant-nuclear-pores', () => {
    const rng = createRng(2024)
    const out: Matrix4[] = []
    const dir = new Vector3()
    const p = new Vector3()
    const n = new Vector3()
    const q = new Quaternion()
    const one = new Vector3(1, 1, 1)
    const Z = new Vector3(0, 0, 1)
    const r = NUCLEUS.radii
    for (let i = 0; i < 170; i++) {
      randomDirection(rng, dir)
      p.set(dir.x * r.x, dir.y * r.y, dir.z * r.z).multiplyScalar(1.012)
      n.set(dir.x / r.x, dir.y / r.y, dir.z / r.z).normalize()
      q.setFromUnitVectors(Z, n)
      out.push(new Matrix4().compose(p, q, one))
    }
    return out
  })
}

/** Nucleoplasm: the inside of the cut-open nucleus (clicking it selects the nucleus). */
export function Nucleoplasm(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#c3aee0',
    emissive: '#3b2a55',
    emissiveIntensity: 0.3,
    roughness: 0.85,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group position={NUCLEUS.center} {...props}>
      <mesh geometry={nucleusGeometry()} material={material} scale={NUCLEUS.radii.clone().multiplyScalar(0.95)} raycast={clippedMeshRaycast} />
    </group>
  )
}

/** Nuclear envelope: the double membrane. */
export function NuclearEnvelope(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#6f84d4', roughness: 0.42, clearcoat: 0.6, side: FrontSide, clipped: true })
  return (
    <group position={NUCLEUS.center} {...props}>
      <mesh geometry={nucleusGeometry()} material={material} scale={NUCLEUS.radii} raycast={clippedMeshRaycast} />
    </group>
  )
}

/** Nuclear pore complexes: rings in the envelope. */
export function NuclearPores(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#2f3d8c', roughness: 0.5, clipped: true })
  return (
    <group position={NUCLEUS.center} {...props}>
      <InstancedParts geometry={poreGeometry()} material={material} matrices={poreMatrices()} clipped />
    </group>
  )
}

export function Nucleolus(props: ThreeElements['group']) {
  return <NucleolusBody position={NUCLEOLUS.position} radius={NUCLEOLUS.radius} {...props} />
}
