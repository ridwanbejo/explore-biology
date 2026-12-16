import type { ThreeElements } from '@react-three/fiber'
import { cached } from '../../../engine/lib/cache'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { fbm3 } from '../../../engine/lib/random'

const vacuoleGeometry = () =>
  cached('vacuole', () =>
    displaceAlongNormals(smoothSphere(1, 48, 32), (p) => 0.12 * fbm3(p.x * 1.8 + 5, p.y * 1.8, p.z * 1.8)),
  )

/** A small, irregular, fluid-filled animal-cell vacuole. Default scale matches the diagram. */
export function Vacuole({ scale = [0.85, 0.42, 0.55], ...props }: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#d5d9ec',
    roughness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.78,
  })
  return (
    <group scale={scale} {...props}>
      <mesh geometry={vacuoleGeometry()} material={material} renderOrder={1} />
    </group>
  )
}
