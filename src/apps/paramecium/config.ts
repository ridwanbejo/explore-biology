import type { ExplorerConfig } from '../../engine/types'
import { WIKI_P_CAUDATUM, WIKI_PARAMECIUM } from '../../sources'
import { PARAMECIUM_CATEGORIES, PARAMECIUM_PART_LIST } from './data/parts'
import { PARAMECIUM_QUIZ } from './data/quiz'

export const parameciumConfig: ExplorerConfig = {
  id: 'paramecium',
  title: 'Paramecium',
  subtitle: 'A single-celled ciliate (“slipper animalcule”)',
  categories: PARAMECIUM_CATEGORIES,
  quiz: PARAMECIUM_QUIZ,
  parts: PARAMECIUM_PART_LIST,
  overview: { position: [2.5, 0.4, 17], target: [0.2, 0, 0] },
  cutaway: { min: -1.2, max: 1.5, initial: 0.25 },
  exportName: 'paramecium',
  about: {
    text: 'Layout follows a labelled Paramecium anatomy diagram, modelled on Paramecium caudatum (170–330 µm long). Content follows Wikipedia’s Paramecium article, checked against the sources it cites and specialist literature. Organelles are enlarged so they are visible.',
    sources: [WIKI_PARAMECIUM, WIKI_P_CAUDATUM],
  },
}
