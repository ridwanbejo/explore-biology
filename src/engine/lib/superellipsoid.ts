import type { BufferGeometry, Vector3 } from 'three'
import { Vector3 as V3 } from 'three'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { parametricGeometry } from './geometry'

/**
 * Superellipsoid: a rounded box. Plant cells are boxy because the wall holds them in shape, so
 * |x/a|ⁿ + |y/b|ⁿ + |z/c|ⁿ = 1 with n ≈ 5 describes them better than an ellipsoid (n = 2).
 *
 * `e` is the squareness exponent: e = 1 is an ellipsoid, e → 0 approaches a box, n = 2 / e.
 */
const spow = (c: number, e: number) => Math.sign(c) * Math.pow(Math.abs(c), e)

/** Closed, welded superellipsoid surface with outward normals. */
export function superellipsoidGeometry(half: Vector3, e: number, slices = 72, stacks = 48): BufferGeometry {
  const g = parametricGeometry((u, v, target) => {
    const theta = u * Math.PI * 2 - Math.PI
    const phi = Math.PI / 2 - v * Math.PI // top pole first, so the winding faces outward
    const cp = spow(Math.cos(phi), e)
    target.set(half.x * cp * spow(Math.cos(theta), e), half.y * spow(Math.sin(phi), e), half.z * cp * spow(Math.sin(theta), e))
  }, slices, stacks)
  g.deleteAttribute('uv')
  g.deleteAttribute('normal')
  const welded = mergeVertices(g, 1e-4)
  welded.computeVertexNormals()
  welded.computeBoundingSphere()
  return welded
}

/** < 1 inside, 1 on the surface, > 1 outside. */
export function superellipsoidValue(p: Vector3, half: Vector3, e: number): number {
  const n = 2 / e
  return (Math.abs(p.x / half.x) ** n + Math.abs(p.y / half.y) ** n + Math.abs(p.z / half.z) ** n) ** (1 / n)
}

/** Point where the ray from the origin along `dir` meets the surface (scaled by `scale`). */
export function superellipsoidRayPoint(dir: Vector3, half: Vector3, e: number, scale = 1, target = new V3()): Vector3 {
  const k = scale / superellipsoidValue(dir, half, e)
  return target.copy(dir).multiplyScalar(k)
}

/** Outward unit normal of the surface at (or near) p. */
export function superellipsoidNormal(p: Vector3, half: Vector3, e: number, target = new V3()): Vector3 {
  const n = 2 / e
  const g = (c: number, h: number) => Math.sign(c) * Math.abs(c / h) ** (n - 1) / h
  return target.set(g(p.x, half.x), g(p.y, half.y), g(p.z, half.z)).normalize()
}

/**
 * Surface point found by fixing two coordinates and solving for the third, on the + or − side.
 * e.g. solveAxis(half, e, 'y', 1, x, z) is the height of the top face above (x, z).
 */
export function solveAxis(half: Vector3, e: number, axis: 'x' | 'y' | 'z', sign: 1 | -1, a: number, b: number, target = new V3()): Vector3 {
  const n = 2 / e
  const [ha, hb, hc] = axis === 'x' ? [half.y, half.z, half.x] : axis === 'y' ? [half.x, half.z, half.y] : [half.x, half.y, half.z]
  const rest = 1 - Math.abs(a / ha) ** n - Math.abs(b / hb) ** n
  const c = sign * hc * Math.pow(Math.max(rest, 0), 1 / n)
  if (axis === 'x') return target.set(c, a, b)
  if (axis === 'y') return target.set(a, c, b)
  return target.set(a, b, c)
}
