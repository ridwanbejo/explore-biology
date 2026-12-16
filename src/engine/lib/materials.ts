import { useEffect, useMemo } from 'react'
import { MeshPhysicalMaterial, type MeshPhysicalMaterialParameters } from 'three'
import { cutPlane } from './clipping'

export type OrganelleMaterialParams = MeshPhysicalMaterialParameters & {
  /** Slice this material with the cutaway plane. */
  clipped?: boolean
}

/**
 * All organelles use MeshPhysicalMaterial: PBR, has `emissive` (used for hover glow),
 * and exports cleanly to glTF (clearcoat / sheen map to KHR extensions).
 * No custom shaders, so every asset round-trips through GLB export.
 */
export function createOrganelleMaterial({ clipped, ...params }: OrganelleMaterialParams): MeshPhysicalMaterial {
  const material = new MeshPhysicalMaterial({
    roughness: 0.55,
    metalness: 0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.45,
    ...params,
  })
  if (clipped) material.clippingPlanes = [cutPlane]
  return material
}

/** One material per component instance, disposed on unmount. Params are read once. */
export function useOrganelleMaterial(params: OrganelleMaterialParams): MeshPhysicalMaterial {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const material = useMemo(() => createOrganelleMaterial(params), [])
  useEffect(() => () => material.dispose(), [material])
  return material
}
