import type { ThreeElements } from '@react-three/fiber'
import { type BufferGeometry, Color, Float32BufferAttribute, SphereGeometry } from 'three'
import { cached } from '../../../engine/lib/cache'
import { bendAroundZ, mergeAll } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'

const CISTERNAE = 6
const SPACING = 0.17
const CIS_COLOR = new Color('#f7c1b5')
const TRANS_COLOR = new Color('#e46f86')

/**
 * Golgi stack: six flattened cisternae with dilated rims, bent into an arch.
 * The cis face (top, convex) faces the ER and nucleus; the trans face (bottom) faces the membrane.
 * A vertex-colour gradient runs cis → trans, so it is still a single mesh and a single draw call.
 */
export const golgiGeometry = () =>
  cached('golgi', () => {
    const parts: BufferGeometry[] = []
    const c = new Color()
    for (let i = 0; i < CISTERNAE; i++) {
      const length = 1.7 - i * 0.08
      const depth = 0.95 - i * 0.04
      const thickness = 0.055
      const yOffset = ((CISTERNAE - 1) / 2 - i) * SPACING

      const g = new SphereGeometry(1, 64, 12)
      const pos = g.attributes.position
      for (let v = 0; v < pos.count; v++) {
        const x = pos.getX(v)
        const y = pos.getY(v)
        const z = pos.getZ(v)
        const t = Math.abs(x)
        pos.setXYZ(
          v,
          x * (length / 2),
          y * thickness * (1 + 2.4 * t ** 8) + yOffset, // swollen rims
          z * (depth / 2) * (1 + 0.1 * t ** 4) + Math.sin(x * 5 + i) * 0.03,
        )
      }
      c.lerpColors(CIS_COLOR, TRANS_COLOR, i / (CISTERNAE - 1))
      const colors = new Float32Array(pos.count * 3)
      for (let v = 0; v < pos.count; v++) c.toArray(colors, v * 3)
      g.setAttribute('color', new Float32BufferAttribute(colors, 3))
      parts.push(g)
    }
    return bendAroundZ(mergeAll(parts), 2.4)
  })

export function GolgiApparatus(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#ffffff',
    vertexColors: true,
    roughness: 0.4,
    clearcoat: 0.7,
  })
  return (
    <group {...props}>
      <mesh geometry={golgiGeometry()} material={material} />
    </group>
  )
}
