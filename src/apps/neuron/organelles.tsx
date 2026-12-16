import type { ThreeElements } from '@react-three/fiber'
import { CapsuleGeometry, Euler, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../engine/lib/cache'
import { clippedMeshRaycast } from '../../engine/lib/clipping'
import { mergedTubes, smoothSphere } from '../../engine/lib/geometry'
import { InstancedParts } from '../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../engine/lib/materials'
import { createRng, rand } from '../../engine/lib/random'
import { AXON, GOLGI, HILLOCK, somaPoints } from './data/layout'

const ball = () => cached('neuron-org-ball', () => smoothSphere(1, 16, 12))

function randomQuaternion(rng: () => number) {
  return new Quaternion().setFromEuler(new Euler(rand(rng, 0, Math.PI), rand(rng, 0, Math.PI), rand(rng, 0, Math.PI)))
}

/** Nissl bodies: flat clumps of rough ER, scattered through the soma. */
export function NisslBodies(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#4f63a8', roughness: 0.7, clipped: true })
  const matrices = cached('neuron-nissl', () => {
    const rng = createRng(31)
    return somaPoints(11, 36, 0.2, 0.92).map((p) => new Matrix4().compose(p, randomQuaternion(rng), new Vector3(rand(rng, 0.2, 0.34), 0.06, rand(rng, 0.12, 0.2))))
  })
  return (
    <group {...props}>
      <InstancedParts geometry={ball()} material={material} matrices={matrices} clipped />
    </group>
  )
}

export function Mitochondria(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#ef8b3a', roughness: 0.5, clearcoat: 0.3, clipped: true })
  const geometry = cached('neuron-mito-geo', () => new CapsuleGeometry(0.1, 0.28, 4, 10))
  const matrices = cached('neuron-mito', () => {
    const rng = createRng(57)
    const one = new Vector3(1, 1, 1)
    return somaPoints(23, 16, 0.2, 0.9).map((p) => new Matrix4().compose(p, randomQuaternion(rng), one))
  })
  return (
    <group {...props}>
      <InstancedParts geometry={geometry} material={material} matrices={matrices} clipped />
    </group>
  )
}

/** A stack of flattened sacs. */
export function Golgi(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#e6c34a', roughness: 0.5, clearcoat: 0.3, clipped: true })
  return (
    <group position={GOLGI.position} rotation={[0, 0, -0.35]} {...props}>
      {Array.from({ length: GOLGI.layers }, (_, i) => (
        <mesh key={i} geometry={ball()} material={material} position={[0, (i - 2) * 0.2, 0]} scale={[0.78 - Math.abs(i - 2) * 0.1, 0.09, 0.5]} raycast={clippedMeshRaycast} />
      ))}
    </group>
  )
}

/** Thin filaments that run from the soma down the length of the axon. */
export function Neurofilaments(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#ffffff', emissive: '#aab4d8', emissiveIntensity: 0.25, roughness: 0.4, clipped: true })
  const geometry = cached('neuron-filaments', () => {
    const paths: Vector3[][] = []
    const n = 9
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2
      const [c, s] = [Math.cos(a), Math.sin(a)]
      paths.push([
        new Vector3(0.9, c * 0.5, s * 0.5),
        new Vector3(HILLOCK.x0 + 0.6, c * 0.3, s * 0.3),
        new Vector3(HILLOCK.x1, c * 0.1, s * 0.1),
        ...[6, 10, 14].map((x) => new Vector3(x, c * 0.1, s * 0.1)),
        new Vector3(AXON.x1 - 0.2, c * 0.08, s * 0.08),
      ])
    }
    return mergedTubes(paths, 0.017, { tubularSegments: 90, radialSegments: 5 })
  })
  return (
    <group {...props}>
      <mesh geometry={geometry} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}
