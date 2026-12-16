import type { ThreeElements } from '@react-three/fiber'
import { BackSide, BoxGeometry, CatmullRomCurve3, DoubleSide, ExtrudeGeometry, Shape, SphereGeometry, TubeGeometry, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { mergeAll, smoothSphere } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { BLOCK, STOMA, Y } from '../data/layout'

const DEPTH = BLOCK.zFront - BLOCK.zBack
const CENTER_Z = (BLOCK.zFront + BLOCK.zBack) / 2

// ---------------------------------------------------------------------------
// Cuticle: a waxy film over the upper and lower epidermis (the lower one has a hole for the stoma)
// ---------------------------------------------------------------------------
const topCuticleGeometry = () => cached('leaf-cuticle-top', () => new BoxGeometry(BLOCK.halfX * 2, Y.cuticleTop[1] - Y.cuticleTop[0], DEPTH))

/** Lower cuticle: a slab with a rectangular opening over the stoma, built as an extruded outline. */
const bottomCuticleGeometry = () =>
  cached('leaf-cuticle-bottom', () => {
    const shape = new Shape()
    // Shape space is (x, -z) because the extrusion is rotated to lie flat
    const x0 = -BLOCK.halfX
    const x1 = BLOCK.halfX
    const s0 = -BLOCK.zFront
    const s1 = -BLOCK.zBack
    shape.moveTo(x0, s0)
    shape.lineTo(x1, s0)
    shape.lineTo(x1, s1)
    shape.lineTo(x0, s1)
    shape.lineTo(x0, s0)
    const hole = new Shape()
    const hx = STOMA.poreHalf + 0.12
    const hz = STOMA.halfLength + 0.1
    hole.moveTo(STOMA.x - hx, hz)
    hole.lineTo(STOMA.x - hx, -hz)
    hole.lineTo(STOMA.x + hx, -hz)
    hole.lineTo(STOMA.x + hx, hz)
    hole.lineTo(STOMA.x - hx, hz)
    shape.holes.push(hole)
    const thickness = Y.cuticleBottom[1] - Y.cuticleBottom[0]
    const g = new ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false })
    g.rotateX(-Math.PI / 2) // extrusion (+Z) becomes up (+Y); shape y becomes -z
    g.translate(0, Y.cuticleBottom[0], 0)
    g.computeVertexNormals()
    return g
  })

