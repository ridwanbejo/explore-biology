import type { ThreeElements } from '@react-three/fiber'
import { DoubleSide, Vector3 } from 'three'
import { NUCLEOLUS_POSITION, NUCLEUS_CENTER, NUCLEUS_RADII } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { ellipsoidValue, mergedTubes } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand, randomDirection } from '../../../engine/lib/random'

/**
 * Chromatin as tangled fibres: persistent random walks confined inside the nucleus,
 * avoiding the nucleolus. Coordinates are local to the nucleus centre.
 */
export const chromatinGeometry = () =>
  cached('chromatin', () => {
    const rng = createRng(2024)
    const bounds = NUCLEUS_RADII.clone().multiplyScalar(0.84)
    const nucleolusLocal = NUCLEOLUS_POSITION.clone().sub(NUCLEUS_CENTER)
    const dir = new Vector3()
    const jitter = new Vector3()
    const paths: Vector3[][] = []

    for (let f = 0; f < 38; f++) {
      let p = new Vector3()
      do {
        p.set(rand(rng, -1, 1) * bounds.x, rand(rng, -1, 1) * bounds.y, rand(rng, -1, 1) * bounds.z)
      } while (ellipsoidValue(p, bounds) > 1 || p.distanceTo(nucleolusLocal) < 0.7)

      randomDirection(rng, dir)
      const pts = [p.clone()]
      for (let s = 0; s < 11; s++) {
        dir.multiplyScalar(0.6).add(randomDirection(rng, jitter).multiplyScalar(0.8)).normalize()
        let next = p.clone().addScaledVector(dir, 0.3)
        // Bounce off the envelope and the nucleolus.
        if (ellipsoidValue(next, bounds) > 1 || next.distanceTo(nucleolusLocal) < 0.65) {
          dir.negate()
          next = p.clone().addScaledVector(dir, 0.3)
        }
        p = next
        pts.push(p.clone())
      }
      paths.push(pts)
    }
    return mergedTubes(paths, 0.028, { tubularSegments: 72, radialSegments: 5 })
  })

/** Chromatin fibres. Position this group at the nucleus centre. */
export function Chromatin(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#8e5bb5',
    roughness: 0.6,
    side: DoubleSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh geometry={chromatinGeometry()} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}
