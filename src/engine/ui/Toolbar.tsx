import { useState } from 'react'
import { exportGLB } from '../exportGLB'
import { explorerStore, useExplorerStore } from '../store'
import type { ExplorerConfig } from '../types'

export function Toolbar({ config }: { config: ExplorerConfig }) {
  const cutaway = useExplorerStore((s) => s.cutaway)
  const cutDepth = useExplorerStore((s) => s.cutDepth)
  const labels = useExplorerStore((s) => s.labels)
  const isolate = useExplorerStore((s) => s.isolate)
  const autoRotate = useExplorerStore((s) => s.autoRotate)
  const selected = useExplorerStore((s) => s.selected)
  const [status, setStatus] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const part = selected ? config.parts.find((p) => p.id === selected) ?? null : null

  const onExport = async () => {
    setBusy(true)
    setStatus(null)
    try {
      setStatus(`Saved ${await exportGLB(part, config.exportName)}`)
    } catch (e) {
      setStatus(`Export failed: ${(e as Error).message}`)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="panel toolbar">
      <label className="toggle">
        <input type="checkbox" checked={cutaway} onChange={(e) => explorerStore.set({ cutaway: e.target.checked })} />
        Cutaway
      </label>
      <input
        className="slider"
        type="range"
        aria-label="Cutaway depth"
        min={config.cutaway.min}
        max={config.cutaway.max}
        step={0.05}
        value={cutDepth}
        disabled={!cutaway}
        onChange={(e) => explorerStore.set({ cutDepth: Number(e.target.value) })}
      />
      <span className="divider" />
      <label className="toggle">
        <input type="checkbox" checked={labels} onChange={(e) => explorerStore.set({ labels: e.target.checked })} />
        Labels
      </label>
      <label className="toggle" title="Fade everything except the selected structure">
        <input type="checkbox" checked={isolate} onChange={(e) => explorerStore.set({ isolate: e.target.checked })} />
        Isolate
      </label>
      <label className="toggle">
        <input
          type="checkbox"
          checked={autoRotate}
          onChange={(e) => explorerStore.set({ autoRotate: e.target.checked })}
        />
        Spin
      </label>
      <span className="divider" />
      <button
        type="button"
        onClick={() => explorerStore.set({ selected: null, resetToken: explorerStore.get().resetToken + 1 })}
      >
        Reset view
      </button>
      {config.quiz && config.quiz.length > 0 && (
        <button type="button" className="quiz-launch" onClick={() => explorerStore.set({ quizOpen: true })}>
          Quiz
        </button>
      )}
      <button type="button" onClick={onExport} disabled={busy}>
        {busy ? 'Exporting…' : `Export ${part ? part.name : 'model'} (.glb)`}
      </button>
      {status && <span className="status">{status}</span>}
    </div>
  )
}
