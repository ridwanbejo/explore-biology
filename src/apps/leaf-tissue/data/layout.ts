import { Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { createRng, rand, randomDirection } from '../../../engine/lib/random'

/**
 * Leaf-tissue layout, mapped from the labelled leaf cross-section diagram.
 *
 * A block of leaf is cut through its thickness. Layers from top to bottom: cuticle, upper epidermis,
 * palisade mesophyll, spongy mesophyll, lower epidermis (with a stoma between two guard cells), cuticle.
 * Cell columns are arranged in rows along Z; the front row sits exactly on the initial cutaway plane (z = 0),
 * so it is cut through its middle, as in the diagram, and the cutaway slider reveals the rows behind it.
 *
 * Units: 1 unit ≈ 25 µm in thickness (a 190 µm-thick leaf is ≈ 7.7 units); cells are stylised and the cuticle
 * is drawn much thicker than life so that it is visible. Axes: +X right, +Y up, +Z toward the viewer.
 */

export const BLOCK = { halfX: 7.2, zFront: 0.7, zBack: -5.0 }

export const Y = {
  cuticleTop: [4.35, 4.52],
  upperEpidermis: [3.65, 4.35],
  palisade: [1.0, 3.65],
  spongy: [-2.3, 1.0],
  lowerEpidermis: [-3.0, -2.3],
  cuticleBottom: [-3.17, -3.0],
} as const

export const STOMA = { x: -2.6, y: -2.65, halfLength: 1.0, tubeRadius: 0.33, poreHalf: 0.3 }

export interface LeafCell {
  center: Vector3
  half: Vector3
}

export type LayerId = 'upperEpidermis' | 'palisade' | 'spongy' | 'lowerEpidermis'

export interface LayerSpec {
  id: LayerId
  /** Squareness exponent of the cell outline (see superellipsoid.ts). */
  e: number
  /** Wall thickness, world units (drawn thicker than real). */
  wallT: number
  /** Vacuole size as a fraction of the cell interior. */
  vacuole: Vector3
  nucleusRadii: Vector3
  chloroplasts: { count: number; radii: Vector3; ring: number; vertical: boolean }
  /** Part ids that light up with this tissue (the tissue itself and any group it belongs to). */
  groups: readonly string[]
  cells: LeafCell[]
}

const cell = (x: number, y: number, z: number, hx: number, hy: number, hz: number): LeafCell => ({
  center: new Vector3(x, y, z),
  half: new Vector3(hx, hy, hz),
})

// Rows of cells, along Z. Row 0 is the cut row.
const PAL_ROWS = [0, -1.4, -2.8, -4.2]
const PAL_COLUMNS = 9

const palisadeCells = (): LeafCell[] =>
  cached('leaf-palisade-cells', () => {
    const rng = createRng(11)
    const mid = (Y.palisade[0] + Y.palisade[1]) / 2
    const out: LeafCell[] = []
    PAL_ROWS.forEach((z, r) => {
      for (let i = 0; i < PAL_COLUMNS; i++) {
        const x = -5.8 + 1.45 * i + (r === 0 ? 0 : rand(rng, -0.12, 0.12) + (r % 2) * 0.35)
        const hy = rand(rng, 1.15, 1.25)
        out.push(cell(x, mid + rand(rng, -0.05, 0.05), z, 0.6, hy, 0.6))
      }
    })
    return out
  })

const spongyCells = (): LeafCell[] =>
  cached('leaf-spongy-cells', () => {
    const rng = createRng(23)
    const out: LeafCell[] = []
    // Front (cut) row: hand-placed, leaving the substomatal chamber open above the stoma
    out.push(cell(-6.0, -0.4, 0, 0.9, 0.85, 0.8))
    out.push(cell(-4.2, -1.0, 0, 0.85, 0.8, 0.8))
    out.push(cell(-0.5, -0.3, 0, 1.0, 0.85, 0.85))
    out.push(cell(1.6, -1.2, 0, 0.9, 0.8, 0.8))
    out.push(cell(3.5, -0.2, 0, 0.95, 0.9, 0.85))
    out.push(cell(5.6, -1.0, 0, 0.9, 0.85, 0.8))
    // Rows behind, staggered
    for (const z of [-1.8, -3.6]) {
      for (let i = 0; i < 6; i++) {
        const x = -6.2 + 2.3 * i + rand(rng, -0.4, 0.4) + (z === -3.6 ? 1.0 : 0)
        const y = rand(rng, -1.4, -0.1)
        if (Math.abs(x - STOMA.x) < 1.2 && z > -2.5) continue // keep the air space above the stoma open
        out.push(cell(x, y, z + rand(rng, -0.2, 0.2), rand(rng, 0.85, 1.0), rand(rng, 0.78, 0.9), rand(rng, 0.78, 0.9)))
      }
    }
    return out
  })

const epidermisCells = (upper: boolean): LeafCell[] =>
  cached(`leaf-epidermis-${upper}`, () => {
    const rng = createRng(upper ? 31 : 37)
    const [y0, y1] = upper ? Y.upperEpidermis : Y.lowerEpidermis
    const y = (y0 + y1) / 2
    const hy = (y1 - y0) / 2
    const out: LeafCell[] = []
    // Front row
    if (upper) {
      for (const x of [-4.9, -1.6, 1.7, 5.0]) out.push(cell(x, y, 0, 1.5, hy, 1.0))
    } else {
      // Cells on either side of the stoma (the guard cells fill the gap between them)
      out.push(cell(-5.3, y, 0, 1.7, hy, 1.0), cell(0.1, y, 0, 1.65, hy, 1.0), cell(3.8, y, 0, 1.7, hy, 1.0), cell(6.55, y, 0, 0.6, hy, 1.0))
    }
    // Rows behind
    for (const z of [-2.1, -4.2]) {
      const shift = z === -4.2 ? 0.9 : 0
      for (let i = 0; i < 4; i++) {
        out.push(cell(-4.9 + 3.3 * i + shift + rand(rng, -0.1, 0.1), y, z, 1.5, hy, 1.0))
      }
    }
    return out
  })

export const LAYERS = (): LayerSpec[] =>
  cached('leaf-layers', () => [
    {
      id: 'upperEpidermis',
      e: 0.5,
      wallT: 0.07,
      vacuole: new Vector3(0.82, 0.6, 0.82),
      nucleusRadii: new Vector3(0.3, 0.16, 0.24),
      chloroplasts: { count: 0, radii: new Vector3(0.1, 0.1, 0.1), ring: 0.8, vertical: false },
      groups: ['upperEpidermis'],
      cells: epidermisCells(true),
    },
    {
      id: 'palisade',
      e: 0.5,
      wallT: 0.07,
      vacuole: new Vector3(0.52, 0.8, 0.52),
      nucleusRadii: new Vector3(0.2, 0.26, 0.2),
      chloroplasts: { count: 9, radii: new Vector3(0.1, 0.19, 0.09), ring: 0.83, vertical: true },
      groups: ['palisade', 'mesophyll'],
      cells: palisadeCells(),
    },
    {
      id: 'spongy',
      e: 0.85,
      wallT: 0.07,
      vacuole: new Vector3(0.6, 0.6, 0.6),
      nucleusRadii: new Vector3(0.2, 0.2, 0.18),
      chloroplasts: { count: 7, radii: new Vector3(0.2, 0.1, 0.1), ring: 0.8, vertical: false },
      groups: ['spongy', 'mesophyll'],
      cells: spongyCells(),
    },
    {
      id: 'lowerEpidermis',
      e: 0.5,
      wallT: 0.07,
      vacuole: new Vector3(0.82, 0.6, 0.82),
      nucleusRadii: new Vector3(0.3, 0.16, 0.24),
      chloroplasts: { count: 0, radii: new Vector3(0.1, 0.1, 0.1), ring: 0.8, vertical: false },
      groups: ['lowerEpidermis'],
      cells: epidermisCells(false),
    },
  ])

export const midY = (range: readonly [number, number]) => (range[0] + range[1]) / 2

const IDENTITY = new Quaternion()
const Z_AXIS = new Vector3(0, 0, 1)

/** All instance matrices of one tissue layer: wall, cytoplasm, vacuole, nucleus and chloroplasts of every cell. */
export interface LayerMatrices {
  walls: Matrix4[]
  cytoplasm: Matrix4[]
  vacuoles: Matrix4[]
  nuclei: Matrix4[]
  chloroplasts: Matrix4[]
}

export function layerMatrices(layer: LayerSpec): LayerMatrices {
  return cached(`leaf-matrices-${layer.id}`, () => {
    const rng = createRng(layer.id.length * 977 + layer.cells.length)
    const out: LayerMatrices = { walls: [], cytoplasm: [], vacuoles: [], nuclei: [], chloroplasts: [] }
    const t = layer.wallT
    for (const c of layer.cells) {
      const inner = new Vector3(c.half.x - t, c.half.y - t, c.half.z - t)
      out.walls.push(new Matrix4().compose(c.center, IDENTITY, c.half))
      out.cytoplasm.push(new Matrix4().compose(c.center, IDENTITY, inner))

      const vc = c.center.clone().add(new Vector3(rand(rng, -0.06, 0.06) * c.half.x, 0, 0))
      out.vacuoles.push(new Matrix4().compose(vc, IDENTITY, inner.clone().multiply(layer.vacuole)))

      const side = rng() < 0.5 ? -1 : 1
      const flat = layer.id === 'upperEpidermis' || layer.id === 'lowerEpidermis'
      const np = new Vector3(
        c.center.x + side * inner.x * (flat ? 0.7 : 0.78),
        c.center.y + (flat ? 0 : rand(rng, -0.55, 0.25) * inner.y),
        c.center.z + rand(rng, -0.25, 0.25) * inner.z,
      )
      out.nuclei.push(new Matrix4().compose(np, IDENTITY, layer.nucleusRadii))

      const { count, radii, ring, vertical } = layer.chloroplasts
      for (let i = 0; i < count; i++) {
        const p = new Vector3()
        const q = new Quaternion()
        if (vertical) {
          const theta = rand(rng, 0, Math.PI * 2)
          p.set(
            c.center.x + Math.cos(theta) * inner.x * ring,
            c.center.y + rand(rng, -0.8, 0.8) * inner.y,
            c.center.z + Math.sin(theta) * inner.z * ring,
          )
        } else {
          const d = randomDirection(rng)
          p.set(c.center.x + d.x * inner.x * ring, c.center.y + d.y * inner.y * ring, c.center.z + d.z * inner.z * ring)
          q.setFromAxisAngle(Z_AXIS, rand(rng, 0, Math.PI))
        }
        out.chloroplasts.push(new Matrix4().compose(p, q, radii))
      }
    }
    return out
  })
}

