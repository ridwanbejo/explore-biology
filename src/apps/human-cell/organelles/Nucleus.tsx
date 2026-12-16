import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide, Matrix4, Quaternion, TorusGeometry, Vector3 } from 'three'
import { NUCLEUS_RADII } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, fbm3, randomDirection } from '../../../engine/lib/random'

const Z = new Vector3(0, 0, 1)
const INNER_SCALE = NUCLEUS_RADII.clone().multiplyScalar(0.95)

/** Unit-radius nucleus with a gentle organic wobble; scaled to NUCLEUS_RADII by the mesh. */
export const nucleusGeometry = () =>
  cached('nucleus-envelope', () =>
    displaceAlongNormals(smoothSphere(1, 96, 64), (p) => 0.025 * fbm3(p.x * 2.2, p.y * 2.2 + 4, p.z * 2.2)),
  )

const poreGeometry = () => cached('nuclear-pore-geo', () => new TorusGeometry(0.07, 0.026, 6, 14))

/** Nuclear pore complexes: rings on the envelope surface, oriented along the surface normal. */
function nuclearPoreMatrices(): Matrix4[] {
  return cached('nuclear-pores', () => {
    const rng = createRng(77)
    const out: Matrix4[] = []
    const dir = new Vector3()
    const p = new Vector3()
    const n = new Vector3()
    const q = new Quaternion()
    const one = new Vector3(1, 1, 1)
    for (let i = 0; i < 150; i++) {
      randomDirection(rng, dir)
      p.set(dir.x * NUCLEUS_RADII.x, dir.y * NUCLEUS_RADII.y, dir.z * NUCLEUS_RADII.z).multiplyScalar(1.012)
      n.set(dir.x / NUCLEUS_RADII.x, dir.y / NUCLEUS_RADII.y, dir.z / NUCLEUS_RADII.z).normalize()
      q.setFromUnitVectors(Z, n)
      out.push(new Matrix4().compose(p, q, one))
    }
    return out
  })
}

/**
 * Nucleus: double-membrane envelope (outer shell), nucleoplasm (inner back-faces),
 * and instanced nuclear pores. Position the group at the nucleus centre.
 * Nucleolus and chromatin are separate assets so they can be selected on their own.
 */
export function Nucleus(props: ThreeElements['group']) {
  const envelope = useOrganelleMaterial({
    color: '#6f84d4',
    roughness: 0.42,
    clearcoat: 0.6,
    side: FrontSide,
    clipped: true,
  })
  const nucleoplasm = useOrganelleMaterial({
    color: '#c3aee0',
    emissive: '#3b2a55',
    emissiveIntensity: 0.3,
    roughness: 0.85,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  const pore = useOrganelleMaterial({ color: '#3d4b96', roughness: 0.5, clipped: true })

  return (
    <group {...props}>
      <mesh geometry={nucleusGeometry()} material={envelope} scale={NUCLEUS_RADII} raycast={clippedMeshRaycast} />
      <mesh geometry={nucleusGeometry()} material={nucleoplasm} scale={INNER_SCALE} raycast={clippedMeshRaycast} />
      <InstancedParts geometry={poreGeometry()} material={pore} matrices={nuclearPoreMatrices()} clipped />
    </group>
  )
}
