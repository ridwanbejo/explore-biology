import { type ComponentType, lazy, type LazyExoticComponent, Suspense } from 'react'
import { CATALOG } from './catalog'
import { Landing } from './landing/Landing'
import { useHashRoute } from './router'

const LAZY_APPS: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  CATALOG.map((app) => [app.id, lazy(app.load)]),
)

function Loading({ title }: { title: string }) {
  return (
    <div className="loading">
      <div className="spinner" aria-hidden="true" />
      <p>Loading {title}…</p>
    </div>
  )
}

function NotFound() {
  return (
    <div className="loading">
      <p>That explorer doesn’t exist.</p>
      <a className="back-link" href="#/">
        ← Back to all explorers
      </a>
    </div>
  )
}

export default function App() {
  const route = useHashRoute()
  const match = route.match(/^\/apps\/([\w-]+)/)

  if (match) {
    const app = CATALOG.find((a) => a.id === match[1])
    if (!app) return <NotFound />
    const SubApp = LAZY_APPS[app.id]
    return (
      <Suspense fallback={<Loading title={app.title} />}>
        <SubApp key={app.id} />
      </Suspense>
    )
  }

  return <Landing />
}
