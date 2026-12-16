import { useSyncExternalStore } from 'react'

export interface ExplorerState {
  hovered: string | null
  selected: string | null
  /** Slice the model open with the cutaway plane. */
  cutaway: boolean
  /** Z position of the cutaway plane (world units). */
  cutDepth: number
  labels: boolean
  /** Fade out everything except the selected part. */
  isolate: boolean
  autoRotate: boolean
  /** When true, a left-drag (or one-finger drag) pans instead of orbiting. */
  panMode: boolean
  /** One-step pan request from the arrow buttons / keys, in screen directions. */
  panNudge: { dx: number; dy: number; token: number }
  /** Bumped to force the camera back to the overview. */
  resetToken: number
  /** The quiz popup is open (keyboard shortcuts for the 3D view are paused). */
  quizOpen: boolean
}

const DEFAULTS: ExplorerState = {
  hovered: null,
  selected: null,
  cutaway: true,
  cutDepth: 0.35,
  labels: false,
  isolate: false,
  autoRotate: true,
  panMode: false,
  panNudge: { dx: 0, dy: 0, token: 0 },
  resetToken: 0,
  quizOpen: false,
}

let state: ExplorerState = { ...DEFAULTS }
const listeners = new Set<() => void>()

/**
 * Tiny external store shared by all explorers (only one explorer is mounted at a time).
 * Read it inside useFrame with `explorerStore.get()` (no re-renders) and subscribe from UI
 * with `useExplorerStore`.
 */
export const explorerStore = {
  get: () => state,
  set(partial: Partial<ExplorerState>) {
    state = { ...state, ...partial }
    listeners.forEach((l) => l())
  },
  /** Called when an explorer mounts, so state never leaks between sub-apps. */
  reset(partial: Partial<ExplorerState> = {}) {
    state = { ...DEFAULTS, ...partial }
    listeners.forEach((l) => l())
  },
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}

/** Pan the view one step: dx = +1 right, dy = +1 up (screen directions). */
export function nudgePan(dx: number, dy: number) {
  explorerStore.set({ autoRotate: false, panNudge: { dx, dy, token: explorerStore.get().panNudge.token + 1 } })
}

export function useExplorerStore<T>(selector: (s: ExplorerState) => T): T {
  return useSyncExternalStore(explorerStore.subscribe, () => selector(state))
}
