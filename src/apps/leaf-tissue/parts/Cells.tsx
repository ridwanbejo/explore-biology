import type { ThreeElements } from '@react-three/fiber'
import { BackSide, DoubleSide, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { smoothSphere } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { superellipsoidGeometry } from '../../../engine/lib/superellipsoid'
import { type LayerSpec, layerMatrices } from '../data/layout'

/** Unit rounded-box cell, scaled per instance to the cell's half sizes. */
const cellShape = (e: number) => cached(`leaf-cell-shape-${e}`, () => superellipsoidGeometry(new Vector3(1, 1, 1), e, 36, 24))
const ellipsoid = () => cached('leaf-ellipsoid', () => smoothSphere(1, 24, 16))

type LayerProps = ThreeElements['group'] & { layer: LayerSpec }

export function LayerWalls({ layer, ...props }: LayerProps) {
  const material = useOrganelleMaterial({ color: '#2d8a3b', roughness: 0.65, clearcoat: 0.1, side: DoubleSide, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={cellShape(layer.e)} material={material} matrices={layerMatrices(layer).walls} clipped />
    </group>
  )
}

export function LayerCytoplasm({ layer, ...props }: LayerProps) {
  const material = useOrganelleMaterial({
    color: '#a9def0',
    emissive: '#5fb2d3',
    emissiveIntensity: 0.22,
    roughness: 0.9,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <InstancedParts geometry={cellShape(layer.e)} material={material} matrices={layerMatrices(layer).cytoplasm} clipped />
    </group>
  )
}

export function LayerVacuoles({ layer, ...props }: LayerProps) {
  const material = useOrganelleMaterial({ color: '#d9dee5', roughness: 0.2, clearcoat: 1, side: DoubleSide, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={cellShape(Math.max(layer.e, 0.7))} material={material} matrices={layerMatrices(layer).vacuoles} clipped />
    </group>
  )
}

export function LayerNuclei({ layer, ...props }: LayerProps) {
  const material = useOrganelleMaterial({ color: '#fbcf98', roughness: 0.4, clearcoat: 0.5, side: DoubleSide, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={ellipsoid()} material={material} matrices={layerMatrices(layer).nuclei} clipped />
    </group>
  )
}

export function LayerChloroplasts({ layer, ...props }: LayerProps) {
  const material = useOrganelleMaterial({ color: '#7cc043', emissive: '#2c5d12', emissiveIntensity: 0.2, roughness: 0.45, clearcoat: 0.5, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={ellipsoid()} material={material} matrices={layerMatrices(layer).chloroplasts} clipped />
    </group>
  )
}
