import { useSyncExternalStore } from 'react'

/**
 * Minimal hash router: "#/" is the gallery, "#/apps/<id>" opens a sub-app.
 * Hash routes need no server configuration, so the built site works on any static host.
 */
function getRoute(): string {
  return window.location.hash.replace(/^#/, '') || '/'
}

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

export function useHashRoute(): string {
  return useSyncExternalStore(subscribe, getRoute)
}

export const appHref = (id: string) => `#/apps/${id}`
