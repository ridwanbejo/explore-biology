import type { ReactNode } from 'react'
import type { ThreeElements } from '@react-three/fiber'
import { type BufferGeometry, CylinderGeometry, type Material, Matrix4, Quaternion, SphereGeometry, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { mergedTubes, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import {
  CONE_P,
  CONES,
  type Cell,
  GANGLIA,
  GANGLION_DENDRITES,
  MOSAIC,
  PX,
  RODS,
  ROD_P,
  X,
  Y,
  radiusAt,
  toPath,
} from '../data/layout'
import { lathe, prongs } from './shapes'

const NUCLEUS = '#7d4aa3'

function At({ cells, children }: { cells: Cell[]; children: ReactNode }) {
  return (
    <>
      {cells.map((c) => (
        <group key={c.x} position={[X(c.x), Y(c.top), 0]}>
          {children}
        </group>
      ))}
    </>
  )
}

function Shell({ geometry, material }: { geometry: BufferGeometry; material: Material }) {
  return <mesh geometry={geometry} material={material} raycast={clippedMeshRaycast} />
}

/** Cell body: translucent shell with the purple nucleus inside it, like the figure. */
function Body({ cells, geometry, color, nucleusRel, nucleus }: { cells: Cell[]; geometry: BufferGeometry; color: string; nucleusRel: number; nucleus: [number, number] }) {
  const shell = useOrganelleMaterial({ color, roughness: 0.55, transparent: true, opacity: 0.78, depthWrite: false, clipped: true })
  const core = useOrganelleMaterial({ color: NUCLEUS, roughness: 0.4, clipped: true })
  const ball = cached('pr-nucleus-ball', () => smoothSphere(1, 20, 14))
  return (
    <At cells={cells}>
      <Shell geometry={geometry} material={shell} />
      <mesh geometry={ball} material={core} position={[0, -nucleusRel * PX, 0.06]} scale={[nucleus[0] * PX, nucleus[1] * PX, nucleus[0] * PX]} raycast={clippedMeshRaycast} />
    </At>
  )
}

/** Ridges on an outer segment: thin rings that stand just proud of the surface. */
function Rings({ cells, profile, from, to, count, color, lift }: { cells: Cell[]; profile: Parameters<typeof radiusAt>[0]; from: number; to: number; count: number; color: string; lift: number }) {
  const material = useOrganelleMaterial({ color, roughness: 0.6, clearcoat: 0.2, clipped: true })
  const geometry = cached('pr-ring', () => new CylinderGeometry(1, 1, 0.045, 28, 1))
  const q = new Quaternion()
  const matrices = cells.flatMap((c) =>
    Array.from({ length: count }, (_, i) => {
      const rel = from + ((to - from) * i) / (count - 1)
      const r = radiusAt(profile, rel) * PX * lift
      return new Matrix4().compose(new Vector3(X(c.x), Y(c.top + rel), 0), q, new Vector3(r, 1, r))
    }),
  )
  return <InstancedParts geometry={geometry} material={material} matrices={matrices} clipped />
}

/* ------------------------------ rods ------------------------------ */
export function RodOuterSegment(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#9fca4d', roughness: 0.45, clipped: true })
  const geometry = cached('pr-rod-outer', () => lathe(ROD_P.outer, { top: true, bottom: true }))
  return (
    <group {...props}>
      <At cells={RODS}>
        <Shell geometry={geometry} material={material} />
      </At>
    </group>
  )
}

export function RodDisks(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Rings cells={RODS} profile={ROD_P.outer} from={12} to={104} count={14} color="#d3e79a" lift={1.06} />
    </group>
  )
}

export function RodCilium(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#b3d46a', roughness: 0.5, clipped: true })
  const geometry = cached('pr-rod-cilium', () => lathe(ROD_P.cilium))
  return (
    <group {...props}>
      <At cells={RODS}>
        <Shell geometry={geometry} material={material} />
      </At>
    </group>
  )
}

export function RodInnerSegment(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#8fb83e', roughness: 0.5, clearcoat: 0.3, transparent: true, opacity: 0.8, depthWrite: false, clipped: true })
  const geometry = cached('pr-rod-inner', () => lathe(ROD_P.inner))
  return (
    <group {...props}>
      <At cells={RODS}>
        <Shell geometry={geometry} material={material} />
      </At>
    </group>
  )
}

export function RodSoma(props: ThreeElements['group']) {
  const geometry = cached('pr-rod-soma', () => lathe(ROD_P.soma))
  return (
    <group {...props}>
      <Body cells={RODS} geometry={geometry} color="#a3c853" nucleusRel={ROD_P.nucleusRel} nucleus={ROD_P.nucleus} />
    </group>
  )
}

export function RodTerminal(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#8fb83e', roughness: 0.45, clipped: true })
  const foot = cached('pr-rod-foot', () => lathe(ROD_P.foot, { bottom: true }))
  const spikes = cached('pr-rod-prongs', () => prongs(ROD_P.footEnd, 0.3, 0.42, 0.085))
  return (
    <group {...props}>
      <At cells={RODS}>
        <Shell geometry={foot} material={material} />
        <Shell geometry={spikes} material={material} />
      </At>
    </group>
  )
}

/* ------------------------------ cones ------------------------------ */
export function ConeOuterSegment(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#b3d3e0', roughness: 0.4, clipped: true })
  const geometry = cached('pr-cone-outer', () => lathe(CONE_P.outer, { top: true, bottom: true }))
  return (
    <group {...props}>
      <At cells={CONES}>
        <Shell geometry={geometry} material={material} />
      </At>
    </group>
  )
}

export function ConeDisks(props: ThreeElements['group']) {
  return (
    <group {...props}>
      <Rings cells={CONES} profile={CONE_P.outer} from={10} to={104} count={18} color="#7ea6b8" lift={1.04} />
    </group>
  )
}

export function ConeInnerSegment(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#a9cfdd', roughness: 0.5, clearcoat: 0.3, transparent: true, opacity: 0.8, depthWrite: false, clipped: true })
  const stalk = cached('pr-cone-stalk', () => lathe(CONE_P.cilium))
  const inner = cached('pr-cone-inner', () => lathe(CONE_P.inner))
  return (
    <group {...props}>
      <At cells={CONES}>
        <Shell geometry={stalk} material={material} />
        <Shell geometry={inner} material={material} />
      </At>
    </group>
  )
}

export function ConeSoma(props: ThreeElements['group']) {
  const geometry = cached('pr-cone-soma', () => lathe(CONE_P.soma))
  return (
    <group {...props}>
      <Body cells={CONES} geometry={geometry} color="#b9d9e6" nucleusRel={CONE_P.nucleusRel} nucleus={CONE_P.nucleus} />
    </group>
  )
}

export function ConeTerminal(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#9fc6d6', roughness: 0.45, clipped: true })
  const foot = cached('pr-cone-foot', () => lathe(CONE_P.foot, { bottom: true }))
  const spikes = cached('pr-cone-prongs', () => prongs(CONE_P.footEnd, 0.52, 0.5, 0.11))
  return (
    <group {...props}>
      <At cells={CONES}>
        <Shell geometry={foot} material={material} />
        <Shell geometry={spikes} material={material} />
      </At>
    </group>
  )
}

/** The third ganglion cell of the figure, drawn as the melanopsin ganglion cell (ipRGC). */
export function IpRgc(props: ThreeElements['group']) {
  const g = GANGLIA[2]
  const body = useOrganelleMaterial({ color: '#d2e2ec', roughness: 0.5, transparent: true, opacity: 0.85, depthWrite: false, clipped: true })
  const core = useOrganelleMaterial({ color: '#8a50a8', roughness: 0.4, clipped: true })
  const fibre = useOrganelleMaterial({ color: '#d2e2ec', roughness: 0.5, clipped: true })
  const ball = cached('pr-gang-ball', () => smoothSphere(1, 24, 18))
  const tubes = cached('pr-iprgc-dendrites', () => mergedTubes(GANGLION_DENDRITES[2].map(toPath), 0.075, { radialSegments: 8 }))
  const tail = cached('pr-gang-tail', () => {
    const t = new CylinderGeometry(0.06, 0.2, 1.1, 12)
    t.translate(0, -0.55, 0)
    return t
  })
  return (
    <group {...props}>
      <mesh geometry={ball} material={body} position={[X(g.x), Y(g.y), 0]} scale={[g.rx * PX, g.ry * PX, g.rx * PX * 0.9]} raycast={clippedMeshRaycast} />
      <mesh geometry={ball} material={core} position={[X(g.nx), Y(g.ny), 0.1]} scale={[0.27, 0.4, 0.25]} raycast={clippedMeshRaycast} />
      <mesh geometry={tubes} material={fibre} raycast={clippedMeshRaycast} />
      <mesh geometry={tail} material={fibre} position={[X(g.x), Y(g.y) - g.ry * PX * 0.9, 0]} raycast={clippedMeshRaycast} />
    </group>
  )
}

/**
 * A schematic patch of the retinal mosaic: a cone-only fovea in the middle, rods and cones mixed
 * on either side. It is a diagram, not a scale model of the retina.
 */
export function RetinalMosaic(props: ThreeElements['group']) {
  const rod = useOrganelleMaterial({ color: '#9fca4d', roughness: 0.6, clipped: true })
  const cone = useOrganelleMaterial({ color: '#7ea6b8', roughness: 0.6, clipped: true })
  const rodGeo = cached('pr-mosaic-rod', () => new SphereGeometry(0.16, 12, 10))
  const coneGeo = cached('pr-mosaic-cone', () => new SphereGeometry(0.22, 12, 10))
  const { rods, cones } = cached('pr-mosaic', () => {
    const rods: Matrix4[] = []
    const cones: Matrix4[] = []
    const q = new Quaternion()
    const one = new Vector3(1, 1, 1)
    for (let col = 0; col < 15; col++) {
      for (let row = 0; row < 4; row++) {
        const m = new Matrix4().compose(new Vector3(MOSAIC.x + (col - 7) * 0.5, MOSAIC.y + (row - 1.5) * 0.5, 0), q, one)
        const fovea = Math.abs(col - 7) <= 2
        if (fovea || (col + row) % 3 === 0) cones.push(m)
        else rods.push(m)
      }
    }
    return { rods, cones }
  })
  return (
    <group {...props}>
      <InstancedParts geometry={rodGeo} material={rod} matrices={rods} clipped />
      <InstancedParts geometry={coneGeo} material={cone} matrices={cones} clipped />
    </group>
  )
}
