import type { ThreeElements } from '@react-three/fiber'
import { type BufferGeometry, DoubleSide, MathUtils } from 'three'
import { CELL_RADII, NUCLEUS_CENTER } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { clampIntoEllipsoid, mergeAll, parametricGeometry } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { fbm3 } from '../../../engine/lib/random'

interface Cisterna {
  radius: number
  /** Arc spans in degrees, measured around the nucleus centre from +X. */
  arcs: [number, number][]
  height: number
}

/**
 * Concentric, wavy membrane sheets wrapping the nucleus, as in the diagram.
 * The lower-left is left open for the Golgi apparatus.
 */
const CISTERNAE: Cisterna[] = [
  { radius: 2.3, arcs: [[-70, 95], [115, 165]], height: 1.05 },
  { radius: 2.5, arcs: [[-60, 70], [100, 170]], height: 0.98 },
  { radius: 2.72, arcs: [[-55, 40], [55, 120]], height: 0.9 },
  { radius: 2.95, arcs: [[-45, 25], [70, 140]], height: 0.82 },
  { radius: 3.15, arcs: [[-35, 10]], height: 0.72 },
]

/** World-space rough ER geometry (also used to place the bound ribosomes on its surface). */
export function getRoughERGeometry(): BufferGeometry {
  return cached('rough-er', () => {
    const parts: BufferGeometry[] = []
    CISTERNAE.forEach((sheet, si) =>
      sheet.arcs.forEach(([a0, a1], ai) => {
        const seed = si * 7.3 + ai * 3.1
        const arcLength = MathUtils.degToRad(a1 - a0) * sheet.radius
        parts.push(
          parametricGeometry(
            (u, v, target) => {
              const a = MathUtils.degToRad(MathUtils.lerp(a0, a1, u))
              const zt = v * 2 - 1
              // Round the sheet ends so each cisterna reads as a flattened sac.
              const taper = 0.15 + 0.85 * Math.pow(Math.sin(Math.PI * u), 0.35)
              const r =
                sheet.radius +
                0.1 * fbm3(Math.cos(a) * 2 + seed, Math.sin(a) * 2, zt * 0.8) +
                0.035 * Math.sin(a * 9 + seed)
              target.set(
                NUCLEUS_CENTER.x + Math.cos(a) * r,
                NUCLEUS_CENTER.y + Math.sin(a) * r,
                NUCLEUS_CENTER.z + zt * sheet.height * taper,
              )
              clampIntoEllipsoid(target, CELL_RADII, 0.9)
            },
            Math.max(24, Math.ceil(arcLength * 16)),
            12,
          ),
        )
      }),
    )
    return mergeAll(parts)
  })
}

/** Rough endoplasmic reticulum cisternae (ribosomes are a separate asset: see Ribosomes). */
export function RoughER(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#7d8fd8',
    roughness: 0.45,
    clearcoat: 0.5,
    side: DoubleSide,
  })
  return (
    <group {...props}>
      <mesh geometry={getRoughERGeometry()} material={material} />
    </group>
  )
}
