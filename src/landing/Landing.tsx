import { useEffect, useMemo, useState } from 'react'
import { ALL_TOPICS, CATALOG, type Group, GROUPS, type SubApp } from '../catalog'
import { appHref } from '../router'

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

interface Match {
  app: SubApp
  /** Part names that matched the query (shown on the card). */
  matchedParts: string[]
}

function search(query: string, group: Group | 'All', topics: string[]): Match[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  return CATALOG.flatMap((app) => {
    if (group !== 'All' && app.group !== group) return []
    if (topics.length > 0 && !topics.every((t) => app.topics.includes(t))) return []
    if (terms.length === 0) return [{ app, matchedParts: [] }]

    const haystack = normalize([app.title, app.organism, app.summary, app.group, ...app.topics, ...app.partNames].join(' '))
    if (!terms.every((t) => haystack.includes(t))) return []
    const matchedParts = app.partNames.filter((name) => terms.some((t) => normalize(name).includes(t)))
    return [{ app, matchedParts }]
  })
}

export function Landing() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<Group | 'All'>('All')
  const [topics, setTopics] = useState<string[]>([])

  useEffect(() => {
    document.title = 'Learn Cellular Biology with interactive 3D media'
  }, [])

  const results = useMemo(() => search(query, group, topics), [query, group, topics])
  const filtersActive = query !== '' || group !== 'All' || topics.length > 0
  const toggleTopic = (t: string) => setTopics((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]))
  const clear = () => {
    setQuery('')
    setGroup('All')
    setTopics([])
  }

  return (
    <div className="landing">
      <header className="landing-header">
        <p className="eyebrow">Learn Cellular Biology with interactive 3D media</p>
        <h1>The Cell Explorer</h1>
        <p className="lead">
          Pick an explorer to fly through a cell in 3D. Every structure comes with an explanation, a “Did you know?”
          fact, and links to its sources.
        </p>
      </header>

      <section className="filters" aria-label="Search and filters">
        <div className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Search explorers or structures, e.g. “mitochondria”, “flagellum”"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search explorers"
          />
        </div>

        <div className="chip-row" role="group" aria-label="Filter by group">
          <span className="chip-label">Group</span>
          {(['All', ...GROUPS] as const).map((g) => (
            <button
              key={g}
              type="button"
              className={`chip${group === g ? ' is-active' : ''}`}
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="chip-row" role="group" aria-label="Filter by topic">
          <span className="chip-label">Topics</span>
          {ALL_TOPICS.map((t) => (
            <button
              key={t}
              type="button"
              className={`chip${topics.includes(t) ? ' is-active' : ''}`}
              aria-pressed={topics.includes(t)}
              onClick={() => toggleTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <p className="result-count" aria-live="polite">
          {results.length} {results.length === 1 ? 'explorer' : 'explorers'}
          {filtersActive && (
            <button type="button" className="link-button" onClick={clear}>
              Clear filters
            </button>
          )}
        </p>
      </section>

      {results.length === 0 ? (
        <div className="empty">
          <p>No explorers match your search.</p>
          <button type="button" className="chip is-active" onClick={clear}>
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="grid">
          {results.map(({ app, matchedParts }) => (
            <li key={app.id}>
              <a className="card" href={appHref(app.id)}>
                <div className="card-thumb">
                  <app.Thumbnail />
                </div>
                <div className="card-body">
                  <p className="card-group">{app.group}</p>
                  <h2>{app.title}</h2>
                  <p className={`card-organism${app.italicOrganism ? ' is-italic' : ''}`}>{app.organism}</p>
                  <p className="card-summary">{app.summary}</p>
                  {matchedParts.length > 0 && (
                    <p className="card-matches">
                      Includes: {matchedParts.slice(0, 4).join(', ')}
                      {matchedParts.length > 4 ? '…' : ''}
                    </p>
                  )}
                  <ul className="card-topics">
                    {app.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <p className="card-footer">
                    <span>{app.partNames.length} structures</span>
                    <span className="card-cta">Explore →</span>
                  </p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
