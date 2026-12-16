/**
 * Module-level cache for procedural data (geometries, instance matrices).
 *
 * Geometry generation is the expensive part of these assets (noise, tube sweeps, merges),
 * so each asset builds once per app lifetime and is shared by every component instance.
 * Cached geometries are intentionally never disposed: they are small and live as long as the app.
 */
const store = new Map<string, unknown>()

export function cached<T>(key: string, build: () => T): T {
  if (!store.has(key)) store.set(key, build())
  return store.get(key) as T
}
