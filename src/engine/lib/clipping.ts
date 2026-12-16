import { InstancedMesh, type Intersection, Mesh, Plane, type Raycaster, Vector3 } from 'three'

/**
 * The single world-space cutaway plane.
 *
 * Normal points to -Z, so everything with z > plane.constant is clipped:
 * the front of the membrane, cytoplasm and nucleus is sliced away
 * and you see the inside of the cell, like the textbook cross-section.
 *
 * Requires `gl.localClippingEnabled = true` (set in App's Canvas `onCreated`).
 */
export const cutPlane = new Plane(new Vector3(0, 0, -1), 0.35)

function dropClippedHits(intersects: Intersection[], start: number) {
  for (let i = intersects.length - 1; i >= start; i--) {
    if (cutPlane.distanceToPoint(intersects[i].point) < 0) intersects.splice(i, 1)
  }
}

/**
 * Raycasting ignores material clipping by default, so the invisible front half of the
 * membrane would still swallow every click. These raycast overrides discard hits on the
 * clipped side of the plane, so pointer events reach the organelles behind it.
 */
export function clippedMeshRaycast(this: Mesh, raycaster: Raycaster, intersects: Intersection[]) {
  const start = intersects.length
  Mesh.prototype.raycast.call(this, raycaster, intersects)
  dropClippedHits(intersects, start)
}

export function clippedInstancedRaycast(this: InstancedMesh, raycaster: Raycaster, intersects: Intersection[]) {
  const start = intersects.length
  InstancedMesh.prototype.raycast.call(this, raycaster, intersects)
  dropClippedHits(intersects, start)
}
