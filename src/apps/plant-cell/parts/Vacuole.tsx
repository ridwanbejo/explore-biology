import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { fbm3 } from '../../../engine/lib/random'
import { VACUOLE } from '../data/layout'

const vacuoleGeometry = () =>
  cached('plant-vacuole', () =>
    displaceAlongNormals(smoothSphere(1, 72, 48), (p) => 0.08 * fbm3(p.x * 1.6 + 3, p.y * 1.6, p.z * 1.6 + 7)),
  )

/** Cell sap: the fluid inside the vacuole, seen as the inside of the cut-open sac. */
export function VacuoleSap(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#4a6bd0',
    emissive: '#1f3487',
    emissiveIntensity: 0.3,
    roughness: 0.8,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group position={VACUOLE.center} {...props}>
      <mesh geometry={vacuoleGeometry()} material={material} scale={VACUOLE.radii.clone().multiplyScalar(0.985)} raycast={clippedMeshRaycast} />
    </group>
  )
}

/** Tonoplast: the single membrane around the vacuole. */
export function Tonoplast(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#9db4f4',
    roughness: 0.25,
    clearcoat: 1,
    clearcoatRoughness: 0.2,
    sheen: 1,
    sheenColor: '#dfe8ff',
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
  return (
    <group position={VACUOLE.center} {...props}>
      <mesh geometry={vacuoleGeometry()} material={material} scale={VACUOLE.radii} renderOrder={3} raycast={clippedMeshRaycast} />
    </group>
  )
}
