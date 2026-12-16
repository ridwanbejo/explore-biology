import type { ThreeElements } from '@react-three/fiber'
import { type ReactNode } from 'react'
import {
  type BufferGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  DoubleSide,
  Euler,
  Matrix4,
  Quaternion,
  RingGeometry,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from 'three'
import { cached } from '../../../engine/lib/cache'
import { ellipsoidValue, mergeAll, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import {
  bodyRadius,
  bodyY,
  CHLOROPLASTS,
  insideBody,
  NUCLEUS_CENTER,
  NUCLEUS_RADII,
  PLASTID_SHAPE,
  RESERVOIR,
} from '../data/layout'

const { halfThickness: T, halfDepth: D } = PLASTID_SHAPE

/** Places children in each chloroplast's unit frame (cut-open face toward +Z). */
function PerPlastid({ children }: { children: ReactNode }) {
  return (
    <>
      {CHLOROPLASTS.map((c, i) => (
        <group key={i} position={c.position} rotation={[0, 0, c.rotation]} scale={c.size}>
          {children}
        </group>
      ))}
    </>
  )
}

// ---------------------------------------------------------------------------
// Plastid envelope: three nested membranes, cut in half so the inside shows
// ---------------------------------------------------------------------------
const halfShellGeometry = () =>
  cached('euglena-plastid-shell', () => new SphereGeometry(1, 40, 20, Math.PI, Math.PI)) // back half (z ≤ 0)

const MEMBRANE_SCALES = [1, 0.94, 0.88]

export function PlastidMembranes(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#8cc76a',
    roughness: 0.35,
    clearcoat: 0.7,
    transparent: true,
    opacity: 0.4,
    depthWrite: false,
    side: DoubleSide,
  })
  return (
    <group {...props}>
      <PerPlastid>
        {MEMBRANE_SCALES.map((s) => (
          <mesh key={s} geometry={halfShellGeometry()} material={material} scale={[s, T * s, D * s]} renderOrder={1} />
        ))}
      </PerPlastid>
    </group>
  )
}

// ---------------------------------------------------------------------------
// Thylakoids: four stacks of three half-disc membranes (stacks of three in euglenids)
// ---------------------------------------------------------------------------
const thylakoidGeometry = () =>
  cached('euglena-thylakoids', () => {
    const plates: BufferGeometry[] = []
    for (const stackY of [-0.24, -0.08, 0.08, 0.24]) {
      for (const dy of [-0.022, 0, 0.022]) {
        const y = stackY + dy
        const rr = 0.9 * Math.sqrt(Math.max(0, 1 - (y / T) ** 2))
        const ring = new RingGeometry(0.24, 1, 40, 1, Math.PI, Math.PI) // half ring, y ≤ 0 in XY
        ring.rotateX(Math.PI / 2) // into the XZ plane, z ≤ 0 (inside the cut-open shell)
        ring.scale(rr, 1, rr * D)
        ring.translate(0, y, 0)
        plates.push(ring)
      }
    }
    return mergeAll(plates)
  })

export function Thylakoids(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#3f8f3a', roughness: 0.5, side: DoubleSide })
  return (
    <group {...props}>
      <PerPlastid>
        <mesh geometry={thylakoidGeometry()} material={material} />
      </PerPlastid>
    </group>
  )
}

// ---------------------------------------------------------------------------
// Pyrenoid: dense core that bulges through both faces (capped with paramylon, see below)
// ---------------------------------------------------------------------------
const pyrenoidGeometry = () => cached('euglena-pyrenoid', () => smoothSphere(1, 28, 20))

export function Pyrenoid(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#1f5e2a', roughness: 0.5, clearcoat: 0.4 })
  return (
    <group {...props}>
      <PerPlastid>
        <mesh geometry={pyrenoidGeometry()} material={material} scale={[0.22, 0.5, 0.22]} />
      </PerPlastid>
    </group>
  )
}

// ---------------------------------------------------------------------------
// Paramylon: free granules in the cytoplasm + caps on both sides of each pyrenoid
// ---------------------------------------------------------------------------
const capGeometry = () => cached('euglena-paramylon-cap', () => new SphereGeometry(1, 24, 8, 0, Math.PI * 2, 0, 1.0))
const grainGeometry = () => cached('euglena-paramylon-grain', () => smoothSphere(1, 16, 12))

