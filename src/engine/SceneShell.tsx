import { CameraControls, CameraControlsImpl, Environment, Html, Lightformer } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { type ComponentRef, type CSSProperties, type ReactNode, useEffect, useRef } from 'react'
import { Vector3 } from 'three'
import { registerScene } from './exportGLB'
import { cutPlane } from './lib/clipping'
import { explorerStore, useExplorerStore } from './store'
import type { ExplorerConfig } from './types'

const VIEW_DIR = new Vector3(0.25, 0.2, 1).normalize()
const { ACTION } = CameraControlsImpl
/** Fraction of the current viewing distance moved by one arrow-button press. */
const PAN_STEP = 0.12

/** Smooth camera fly-to on selection, overview on reset, idle auto-rotate. */
function CameraRig({ config }: { config: ExplorerConfig }) {
  const ref = useRef<ComponentRef<typeof CameraControls>>(null)
  const selected = useExplorerStore((s) => s.selected)
  const resetToken = useExplorerStore((s) => s.resetToken)
  const panMode = useExplorerStore((s) => s.panMode)
  const panNudge = useExplorerStore((s) => s.panNudge)

  useEffect(() => {
    const controls = ref.current
    if (!controls) return
    const part = selected ? config.parts.find((p) => p.id === selected) : undefined
    if (!part) {
      void controls.setLookAt(...config.overview.position, ...config.overview.target, true)
      return
    }
    const target = new Vector3(...part.focus)
    const eye = target.clone().addScaledVector(VIEW_DIR, part.focusDistance)
    void controls.setLookAt(eye.x, eye.y, eye.z, target.x, target.y, target.z, true)
  }, [selected, resetToken, config])

  // Pan mode: left-drag / one-finger drag pans; right-drag orbits instead.
  // (Outside pan mode, right-drag and two-finger drag already pan.)
  useEffect(() => {
    const controls = ref.current
    if (!controls) return
    controls.mouseButtons.left = panMode ? ACTION.TRUCK : ACTION.ROTATE
    controls.mouseButtons.right = panMode ? ACTION.ROTATE : ACTION.TRUCK
    controls.touches.one = panMode ? ACTION.TOUCH_TRUCK : ACTION.TOUCH_ROTATE
  }, [panMode])

  // Arrow buttons / arrow keys: move the view one step in screen space.
  useEffect(() => {
    const controls = ref.current
    if (!controls || panNudge.token === 0) return
    const step = controls.distance * PAN_STEP
    // truck(): +x moves the camera right, +y moves it down.
    void controls.truck(panNudge.dx * step, -panNudge.dy * step, true)
  }, [panNudge])

  useFrame((_, delta) => {
    const controls = ref.current
    const s = explorerStore.get()
    if (controls && s.autoRotate && !s.selected && !s.hovered) void controls.rotate(delta * 0.08, 0, false)
  })

  return <CameraControls ref={ref} makeDefault minDistance={1} maxDistance={40} smoothTime={0.35} />
}

/** Eases the cutaway plane toward its target so toggling it animates. */
function CutawayController({ config }: { config: ExplorerConfig }) {
  useFrame((_, delta) => {
    const s = explorerStore.get()
    const target = s.cutaway ? s.cutDepth : config.cutaway.max + 1
    cutPlane.constant += (target - cutPlane.constant) * (1 - Math.exp(-delta * 6))
  })
  return null
}

function SceneBridge() {
  const scene = useThree((s) => s.scene)
  useEffect(() => {
    registerScene(scene)
    return () => registerScene(null)
  }, [scene])
  return null
}

/** Floating, clickable name tags anchored to each part. */
function Labels({ config }: { config: ExplorerConfig }) {
  const show = useExplorerStore((s) => s.labels)
  const hovered = useExplorerStore((s) => s.hovered)
  const selected = useExplorerStore((s) => s.selected)
  if (!show) return null

  return (
    <>
      {config.parts.map((p) => (
        <Html key={p.id} position={p.labelAt ?? p.focus} center zIndexRange={[20, 0]}>
          <button
            type="button"
            className={`label${hovered === p.id ? ' is-hovered' : ''}${selected === p.id ? ' is-selected' : ''}`}
            style={{ '--swatch': p.color } as CSSProperties}
            // Labels live inside R3F's event container: stop the DOM event so the 3D raycaster
            // doesn't also handle this click (and select whatever is behind the label).
            onPointerDown={(e) => e.stopPropagation()}
            onPointerUp={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation()
              explorerStore.set({ selected: p.id })
            }}
            onPointerEnter={() => explorerStore.set({ hovered: p.id })}
            onPointerLeave={() => explorerStore.get().hovered === p.id && explorerStore.set({ hovered: null })}
          >
            {p.name}
          </button>
        </Html>
      ))}
    </>
  )
}

/** Lights, environment, camera and helpers shared by every explorer. The model goes in `children`. */
export function SceneShell({ config, children }: { config: ExplorerConfig; children: ReactNode }) {
  return (
    <>
      <hemisphereLight args={['#fff7e8', '#1a2238', 0.6]} />
      <directionalLight position={[5, 8, 10]} intensity={1.6} />
      <directionalLight position={[-8, -4, -6]} intensity={0.5} color="#9ec5ff" />

      {/* Studio light set baked into an env map locally; no HDR download needed. */}
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2} position={[0, 5, -5]} scale={[10, 5, 1]} />
        <Lightformer intensity={1.2} position={[-6, 0, 4]} rotation-y={Math.PI / 2} scale={[6, 6, 1]} color="#ffe6c4" />
        <Lightformer intensity={0.8} position={[6, -2, 4]} rotation-y={-Math.PI / 2} scale={[6, 6, 1]} color="#bcd7ff" />
      </Environment>

      <group name="model-root">{children}</group>
      <Labels config={config} />

      <CameraRig config={config} />
      <CutawayController config={config} />
      <SceneBridge />
    </>
  )
}
