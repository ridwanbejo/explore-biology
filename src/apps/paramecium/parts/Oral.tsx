import type { ThreeElements } from '@react-three/fiber'
import {
  CapsuleGeometry,
  CatmullRomCurve3,
  DoubleSide,
  Matrix4,
  Quaternion,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three'
import { cached } from '../../../engine/lib/cache'
import { parametricGeometry, randomPointInEllipsoid, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import {
  ANAL_PORE,
  bodyPoint,
  buccalPath,
  cytostomePoint,
  FOOD_VACUOLES,
  GROOVE,
  grooveAngle,
  grooveWidth,
  overturePoint,
} from '../data/layout'
import { ciliumGeometry, ciliumMatrix, surfaceFrame } from './Surface'

const Z = new Vector3(0, 0, 1)

// ---------------------------------------------------------------------------
// Oral groove: a lining that follows the depression, plus its own longer cilia
// ---------------------------------------------------------------------------
const S0 = GROOVE.start + 0.02
const S1 = GROOVE.end - 0.025

const grooveLiningGeometry = () =>
  cached('paramecium-groove-lining', () =>
    parametricGeometry(
      (u, v, target) => {
        const s = S0 + (S1 - S0) * v
        const phi = grooveAngle(s) + (u * 2 - 1) * 1.2 * grooveWidth(s)
        bodyPoint(s, phi, 1.004, true, target)
      },
      24,
      60,
    ),
  )

function grooveCiliaMatrices(): Matrix4[] {
  return cached('paramecium-groove-cilia', () => {
    const rng = createRng(77)
    const out: Matrix4[] = []
    for (let i = 0; i < 360; i++) {
      const s = rand(rng, S0, S1)
      const phi = grooveAngle(s) + rand(rng, -0.9, 0.9) * grooveWidth(s)
      out.push(ciliumMatrix(s, phi, rand(rng, 0.3, 0.42), 0.35 + 0.3 * Math.sin(s * 60)))
    }
    return out
  })
}

export function OralGroove(props: ThreeElements['group']) {
  const lining = useOrganelleMaterial({
    color: '#c9d9f2',
    roughness: 0.5,
    transparent: true,
    opacity: 0.85,
    side: DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    clipped: true,
  })
  const cilia = useOrganelleMaterial({ color: '#4a5f82', roughness: 0.6, clipped: true })
  return (
    <group {...props}>
      <mesh geometry={grooveLiningGeometry()} material={lining} renderOrder={3} />
      <InstancedParts geometry={ciliumGeometry()} material={cilia} matrices={grooveCiliaMatrices()} clipped />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Buccal overture: the opening into the buccal cavity (gullet), and the cavity itself
// ---------------------------------------------------------------------------
const buccalCurve = () => cached('paramecium-buccal-curve', () => new CatmullRomCurve3(buccalPath()))
const buccalTubeGeometry = () =>
  cached('paramecium-buccal-tube', () => new TubeGeometry(buccalCurve(), 40, 0.17, 14, false))
const ringGeometry = (radius: number, tube: number) =>
  cached(`paramecium-ring-${radius}-${tube}`, () => new TorusGeometry(radius, tube, 10, 28))

export function BuccalOverture(props: ThreeElements['group']) {
  const rim = useOrganelleMaterial({ color: '#7fa3d6', roughness: 0.4, clearcoat: 0.6 })
  const cavity = useOrganelleMaterial({
    color: '#9dbbe6',
    roughness: 0.35,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    side: DoubleSide,
  })
  const curve = buccalCurve()
  const at = overturePoint()
  const q = new Quaternion().setFromUnitVectors(Z, curve.getTangentAt(0).negate())
  return (
    <group {...props}>
      <mesh geometry={buccalTubeGeometry()} material={cavity} renderOrder={1} />
      <mesh geometry={ringGeometry(0.19, 0.035)} material={rim} position={at} quaternion={q} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Cell mouth (cytostome) at the inner end of the buccal cavity
// ---------------------------------------------------------------------------
export function Cytostome(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#4f78b8', roughness: 0.4, clearcoat: 0.5 })
  const curve = buccalCurve()
  const q = new Quaternion().setFromUnitVectors(Z, curve.getTangentAt(1))
  return (
    <group {...props}>
      <mesh geometry={ringGeometry(0.13, 0.035)} material={material} position={cytostomePoint()} quaternion={q} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Food vacuoles along the cyclosis route, with food particles that shrink as they digest
// ---------------------------------------------------------------------------
const sphereGeometry = () => cached('paramecium-sphere', () => smoothSphere(1, 28, 20))
const particleGeometry = () => cached('paramecium-food-particle', () => new CapsuleGeometry(0.4, 0.8, 4, 8))

function vacuoleMatrices(): Matrix4[] {
  const q = new Quaternion()
  return FOOD_VACUOLES.map(
    (f) => new Matrix4().compose(new Vector3(...f.position), q, new Vector3(f.radius, f.radius, f.radius)),
  )
}

function particleMatrices(): Matrix4[] {
  return cached('paramecium-food-particles', () => {
    const rng = createRng(99)
    const out: Matrix4[] = []
    const unit = new Vector3(1, 1, 1)
    const q = new Quaternion()
    for (const f of FOOD_VACUOLES) {
      const count = Math.round(6 - 4 * f.digestion)
      const size = f.radius * (0.22 - 0.1 * f.digestion)
      for (let i = 0; i < count; i++) {
        const p = randomPointInEllipsoid(rng, unit, f.radius * 0.55).add(new Vector3(...f.position))
        q.setFromAxisAngle(new Vector3(rng(), rng(), rng()).normalize(), rng() * Math.PI)
        out.push(new Matrix4().compose(p, q.clone(), new Vector3(size, size, size)))
      }
    }
    return out
  })
}

export function FoodVacuoles(props: ThreeElements['group']) {
  const membrane = useOrganelleMaterial({
    color: '#a7d14f',
    roughness: 0.3,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  })
  const food = useOrganelleMaterial({ color: '#f2e35a', roughness: 0.5 })
  const membranes = cached('paramecium-food-vacuoles', vacuoleMatrices)
  return (
    <group {...props}>
      <InstancedParts geometry={particleGeometry()} material={food} matrices={particleMatrices()} />
      <InstancedParts geometry={sphereGeometry()} material={membrane} matrices={membranes} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Anal pore (cytoproct): a slit with two lips, and a few particles of egested waste
// ---------------------------------------------------------------------------
const lipGeometry = () => cached('paramecium-lip', () => new CapsuleGeometry(0.035, 0.5, 4, 10))

function wasteMatrices(): Matrix4[] {
  return cached('paramecium-waste', () => {
    const { point, normal } = surfaceFrame(ANAL_PORE.s, ANAL_PORE.phi)
    const rng = createRng(5)
    const q = new Quaternion()
    return Array.from({ length: 6 }, (_, i) => {
      const p = point
        .clone()
        .addScaledVector(normal, 0.18 + i * 0.13)
        .add(new Vector3(rand(rng, -0.08, 0.08), rand(rng, -0.25, 0.15), rand(rng, -0.08, 0.08)))
      const s = rand(rng, 0.035, 0.055)
      return new Matrix4().compose(p, q, new Vector3(s, s, s))
    })
  })
}

export function AnalPore(props: ThreeElements['group']) {
  const lips = useOrganelleMaterial({ color: '#3d5f96', roughness: 0.4, clearcoat: 0.5 })
  const waste = useOrganelleMaterial({ color: '#f2e35a', roughness: 0.5 })
  const { point, normal } = surfaceFrame(ANAL_PORE.s, ANAL_PORE.phi)
  const side = new Vector3().crossVectors(normal, new Vector3(0, 1, 0)).normalize()
  return (
    <group {...props}>
      {[-1, 1].map((k) => (
        <mesh key={k} geometry={lipGeometry()} material={lips} position={point.clone().addScaledVector(side, k * 0.05)} />
      ))}
      <InstancedParts geometry={sphereGeometry()} material={waste} matrices={wasteMatrices()} />
    </group>
  )
}
