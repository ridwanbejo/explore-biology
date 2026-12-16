import type { Source } from '../types'

export function SourceLink({ source }: { source: Source }) {
  return (
    <a href={source.url} target="_blank" rel="noopener noreferrer">
      {source.label}
    </a>
  )
}
