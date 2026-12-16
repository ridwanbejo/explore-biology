import type { ThreeElements } from '@react-three/fiber'
import { IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { LYSOSOMES } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { displaceAlongNormals, randomPointInEllipsoid, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, fbm3, rand } from '../../../engine/lib/random'

const shellGeometry = () =>
  cached('lysosome-shell', () =>
    displaceAlongNormals(smoothSphere(1, 40, 28), (p) => 0.05 * fbm3(p.x * 3 + 2, p.y * 3, p.z * 3)),
  )
const granuleGeometry = () => cached('lysosome-granule-geo', () => new IcosahedronGeometry(1, 1))

/** Digestive-enzyme granules and partly digested debris inside the lumen (unit space). */
function granuleMatrices(seed: number): Matrix4[] {
  return cached(`lysosome-granules-${seed}`, () => {
    const rng = createRng(seed)
    const q = new Quaternion()
    const unit = new Vector3(1, 1, 1)
    return Array.from({ length: 14 }, () => {
      const p = randomPointInEllipsoid(rng, unit, 0.68)
      const s = rand(rng, 0.08, 0.16)
      return new Matrix4().compose(p, q, new Vector3(s, s, s))
    })
  })
}

/** One lysosome: a translucent acidic sac with a granular lumen. */
export function Lysosome({ radius = 0.3, seed = 1, ...props }: ThreeElements['group'] & { radius?: number; seed?: number }) {
  const shell = useOrganelleMaterial({
    color: '#f06292',
    roughness: 0.2,
    clearcoat: 1,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  })
  const granule = useOrganelleMaterial({ color: '#b0174f', roughness: 0.55 })
  return (
    <group {...props}>
      <group scale={radius}>
        <InstancedParts geometry={granuleGeometry()} material={granule} matrices={granuleMatrices(seed)} />
        <mesh geometry={shellGeometry()} material={shell} renderOrder={1} />
      </group>
    </group>
  )
}

export function Lysosomes(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {LYSOSOMES.map((l, i) => (
        <Lysosome key={i} position={l.position} radius={l.radius} seed={500 + i} />
      ))}
    </group>
  )
}
