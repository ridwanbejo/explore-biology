import type { ExplorerConfig } from '../../engine/types'
import { CAROLINA_AMOEBA, WIKI_AMOEBA, WIKI_AMOEBA_GENUS } from '../../sources'
import { AMOEBA_CATEGORIES, AMOEBA_PART_LIST } from './data/parts'
import { AMOEBA_QUIZ } from './data/quiz'

export const amoebaConfig: ExplorerConfig = {
  id: 'amoeba',
  title: 'Amoeba',
  subtitle: 'A shape-shifting single-celled protist',
  categories: AMOEBA_CATEGORIES,
  quiz: AMOEBA_QUIZ,
  parts: AMOEBA_PART_LIST,
  overview: { position: [2.2, 1.5, 19.5], target: [0.2, 0, 0] },
  cutaway: { min: -1.3, max: 1.4, initial: 0.3 },
  exportName: 'amoeba',
  about: {
    text: 'Layout follows a labelled amoeba diagram and shows one frozen pose of a generalised Amoeba: real cells reshape constantly (Amoeba proteus, the type species, is 220–760 µm long). Content follows Wikipedia’s Amoeba (genus) article, checked against other Wikipedia pages and a lab guide. Amoebae are nearly colourless, so the cell is drawn in neutral greys and the few tints are only for contrast.',
    sources: [WIKI_AMOEBA_GENUS, WIKI_AMOEBA, CAROLINA_AMOEBA],
  },
}
