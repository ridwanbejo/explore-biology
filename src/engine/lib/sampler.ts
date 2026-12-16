import type { Mesh } from 'three'
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js'
import type { Rng } from './random'

type SeedableSampler = MeshSurfaceSampler & { setRandomGenerator(fn: () => number): MeshSurfaceSampler }

/**
 * A surface sampler driven by a seeded RNG, so sampled positions are identical on every load.
 * `setRandomGenerator` exists at runtime in three r180 but is missing from @types/three.
 */
export function seededSurfaceSampler(mesh: Mesh, rng: Rng): MeshSurfaceSampler {
  const sampler = new MeshSurfaceSampler(mesh) as SeedableSampler
  sampler.setRandomGenerator(rng)
  return sampler.build()
}
