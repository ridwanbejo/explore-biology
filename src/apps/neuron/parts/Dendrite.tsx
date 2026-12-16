import type { ThreeElements } from '@react-three/fiber'
import { CatmullRomCurve3, Matrix4, Quaternion, SphereGeometry, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { mergedTubes } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import { DENDRITES } from '../data/layout'

const treeGeometry = () => cached('neuron-dendrites', () => mergedTubes(DENDRITES.map((d) => d.points), (i) => DENDRITES[i].radius, { radialSegments: 10 }))
const spineGeometry = () => cached('neuron-spine-geo', () => new SphereGeometry(1, 10, 8))

/** Small bumps along every branch, pointing outward. */
function spineMatrices(): Matrix4[] {
  return cached('neuron-spines', () => {
    const rng = createRng(404)
    const up = new Vector3(0, 1, 0)
    const out: Matrix4[] = []
    DENDRITES.forEach((d) => {
      const curve = new CatmullRomCurve3(d.points)
      const n = Math.max(4, Math.round(curve.getLength() * 2.6))
      for (let i = 0; i < n; i++) {
        const t = rand(rng, 0.12, 0.96)
        const p = curve.getPoint(t)
        const tan = curve.getTangent(t)
        const side = rng() < 0.5 ? 1 : -1
        const dir = new Vector3(-tan.y * side, tan.x * side, rand(rng, -0.7, 0.7)).normalize()
        const at = p.addScaledVector(dir, d.radius + 0.07)
        const q = new Quaternion().setFromUnitVectors(up, dir)
        out.push(new Matrix4().compose(at, q, new Vector3(0.045, 0.11, 0.045)))
      }
    })
    return out
  })
}

export function Dendrites(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#9fb3e3', roughness: 0.5, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={treeGeometry()} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}

export function DendriticSpines(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#f0a4c4', roughness: 0.45, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={spineGeometry()} material={material} matrices={spineMatrices()} clipped />
    </group>
  )
}
