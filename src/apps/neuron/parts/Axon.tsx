import type { ThreeElements } from '@react-three/fiber'
import { CapsuleGeometry, CylinderGeometry, Matrix4, Quaternion, SphereGeometry, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { mergedTubes } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { AXON, BOUTON_RADIUS, BOUTONS, HILLOCK, MYELIN, NODE_LENGTH, NODE_XS, TELODENDRIA } from '../data/layout'

const ALONG_X: [number, number, number] = [0, 0, -Math.PI / 2]

export function AxonHillock(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#b9a3e0', roughness: 0.5, clipped: true })
  const len = HILLOCK.x1 - HILLOCK.x0
  return (
    <group {...props}>
      <mesh position={[HILLOCK.x0 + len / 2, 0, 0]} rotation={ALONG_X} material={material} raycast={clippedMeshRaycast}>
        <cylinderGeometry args={[HILLOCK.rEnd, HILLOCK.rStart, len, 28, 1]} />
      </mesh>
    </group>
  )
}

/** The bare axon shaft, drawn translucent so the filaments inside show through. */
export function Axon(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#d9c88a', roughness: 0.45, transparent: true, opacity: 0.55, depthWrite: false, clipped: true })
  const len = AXON.x1 - AXON.x0
  return (
    <group {...props}>
      <mesh position={[AXON.x0 + len / 2, 0, 0]} rotation={ALONG_X} material={material} raycast={clippedMeshRaycast}>
        <cylinderGeometry args={[AXON.radius, AXON.radius, len, 20, 1]} />
      </mesh>
    </group>
  )
}

export function MyelinSheaths(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#f6efe0', roughness: 0.4, clearcoat: 0.5, transparent: true, opacity: 0.88, clipped: true })
  const geometry = cached('neuron-myelin', () => new CapsuleGeometry(MYELIN.radius, MYELIN.length - 2 * MYELIN.radius, 8, 24))
  return (
    <group {...props}>
      {Array.from({ length: MYELIN.count }, (_, i) => (
        <mesh key={i} geometry={geometry} material={material} position={[MYELIN.start + MYELIN.pitch * i + MYELIN.length / 2, 0, 0]} rotation={[0, 0, Math.PI / 2]} raycast={clippedMeshRaycast} />
      ))}
    </group>
  )
}

/** The gaps between sheaths: short bright rings of exposed axon. */
export function NodesOfRanvier(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#e05a6e', emissive: '#7a1d2c', emissiveIntensity: 0.25, roughness: 0.45, clipped: true })
  const geometry = cached('neuron-node', () => new CylinderGeometry(AXON.radius + 0.05, AXON.radius + 0.05, NODE_LENGTH * 0.9, 20, 1))
  return (
    <group {...props}>
      {NODE_XS.map((x) => (
        <mesh key={x} geometry={geometry} material={material} position={[x, 0, 0]} rotation={ALONG_X} raycast={clippedMeshRaycast} />
      ))}
    </group>
  )
}

/** Terminal branches (telodendria) and the bulb at the tip of each. */
export function AxonTerminals(props: ThreeElements['group']) {
  const branch = useOrganelleMaterial({ color: '#c58bd6', roughness: 0.5, clipped: true })
  const bouton = useOrganelleMaterial({ color: '#d7a6e4', roughness: 0.35, transparent: true, opacity: 0.5, depthWrite: false, clipped: true })
  const tubes = cached('neuron-telodendria', () => mergedTubes(TELODENDRIA.map((b) => b.points), (i) => TELODENDRIA[i].radius, { radialSegments: 10 }))
  const ball = cached('neuron-bouton', () => new SphereGeometry(BOUTON_RADIUS, 24, 18))
  return (
    <group {...props}>
      <mesh geometry={tubes} material={branch} raycast={clippedMeshRaycast} />
      {BOUTONS.map((p, i) => (
        <mesh key={i} geometry={ball} material={bouton} position={p} renderOrder={2} raycast={clippedMeshRaycast} />
      ))}
    </group>
  )
}

const VESICLE_OFFSETS = [
  [0.1, 0.12, 0.05], [-0.14, 0.05, -0.1], [0.05, -0.15, 0.12], [-0.08, -0.1, -0.05], [0.18, -0.02, -0.12], [-0.02, 0.2, -0.06], [-0.2, -0.14, 0.08],
]

/** Small spheres packed inside each bulb. */
export function SynapticVesicles(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#52d0c4', roughness: 0.35, clearcoat: 0.5, clipped: true })
  const geometry = cached('neuron-vesicle-geo', () => new SphereGeometry(1, 12, 9))
  const matrices = cached('neuron-vesicles', () => {
    const q = new Quaternion()
    return BOUTONS.flatMap((c) => VESICLE_OFFSETS.map((o) => new Matrix4().compose(new Vector3(c.x + o[0], c.y + o[1], c.z + o[2]), q, new Vector3(0.07, 0.07, 0.07))))
  })
  return (
    <group {...props}>
      <InstancedParts geometry={geometry} material={material} matrices={matrices} clipped />
    </group>
  )
}
