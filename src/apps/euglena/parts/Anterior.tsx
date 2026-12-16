import type { ThreeElements } from '@react-three/fiber'
import {
  BoxGeometry,
  CapsuleGeometry,
  CylinderGeometry,
  DoubleSide,
  IcosahedronGeometry,
  LatheGeometry,
  Matrix4,
  Quaternion,
  Vector2,
  Vector3,
} from 'three'
import { cached } from '../../../engine/lib/cache'
import { mergedTubes, randomPointInEllipsoid, smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { createRng, rand } from '../../../engine/lib/random'
import { BASAL_BODIES, BODY, CONTRACTILE_VACUOLE, EYESPOT_POSITION, FEEDING_APPARATUS, RESERVOIR } from '../data/layout'

// ---------------------------------------------------------------------------
// Flagellar pocket: narrow canal opening into the flask-shaped reservoir
// ---------------------------------------------------------------------------
const pocketGeometry = () =>
  cached('euglena-pocket', () => {
    const profile: [number, number][] = [
      [0.001, RESERVOIR.bottom],
      [0.15, RESERVOIR.bottom + 0.01],
      [0.35, 2.62],
      [0.47, 2.8],
      [RESERVOIR.radius, 3.1],
      [0.45, 3.4],
      [0.32, 3.65],
      [0.16, RESERVOIR.canalBottom],
      [0.14, 3.95],
      [0.17, 4.2],
      [0.28, BODY.top + 0.02], // the vestibulum, where the canal meets the cell surface
    ]
    return new LatheGeometry(
      profile.map(([r, y]) => new Vector2(r, y)),
      40,
    )
  })

export function FlagellarPocket(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#c9a86a',
    roughness: 0.4,
    clearcoat: 0.6,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: DoubleSide,
  })
  return (
    <group {...props}>
      <mesh geometry={pocketGeometry()} material={material} position={[RESERVOIR.x, 0, 0]} renderOrder={1} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Feeding apparatus: two microtubule rods with folded vanes between them
// ---------------------------------------------------------------------------
const rodGeometry = () =>
  cached(
    'euglena-feeding-rod',
    () => new CylinderGeometry(0.045, 0.075, FEEDING_APPARATUS.top - FEEDING_APPARATUS.bottom, 12),
  )
const vaneGeometry = () => cached('euglena-feeding-vane', () => new BoxGeometry(0.14, 1.35, 0.008))
const sheathGeometry = () => cached('euglena-feeding-sheath', () => new CapsuleGeometry(0.22, 1.3, 6, 16))

export function FeedingApparatus(props: ThreeElements['group']) {
  const rods = useOrganelleMaterial({ color: '#8f7a45', roughness: 0.5, clearcoat: 0.3 })
  const vanes = useOrganelleMaterial({ color: '#b49a5c', roughness: 0.55, side: DoubleSide })
  const sheath = useOrganelleMaterial({
    color: '#cdb57a',
    roughness: 0.4,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  })
  const midY = (FEEDING_APPARATUS.top + FEEDING_APPARATUS.bottom) / 2
  const x = FEEDING_APPARATUS.x
  return (
    <group {...props}>
      <mesh geometry={rodGeometry()} material={rods} position={[x - 0.09, midY, 0.04]} rotation={[0, 0, 0.04]} />
      <mesh geometry={rodGeometry()} material={rods} position={[x + 0.09, midY, -0.04]} rotation={[0, 0, -0.04]} />
      {[0, 1, 2, 3].map((k) => (
        <mesh
          key={k}
          geometry={vaneGeometry()}
          material={vanes}
          position={[x, midY + 0.05, 0]}
          rotation={[0, (k * Math.PI) / 4 + 0.2, 0]}
        />
      ))}
      <mesh geometry={sheathGeometry()} material={sheath} position={[x, midY, 0]} renderOrder={1} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Ventral root: a ribbon of microtubules running back from the basal bodies
// ---------------------------------------------------------------------------
const ventralRootGeometry = () =>
  cached('euglena-ventral-root', () => {
    const paths: Vector3[][] = []
    for (let k = 0; k < 6; k++) {
      const o = (k - 2.5) * 0.028
      paths.push([
        new Vector3(BASAL_BODIES.x + 0.05 + o, BASAL_BODIES.y - 0.08, o),
        new Vector3(-0.05 + o, 2.0, o * 1.5),
        new Vector3(-0.3 + o, 1.5, o * 2),
        new Vector3(-0.42 + o, 1.15, o * 2),
      ])
    }
    return mergedTubes(paths, 0.012, { tubularSegments: 40, radialSegments: 5 })
  })

export function VentralRoot(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#9a8660', roughness: 0.5 })
  return (
    <group {...props}>
      <mesh geometry={ventralRootGeometry()} material={material} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Eyespot: a cluster of carotenoid granules in the cytoplasm beside the reservoir
// ---------------------------------------------------------------------------
const granuleGeometry = () => cached('euglena-granule-geo', () => new IcosahedronGeometry(1, 1))

function eyespotMatrices(): Matrix4[] {
  return cached('euglena-eyespot', () => {
    const rng = createRng(4401)
    const q = new Quaternion()
    const radii = new Vector3(0.2, 0.28, 0.16)
    return Array.from({ length: 34 }, () => {
      const p = randomPointInEllipsoid(rng, radii).add(EYESPOT_POSITION)
      const s = rand(rng, 0.04, 0.065)
      return new Matrix4().compose(p, q, new Vector3(s, s, s))
    })
  })
}

export function Eyespot(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#d2452c',
    emissive: '#7a1a0c',
    emissiveIntensity: 0.25,
    roughness: 0.35,
    clearcoat: 0.6,
  })
  return (
    <group {...props}>
      <InstancedParts geometry={granuleGeometry()} material={material} matrices={eyespotMatrices()} />
    </group>
  )
}

// ---------------------------------------------------------------------------
// Contractile vacuole
// ---------------------------------------------------------------------------
const vacuoleGeometry = () => cached('euglena-cv-geo', () => smoothSphere(1, 32, 24))

export function ContractileVacuole(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#8cd3f5',
    roughness: 0.1,
    clearcoat: 1,
    transparent: true,
    opacity: 0.7,
    depthWrite: false,
  })
  return (
    <group {...props}>
      <mesh
        geometry={vacuoleGeometry()}
        material={material}
        position={CONTRACTILE_VACUOLE.position}
        scale={CONTRACTILE_VACUOLE.radius}
        renderOrder={1}
      />
    </group>
  )
}
