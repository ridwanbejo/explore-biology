import { explorerStore, nudgePan, useExplorerStore } from '../store'

/**
 * View navigation: a Pan-mode toggle plus arrow buttons that move the view one step.
 * Keyboard: arrow keys pan, "P" toggles pan mode. Mouse: right-drag always pans.
 */
export function NavPad() {
  const panMode = useExplorerStore((s) => s.panMode)

  return (
    <div className="panel navpad" role="group" aria-label="Pan the view">
      <button
        type="button"
        className={`pan-toggle${panMode ? ' is-active' : ''}`}
        aria-pressed={panMode}
        title="Pan mode (P): drag to move the view instead of rotating it"
        onClick={() => explorerStore.set({ panMode: !panMode })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 2l3 3h-2v5h5V8l3 3-3 3v-2h-5v5h2l-3 3-3-3h2v-5H6v2l-3-3 3-3v2h5V5H9z"
            fill="currentColor"
          />
        </svg>
        Pan
      </button>
      <div className="dpad">
        <button type="button" className="up" aria-label="Pan up" title="Pan up (↑)" onClick={() => nudgePan(0, 1)}>
          ▲
        </button>
        <button type="button" className="left" aria-label="Pan left" title="Pan left (←)" onClick={() => nudgePan(-1, 0)}>
          ◀
        </button>
        <button
          type="button"
          className="center"
          aria-label="Reset view"
          title="Reset view"
          onClick={() => explorerStore.set({ selected: null, resetToken: explorerStore.get().resetToken + 1 })}
        >
          ⟲
        </button>
        <button type="button" className="right" aria-label="Pan right" title="Pan right (→)" onClick={() => nudgePan(1, 0)}>
          ▶
        </button>
        <button type="button" className="down" aria-label="Pan down" title="Pan down (↓)" onClick={() => nudgePan(0, -1)}>
          ▼
        </button>
      </div>
    </div>
  )
}
