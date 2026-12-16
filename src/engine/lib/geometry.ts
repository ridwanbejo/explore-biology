import {
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { type Rng, rand } from './random'

/**
 * Sphere with welded seam vertices (no UVs), so noise displacement and recomputed
 * normals stay smooth with no visible seam. None of the cell assets use textures, so UVs are not needed.
 */
export function smoothSphere(radius = 1, widthSegments = 48, heightSegments = 32): BufferGeometry {
  let g: BufferGeometry = new SphereGeometry(radius, widthSegments, heightSegments)
  g.deleteAttribute('uv')
  g.deleteAttribute('normal')
  g = mergeVertices(g)
  g.computeVertexNormals()
  return g
}

/** Push every vertex along its normal by `amount(position, normal)`. Recomputes normals. */
export function displaceAlongNormals(
  geometry: BufferGeometry,
  amount: (p: Vector3, n: Vector3) => number,
): BufferGeometry {
  if (!geometry.getAttribute('normal')) geometry.computeVertexNormals()
  const pos = geometry.attributes.position
  const nor = geometry.attributes.normal
  const p = new Vector3()
  const n = new Vector3()
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i)
    n.fromBufferAttribute(nor, i)
    const d = amount(p, n)
    pos.setXYZ(i, p.x + n.x * d, p.y + n.y * d, p.z + n.z * d)
  }
  pos.needsUpdate = true
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()
  return geometry
}

/** Build an indexed surface from a parametric function f(u, v) with u, v in [0, 1]. */
export function parametricGeometry(
  fn: (u: number, v: number, target: Vector3) => void,
  slicesU: number,
  stacksV: number,
): BufferGeometry {
  const positions: number[] = []
  const uvs: number[] = []
  const indices: number[] = []
  const p = new Vector3()

  for (let j = 0; j <= stacksV; j++) {
    const v = j / stacksV
    for (let i = 0; i <= slicesU; i++) {
      const u = i / slicesU
      fn(u, v, p)
      positions.push(p.x, p.y, p.z)
      uvs.push(u, v)
    }
  }

  const row = slicesU + 1
  for (let j = 0; j < stacksV; j++) {
    for (let i = 0; i < slicesU; i++) {
      const a = j * row + i
      const b = a + 1
      const c = a + row
      const d = c + 1
      indices.push(a, b, d, a, d, c)
    }
  }

  const g = new BufferGeometry()
  g.setIndex(indices)
  g.setAttribute('position', new Float32BufferAttribute(positions, 3))
  g.setAttribute('uv', new Float32BufferAttribute(uvs, 2))
  g.computeVertexNormals()
  return g
}

/** Merge geometries into one draw call. All inputs must share the same attribute layout. */
export function mergeAll(geometries: BufferGeometry[]): BufferGeometry {
  const merged = mergeGeometries(geometries, false)
  if (!merged) throw new Error('mergeGeometries failed: inputs have mismatched attributes')
  geometries.forEach((g) => g.dispose())
  merged.computeBoundingSphere()
  return merged
}

export interface TubeOptions {
  tubularSegments?: number
  radialSegments?: number
  tension?: number
}

/** Sweep tubes along many point paths and merge them into a single geometry (one draw call). */
export function mergedTubes(
  paths: Vector3[][],
  radius: number | ((index: number) => number),
  options: TubeOptions = {},
): BufferGeometry {
  const geos = paths
    .filter((points) => points.length >= 2)
    .map((points, i) => {
      const curve = new CatmullRomCurve3(points, false, 'catmullrom', options.tension ?? 0.5)
      const r = typeof radius === 'number' ? radius : radius(i)
      return new TubeGeometry(
        curve,
        options.tubularSegments ?? points.length * 6,
        r,
        options.radialSegments ?? 6,
        false,
      )
    })
  return mergeAll(geos)
}

