import type { ThreeElements } from '@react-three/fiber'
import { IcosahedronGeometry, Matrix4, Mesh, Quaternion, Vector3 } from 'three'
import { CELL_RADII, NUCLEUS_CENTER, NUCLEUS_RADII } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { ellipsoidValue, randomPointInEllipsoid } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { seededSurfaceSampler } from '../../../engine/lib/sampler'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand, randomDirection } from '../../../engine/lib/random'
import { getRoughERGeometry } from './RoughER'

const ribosomeGeometry = () => cached('ribosome-geo', () => new IcosahedronGeometry(0.038, 0))

/**
 * All ribosomes in one instanced draw call:
 *  - ~1100 bound ribosomes sampled on the rough ER surface (both faces)
 *  - ~90 free polysomes: short chains of 3–6 ribosomes in the cytosol
 */
function ribosomeMatrices(): Matrix4[] {
  return cached('ribosome-matrices', () => {
    const rng = createRng(808)
    const out: Matrix4[] = []
    const p = new Vector3()
    const n = new Vector3()
    const q = new Quaternion()
    const s = new Vector3()
    const axis = new Vector3()

    const sampler = seededSurfaceSampler(new Mesh(getRoughERGeometry()), rng)
    for (let i = 0; i < 1100; i++) {
      sampler.sample(p, n)
      p.addScaledVector(n, rng() < 0.5 ? -0.045 : 0.045)
      s.setScalar(rand(rng, 0.8, 1.15))
      out.push(new Matrix4().compose(p, q, s))
    }

    const avoid = NUCLEUS_RADII.clone().addScalar(0.35)
    let placed = 0
    while (placed < 90) {
      randomPointInEllipsoid(rng, CELL_RADII, 0.86, p)
      if (ellipsoidValue(p, avoid, NUCLEUS_CENTER) < 1) continue
      randomDirection(rng, axis)
      const count = 3 + Math.floor(rng() * 4)
      for (let k = 0; k < count; k++) {
        const pos = p.clone().addScaledVector(axis, k * 0.085)
        pos.y += Math.sin(k * 1.7) * 0.03
        s.setScalar(rand(rng, 0.85, 1.1))
        out.push(new Matrix4().compose(pos, q, s))
      }
      placed++
    }
    return out
  })
}

export function Ribosomes(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#a3202f', roughness: 0.5, clearcoat: 0.3 })
  return (
    <group {...props}>
      <InstancedParts geometry={ribosomeGeometry()} material={material} matrices={ribosomeMatrices()} />
    </group>
  )
}