export function Cuticle(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#9ad58a',
    roughness: 0.18,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    side: DoubleSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh
        geometry={topCuticleGeometry()}
        material={material}
        position={[0, (Y.cuticleTop[0] + Y.cuticleTop[1]) / 2, CENTER_Z]}
        raycast={clippedMeshRaycast}
      />
      <mesh geometry={bottomCuticleGeometry()} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Guard cells: a pair of bean-shaped cells that bow apart in the middle to open the pore
// ---------------------------------------------------------------------------
function guardCurve(side: 1 | -1): CatmullRomCurve3 {
  const pts: Vector3[] = []
  for (let i = 0; i <= 12; i++) {
    const t = (i / 12) * 2 - 1
    const x = STOMA.x + side * (STOMA.tubeRadius + (STOMA.poreHalf) * (1 - t * t))
    pts.push(new Vector3(x, STOMA.y, t * STOMA.halfLength))
  }
  return new CatmullRomCurve3(pts, false, 'catmullrom', 0.5)
}

/** A bean: a tube along the curve with rounded ends. */
function beanGeometry(side: 1 | -1, radius: number) {
  const curve = guardCurve(side)
  const tube = new TubeGeometry(curve, 40, radius, 16, false)
  tube.deleteAttribute('uv')
  const caps = [curve.getPoint(0), curve.getPoint(1)].map((p) => {
    const s = new SphereGeometry(radius, 16, 12)
    s.deleteAttribute('uv')
    s.translate(p.x, p.y, p.z)
    return s
  })
  return mergeAll([tube, ...caps])
}

const guardGeometries = () =>
  cached('leaf-guard-geometries', () => ({
    wall: [1, -1].map((s) => beanGeometry(s as 1 | -1, STOMA.tubeRadius)),
    inner: [1, -1].map((s) => beanGeometry(s as 1 | -1, STOMA.tubeRadius - 0.06)),
  }))

export function GuardCells(props: ThreeElements['group']) {
  const wall = useOrganelleMaterial({ color: '#1f7a30', roughness: 0.5, clearcoat: 0.3, side: DoubleSide, clipped: true })
  const inner = useOrganelleMaterial({
    color: '#a9def0',
    emissive: '#5fb2d3',
    emissiveIntensity: 0.22,
    roughness: 0.9,
    side: BackSide,
    clipped: true,
  })
  const chloroplast = useOrganelleMaterial({ color: '#7cc043', emissive: '#2c5d12', emissiveIntensity: 0.2, roughness: 0.45, clipped: true })
  const g = guardGeometries()
  const sphere = cached('leaf-guard-chloroplast', () => smoothSphere(1, 14, 10))
  return (
    <group {...props}>
      {g.wall.map((geo, i) => (
        <mesh key={`w${i}`} geometry={geo} material={wall} raycast={clippedMeshRaycast} />
      ))}
      {g.inner.map((geo, i) => (
        <mesh key={`i${i}`} geometry={geo} material={inner} raycast={clippedMeshRaycast} />
      ))}
      {([1, -1] as const).flatMap((side) => {
        const curve = guardCurve(side)
        return [0.2, 0.38, 0.62, 0.8].map((u) => {
          const p = curve.getPoint(u)
          return (
            <mesh
              key={`c${side}${u}`}
              geometry={sphere}
              material={chloroplast}
              position={[p.x - side * 0.04, p.y + 0.03, p.z]}
              scale={[0.11, 0.15, 0.14]}
              raycast={clippedMeshRaycast}
            />
          )
        })
      })}
    </group>
  )
}

/** The pore between the guard cells, drawn as a faint opening so it can be found and selected. */
export function StomaPore(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#d7efff',
    emissive: '#8fd0ff',
    emissiveIntensity: 0.35,
    roughness: 0.2,
    clearcoat: 1,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    side: DoubleSide,
    clipped: true,
  })
  return (
    <group position={[STOMA.x, STOMA.y, 0]} {...props}>
      <mesh
        geometry={cached('leaf-pore', () => smoothSphere(1, 24, 16))}
        material={material}
        scale={[STOMA.poreHalf * 0.95, 0.62, STOMA.halfLength * 0.95]}
        renderOrder={2}
        raycast={clippedMeshRaycast}
      />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Tissue brackets: handles on the left edge, as in the diagram, to pick a whole tissue
// ---------------------------------------------------------------------------
const barGeometry = () => cached('leaf-bracket-box', () => new BoxGeometry(1, 1, 1))

export function Bracket({ range, x, color, ...props }: ThreeElements['group'] & { range: readonly [number, number]; x: number; color: string }) {
  const material = useOrganelleMaterial({ color, roughness: 0.4, clearcoat: 0.6, clipped: true })
  const [y0, y1] = range
  const z = -0.15
  const inset = 0.06 // keep the ends just inside the range so neighbouring brackets don't touch
  const h = y1 - y0 - inset * 2
  return (
    <group {...props}>
      <mesh geometry={barGeometry()} material={material} position={[x, (y0 + y1) / 2, z]} scale={[0.12, h, 0.12]} raycast={clippedMeshRaycast} />
      <mesh geometry={barGeometry()} material={material} position={[x + 0.2, y1 - inset - 0.03, z]} scale={[0.4, 0.07, 0.12]} raycast={clippedMeshRaycast} />
      <mesh geometry={barGeometry()} material={material} position={[x + 0.2, y0 + inset + 0.03, z]} scale={[0.4, 0.07, 0.12]} raycast={clippedMeshRaycast} />
    </group>
  )
}
