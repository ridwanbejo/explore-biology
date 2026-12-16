import { type ReactNode, useEffect, useRef } from 'react'
import { type ThreeElements, type ThreeEvent, useFrame } from '@react-three/fiber'
import { Color, type Group, type Material, type Mesh, type MeshStandardMaterial } from 'three'
import { explorerStore } from './store'

interface BaseState {
  emissive: Color
  emissiveIntensity: number
  opacity: number
  transparent: boolean
  depthWrite: boolean
}

const HIGHLIGHT = new Color('#8fdcff')
const bases = new WeakMap<MeshStandardMaterial, BaseState>()
const registry = new Set<MeshStandardMaterial>()
const originalRaycast = new WeakMap<Mesh, Mesh['raycast']>()
const noRaycast: Mesh['raycast'] = () => {}
let frozen = false

function isStandard(m: Material): m is MeshStandardMaterial {
  return (m as MeshStandardMaterial).isMeshStandardMaterial === true
}

function restore(m: MeshStandardMaterial) {
  const b = bases.get(m)
  if (!b) return
  m.emissive.copy(b.emissive)
  m.emissiveIntensity = b.emissiveIntensity
  m.opacity = b.opacity
  m.depthWrite = b.depthWrite
  if (m.transparent !== b.transparent) {
    m.transparent = b.transparent
    m.needsUpdate = true
  }
}

/**
 * Freeze highlight animation and restore every material to its authored state
 * (used while exporting GLB so hover glow and isolate fades aren't baked into the file).
 */
export function freezeHighlights(freeze: boolean) {
  frozen = freeze
  if (freeze) registry.forEach(restore)
}

// Omit three's numeric Object3D.id: here `id` is the part id string.
type SelectableProps = Omit<ThreeElements['group'], 'id'> & {
  id: string
  /**
   * Other part ids that also light this wrapper up when they are hovered or selected
   * (e.g. the cells of the palisade layer glow when "Palisade mesophyll" is selected, so a tissue
   * can be highlighted without owning its own geometry). Clicking still selects `id`.
   */
  groups?: readonly string[]
  children: ReactNode
}

/**
 * Wraps one part so it can be hovered, clicked, glow and fade.
 * Effects are applied to the children's own materials, so part components stay plain and reusable.
 * While a part is faded out by "Isolate", its meshes stop receiving pointer events, so you can
 * click straight through to the part you isolated.
 */
export function Selectable({ id, groups, children, ...props }: SelectableProps) {
  const ref = useRef<Group>(null)
  const groupsRef = useRef(groups)
  groupsRef.current = groups
  const materials = useRef<MeshStandardMaterial[]>([])
  const meshes = useRef<Mesh[]>([])
  const glow = useRef(0)
  const dim = useRef(0)
  const frame = useRef(0)
  const pickable = useRef(true)

  const collect = () => {
    const group = ref.current
    if (!group) return
    const found = new Set<MeshStandardMaterial>()
    const foundMeshes: Mesh[] = []
    group.traverse((o) => {
      const mesh = o as Mesh
      if (!mesh.isMesh) return
      foundMeshes.push(mesh)
      const list = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      for (const m of list) if (isStandard(m)) found.add(m)
    })
    found.forEach((m) => {
      if (!bases.has(m)) {
        bases.set(m, {
          emissive: m.emissive.clone(),
          emissiveIntensity: m.emissiveIntensity,
          opacity: m.opacity,
          transparent: m.transparent,
          depthWrite: m.depthWrite,
        })
      }
      registry.add(m)
    })
    materials.current = [...found]
    meshes.current = foundMeshes
    if (!pickable.current) {
      // Newly mounted meshes of a faded-out part must not catch clicks either.
      for (const mesh of foundMeshes) {
        if (!originalRaycast.has(mesh)) {
          originalRaycast.set(mesh, mesh.raycast)
          mesh.raycast = noRaycast
        }
      }
    }
  }

  const setPickable = (value: boolean) => {
    if (pickable.current === value) return
    pickable.current = value
    for (const mesh of meshes.current) {
      if (value) {
        const original = originalRaycast.get(mesh)
        if (original) mesh.raycast = original
      } else {
        if (!originalRaycast.has(mesh)) originalRaycast.set(mesh, mesh.raycast)
        mesh.raycast = noRaycast
      }
    }
  }

  useEffect(() => {
    collect()
    return () => {
      setPickable(true)
      materials.current.forEach((m) => registry.delete(m))
    }
  }, [])

  useFrame((_, delta) => {
    if (frozen) return
    // Re-scan occasionally in case children remounted with new materials.
    if ((frame.current++ & 63) === 0) collect()

    const s = explorerStore.get()
    const lit = (sel: string | null) => sel !== null && (sel === id || (groupsRef.current?.includes(sel) ?? false))
    const targetGlow = lit(s.hovered) ? 1 : lit(s.selected) ? 0.5 : 0
    const targetDim = s.isolate && s.selected !== null && !lit(s.selected) ? 1 : 0
    setPickable(targetDim === 0)

    const k = 1 - Math.exp(-delta * 10)
    const prevGlow = glow.current
    const prevDim = dim.current
    glow.current += (targetGlow - glow.current) * k
    dim.current += (targetDim - dim.current) * k
    if (Math.abs(glow.current - targetGlow) < 1e-3) glow.current = targetGlow
    if (Math.abs(dim.current - targetDim) < 1e-3) dim.current = targetDim
    if (prevGlow === glow.current && prevDim === dim.current) return // settled: no per-frame work

    for (const m of materials.current) {
      const b = bases.get(m)
      if (!b) continue
      m.emissive.copy(b.emissive).lerp(HIGHLIGHT, glow.current)
      m.emissiveIntensity = b.emissiveIntensity + glow.current * 0.55
      m.opacity = b.opacity * (1 - 0.9 * dim.current)
      m.depthWrite = b.depthWrite && dim.current < 0.5
      const transparent = b.transparent || dim.current > 0.001
      if (m.transparent !== transparent) {
        m.transparent = transparent
        m.needsUpdate = true
      }
    }
  })

  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    if (explorerStore.get().hovered !== id) explorerStore.set({ hovered: id })
    document.body.style.cursor = 'pointer'
  }
  const onOut = () => {
    if (explorerStore.get().hovered === id) explorerStore.set({ hovered: null })
    document.body.style.cursor = ''
  }
  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (e.delta > 4) return // that was an orbit drag, not a click
    explorerStore.set({ selected: id })
  }

  return (
    <group
      ref={ref}
      name={`part:${id}`}
      userData={{ partId: id }}
      onPointerOver={onOver}
      onPointerOut={onOut}
      onClick={onClick}
      {...props}
    >
      {children}
    </group>
  )
}
