import { explorerStore, useExplorerStore } from '../store'
import type { ExplorerConfig } from '../types'
import { SourceLink } from './SourceLink'

export function InfoPanel({ config }: { config: ExplorerConfig }) {
  const selected = useExplorerStore((s) => s.selected)
  const info = selected ? config.parts.find((p) => p.id === selected) : undefined
  if (!info) return null

  return (
    <article className="panel info" aria-live="polite">
      <button type="button" className="close" aria-label="Close" onClick={() => explorerStore.set({ selected: null })}>
        ×
      </button>
      <p className="eyebrow">
        <span className="swatch" style={{ background: info.color }} />
        {config.categories[info.category]}
      </p>
      <h2>{info.name}</h2>
      {info.typicalSize && <p className="size">Size: {info.typicalSize}</p>}
      <p>{info.summary}</p>

      {info.note && (
        <p className="note">
          <strong>Note:</strong> {info.note}
        </p>
      )}

      <h3>What it does</h3>
      <ul>
        {info.functions.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>

      <div className="fact">
        <strong>Did you know?</strong> {info.funFact}
        <p className="fact-source">
          Source: <SourceLink source={info.funFactSource} />
        </p>
      </div>

      <h3>Sources</h3>
      <ol className="sources">
        {info.sources.map((s) => (
          <li key={s.url}>
            <SourceLink source={s} />
          </li>
        ))}
      </ol>
      <p className="disclaimer">
        Summarised in our own words for learning. The 3D model enlarges structures so they are visible; see the
        sources for exact details.
      </p>
    </article>
  )
}
