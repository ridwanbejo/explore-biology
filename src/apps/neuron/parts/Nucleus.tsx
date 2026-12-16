import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { fbm3 } from '../../../engine/lib/random'
import { NUCLEOLUS, NUCLEUS } from '../data/layout'

const nucleusGeometry = () => cached('neuron-nucleus', () => displaceAlongNormals(smoothSphere(1, 48, 34), (p) => 0.03 * fbm3(p.x * 3, p.y * 3 + 5, p.z * 3)))
const ball = () => cached('neuron-nucleolus', () => smoothSphere(1, 28, 20))

export function Nucleus(props: ThreeElements['group']) {
  const envelope = useOrganelleMaterial({ color: '#8f7bb5', roughness: 0.5, clearcoat: 0.4, transparent: true, opacity: 0.5, depthWrite: false, side: FrontSide, clipped: true })
  const inside = useOrganelleMaterial({ color: '#c3b6df', emissive: '#6a5a92', emissiveIntensity: 0.2, roughness: 0.9, side: BackSide, clipped: true })
  return (
    <group position={NUCLEUS.position} {...props}>
      <mesh geometry={nucleusGeometry()} material={envelope} scale={NUCLEUS.radius} renderOrder={2} raycast={clippedMeshRaycast} />
      <mesh geometry={nucleusGeometry()} material={inside} scale={NUCLEUS.radius * 0.95} raycast={clippedMeshRaycast} />
    </group>
  )
}

export function Nucleolus(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#4a2d6c', roughness: 0.6, clipped: true })
  return (
    <group position={NUCLEOLUS.position} {...props}>
      <mesh geometry={ball()} material={material} scale={NUCLEOLUS.radius} raycast={clippedMeshRaycast} />
    </group>
  )
}
