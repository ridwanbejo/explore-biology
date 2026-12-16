import type { PartInfo } from '../../../engine/types'
import {
  GOLGI_HISTORY_1998,
  MEDLINEPLUS_MTDNA,
  NOR_GENES_DEV_2019,
  OPENSTAX_BIO_4_3,
  OPENSTAX_BIO_4_4,
  WIKI_AXON,
  WIKI_CELL_NUCLEUS,
  WIKI_DENDRITE,
  WIKI_NEURON,
} from '../../../sources'
import { FOCUS } from './layout'

export const NEURON_CATEGORIES = {
  input: 'Input: dendrites',
  soma: 'Cell body (soma)',
  organelles: 'Organelles',
  axon: 'Output: axon & myelin',
  synapse: 'Axon terminals',
} as const

export type NeuronCategory = keyof typeof NEURON_CATEGORIES

export const NEURON_PART_IDS = [
  'dendrite',
  'dendriticSpine',
  'soma',
  'nucleus',
  'nucleolus',
  'nissl',
  'mitochondrion',
  'golgi',
  'neurofilament',
  'axonHillock',
  'axon',
  'myelin',
  'nodeOfRanvier',
  'axonTerminal',
  'synapticVesicle',
] as const

export type NeuronPartId = (typeof NEURON_PART_IDS)[number]
export type NeuronPartInfo = PartInfo & { id: NeuronPartId; category: NeuronCategory }

type Content = Omit<NeuronPartInfo, 'focus' | 'focusDistance' | 'labelAt'>

/**
 * Colours are illustrative: a neuron is not stained in life. Facts come from the listed sources;
 * sizes are quoted only where a source gives them. The model is one simplified multipolar neuron,
 * with organelles enlarged and the axon drawn far shorter than a real one.
 */
