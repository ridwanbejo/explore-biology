import type { ThreeElements } from '@react-three/fiber'
import { BoxGeometry } from 'three'
import { PEROXISOMES } from '../data/layout'
import { cached } from '../../../engine/lib/cache'
import { smoothSphere } from '../../../engine/lib/geometry'
import { useOrganelleMaterial } from '../../../engine/lib/materials'

const shellGeometry = () => cached('peroxisome-shell', () => smoothSphere(1, 36, 24))
const coreGeometry = () => cached('peroxisome-core', () => new BoxGeometry(1, 1, 1))

/** One peroxisome: single membrane around a dense crystalline core (urate oxidase in many species). */
export function Peroxisome({ radius = 0.25, ...props }: ThreeElements['group'] & { radius?: number }) {
  const shell = useOrganelleMaterial({
    color: '#9ccc65',
    roughness: 0.3,
    clearcoat: 0.9,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
  })
  const core = useOrganelleMaterial({ color: '#4f7a28', roughness: 0.35, clearcoat: 0.5 })
  return (
    <group {...props}>
      <group scale={radius}>
        <mesh geometry={coreGeometry()} material={core} scale={[0.6, 0.38, 0.38]} rotation={[0.4, 0.6, 0.3]} />
        <mesh geometry={shellGeometry()} material={shell} renderOrder={1} />
      </group>
    </group>
  )
}

export function Peroxisomes(props: ThreeElements['group']) {
  return (
    <group {...props}>
      {PEROXISOMES.map((p, i) => (
        <Peroxisome key={i} position={p.position} radius={p.radius} />
      ))}
    </group>
  )
}
