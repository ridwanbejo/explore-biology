import type { ExplorerConfig } from '../../engine/types'
import { WIKI_AXON, WIKI_DENDRITE, WIKI_NEURON } from '../../sources'
import { NEURON_CATEGORIES, NEURON_PART_LIST } from './data/organelles'
import { NEURON_QUIZ } from './data/quiz'

export const neuronConfig: ExplorerConfig = {
  id: 'neuron',
  title: 'Neuron (Nerve Cell)',
  subtitle: 'The basic functional unit of the nervous system',
  categories: NEURON_CATEGORIES,
  quiz: NEURON_QUIZ,
  parts: NEURON_PART_LIST,
  overview: { position: [5, 3, 27], target: [5, 0.5, 0] },
  cutaway: { min: -1.5, max: 2.6, initial: 0.35 },
  exportName: 'neuron',
  about: {
    text: 'A simplified multipolar neuron: dendrites on the left, the cell body in the middle and a myelinated axon on the right. Organelles are enlarged and the axon is drawn far shorter than a real one, so everything fits on screen. Colours are illustrative. Content follows Wikipedia’s Neuron, Axon and Dendrite articles, plus the textbook sources listed on each part.',
    sources: [WIKI_NEURON, WIKI_AXON, WIKI_DENDRITE],
  },
}