const CONTENT: Content[] = [
  {
    id: 'dendrite',
    name: 'Dendrites',
    category: 'input',
    color: '#9fb3e3',
    typicalSize: 'Extend a few hundred µm from the soma',
    summary:
      'Branched extensions of the nerve cell that carry electrochemical signals from other neurons to the cell body. They branch profusely, forming a fractal-like “dendritic tree”.',
    functions: [
      'Receive synaptic inputs from the axons of upstream neurons at points across the tree',
      'Give an enlarged surface area for receiving signals',
      'A signal that arrives weakens as it spreads along the dendrite; an action potential needs many excitatory synapses to be active at once',
    ],
    note: 'Drawn as a simple branching tree. Real dendritic trees are far more elaborate (a Purkinje cell can have over 1,000 branches).',
    sources: [WIKI_NEURON, WIKI_DENDRITE],
    funFact: 'Dendrites can branch so extensively that a single neuron receives as many as 100,000 inputs.',
    funFactSource: WIKI_DENDRITE,
  },
  {
    id: 'dendriticSpine',
    name: 'Dendritic spines',
    category: 'input',
    color: '#f0a4c4',
    summary: 'Tiny protrusions from the dendrite with a high density of neurotransmitter receptors. Most of the input to a neuron arrives through them.',
    functions: [
      'Excitatory synapses end on spines',
      'Most inhibitory synapses contact the dendritic shaft instead',
    ],
    note: 'Spines are enlarged and evenly shaped here; real spines are tiny and vary in shape.',
    sources: [WIKI_NEURON, WIKI_DENDRITE],
    funFact: 'A large pyramidal cell can receive signals from about 30,000 presynaptic neurons.',
    funFactSource: WIKI_DENDRITE,
  },
  {
    id: 'soma',
    name: 'Cell body (soma)',
    category: 'soma',
    color: '#b8c4e8',
    typicalSize: '4–100 µm across, usually about 10–25 µm',
    summary:
      'The cell body, which holds the nucleus and most of the organelles. It is often not much larger than the nucleus it contains. The dendrites and the axon both leave from it.',
    functions: ['Contains the nucleus', 'Is where dendrite inputs are brought together before the axon carries the output away'],
    note: 'Slice the cutaway to see inside.',
    sources: [WIKI_NEURON],
    funFact: 'The human brain has about 86 billion neurons, each with on average about 7,000 synaptic connections.',
    funFactSource: WIKI_NEURON,
  },
  {
    id: 'nucleus',
    name: 'Nucleus',
    category: 'soma',
    color: '#8f7bb5',
    typicalSize: '3–18 µm across',
    summary: 'The membrane-bound organelle that holds the cell’s DNA, enclosed by a double-membrane nuclear envelope.',
    functions: ['Stores the cell’s DNA', 'The envelope has nuclear pores that control what passes between nucleus and cytoplasm'],
    sources: [WIKI_NEURON, WIKI_CELL_NUCLEUS],
    funFact: 'Fully differentiated neurons are permanently postmitotic: they cannot divide.',
    funFactSource: WIKI_NEURON,
  },
  {
    id: 'nucleolus',
    name: 'Nucleolus',
    category: 'soma',
    color: '#4a2d6c',
    summary: 'A darkly staining, dense region inside the nucleus.',
    functions: ['Assembles ribosomal RNA (rRNA) with proteins into ribosome subunits', 'Sends the finished subunits out to the cytoplasm through the nuclear pores'],
    sources: [OPENSTAX_BIO_4_3],
    funFact: 'In humans, the genes that build the nucleolus (ribosomal DNA) sit on the short arms of five chromosomes: 13, 14, 15, 21 and 22.',
    funFactSource: NOR_GENES_DEV_2019,
  },
  {
    id: 'nissl',
    name: 'Nissl bodies',
    category: 'organelles',
    color: '#4f63a8',
    summary: 'Microscopic clumps of rough endoplasmic reticulum and ribosomal RNA, found in the cell body.',
    functions: ['Are involved in protein synthesis'],
    note: 'The blue-violet colour mimics how they look when stained; the size and number of clumps are illustrative.',
    sources: [WIKI_NEURON],
    funFact: 'Nissl bodies become visible when cell bodies are stained with a basophilic dye.',
    funFactSource: WIKI_NEURON,
  },
  {
    id: 'mitochondrion',
    name: 'Mitochondria',
    category: 'organelles',
    color: '#ef8b3a',
    summary: 'Oval organelles with a double membrane. The inner membrane folds into cristae, and the space it encloses is called the matrix.',
    functions: [
      'Produce ATP, the cell’s main energy currency, through cellular respiration',
      'Are more numerous in cells that use a lot of energy: a neuron can have over a thousand',
      'In the axon terminal, calcium uptake into mitochondria activates energy metabolism to make ATP, which supports continuous neurotransmission',
    ],
    note: 'Drawn as plain capsules and enlarged; the cristae are not modelled.',
    sources: [OPENSTAX_BIO_4_3, WIKI_NEURON],
    funFact: 'Human mitochondria carry their own small genome, about 16,500 base pairs long, with 37 genes that are all essential for normal mitochondrial function.',
    funFactSource: MEDLINEPLUS_MTDNA,
  },
  {
    id: 'golgi',
    name: 'Golgi apparatus',
    category: 'organelles',
    color: '#e6c34a',
    summary: 'A stack of flattened membrane sacs. The cis face (closer to the ER) receives material; the trans face ships it out.',
    functions: ['Modifies proteins and lipids, for example by adding sugar chains', 'Sorts and packages its products into vesicles'],
    sources: [OPENSTAX_BIO_4_4],
    funFact: 'Camillo Golgi reported this organelle in 1898. For decades many scientists thought it was an artefact of his staining method, until electron microscopy confirmed it in the 1950s.',
    funFactSource: GOLGI_HISTORY_1998,
  },
  {
    id: 'neurofilament',
    name: 'Neurofilaments & microtubules',
    category: 'organelles',
    color: '#ffffff',
    summary:
      'The cytoskeleton of the neuron. Neurofilaments are type IV intermediate filaments. Together with microtubules (neurotubules) they form the framework that supports the cell and carries transport along the axon.',
    functions: [
      'Neurofilaments and neurotubules assemble into neurofibrils that support the cell body',
      'In the axon, microtubules form overlapping sections that all point toward the terminals',
    ],
    note: 'Only a few filaments are drawn, as thin white lines running down the axon; a real axon holds very many.',
    sources: [WIKI_NEURON, WIKI_AXON],
    funFact: 'Class III β-tubulin, a microtubule building block, is found almost exclusively in neurons.',
    funFactSource: WIKI_NEURON,
  },
  {
    id: 'axonHillock',
    name: 'Axon hillock',
    category: 'axon',
    color: '#b9a3e0',
    summary: 'The swelling where the axon leaves the cell body. It is followed by the axon initial segment.',
    functions: [
      'Has the greatest density of voltage-dependent sodium channels in the neuron',
      'Is the main zone where action potentials (spikes) are initiated; the action potential itself is generated at the initial segment',
    ],
    sources: [WIKI_NEURON, WIKI_AXON],
    funFact: 'The axon initial segment, where the action potential is generated, is only about 20–60 µm long.',
    funFactSource: WIKI_AXON,
  },
  {
    id: 'axon',
    name: 'Axon',
    category: 'axon',
    color: '#d9c88a',
    typicalSize: 'Most are about 1 µm across; length from about 1 mm to over 1 m',
    summary: 'The long, thin extension that carries the neuron’s output away from the cell body, ending in the axon terminals.',
    functions: ['Carries action potentials toward the terminals', 'Anterograde transport carries mitochondria from the cell body down the axon to the terminal'],
    note: 'Drawn far shorter than a real axon would be at this cell-body size.',
    sources: [WIKI_NEURON, WIKI_AXON],
    funFact: 'Giraffe neck axons are several metres long.',
    funFactSource: WIKI_NEURON,
  },
  {
    id: 'myelin',
    name: 'Myelin sheath',
    category: 'axon',
    color: '#f6efe0',
    summary: 'An insulating layer wrapped around the axon in segments. It is made by oligodendrocytes in the central nervous system and by Schwann cells in the peripheral nervous system.',
    functions: [
      'Lets action potentials travel faster than in an unmyelinated axon of the same diameter, using less energy',
      'A Schwann cell myelinates one axon; an oligodendrocyte can myelinate up to 50',
    ],
    note: 'The sheath is shown as simple capsules; real myelin is many wrapped layers of membrane.',
    sources: [WIKI_NEURON, WIKI_AXON],
    funFact: 'A single oligodendrocyte can myelinate up to 50 axons in the central nervous system.',
    funFactSource: WIKI_AXON,
  },
  {
    id: 'nodeOfRanvier',
    name: 'Nodes of Ranvier',
    category: 'axon',
    color: '#e05a6e',
    summary: 'The unsheathed gaps between segments of the myelin sheath. They hold a high density of voltage-gated ion channels.',
    functions: ['Contain a high density of voltage-gated ion channels', 'Let the impulse jump from node to node (saltatory conduction)'],
    note: 'The red tint is only there to make the nodes easy to see.',
    sources: [WIKI_NEURON, WIKI_AXON],
    funFact: 'Jumping from node to node is much faster than conduction along an unmyelinated axon.',
    funFactSource: WIKI_AXON,
  },
  {
    id: 'axonTerminal',
    name: 'Axon terminals',
    category: 'synapse',
    color: '#c58bd6',
    summary: 'The far end of the axon, where it splits into terminal branches (telodendria) that end in swellings called synaptic boutons. The boutons release neurotransmitters.',
    functions: ['Pass the signal on to the next cell across a synapse', 'Hold synaptic vesicles that store neurotransmitter for release'],
    sources: [WIKI_NEURON, WIKI_AXON],
    funFact: 'Some neurons also have en passant boutons: release sites spaced along the length of the axon, not just at its end.',
    funFactSource: WIKI_NEURON,
  },
  {
    id: 'synapticVesicle',
    name: 'Synaptic vesicles',
    category: 'synapse',
    color: '#52d0c4',
    summary: 'Small membrane sacs filled with neurotransmitter, stored in the axon terminal.',
    functions: [
      'When calcium enters the terminal, vesicles fuse with the membrane and release their contents into the synaptic cleft',
      'Glutamate (generally excitatory) and GABA (inhibitory) are the most common neurotransmitters in the brain',
    ],
    note: 'Vesicles are enlarged and few in number here.',
    sources: [WIKI_NEURON, WIKI_AXON],
    funFact: 'Glutamate and GABA together make up over 90% of brain neurotransmitters.',
    funFactSource: WIKI_NEURON,
  },
]

export const NEURON_PART_LIST: NeuronPartInfo[] = CONTENT.map((c) => {
  const f = FOCUS[c.id]
  return { ...c, focus: f.focus, focusDistance: f.distance, labelAt: f.label }
})
