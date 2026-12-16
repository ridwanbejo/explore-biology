import type { ThreeElements } from '@react-three/fiber'
import { FrontSide, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { cellShellGeometry, cellShellPoint } from '../lib/cellShape'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { ellipsoidNormal } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand, randomDirection } from '../../../engine/lib/random'
import { CELL_RADII } from '../data/layout'

const UP = new Vector3(0, 1, 0)

/** Integral membrane proteins: elongated blobs half-embedded in the bilayer. */
function membraneProteinMatrices(): Matrix4[] {
  return cached('membrane-proteins', () => {
    const rng = createRng(1201)
    const out: Matrix4[] = []
    const dir = new Vector3()
    const p = new Vector3()
    const n = new Vector3()
    const q = new Quaternion()
    const s = new Vector3()
    for (let i = 0; i < 420; i++) {
      randomDirection(rng, dir)
      cellShellPoint(dir, 1.0, p)
      ellipsoidNormal(p, CELL_RADII, n)
      q.setFromUnitVectors(UP, n)
      const w = rand(rng, 0.05, 0.1)
      s.set(w, rand(rng, 0.09, 0.16), w * rand(rng, 0.8, 1.2))
      out.push(new Matrix4().compose(p, q, s))
    }
    return out
  })
}

const proteinGeometry = () => cached('membrane-protein-geo', () => new IcosahedronGeometry(1, 1))

/**
 * The plasma membrane: a translucent outer shell with a sheen (lipid bilayer)
 * and instanced transmembrane proteins. Clipped by the cutaway plane.
 */
export function PlasmaMembrane(props: ThreeElements['group']) {
  const membrane = useOrganelleMaterial({
    color: '#f2c98c',
    roughness: 0.35,
    clearcoat: 1,
    clearcoatRoughness: 0.25,
    sheen: 1,
    sheenColor: '#fff0cf',
    sheenRoughness: 0.4,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
  const protein = useOrganelleMaterial({ color: '#d39a5c', roughness: 0.6, clipped: true })

  return (
    <group {...props}>
      <mesh geometry={cellShellGeometry(1)} material={membrane} renderOrder={2} raycast={clippedMeshRaycast} />
      <InstancedParts geometry={proteinGeometry()} material={protein} matrices={membraneProteinMatrices()} clipped />
    </group>
  )
}
