import type { ThreeElements } from '@react-three/fiber'
import {
  CatmullRomCurve3,
  CylinderGeometry,
  DoubleSide,
  Matrix4,
  Quaternion,
  TubeGeometry,
  Vector3,
} from 'three'
import { cached } from '../../../engine/lib/cache'
import { smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { dorsalFlagellumCurve, flagellumExitT, flagellumTAtY, PARAXIAL_SWELLING_Y } from '../data/layout'

const OUTER_RADIUS = 0.075
const SAMPLES = 600
const UP = new Vector3(0, 1, 0)

/** Positions + Frenet frames sampled evenly along the dorsal flagellum. */
const flagellumFrames = () =>
  cached('euglena-dorsal-frames', () => {
    const curve = dorsalFlagellumCurve()
    const frames = curve.computeFrenetFrames(SAMPLES, false)
    const points = Array.from({ length: SAMPLES + 1 }, (_, i) => curve.getPointAt(i / SAMPLES))
    return { points, normals: frames.normals, binormals: frames.binormals }
  })

// ---------------------------------------------------------------------------
// Dorsal flagellum: translucent flagellar membrane (shows the axoneme and rod inside)
// ---------------------------------------------------------------------------
const dorsalMembraneGeometry = () =>
  cached('euglena-dorsal-membrane', () => new TubeGeometry(dorsalFlagellumCurve(), 320, OUTER_RADIUS, 10, false))

const basalBodyGeometry = () => cached('euglena-basal-body', () => new CylinderGeometry(0.035, 0.035, 0.16, 12))

export function DorsalFlagellum(props: ThreeElements['group']) {
  const membrane = useOrganelleMaterial({
    color: '#9bbf7a',
    roughness: 0.35,
    clearcoat: 0.6,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
    side: DoubleSide,
  })
  const basal = useOrganelleMaterial({ color: '#5f7d3f', roughness: 0.5 })
  return (
    <group {...props}>
      <mesh geometry={dorsalMembraneGeometry()} material={membrane} renderOrder={3} />
      <mesh geometry={basalBodyGeometry()} material={basal} position={[0.15, 2.66, 0]} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Axoneme: the 9 + 2 microtubule core
// ---------------------------------------------------------------------------
const axonemeGeometry = () =>
  cached('euglena-axoneme', () => new TubeGeometry(dorsalFlagellumCurve(), 320, 0.032, 8, false))

export function Axoneme(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#4f9a35', roughness: 0.45, clearcoat: 0.3 })
  return (
    <group {...props}>
      <mesh geometry={axonemeGeometry()} material={material} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Paraflagellar rod: runs alongside the axoneme, offset along the curve normal
// ---------------------------------------------------------------------------
const paraflagellarRodGeometry = () =>
  cached('euglena-pfr', () => {
    const { points, normals } = flagellumFrames()
    const start = Math.floor(flagellumTAtY(3.0) * SAMPLES) // the rod begins just above the base
    const offsetPoints: Vector3[] = []
    for (let i = start; i <= SAMPLES; i += 4) offsetPoints.push(points[i].clone().addScaledVector(normals[i], 0.042))
    return new TubeGeometry(new CatmullRomCurve3(offsetPoints), 300, 0.026, 6, false)
  })

export function ParaflagellarRod(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#8ac7e6', roughness: 0.4, clearcoat: 0.4 })
  return (
    <group {...props}>
      <mesh geometry={paraflagellarRodGeometry()} material={material} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Mastigonemes: fine hairs on the emergent part, spiralling around the flagellum
// ---------------------------------------------------------------------------
const hairGeometry = () => cached('euglena-hair-geo', () => new CylinderGeometry(0.006, 0.006, 1, 4, 1))

function mastigonemeMatrices(): Matrix4[] {
  return cached('euglena-mastigonemes', () => {
    const { points, normals, binormals } = flagellumFrames()
    const out: Matrix4[] = []
    const dir = new Vector3()
    const pos = new Vector3()
    const q = new Quaternion()
    const scale = new Vector3()
    const first = Math.ceil((flagellumExitT() + 0.01) * SAMPLES)
    for (let i = first; i < SAMPLES - 6; i++) {
      for (let j = 0; j < 2; j++) {
        const theta = i * 2.399 + j * Math.PI
        dir.copy(normals[i]).multiplyScalar(Math.cos(theta)).addScaledVector(binormals[i], Math.sin(theta)).normalize()
        // Two lengths of hair, as described for Euglena (about 3 µm and 1.5 µm).
        const length = j === 0 && i % 2 === 0 ? 0.28 : 0.15
        pos.copy(points[i]).addScaledVector(dir, OUTER_RADIUS + length / 2)
        q.setFromUnitVectors(UP, dir)
        out.push(new Matrix4().compose(pos, q, scale.set(1, length, 1)))
      }
    }
    return out
  })
}

export function Mastigonemes(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#6c8f4c', roughness: 0.6 })
  return (
    <group {...props}>
      <InstancedParts geometry={hairGeometry()} material={material} matrices={mastigonemeMatrices()} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Ventral flagellum: short, non-emergent, inside the reservoir
// ---------------------------------------------------------------------------
const ventralCurve = () =>
  cached(
    'euglena-ventral-curve',
    () =>
      new CatmullRomCurve3([
        new Vector3(0.2, 2.68, 0),
        new Vector3(0.32, 2.85, 0.05),
        new Vector3(0.4, 3.05, 0.08),
        new Vector3(0.37, 3.22, 0.1),
      ]),
  )

const ventralGeometry = () => cached('euglena-ventral', () => new TubeGeometry(ventralCurve(), 40, 0.05, 8, false))
const ventralCoreGeometry = () =>
  cached('euglena-ventral-core', () => new TubeGeometry(ventralCurve(), 40, 0.022, 6, false))

export function VentralFlagellum(props: ThreeElements['group']) {
  const sheath = useOrganelleMaterial({
    color: '#7ea65a',
    roughness: 0.4,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  })
  const core = useOrganelleMaterial({ color: '#4f7a35', roughness: 0.5 })
  const basal = useOrganelleMaterial({ color: '#5f7d3f', roughness: 0.5 })
  return (
    <group {...props}>
      <mesh geometry={ventralCoreGeometry()} material={core} />
      <mesh geometry={ventralGeometry()} material={sheath} renderOrder={3} />
      <mesh geometry={basalBodyGeometry()} material={basal} position={[0.24, 2.64, 0.02]} rotation={[0, 0, -0.5]} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Paraxial swelling: the photoreceptor at the base of the dorsal flagellum
// ---------------------------------------------------------------------------
const swellingGeometry = () => cached('euglena-swelling-geo', () => smoothSphere(1, 24, 16))

export function ParaxialSwelling(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#9a6b3d', roughness: 0.45, clearcoat: 0.5 })
  const p = dorsalFlagellumCurve().getPointAt(flagellumTAtY(PARAXIAL_SWELLING_Y))
  // Offset toward the eyespot side (+X), as the swelling faces the stigma.
  return (
    <group {...props}>
      <mesh geometry={swellingGeometry()} material={material} position={[p.x + 0.06, p.y, p.z]} scale={[0.09, 0.17, 0.09]} />
    </group>
  )
}
