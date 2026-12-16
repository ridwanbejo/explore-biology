import type { ThreeElements } from '@react-three/fiber'
import { BackSide, FrontSide, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three'
import { cached } from '../../../engine/lib/cache'
import { clippedMeshRaycast } from '../../../engine/lib/clipping'
import { parametricGeometry } from '../../../engine/lib/geometry'
import { InstancedParts } from '../../../engine/lib/InstancedParts'
import { useOrganelleMaterial } from '../../../engine/lib/materials'
import { BODY, bodyPoint, stripPhase } from '../data/layout'

/**
 * The cell surface as a parametric spindle. With `ridges`, the radius is modulated by
 * cos(N·(φ + twist(s))), which raises BODY.strips helical ridges: the pellicular strips.
 * The anterior end stays open where the canal reaches the surface.
 */
export const bodyShellGeometry = (scale: number, ridges: boolean) =>
  cached(`euglena-body-${scale}-${ridges}`, () =>
    parametricGeometry(
      (u, v, target) => {
        // Close the back of the surface by running phi from 0 to 2π (seam at +X).
        bodyPoint(0.004 + v * 0.995, u * Math.PI * 2, scale, ridges, target)
      },
      BODY.strips * 10,
      140,
    ),
  )

/** Pellicle: the ridged, helically striped cell surface (clipped by the cutaway). */
export function Pellicle(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#f3cf63',
    roughness: 0.4,
    clearcoat: 0.8,
    clearcoatRoughness: 0.3,
    sheen: 0.6,
    sheenColor: '#fff2c4',
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    side: FrontSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh geometry={bodyShellGeometry(1, true)} material={material} renderOrder={2} raycast={clippedMeshRaycast} />
    </group>
  )
}

/**
 * Cytoplasm: the inner wall of the cell (back faces), seen through the cutaway.
 * Not a labelled part of the diagram, so it is rendered without a <Selectable> wrapper.
 */
export function Cytoplasm(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({
    color: '#fbe7a6',
    emissive: '#fbe7a6',
    emissiveIntensity: 0.18,
    roughness: 0.9,
    clearcoat: 0,
    side: BackSide,
    clipped: true,
  })
  return (
    <group {...props}>
      <mesh geometry={bodyShellGeometry(0.965, false)} material={material} raycast={clippedMeshRaycast} />
    </group>
  )
}

const mucocystGeometry = () => cached('euglena-mucocyst-geo', () => new IcosahedronGeometry(1, 1))

/** Mucocysts in rows along the grooves between strips, just under the surface. */
function mucocystMatrices(): Matrix4[] {
  return cached('euglena-mucocysts', () => {
    const out: Matrix4[] = []
    const p = new Vector3()
    const q = new Quaternion()
    const s = new Vector3()
    for (let k = 0; k < BODY.strips; k++) {
      for (let s01 = 0.1; s01 <= 0.9; s01 += 0.045) {
        // Groove centre: where the ridge term cos(N·(φ + twist)) = −1.
        const phi = (Math.PI * (2 * k + 1)) / BODY.strips - stripPhase(s01)
        bodyPoint(s01, phi, 0.95, false, p)
        const r = 0.035 + 0.01 * Math.sin(k * 3.1 + s01 * 40)
        out.push(new Matrix4().compose(p.clone(), q, s.setScalar(r)))
      }
    }
    return out
  })
}

export function MuciferousBodies(props: ThreeElements['group']) {
  const material = useOrganelleMaterial({ color: '#4fbf7f', roughness: 0.4, clearcoat: 0.5, clipped: true })
  return (
    <group {...props}>
      <InstancedParts geometry={mucocystGeometry()} material={material} matrices={mucocystMatrices()} clipped />
    </group>
  )
}

