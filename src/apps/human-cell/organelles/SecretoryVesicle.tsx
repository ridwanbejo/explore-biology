import type { ThreeElements } from '@react-three/fiber'
import { IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { CELL_RADII, SECRETORY_VESICLES } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { ellipsoidSurfacePoint, randomPointInEllipsoid, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'

const shellGeometry = () => cached('secretory-shell-geo', () => smoothSphere(1, 32, 24))
const cargoGeometry = () => cached('secretory-cargo-geo', () => new IcosahedronGeometry(1, 0))

function cargoMatrices(seed: number): Matrix4[] {
  return cached(`secretory-cargo-${seed}`, () => {
    const rng = createRng(seed)
    const q = new Quaternion()
    const p = new Vector3()
    const unit = new Vector3(1, 1, 1)
    return Array.from({ length: 18 }, () => {
      randomPointInEllipsoid(rng, unit, 0.72, p)
      const s = rand(rng, 0.09, 0.15)
      return new Matrix4().compose(p.clone(), q, new Vector3(s, s, s))
    })
  })
}

/** One secretory vesicle with its cargo (hormone, enzyme or neurotransmitter granules). */
export function SecretoryVesicle({
  radius = 0.3,
  seed = 1,
  ...props
}: ThreeElements['group'] & { radius?: number; seed?: number }) {
  const shell = useOrganelleMaterial({
    color: '#fff1d6',
    roughness: 0.2,
    clearcoat: 1,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  })
  const cargo = useOrganelleMaterial({ color: '#f2a541', roughness: 0.5 })
  return (
    <group {...props}>
      <group scale={radius}>
        <InstancedParts geometry={cargoGeometry()} material={cargo} matrices={cargoMatrices(seed)} />
        <mesh geometry={shellGeometry()} material={shell} renderOrder={1} />
      </group>
    </group>
  )
}

/** The vesicles from the diagram: one fusing with the membrane, one on its way. */
export function SecretoryVesicles(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {SECRETORY_VESICLES.map((v, i) => {
        const p = ellipsoidSurfacePoint(new Vector3(...v.direction).normalize(), CELL_RADII, v.depth)
        return <SecretoryVesicle key={i} position={p} radius={v.radius} seed={300 + i} />
      })}
    </group>
  )
}