function grainMatrices(): Matrix4[] {
  return cached('euglena-paramylon-grains', () => {
    const rng = createRng(2718)
    const out: Matrix4[] = []
    const avoidNucleus = NUCLEUS_RADII.clone().addScalar(0.2)
    const p = new Vector3()
    const q = new Quaternion()
    const e = new Euler()
    let guard = 0
    while (out.length < 55 && guard++ < 5000) {
      p.set(rand(rng, -2, 2), rand(rng, -4.6, 2.4), rand(rng, -1.6, 1.6))
      if (!insideBody(p, 0.8)) continue
      if (ellipsoidValue(p, avoidNucleus, NUCLEUS_CENTER) < 1) continue
      if (p.y > 2.1 && Math.abs(p.x - RESERVOIR.x) < 0.8) continue
      if (CHLOROPLASTS.some((c) => c.position.distanceTo(p) < c.size + 0.15)) continue
      const s = rand(rng, 0.6, 1.3)
      q.setFromEuler(e.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI))
      out.push(new Matrix4().compose(p.clone(), q, new Vector3(0.12 * s, 0.07 * s, 0.07 * s)))
    }
    return out
  })
}

export function Paramylon(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#f3ecc8', roughness: 0.35, clearcoat: 0.6, side: DoubleSide })
  return (
    <group {...props}>
      <InstancedParts geometry={grainGeometry()} material={material} matrices={grainMatrices()} />
      <PerPlastid>
        <mesh geometry={capGeometry()} material={material} position={[0, 0.5, 0]} scale={[0.32, 0.14, 0.32]} />
        <mesh
          geometry={capGeometry()}
          material={material}
          position={[0, -0.5, 0]}
          rotation={[Math.PI, 0, 0]}
          scale={[0.32, 0.14, 0.32]}
        />
      </PerPlastid>
    </group>
  )
}

// ---------------------------------------------------------------------------
// Mitochondrion: a branching (reticulated) tube with paddle-shaped (discoid) cristae
// ---------------------------------------------------------------------------
const mitoPaths = () =>
  cached('euglena-mito-paths', () => {
    const side = (sign: 1 | -1, from: number, to: number, phase: number) => {
      const pts: Vector3[] = []
      for (let s = from; s <= to + 1e-6; s += 0.06) {
        const r = bodyRadius(s)
        pts.push(
          new Vector3(
            sign * r * 0.55 + Math.sin(s * 23 + phase) * 0.08,
            bodyY(s),
            -0.85 * Math.min(1, r / 1.76) + Math.cos(s * 17 + phase) * 0.05,
          ),
        )
      }
      return pts
    }
    const left = side(-1, 0.2, 0.82, 0)
    const right = side(1, 0.24, 0.8, 1.3)
    // A cross-link behind the nucleus makes the network reticulated.
    const bridge = [
      left[5].clone(),
      new Vector3(-0.45, bodyY(0.52), -1.05),
      new Vector3(0.45, bodyY(0.55), -1.05),
      right[5].clone(),
    ]
    return [left, right, bridge].map((pts) => new CatmullRomCurve3(pts))
  })

const mitoTubeGeometry = () =>
  cached('euglena-mito-tubes', () => mergeAll(mitoPaths().map((c) => new TubeGeometry(c, 120, 0.12, 10, false))))

const cristaGeometry = () => cached('euglena-crista', () => new CylinderGeometry(1, 1, 1, 12))

function cristaMatrices(): Matrix4[] {
  return cached('euglena-cristae', () => {
    const rng = createRng(1618)
    const out: Matrix4[] = []
    const q = new Quaternion()
    const e = new Euler()
    for (const curve of mitoPaths()) {
      const n = Math.round(curve.getLength() / 0.07)
      for (let i = 1; i < n; i++) {
        const p = curve.getPointAt(i / n).add(new Vector3(rand(rng, -0.04, 0.04), rand(rng, -0.04, 0.04), rand(rng, -0.04, 0.04)))
        q.setFromEuler(e.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI))
        out.push(new Matrix4().compose(p, q, new Vector3(0.065, 0.012, 0.065)))
      }
    }
    return out
  })
}

export function Mitochondrion(props: ThreeElements['group']) {
  const membrane = useOrganelleMaterial({
    color: '#a0505a',
    roughness: 0.35,
    clearcoat: 0.6,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
  })
  const cristae = useOrganelleMaterial({ color: '#d98a8f', roughness: 0.5 })
  return (
    <group {...props}>
      <InstancedParts geometry={cristaGeometry()} material={cristae} matrices={cristaMatrices()} />
      <mesh geometry={mitoTubeGeometry()} material={membrane} renderOrder={1} />
    </group>
  )
}
