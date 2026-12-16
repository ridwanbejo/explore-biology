import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { smoothSphere } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { SOMA } from '../data/layout'

const sphere = () => cached('neuron-soma-sphere', () => smoothSphere(1, 48, 32))

/** The cell body: a translucent skin around a pale cytoplasm fill. */
export function Soma(props: ThreeElements['group']) {
  const skin = useOrganelleMaterial({ color: '#b8c4e8', roughness: 0.35, clearcoat: 0.6, transparent: true, opacity: 0.4, depthWrite: false, side: FrontSide, clipped: true })
  const fill = useOrganelleMaterial({ color: '#e3e8f8', emissive: '#7f8fc4', emissiveIntensity: 0.12, roughness: 0.9, side: BackSide, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={sphere()} material={skin} scale={SOMA.radii} renderOrder={3} raycast={clippedMeshRaycast} />
      <mesh geometry={sphere()} material={fill} scale={SOMA.radii.clone().multiplyScalar(0.97)} raycast={clippedMeshRaycast} />
    </group>
  )
}
