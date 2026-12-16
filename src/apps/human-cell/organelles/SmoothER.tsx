import type { ThreeElements } from '@react-three/fiber'
import { type BufferGeometry, SphereGeometry, Vector3 } from 'three'
import { SMOOTH_ER_CENTER, SMOOTH_ER_EXTENT } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { mergeAll, mergedTubes } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand, randomDirection } from '../../../engine/lib/random'

/**
 * Smooth ER: a branching network of membrane tubules with swollen, rounded ends.
 * Built in world space around SMOOTH_ER_CENTER, next to the rough ER (they are continuous).
 */
export const smoothERGeometry = () =>
  cached('smooth-er', () => {
    const rng = createRng(4242)
    const C = SMOOTH_ER_CENTER
    const E = SMOOTH_ER_EXTENT
    const dir = new Vector3()
    const jitter = new Vector3()
    const off = new Vector3()
    const paths: Vector3[][] = []

    for (let i = 0; i < 16; i++) {
      const start = new Vector3(rand(rng, -1, 1) * E.x, rand(rng, -1, 1) * E.y, rand(rng, -1, 1) * E.z).add(C)
      randomDirection(rng, dir)
      const pts = [start]
      for (let s = 0; s < 6; s++) {
        dir.multiplyScalar(0.55).add(randomDirection(rng, jitter).multiplyScalar(0.7)).normalize()
        const last = pts[pts.length - 1]
        const next = last.clone().addScaledVector(dir, 0.26)
        off.copy(next).sub(C)
        if (Math.abs(off.x) > E.x || Math.abs(off.y) > E.y || Math.abs(off.z) > E.z) {
          // Steer back toward the centre of the region.
          dir.addScaledVector(off.normalize(), -1.2).normalize()
          next.copy(last).addScaledVector(dir, 0.26)
        }
        pts.push(next)
      }
      paths.push(pts)
    }

    const radii = paths.map(() => rand(rng, 0.04, 0.06))
    const tubes = mergedTubes(paths, (i) => radii[i], { tubularSegments: 36, radialSegments: 6 })
    const blobs: BufferGeometry[] = []
    paths.forEach((pts, i) => {
      for (const end of [pts[0], pts[pts.length - 1]]) {
        const g = new SphereGeometry(radii[i] * 1.7, 12, 8)
        g.translate(end.x, end.y, end.z)
        blobs.push(g)
      }
    })
    return mergeAll([tubes, ...blobs])
  })

export function SmoothER(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#6f86d0', roughness: 0.4, clearcoat: 0.6 })
  return (
    <group {...props}>
      <mesh geometry={smoothERGeometry()} material={material} />
    </group>
  )
}
