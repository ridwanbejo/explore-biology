import { type BufferGeometry, Vector3 } from 'three'
import { CELL_RADII } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { smoothSphere } from '../../../engine/lib/geometry'
import { fbm3 } from '../../../engine/lib/random'

/**
 * Maps a unit-sphere direction to the (slightly irregular) cell surface.
 * The membrane, the cytoplasm shell and the membrane proteins all use this
 * function so they always line up exactly.
 */
export function cellShellPoint(unit: Vector3, scale: number, target = new Vector3()): Vector3 {
  const wobble = 1 + 0.035 * fbm3(unit.x * 1.6 + 3.1, unit.y * 1.6 + 1.7, unit.z * 1.6)
  return target
    .set(unit.x * CELL_RADII.x, unit.y * CELL_RADII.y, unit.z * CELL_RADII.z)
    .multiplyScalar(wobble * scale)
}

export function cellShellGeometry(scale: number): BufferGeometry {
  return cached(`cell-shell-${scale}`, () => {
    const g = smoothSphere(1, 112, 72)
    const pos = g.attributes.position
    const v = new Vector3()
    const out = new Vector3()
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).normalize()
      cellShellPoint(v, scale, out)
      pos.setXYZ(i, out.x, out.y, out.z)
    }
    pos.needsUpdate = true
    g.computeVertexNormals()
    g.computeBoundingSphere()
    return g
  })
}
