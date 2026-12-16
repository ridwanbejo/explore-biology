import { BufferGeometry, ConeGeometry, LatheGeometry, SplineCurve, Vector2 } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { PX, type Profile } from '../data/layout'

/**
 * Surface of revolution around a cell's long axis. Local y runs downward from the cell top (so it is
 * negative). Capped ends are closed with a flat disc; open ends sit inside the next piece.
 */
export function lathe(profile: Profile, caps: { top?: boolean; bottom?: boolean } = {}, segments = 28): BufferGeometry {
  const curve = new SplineCurve(profile.map(([rel, r]) => new Vector2(r, -rel)))
  const pts = curve
    .getPoints(Math.max(10, profile.length * 6))
    .map((p) => new Vector2(Math.max(p.x, 0.001) * PX, p.y * PX))
    .reverse() // LatheGeometry wants ascending y
  if (caps.bottom) pts.unshift(new Vector2(0, pts[0].y))
  if (caps.top) pts.push(new Vector2(0, pts[pts.length - 1].y))
  return new LatheGeometry(pts, segments)
}

/** A fan of short spikes under a terminal, like the toothed feet in the figure. */
export function prongs(relY: number, ring: number, length: number, radius: number, count = 5): BufferGeometry {
  const parts = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2
    const g = new ConeGeometry(radius, length, 8)
    g.rotateX(Math.PI) // tip down
    g.translate(0, -length / 2, 0)
    g.rotateZ(0.5) // lean outward (+x)
    g.rotateY(-a)
    g.translate(Math.cos(a) * ring, -relY * PX, Math.sin(a) * ring)
    return g
  })
  return mergeGeometries(parts)!
}
