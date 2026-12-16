import type { ExplorerConfig } from '../../engine/types'
import { OPENSTAX_AP_3_2 } from '../../sources'
import { CATEGORY_LABELS, ORGANELLE_LIST } from './data/organelles'
import { HUMAN_CELL_QUIZ } from './data/quiz'

export const humanCellConfig: ExplorerConfig = {
  id: 'human-cell',
  title: 'The Human Cell',
  subtitle: 'A generalised animal (human) cell',
  categories: CATEGORY_LABELS,
  quiz: HUMAN_CELL_QUIZ,
  parts: ORGANELLE_LIST,
  overview: { position: [0, 1.2, 15], target: [0, 0, 0] },
  cutaway: { min: -1.5, max: 2.6, initial: 0.35 },
  exportName: 'human-cell',
  about: {
    text: 'Layout follows the “Prototypical Human Cell” figure in OpenStax Anatomy and Physiology 2e (Fig. 3.13). Organelles are enlarged so they are visible.',
    sources: [OPENSTAX_AP_3_2],
  },
}
