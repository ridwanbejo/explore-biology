import type { ThreeElements } from '@react-three/fiber'
import { BackSide } from 'three'
import { cellShellGeometry } from '../lib/cellShape'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { useOrganelleMaterial } from '../../../engine/lib/materials'

/**
 * Cytoplasm, drawn as the inner wall of the cell (back faces of a slightly smaller shell).
 * Through the cutaway you see this warm interior behind the organelles, like the yellow fill
 * in the diagram. The gap between this shell and the membrane shows the membrane's thickness at the cut.
 */
export function Cytoplasm(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#fbe6bd',
    emissive: '#fbe6bd',
    emissiveIntensity: 0.18,
    roughness: 0.9,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh geometry={cellShellGeometry(0.972)} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}
