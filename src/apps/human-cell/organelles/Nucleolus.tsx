import type { ThreeElements } from '@react-three/fiber'
import { IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { NUCLEOLUS_RADIUS } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, fbm3, rand, randomDirection } from '../../../engine/lib/random'

const nucleolusGeometry = () =>
  cached('nucleolus', () =>
    displaceAlongNormals(smoothSphere(1, 64, 40), (p) => 0.12 * fbm3(p.x * 3, p.y * 3, p.z * 3 + 9)),
  )

const granuleGeometry = () => cached('nucleolus-granule-geo', () => new IcosahedronGeometry(1, 1))

/** Fibrillar centres: lighter knobs on the surface where rRNA is transcribed. */
function fibrillarMatrices(): Matrix4[] {
  return cached('nucleolus-fibrillar', () => {
    const rng = createRng(31)
    const dir = new Vector3()
    const q = new Quaternion()
    const out: Matrix4[] = []
    for (let i = 0; i < 14; i++) {
      randomDirection(rng, dir)
      const s = rand(rng, 0.12, 0.2)
      out.push(new Matrix4().compose(dir.clone().multiplyScalar(0.92), q, new Vector3(s, s, s)))
    }
    return out
  })
}

/** Nucleolus: a dense, membraneless, lumpy body. Unit geometry scaled by `radius`. */
export function Nucleolus({ radius = NUCLEOLUS_RADIUS, ...props }: ThreeElements['group'] & { radius?: number }) {
  const body = useOrganelleMaterial({ color: '#4a1f5c', roughness: 0.7, clearcoat: 0.2 })
  const fibrillar = useOrganelleMaterial({ color: '#8a4fa3', roughness: 0.6 })
  return (
    <group {...props} scale={radius}>
      <mesh geometry={nucleolusGeometry()} material={body} />
      <InstancedParts geometry={granuleGeometry()} material={fibrillar} matrices={fibrillarMatrices()} />
    </group>
  )
}
