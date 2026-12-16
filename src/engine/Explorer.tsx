import { Canvas } from '@react-three/fiber'
import { type ReactNode, Suspense, useEffect, useRef } from 'react'
import { cutPlane } from './lib/clipping'
import { SceneShell } from './SceneShell'
import { explorerStore, nudgePan } from './store'
import type { ExplorerConfig } from './types'
import { InfoPanel } from './ui/InfoPanel'
import { NavPad } from './ui/NavPad'
import { Sidebar } from './ui/Sidebar'
import { Quiz } from './ui/Quiz'
import { Toolbar } from './ui/Toolbar'

/**
 * A complete interactive explorer: 3D canvas, legend, info panel and toolbar.
 * Each sub-app supplies its config (parts, camera, sources) and its 3D model as children.
 * Wrap each part of the model in <Selectable id="..."> with ids matching config.parts.
 */
export function Explorer({ config, children }: { config: ExplorerConfig; children: ReactNode }) {
  const down = useRef({ x: 0, y: 0 })

  useEffect(() => {
    explorerStore.reset({ cutDepth: config.cutaway.initial })
    cutPlane.constant = config.cutaway.initial
    document.title = `${config.title} · Learn Cellular Biology with interactive 3D media`
  }, [config])

  useEffect(() => {
    const ARROWS: Record<string, [number, number]> = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, 1],
      ArrowDown: [0, -1],
    }
    const onKey = (e: KeyboardEvent) => {
      if (explorerStore.get().quizOpen) return // the quiz popup handles its own keys
      if (e.key === 'Escape') explorerStore.set({ selected: null })
      const target = e.target as HTMLElement | null
      // Leave arrow keys alone while the user is typing or using a slider.
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
      const dir = ARROWS[e.key]
      if (dir) {
        e.preventDefault()
        nudgePan(dir[0], dir[1])
      }
      if (e.key === 'p' || e.key === 'P') explorerStore.set({ panMode: !explorerStore.get().panMode })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="app">
      <Canvas
        className="viewport"
        dpr={[1, 2]}
        camera={{ position: config.overview.position, fov: 40, near: 0.05, far: 200 }}
        gl={{ antialias: true }}
        onCreated={({ gl }) => {
          gl.localClippingEnabled = true // required for the cutaway plane
        }}
        onPointerDown={(e) => {
          down.current = { x: e.clientX, y: e.clientY }
        }}
        onPointerMissed={(e) => {
          // Clicking empty space deselects, but finishing an orbit drag does not.
          const moved = Math.hypot(e.clientX - down.current.x, e.clientY - down.current.y)
          if (moved < 5) explorerStore.set({ selected: null })
        }}
      >
        <Suspense fallback={null}>
          <SceneShell config={config}>{children}</SceneShell>
        </Suspense>
      </Canvas>

      <a className="mobile-back" href="#/">
        ← All explorers
      </a>
      <Sidebar config={config} />
      <InfoPanel config={config} />
      <Toolbar config={config} />
      <NavPad />
      <Quiz config={config} />
    </div>
  )
}
