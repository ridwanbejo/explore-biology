import type { ExplorerConfig } from '../../engine/types'
import { WIKI_CONE_CELL, WIKI_PHOTORECEPTOR, WIKI_ROD_CELL } from '../../sources'
import { PHOTORECEPTOR_CATEGORIES, PHOTORECEPTOR_PART_LIST } from './data/parts'
import { PHOTORECEPTOR_QUIZ } from './data/quiz'

export const photoreceptorConfig: ExplorerConfig = {
  id: 'photoreceptor',
  title: 'Photoreceptor Cell (Retina)',
  subtitle: 'Rods and cones, the light-sensing cells of the retina',
  categories: PHOTORECEPTOR_CATEGORIES,
  quiz: PHOTORECEPTOR_QUIZ,
  parts: PHOTORECEPTOR_PART_LIST,
  overview: { position: [-3.5, -1.5, 40], target: [-3.5, -1.5, 0] },
  cutaway: { min: -2, max: 3, initial: 3 },
  exportName: 'photoreceptor',
  about: {
    text: 'A strip of retina drawn after the textbook cross-section: light enters from the bottom and passes the ganglion and bipolar cells before it reaches the rods and cones, whose outer segments point up into the pigment epithelium. Proportions are enlarged and only some of the disks are drawn. The melanopsin ganglion cell and a schematic patch of the mosaic are included too. Content follows Wikipedia’s Photoreceptor cell article and the sources listed on each part.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_ROD_CELL, WIKI_CONE_CELL],
  },
}
