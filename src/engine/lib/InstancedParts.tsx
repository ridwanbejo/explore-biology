import { useLayoutEffect, useRef } from 'react'
import type { BufferGeometry, InstancedMesh, Material, Matrix4 } from 'three'
import { clippedInstancedRaycast } from './clipping'

interface InstancedPartsProps {
  geometry: BufferGeometry
  material: Material
  matrices: Matrix4[]
  /** Discard raycast hits on the clipped side of the cutaway plane. */
  clipped?: boolean
}

/**
 * Renders many copies of one small mesh in a single draw call
 * (ribosomes, membrane proteins, nuclear pores, granules, centriole triplets).
 */
export function InstancedParts({ geometry, material, matrices, clipped }: InstancedPartsProps) {
  const ref = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m))
    mesh.count = matrices.length
    mesh.instanceMatrix.needsUpdate = true
    // Correct bounds are essential for frustum culling and raycasting of instanced meshes.
    mesh.computeBoundingBox()
    mesh.computeBoundingSphere()
  }, [matrices])

  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, matrices.length]}
      {...(clipped ? { raycast: clippedInstancedRaycast } : {})}
    />
  )
}
