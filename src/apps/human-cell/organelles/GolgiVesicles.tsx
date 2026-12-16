import type { ThreeElements } from '@react-three/fiber'
import { Matrix4, Quaternion, Vector3 } from 'three'
import { GOLGI_VESICLES, type SpherePlacement } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'

const vesicleGeometry = () => cached('vesicle-geo', () => smoothSphere(1, 20, 14))

function vesicleMatrices(vesicles: SpherePlacement[]): Matrix4[] {
  const q = new Quaternion()
  return vesicles.map(
    (v) => new Matrix4().compose(new Vector3(...v.position), q, new Vector3(v.radius, v.radius, v.radius)),
  )
}

/** Transport vesicles budding from and travelling around the Golgi (one instanced draw call). */
export function GolgiVesicles({
  vesicles = GOLGI_VESICLES,
  ...props
}: ThreeElements['group'] & { vesicles?: SpherePlacement[] }) {
  const material = useOrganelleMaterial({ color: '#f48fb1', roughness: 0.35, clearcoat: 0.8 })
  const matrices = cached(`golgi-vesicles-${vesicles === GOLGI_VESICLES ? 'default' : JSON.stringify(vesicles)}`, () =>
    vesicleMatrices(vesicles),
  )
  return (
    <group {...props}>
      <InstancedParts geometry={vesicleGeometry()} material={material} matrices={matrices} />
    </group>
  )
}
