import type { ThreeElements } from '@react-three/fiber'
import { Color, CylinderGeometry, ExtrudeGeometry, Float32BufferAttribute, Matrix4, PlaneGeometry, Quaternion, Shape, TorusGeometry, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { mergedTubes, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import {
  BIPOLARS,
  BIPOLAR_FOOT_REL,
  BIPOLAR_NUCLEUS,
  BIPOLAR_PROFILE,
  BIPOLAR_UP,
  CONES,
  CONE_P,
  GANGLIA,
  GANGLION_DENDRITES,
  GOLGI_SPOTS,
  LIGHT,
  PIGMENT_BORDERS,
  PIGMENT_NUCLEI,
  PX,
  RODS,
  ROD_P,
  STRIP,
  X,
  Y,
  radiusAt,
  toPath,
} from '../data/layout'
import { lathe } from './shapes'

/* Scenery from the reference figure. These parts are not selectable: they give the cells context. */

const ball = () => cached('pr-decor-ball', () => smoothSphere(1, 16, 12))
const noHit = () => {}
const q0 = new Quaternion()
const at = (px: number, py: number, z = 0) => new Vector3(X(px), Y(py), z)
const m = (pos: Vector3, scale: Vector3, rot = q0) => new Matrix4().compose(pos, rot, scale)
const s3 = (a: number, b = a, c = a) => new Vector3(a, b, c)

/** Terracotta field behind the cells, light at the bottom, peach under the pigment cells. */
export function Backdrop() {
  const geometry = cached('pr-backdrop', () => {
    const top = STRIP.pigmentBottom
    const stops: [number, string][] = [
      [top, '#f1c4a6'],
      [215, '#eaa88c'],
      [245, '#d6755f'],
      [400, '#dc806a'],
      [STRIP.bottom, '#f0a58f'],
    ]
    const w = (STRIP.x1 - STRIP.x0) * PX
    const h = (STRIP.bottom - top) * PX
    const g = new PlaneGeometry(w, h, 1, 48)
    const pos = g.attributes.position
    const col = new Float32Array(pos.count * 3)
    for (let i = 0; i < pos.count; i++) {
      const py = STRIP.bottom - ((pos.getY(i) + h / 2) / h) * (STRIP.bottom - top)
      let k = 1
      while (k < stops.length - 1 && py > stops[k][0]) k++
      const [p0, c0] = stops[k - 1]
      const [p1, c1] = stops[k]
      const c = new Color(c0).lerp(new Color(c1), Math.min(1, Math.max(0, (py - p0) / (p1 - p0))))
      col.set([c.r, c.g, c.b], i * 3)
    }
    g.setAttribute('color', new Float32BufferAttribute(col, 3))
    return g
  })
  return (
    <mesh geometry={geometry} position={[X((STRIP.x0 + STRIP.x1) / 2), Y((STRIP.pigmentBottom + STRIP.bottom) / 2), -1]} raycast={noHit}>
      <meshBasicMaterial vertexColors toneMapped={false} />
    </mesh>
  )
}

export function PigmentEpithelium(props: ThreeElements['group']) {
  const layer = useOrganelleMaterial({ color: '#f4cdb1', roughness: 0.7, clipped: true })
  const villiMat = useOrganelleMaterial({ color: '#eab394', roughness: 0.7, clipped: true })
  const lineMat = useOrganelleMaterial({ color: '#e3ad90', roughness: 0.7, clipped: true })
  const nucleusMat = useOrganelleMaterial({ color: '#a56cc0', roughness: 0.5, clipped: true })
  const melaninMat = useOrganelleMaterial({ color: '#8c4f30', roughness: 0.5, clipped: true })
  const golgiMat = useOrganelleMaterial({ color: '#e8a063', roughness: 0.5, clipped: true })
  const w = (STRIP.x1 - STRIP.x0) * PX
  const h = (STRIP.pigmentBottom - STRIP.pigmentTop) * PX

  const nuclei = cached('pr-pig-nuclei', () => PIGMENT_NUCLEI.map(([x, y]) => m(at(x, y, -0.3), s3(0.56, 0.38, 0.3))))
  const golgi = cached('pr-pig-golgi', () => {
    const rng = createRng(4)
    return GOLGI_SPOTS.map(([x, y]) => m(at(x, y, -0.22), s3(1), new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), rand(rng, 0, 3))))
  })
  const torus = cached('pr-pig-torus', () => new TorusGeometry(0.14, 0.035, 8, 16))

  /** True when a point lies on a photoreceptor's outer segment, where nothing else should be drawn. */
  const blocked = (px: number, gap: number) => RODS.some((c) => Math.abs(c.x - px) < gap) || CONES.some((c) => Math.abs(c.x - px) < gap * 2)
  const melanin = cached('pr-melanin', () => {
    const rng = createRng(9)
    const out: Matrix4[] = []
    while (out.length < 240) {
      const px = rand(rng, STRIP.x0 + 6, STRIP.x1 - 6)
      const py = rand(rng, 150, 216)
      if (blocked(px, 13)) continue
      out.push(m(at(px, py, rand(rng, -0.45, 0.05)), s3(rand(rng, 0.04, 0.07))))
    }
    return out
  })
  const villi = cached('pr-villi', () => {
    const rng = createRng(12)
    const out: Matrix4[] = []
    for (let px = STRIP.x0 + 9; px < STRIP.x1 - 6; px += 13) {
      if (blocked(px, 16)) continue
      const len = rand(rng, 0.7, 1.2)
      out.push(m(new Vector3(X(px), Y(STRIP.pigmentBottom) - 0.55 * len, -0.55), s3(1, len, 1)))
    }
    return out
  })
  const finger = cached('pr-finger', () => new CylinderGeometry(0.16, 0.05, 1.1, 8))

  return (
    <group {...props}>
      <mesh position={[X((STRIP.x0 + STRIP.x1) / 2), Y((STRIP.pigmentTop + STRIP.pigmentBottom) / 2), -0.6]} material={layer} raycast={noHit}>
        <boxGeometry args={[w, h, 0.7]} />
      </mesh>
      {PIGMENT_BORDERS.map((px) => (
        <mesh key={px} position={[X(px), Y((STRIP.pigmentTop + STRIP.pigmentBottom) / 2), -0.24]} material={lineMat} raycast={noHit}>
          <boxGeometry args={[0.03, h * 0.95, 0.02]} />
        </mesh>
      ))}
      <InstancedParts geometry={ball()} material={nucleusMat} matrices={nuclei} />
      <InstancedParts geometry={torus} material={golgiMat} matrices={golgi} />
      <InstancedParts geometry={finger} material={villiMat} matrices={villi} />
      <InstancedParts geometry={ball()} material={melaninMat} matrices={melanin} />
    </group>
  )
}

