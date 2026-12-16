import { explorerStore, useExplorerStore } from '../store'
import type { ExplorerConfig } from '../types'
import { SourceLink } from './SourceLink'

/** Legend grouped by category. Hovering an entry highlights it in 3D; clicking selects it. */
export function Sidebar({ config }: { config: ExplorerConfig }) {
  const selected = useExplorerStore((s) => s.selected)
  const hovered = useExplorerStore((s) => s.hovered)

  return (
    <aside className="panel sidebar">
      <header>
        <a className="back-link" href="#/">
          ← All explorers
        </a>
        <p className="eyebrow">Learn Cellular Biology with interactive 3D media</p>
        <h1>{config.title}</h1>
        <p className="subtitle">{config.subtitle}</p>
        <p className="hint">Drag to orbit · right-drag or Pan to move · scroll to zoom · click a structure</p>
      </header>
      <nav>
        {Object.entries(config.categories).map(([key, label]) => {
          const parts = config.parts.filter((p) => p.category === key)
          if (parts.length === 0) return null
          return (
            <section key={key}>
              <h2>{label}</h2>
              <ul>
                {parts.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      className={`legend-item${selected === p.id ? ' is-selected' : ''}${hovered === p.id ? ' is-hovered' : ''}`}
                      onClick={() => explorerStore.set({ selected: selected === p.id ? null : p.id })}
                      onPointerEnter={() => explorerStore.set({ hovered: p.id })}
                      onPointerLeave={() => explorerStore.get().hovered === p.id && explorerStore.set({ hovered: null })}
                    >
                      <span className="swatch" style={{ background: p.color }} />
                      {p.name}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </nav>
      <footer className="about">
        <p>{config.about.text}</p>
        <ul>
          {config.about.sources.map((s) => (
            <li key={s.url}>
              <SourceLink source={s} />
            </li>
          ))}
        </ul>
      </footer>
    </aside>
  )
}
