import type { ExplorerConfig } from '../../engine/types'
import { OPENSTAX_BIO_4_3, WIKI_PLANT_CELL } from '../../sources'
import { PLANT_CELL_CATEGORIES, PLANT_CELL_PART_LIST } from './data/parts'
import { PLANT_CELL_QUIZ } from './data/quiz'

export const plantCellConfig: ExplorerConfig = {
  id: 'plant-cell',
  title: 'The Plant Cell',
  subtitle: 'A generalised plant (parenchyma) cell',
  categories: PLANT_CELL_CATEGORIES,
  quiz: PLANT_CELL_QUIZ,
  parts: PLANT_CELL_PART_LIST,
  overview: { position: [3.5, 2.5, 20.5], target: [0, 0.3, 0] },
  cutaway: { min: -3.5, max: 4.7, initial: 0.4 },
  exportName: 'plant-cell',
  about: {
    text: 'Layout follows a labelled plant-cell diagram: a generalised cell with the wall, membrane, vacuole, chloroplasts and the usual organelles, cut open so the inside is visible. Structure sizes are enlarged so they can be seen, and numbers of organelles are illustrative. Content follows Wikipedia’s Plant cell article, checked against the sources listed on each part.',
    sources: [WIKI_PLANT_CELL, OPENSTAX_BIO_4_3],
  },
}