/** Little orange mitochondria and Golgi stacks inside the inner segments, next to the connecting stalks. */
export function Mitochondria(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#e58b3f', roughness: 0.5, clipped: true })
  const matrices = cached('pr-mito', () => {
    const rng = createRng(21)
    const out: Matrix4[] = []
    const add = (cx: number, top: number, rel: number, rPx: number, n: number) => {
      for (let i = 0; i < n; i++) {
        const a = rand(rng, 0, Math.PI * 2)
        const r = rPx * PX * rand(rng, 0.2, 0.85)
        const rot = new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), rand(rng, 0, Math.PI))
        out.push(m(new Vector3(X(cx) + Math.cos(a) * r, Y(top + rel + rand(rng, -5, 5)), Math.sin(a) * r), s3(0.04, 0.1, 0.04), rot))
      }
    }
    RODS.forEach((c) => add(c.x, c.top, 134, radiusAt(ROD_P.inner, 136), 5))
    CONES.forEach((c) => {
      add(c.x, c.top, 128, radiusAt(CONE_P.inner, 130), 8)
      add(c.x, c.top, 168, radiusAt(CONE_P.soma, 168), 4)
    })
    return out
  })
  return (
    <group {...props}>
      <InstancedParts geometry={ball()} material={material} matrices={matrices} clipped />
    </group>
  )
}

