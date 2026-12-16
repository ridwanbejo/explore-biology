import type { ThreeElements } from '@react-three/fiber'
import { type BufferGeometry, DoubleSide, LatheGeometry, MathUtils, RingGeometry } from 'three'
import { MITOCHONDRIA } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { capsuleProfile, mergeAll } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'

const RADIUS = 0.38
const LENGTH = 0.9 // straight section; total length = LENGTH + 2 * RADIUS

/**
 * A mitochondrion cut lengthwise in half (the classic textbook view), built in local space:
 * long axis = +Y, cut face open toward -X.
 *  - outer membrane: half-capsule lathe
 *  - inner membrane + cristae: smaller half-capsule plus wavy lamellar plates;
 *    alternate cristae reach different depths so they read as folds from the wall
 */
export const mitochondrionGeometries = () =>
  cached('mitochondrion', () => {
    const outer = new LatheGeometry(capsuleProfile(RADIUS, LENGTH, 12), 40, 0, Math.PI)

    const innerR = RADIUS * 0.86
    const innerL = LENGTH * 0.98
    const inner = new LatheGeometry(capsuleProfile(innerR, innerL, 12), 40, 0, Math.PI)

    const cristae: BufferGeometry[] = []
    const count = 7
    const span = innerL + innerR * 1.2
    for (let k = 0; k < count; k++) {
      const y = -span / 2 + ((k + 0.5) * span) / count
      const ay = Math.abs(y)
      const rk =
        ay <= innerL / 2 ? innerR : innerR * Math.sqrt(Math.max(0, 1 - ((ay - innerL / 2) / innerR) ** 2))
      if (rk < 0.12) continue

      const hole = k % 2 === 0 ? 0.2 : 0.45
      const ring = new RingGeometry(rk * hole, rk * 0.98, 28, 4, -Math.PI / 2, Math.PI) // x ≥ 0 half
      ring.rotateX(-Math.PI / 2) // into the XZ plane, perpendicular to the long axis
      const pos = ring.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i)
        const z = pos.getZ(i)
        pos.setY(i, 0.035 * Math.sin(x * 16 + z * 9 + k))
      }
      ring.computeVertexNormals()
      ring.rotateZ((k % 2 ? 1 : -1) * 0.08)
      ring.translate(0, y, 0)
      cristae.push(ring)
    }

    return { outer, inner: mergeAll([inner, ...cristae]) }
  })

export type MitochondrionProps = Omit<ThreeElements['group'], 'rotation'> & {
  /** Long-axis direction in the XY plane (degrees from +X). */
  axisDeg?: number
  /** Extra tilt about X (degrees). */
  tiltDeg?: number
}

/** A single mitochondrion, with its cut face toward the camera (+Z). */
export function Mitochondrion({ axisDeg = 90, tiltDeg = 0, ...props }: MitochondrionProps) {
  const { outer, inner } = mitochondrionGeometries()
  const outerMat = useOrganelleMaterial({
    color: '#ef8b3a',
    roughness: 0.45,
    clearcoat: 0.6,
    side: DoubleSide,
  })
  const innerMat = useOrganelleMaterial({
    color: '#f6b26b',
    emissive: '#7a3300',
    emissiveIntensity: 0.15,
    roughness: 0.55,
    side: DoubleSide,
  })
  return (
    <group {...props}>
      <group rotation={[MathUtils.degToRad(tiltDeg), 0, MathUtils.degToRad(axisDeg - 90)]}>
        {/* +90° about Y moves the open (-X) side to face +Z */}
        <group rotation={[0, Math.PI / 2, 0]}>
          <mesh geometry={outer} material={outerMat} />
          <mesh geometry={inner} material={innerMat} />
        </group>
      </group>
    </group>
  )
}

/** All mitochondria from the layout. */
export function Mitochondria(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {MITOCHONDRIA.map((m, i) => (
        <Mitochondrion key={i} position={m.position} axisDeg={m.axisDeg} tiltDeg={m.tiltDeg} scale={m.scale ?? 1} />
      ))}
    </group>
  )
}
