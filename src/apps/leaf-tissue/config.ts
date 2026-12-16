import type { ExplorerConfig } from '../../engine/types'
import { OPENSTAX_BIO_30_4, WIKI_EPIDERMIS_BOTANY, WIKI_LEAF } from '../../sources'
import { LEAF_TISSUE_CATEGORIES, LEAF_TISSUE_PART_LIST } from './data/parts'
import { LEAF_TISSUE_QUIZ } from './data/quiz'

export const leafTissueConfig: ExplorerConfig = {
  id: 'leaf-tissue',
  title: 'Leaf Tissue',
  subtitle: 'A block of leaf, cut through its thickness',
  categories: LEAF_TISSUE_CATEGORIES,
  quiz: LEAF_TISSUE_QUIZ,
  parts: LEAF_TISSUE_PART_LIST,
  overview: { position: [4.5, 3.4, 19], target: [-0.3, 0.6, -1] },
  cutaway: { min: -4.5, max: 0.8, initial: 0 },
  exportName: 'leaf-tissue',
  about: {
    text: 'Layout follows a labelled leaf-tissue diagram. The front row of cells sits on the cutting plane, so it is cut through its middle, as in the diagram; move the cutaway slider to look into the rows behind. Cells and the cuticle are simplified and enlarged, and veins are not shown, as in the diagram. Content follows Wikipedia’s Epidermis (botany) article, checked against the sources listed on each part.',
    sources: [WIKI_EPIDERMIS_BOTANY, WIKI_LEAF, OPENSTAX_BIO_30_4],
  },
}