export function BipolarCells(props: ThreeElements['group']) {
  const body = useOrganelleMaterial({ color: '#f1b83d', roughness: 0.5, transparent: true, opacity: 0.88, depthWrite: false, clipped: true })
  const nucleusMat = useOrganelleMaterial({ color: '#7d4aa3', roughness: 0.4, clipped: true })
  const processMat = useOrganelleMaterial({ color: '#f1b83d', roughness: 0.5, clipped: true })
  const spindle = cached('pr-bipolar', () => lathe(BIPOLAR_PROFILE, { top: true, bottom: true }))
  const tubes = cached('pr-bipolar-up', () => mergedTubes(BIPOLAR_UP.map(toPath), 0.085, { radialSegments: 8 }))
  const buttons = cached('pr-bipolar-feet', () => BIPOLARS.map((b) => m(at(b.x, b.top + BIPOLAR_FOOT_REL), s3(0.4, 0.2, 0.28))))
  const nuclei = cached('pr-bipolar-nuclei', () => BIPOLARS.map((b) => m(at(b.x, b.top + BIPOLAR_NUCLEUS.rel, 0.08), s3(BIPOLAR_NUCLEUS.rx * PX, BIPOLAR_NUCLEUS.ry * PX, 0.2))))
  return (
    <group {...props}>
      {BIPOLARS.map((b) => (
        <mesh key={b.x} geometry={spindle} material={body} position={[X(b.x), Y(b.top), 0]} raycast={noHit} />
      ))}
      <InstancedParts geometry={ball()} material={nucleusMat} matrices={nuclei} clipped />
      <InstancedParts geometry={ball()} material={processMat} matrices={buttons} clipped />
      <mesh geometry={tubes} material={processMat} raycast={noHit} />
    </group>
  )
}

/** The two plain ganglion cells; the third one is the selectable ipRGC. */
export function GanglionCells(props: ThreeElements['group']) {
  const body = useOrganelleMaterial({ color: '#d2e2ec', roughness: 0.5, transparent: true, opacity: 0.85, depthWrite: false, clipped: true })
  const nucleusMat = useOrganelleMaterial({ color: '#8a50a8', roughness: 0.4, clipped: true })
  const fibre = useOrganelleMaterial({ color: '#d2e2ec', roughness: 0.5, clipped: true })
  const cells = GANGLIA.slice(0, 2)
  const bodies = cached('pr-gang-bodies', () => cells.map((g) => m(at(g.x, g.y), s3(g.rx * PX, g.ry * PX, g.rx * PX * 0.9))))
  const nuclei = cached('pr-gang-nuclei', () => cells.map((g) => m(at(g.nx, g.ny, 0.1), s3(0.27, 0.4, 0.25))))
  const tubes = cached('pr-gang-dendrites', () => mergedTubes(GANGLION_DENDRITES.slice(0, 2).flat().map(toPath), 0.075, { radialSegments: 8 }))
  const tail = cached('pr-gang-tail', () => {
    const t = new CylinderGeometry(0.06, 0.2, 1.1, 12)
    t.translate(0, -0.55, 0)
    return t
  })
  return (
    <group {...props}>
      <InstancedParts geometry={ball()} material={body} matrices={bodies} clipped />
      <InstancedParts geometry={ball()} material={nucleusMat} matrices={nuclei} clipped />
      <mesh geometry={tubes} material={fibre} raycast={noHit} />
      {cells.map((g) => (
        <mesh key={g.x} geometry={tail} material={fibre} position={[X(g.x), Y(g.y) - g.ry * PX * 0.9, 0]} raycast={noHit} />
      ))}
    </group>
  )
}

/** The wide gold arrow under the strip: the figure's "LIGHT" comes in from below. */
export function LightArrow(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#f3cd73', emissive: '#a07a20', emissiveIntensity: 0.3, roughness: 0.4 })
  const geometry = cached('pr-light-arrow', () => {
    const s = new Shape()
    s.moveTo(0, 0).lineTo(1.55, -1.1).lineTo(0.85, -1.1).lineTo(0.85, -3).lineTo(-0.85, -3).lineTo(-0.85, -1.1).lineTo(-1.55, -1.1).closePath()
    return new ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false })
  })
  return <mesh geometry={geometry} material={material} position={[X(LIGHT.x), Y(LIGHT.tipY), -0.15]} raycast={noHit} {...props} />
}
