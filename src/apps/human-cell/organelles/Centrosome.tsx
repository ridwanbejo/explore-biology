import type { ThreeElements } from '@react-three/fiber'
import { CylinderGeometry, Euler, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { fbm3 } from '../../../engine/lib/random'

const tubuleGeometry = () => cached('centriole-tubule-geo', () => new CylinderGeometry(0.02, 0.02, 0.5, 8, 1))
const pcmGeometry = () =>
  cached('pcm', () => displaceAlongNormals(smoothSphere(1, 32, 24), (p) => 0.15 * fbm3(p.x * 2.5, p.y * 2.5, p.z * 2.5)))

/**
 * Two centrioles at right angles, each made of 9 microtubule triplets arranged in a pinwheel.
 * One lies sideways (seen as bars, as in the diagram); the other is seen end-on (seen as a ring).
 */
function centrioleMatrices(): Matrix4[] {
  return cached('centrioles', () => {
    const out: Matrix4[] = []
    const one = new Vector3(1, 1, 1)
    const q = new Quaternion()
    const local = new Matrix4()
    const centrioles = [
      { center: new Vector3(0, 0, 0), rotation: new Euler(0, 0, Math.PI / 2) }, // axis along X
      { center: new Vector3(0.08, -0.32, 0.05), rotation: new Euler(Math.PI / 2, 0, 0) }, // axis along Z
    ]
    for (const c of centrioles) {
      const base = new Matrix4().compose(c.center, q.setFromEuler(c.rotation), one)
      for (let k = 0; k < 9; k++) {
        const a = (k * Math.PI * 2) / 9
        for (let j = 0; j < 3; j++) {
          const px = Math.cos(a) * 0.13 + j * 0.04 * Math.cos(a + 1.0)
          const pz = Math.sin(a) * 0.13 + j * 0.04 * Math.sin(a + 1.0)
          local.makeTranslation(px, 0, pz)
          out.push(base.clone().multiply(local))
        }
      }
    }
    return out
  })
}

/** Centrosome: centriole pair inside a faint pericentriolar material cloud. */
export function Centrosome(props: ThreeElements['group']) {
  const tubule = useOrganelleMaterial({ color: '#b08a6a', roughness: 0.45, clearcoat: 0.4 })
  const pcm = useOrganelleMaterial({
    color: '#d7b98e',
    roughness: 0.8,
    transparent: true,
    opacity: 0.18,
    depthWrite: false,
  })
  return (
    <group {...props}>
      <InstancedParts geometry={tubuleGeometry()} material={tubule} matrices={centrioleMatrices()} />
      <mesh geometry={pcmGeometry()} material={pcm} scale={0.55} position={[0.04, -0.15, 0]} renderOrder={1} />
    </group>
  )
}
