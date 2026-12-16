import type { Vector3Tuple } from 'three'
import type { Source } from '../sources'
import type { QuizQuestion } from './quiz'

export type { Source } from '../sources'

/** One selectable structure in an explorer (an organelle, a flagellum…). */
export interface PartInfo {
  id: string
  name: string
  /** Key into ExplorerConfig.categories. */
  category: string
  /** Swatch colour for the UI (matches the 3D material). */
  color: string
  /** Only included when a listed source states it. */
  typicalSize?: string
  summary: string
  functions: string[]
  /** Optional highlighted caveat, e.g. "not present in this genus". */
  note?: string
  /** Sources for the summary, size, functions and note. */
  sources: Source[]
  funFact: string
  /** Source for the "Did you know?" fact. */
  funFactSource: Source
  /** Camera target when selected. */
  focus: Vector3Tuple
  /** Camera distance from the target when selected. */
  focusDistance: number
  /** Where the floating label sits (defaults to focus). */
  labelAt?: Vector3Tuple
}

/** Everything the shared explorer engine needs to present one model. */
export interface ExplorerConfig {
  id: string
  title: string
  /** Short line under the title (e.g. the organism's scientific name). */
  subtitle: string
  /** Ordered category key → label. */
  categories: Record<string, string>
  parts: PartInfo[]
  overview: { position: Vector3Tuple; target: Vector3Tuple }
  /** Z range of the cutaway slider; `max` also counts as "cutaway off". */
  cutaway: { min: number; max: number; initial: number }
  /** Base file name for GLB export of the whole model. */
  exportName: string
  /** Static question bank for the built-in quiz (10 random questions are drawn per round). */
  quiz?: QuizQuestion[]
  /** Shown at the bottom of the sidebar: where the model and its content come from. */
  about: { text: string; sources: Source[] }
}