/** Bend geometry around the Z axis into an arch (centre of curvature below the origin). */
export function bendAroundZ(geometry: BufferGeometry, radius: number): BufferGeometry {
  const pos = geometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const theta = x / radius
    const r = radius + y
    pos.setXY(i, r * Math.sin(theta), r * Math.cos(theta) - radius)
  }
  pos.needsUpdate = true
  geometry.computeVertexNormals()
  return geometry
}

/** Lathe profile of a capsule (for LatheGeometry), from bottom pole to top pole. */
export function capsuleProfile(radius: number, length: number, capSegments = 10): Vector2[] {
  const pts: Vector2[] = []
  const h = length / 2
  for (let i = 0; i <= capSegments; i++) {
    const phi = (i / capSegments) * (Math.PI / 2)
    pts.push(new Vector2(radius * Math.sin(phi), -h - radius * Math.cos(phi)))
  }
  for (let i = 0; i <= capSegments; i++) {
    const phi = (i / capSegments) * (Math.PI / 2)
    pts.push(new Vector2(radius * Math.cos(phi), h + radius * Math.sin(phi)))
  }
  return pts
}

// ---------------------------------------------------------------------------
// Ellipsoid helpers (the cell and nucleus are both ellipsoids)
// ---------------------------------------------------------------------------

/** Squared normalised radius: < 1 inside, 1 on the surface, > 1 outside. */
export function ellipsoidValue(p: Vector3, radii: Vector3, center?: Vector3): number {
  const x = (p.x - (center?.x ?? 0)) / radii.x
  const y = (p.y - (center?.y ?? 0)) / radii.y
  const z = (p.z - (center?.z ?? 0)) / radii.z
  return x * x + y * y + z * z
}

/** Point on an origin-centred ellipsoid along a direction, optionally scaled inward. */
export function ellipsoidSurfacePoint(dir: Vector3, radii: Vector3, scale = 1, target = new Vector3()): Vector3 {
  const k = 1 / Math.sqrt((dir.x / radii.x) ** 2 + (dir.y / radii.y) ** 2 + (dir.z / radii.z) ** 2)
  return target.copy(dir).multiplyScalar(k * scale)
}

/** Outward surface normal of an origin-centred ellipsoid at (or near) p. */
export function ellipsoidNormal(p: Vector3, radii: Vector3, target = new Vector3()): Vector3 {
  return target.set(p.x / radii.x ** 2, p.y / radii.y ** 2, p.z / radii.z ** 2).normalize()
}

/** Pull p toward the origin until it lies within `limit` (fraction of radius) of the ellipsoid. */
export function clampIntoEllipsoid(p: Vector3, radii: Vector3, limit = 0.9): Vector3 {
  const v = ellipsoidValue(p, radii)
  if (v > limit * limit) p.multiplyScalar(limit / Math.sqrt(v))
  return p
}

/** Push p out of an ellipsoid (e.g. keep filaments from piercing the nucleus). */
export function pushOutOfEllipsoid(p: Vector3, center: Vector3, radii: Vector3): Vector3 {
  const dx = (p.x - center.x) / radii.x
  const dy = (p.y - center.y) / radii.y
  const dz = (p.z - center.z) / radii.z
  const l = Math.hypot(dx, dy, dz)
  if (l >= 1 || l === 0) return p
  return p.set(center.x + (dx / l) * radii.x, center.y + (dy / l) * radii.y, center.z + (dz / l) * radii.z)
}

/** Uniform random point inside an origin-centred ellipsoid (rejection sampling). */
export function randomPointInEllipsoid(rng: Rng, radii: Vector3, scale = 1, target = new Vector3()): Vector3 {
  for (;;) {
    const x = rand(rng, -1, 1)
    const y = rand(rng, -1, 1)
    const z = rand(rng, -1, 1)
    if (x * x + y * y + z * z <= 1) return target.set(x * radii.x * scale, y * radii.y * scale, z * radii.z * scale)
  }
}
