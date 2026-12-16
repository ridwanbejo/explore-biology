import type { ExplorerConfig } from '../../engine/types'
import { LEANDER_2017, WIKI_EUGLENA, WIKI_EUGLENID } from '../../sources'
import { EUGLENA_CATEGORIES, EUGLENA_PART_LIST } from './data/parts'
import { EUGLENA_QUIZ } from './data/quiz'

export const euglenaConfig: ExplorerConfig = {
  id: 'euglena',
  title: 'Euglena',
  subtitle: 'A single-celled flagellate (euglenid)',
  categories: EUGLENA_CATEGORIES,
  quiz: EUGLENA_QUIZ,
  parts: EUGLENA_PART_LIST,
  overview: { position: [-0.7, 0.6, 18], target: [-0.7, 0.25, 0] },
  cutaway: { min: -1.2, max: 1.8, initial: 0.25 },
  exportName: 'euglena',
  about: {
    text: 'Layout follows the general euglenid body-plan diagram used on Wikipedia, so it includes structures (feeding apparatus, phagosome) that belong to euglenids that eat other cells. Structures are enlarged so they are visible.',
    sources: [WIKI_EUGLENA, WIKI_EUGLENID, LEANDER_2017],
  },
}
