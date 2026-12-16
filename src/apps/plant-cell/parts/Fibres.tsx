import type { ThreeElements } from '@react-three/fiber'
import { Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { mergedTubes } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand, randomDirection } from '../../../engine/lib/random'
import { superellipsoidRayPoint } from '../../../engine/lib/superellipsoid'
import { INNER_HALF, NUCLEUS, SHAPE_E } from '../data/layout'

const CORTEX_HALF = INNER_HALF.clone().multiplyScalar(0.975)
const HOOP_X = [-6.2, -4.65, -3.1, -1.55, 0, 1.55, 3.1, 4.65, 6.2]

/** Point of the cortex cross-section at x = x0 in the direction (cos a, sin a) of the y–z plane. */
function hoopPoint(x0: number, a: number): Vector3 {
  const n = 2 / SHAPE_E
  const base = 1 - Math.abs(x0 / CORTEX_HALF.x) ** n
  const ca = Math.cos(a)
  const sa = Math.sin(a)
  const s = (base / (Math.abs(ca / CORTEX_HALF.y) ** n + Math.abs(sa / CORTEX_HALF.z) ** n)) ** (1 / n)
  return new Vector3(x0, s * ca, s * sa)
}

/** Cortical microtubule hoops under the membrane, plus strands that suspend the nucleus. */
const fibreGeometry = () =>
  cached('plant-cytoskeleton', () => {
    const paths: Vector3[][] = []
    const rng = createRng(1357)
    for (const x0 of HOOP_X) {
      const tilt = rand(rng, -0.35, 0.35)
      const pts: Vector3[] = []
      for (let i = 0; i <= 44; i++) {
        const a = (i / 44) * Math.PI * 2
        const p = hoopPoint(x0 + 0.25 * Math.sin(a * 2 + tilt * 5), a)
        pts.push(p)
      }
      pts[pts.length - 1] = pts[0].clone()
      paths.push(pts)
    }
    // Cytoplasmic strands from the nucleus out to the cortex
    const dir = new Vector3()
    let made = 0
    let guard = 0
    while (made < 9 && guard++ < 200) {
      randomDirection(rng, dir)
      if (dir.z > 0.25 || dir.z < -0.9) continue
      const start = new Vector3(
        NUCLEUS.center.x + NUCLEUS.radii.x * 1.04 * dir.x,
        NUCLEUS.center.y + NUCLEUS.radii.y * 1.04 * dir.y,
        NUCLEUS.center.z + NUCLEUS.radii.z * 1.04 * dir.z,
      )
      const end = superellipsoidRayPoint(dir, CORTEX_HALF, SHAPE_E, 0.98)
      const mid = start.clone().lerp(end, 0.5).add(new Vector3(rand(rng, -0.5, 0.5), rand(rng, -0.5, 0.5), rand(rng, -0.3, 0.2)))
      paths.push([start, start.clone().lerp(mid, 0.5), mid, mid.clone().lerp(end, 0.5), end])
      made++
    }
    return mergedTubes(paths, 0.034, { radialSegments: 5, tubularSegments: 80 })
  })

export function Cytoskeleton(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#d9e6f2', roughness: 0.5, clearcoat: 0.3, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={fibreGeometry()} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}
