import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide, LatheGeometry, Matrix4, Quaternion, Vector2, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { displaceAlongNormals, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { fbm3 } from '../../../engine/lib/random'
import { CONTRACTILE_VACUOLES, MACRONUCLEUS, MICRONUCLEUS, RADIATING_CANALS_PER_VACUOLE } from '../data/layout'

const sphereGeometry = () => cached('paramecium-inner-sphere', () => smoothSphere(1, 32, 24))

// ---------------------------------------------------------------------------
// Contractile vacuoles
// ---------------------------------------------------------------------------
export function ContractileVacuoles(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#e8f0fb',
    roughness: 0.15,
    clearcoat: 1,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
  })
  return (
    <group {...props}>
      {CONTRACTILE_VACUOLES.map((c, i) => (
        <mesh key={i} geometry={sphereGeometry()} material={material} position={c.position} scale={c.radius} renderOrder={1} />
      ))}
    </group>
  )
}

// ---------------------------------------------------------------------------
// Radiating canals: curved, tapering arms with a swollen ampulla near the vacuole
// ---------------------------------------------------------------------------
/** One arm of unit length along +Y, gently curved, as a lathe of its radius profile. */
const armGeometry = () =>
  cached('paramecium-canal-arm', () => {
    const profile: Vector2[] = []
    for (let i = 0; i <= 24; i++) {
      const t = i / 24
      const r = 0.06 * Math.pow(Math.sin(Math.PI * Math.min(t * 1.05, 1)), 0.7) * (1 - 0.55 * t) + 0.05 * Math.exp(-(((t - 0.18) / 0.09) ** 2))
      profile.push(new Vector2(Math.max(r, 0.001), t))
    }
    const g = new LatheGeometry(profile, 12)
    const pos = g.attributes.position
    for (let i = 0; i < pos.count; i++) pos.setX(i, pos.getX(i) + 0.22 * pos.getY(i) ** 2)
    g.computeVertexNormals()
    return g
  })

function canalMatrices(): Matrix4[] {
  return cached('paramecium-canals', () => {
    const out: Matrix4[] = []
    const q = new Quaternion()
    const zAxis = new Vector3(0, 0, 1)
    CONTRACTILE_VACUOLES.forEach((c, ci) => {
      for (let k = 0; k < RADIATING_CANALS_PER_VACUOLE; k++) {
        const angle = (k / RADIATING_CANALS_PER_VACUOLE) * Math.PI * 2 + ci * 0.4
        q.setFromAxisAngle(zAxis, angle)
        const base = new Vector3(0, c.radius * 0.85, 0).applyQuaternion(q).add(c.position)
        const length = c.armLength * (0.85 + 0.3 * ((k * 37) % 7) / 7)
        out.push(new Matrix4().compose(base, q.clone(), new Vector3(length, length, length)))
      }
    })
    return out
  })
}

export function RadiatingCanals(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#d6e2f5', roughness: 0.3, clearcoat: 0.6 })
  return (
    <group {...props}>
      <InstancedParts geometry={armGeometry()} material={material} matrices={canalMatrices()} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Macronucleus (large, oval, slightly curved) and micronucleus
// ---------------------------------------------------------------------------
const macronucleusGeometry = () =>
  cached('paramecium-macronucleus', () => {
    const g = displaceAlongNormals(smoothSphere(1, 64, 44), (p) => 0.05 * fbm3(p.x * 3, p.y * 3 + 5, p.z * 3))
    const pos = g.attributes.position
    // Curve the ends toward +X, leaving a shallow hollow where the micronucleus sits.
    for (let i = 0; i < pos.count; i++) pos.setX(i, pos.getX(i) + 0.28 * pos.getY(i) ** 2 - 0.1)
    g.computeVertexNormals()
    return g
  })

const MACRO_INNER = MACRONUCLEUS.radii.clone().multiplyScalar(0.95)

export function Macronucleus(props: ThreeElements['group']) {
  const envelope = useOrganelleMaterial({ color: '#9a8f86', roughness: 0.55, clearcoat: 0.3, side: FrontSide, clipped: true })
  const inside = useOrganelleMaterial({
    color: '#b8aca0',
    emissive: '#4a3a30',
    emissiveIntensity: 0.25,
    roughness: 0.9,
    side: BackSide,
    clipped: true,
  })
  return (
    <group position={MACRONUCLEUS.position} {...props}>
      <mesh geometry={macronucleusGeometry()} material={envelope} scale={MACRONUCLEUS.radii} raycast={clippedMeshRaycast} />
      <mesh geometry={macronucleusGeometry()} material={inside} scale={MACRO_INNER} raycast={clippedMeshRaycast} />
    </group>
  )
}

export function Micronucleus(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#8a3b46', roughness: 0.45, clearcoat: 0.5 })
  return (
    <group position={MICRONUCLEUS.position} {...props}>
      <mesh geometry={sphereGeometry()} material={material} scale={MICRONUCLEUS.radius} />
    </group>
  )
}

