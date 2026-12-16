import type { PartInfo } from '../../../engine/types'
import {
  WIKI_CONE_CELL,
  WIKI_FOVEA,
  WIKI_IPRGC,
  WIKI_PHOTORECEPTOR,
  WIKI_RETINA,
  WIKI_RETINAL_PIGMENT_EPITHELIUM,
  WIKI_RHODOPSIN,
  WIKI_ROD_CELL,
  WIKI_VISUAL_PHOTOTRANSDUCTION,
} from '../../../sources'
import { FOCUS } from './layout'

export const PHOTORECEPTOR_CATEGORIES = {
  rod: 'Rod cell',
  cone: 'Cone cell',
  other: 'Other photoreceptors',
  mosaic: 'Where they sit in the retina',
} as const

export type PhotoreceptorCategory = keyof typeof PHOTORECEPTOR_CATEGORIES

export const PHOTORECEPTOR_PART_IDS = [
  'rodOuter',
  'rodDisks',
  'rodCilium',
  'rodInner',
  'rodSoma',
  'rodTerminal',
  'coneOuter',
  'coneDisks',
  'coneInner',
  'coneSoma',
  'coneTerminal',
  'iprgc',
  'retinalMosaic',
] as const

export type PhotoreceptorPartId = (typeof PHOTORECEPTOR_PART_IDS)[number]
export type PhotoreceptorPartInfo = PartInfo & { id: PhotoreceptorPartId; category: PhotoreceptorCategory }

type Content = Omit<PhotoreceptorPartInfo, 'focus' | 'focusDistance' | 'labelAt'>

/**
 * Facts are paraphrased from the listed sources. Sizes are quoted only where a source states them.
 * The model follows the reference retina figure: a row of rods and cones with bipolar and ganglion cells below, structures enlarged so they are readable.
 */
const CONTENT: Content[] = [
  {
    id: 'rodOuter',
    name: 'Rod outer segment',
    category: 'rod',
    color: '#9fca4d',
    summary:
      'The light-absorbing end of the rod, a modified cilium packed with stacked membrane disks. It sits closest to the retinal pigment epithelium and farthest from the incoming light.',
    functions: [
      'Holds the disks that contain rhodopsin, the pigment that absorbs photons',
      'Its membrane carries the ion channels that the phototransduction cascade opens and closes',
    ],
    note: 'Drawn as a plain cylinder; a real outer segment holds many hundreds of disks.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_ROD_CELL],
    funFact: 'Rods are so sensitive that a single absorbed photon can change the membrane potential and signal that light is present.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'rodDisks',
    name: 'Rod disks (rhodopsin)',
    category: 'rod',
    color: '#d3e79a',
    summary:
      'Flattened membrane sacs stacked inside the outer segment. In rods they are enclosed and not attached to the plasma membrane, and each is filled with rhodopsin: opsin protein bound to a retinal pigment.',
    functions: [
      'Rhodopsin absorbs a photon and changes the retinal cofactor from its cis form to its trans form',
      'That change activates transducin, the first amplification step of phototransduction',
    ],
    note: 'Only a few disks are drawn, and they are spaced far apart. New disks form at the cilium; old ones are shed at the far end.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_RHODOPSIN],
    funFact: 'Disks are shed and replaced daily: new ones grow at the cilium while the retinal pigment epithelium engulfs the oldest ones, a process that typically begins in the morning.',
    funFactSource: WIKI_RETINAL_PIGMENT_EPITHELIUM,
  },
  {
    id: 'rodCilium',
    name: 'Connecting cilium',
    category: 'rod',
    color: '#b3d46a',
    summary: 'The narrow stalk that joins the inner segment to the outer segment. The outer segment is a modified cilium that grows out from it.',
    functions: [
      'Connects the two segments so materials can pass between them',
      'Is where new photoreceptor disks are assembled',
    ],
    note: 'Shown as a thin bridge; the internal microtubules of the cilium are not modelled.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_ROD_CELL],
    funFact: 'Because the outer segment is a modified cilium, defects in cilia can damage photoreceptors and cause retinal disease.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'rodInner',
    name: 'Rod inner segment',
    category: 'rod',
    color: '#8fb83e',
    summary:
      'The segment between the cell body and the outer segment. It is packed with mitochondria and does the cell’s heavy metabolic work.',
    functions: [
      'Assembles the opsin that is shipped out to the outer segment',
      'Makes the ATP that powers the sodium–potassium pump, which resets the outer segment after light',
    ],
    note: 'The mitochondria inside are not drawn separately.',
    sources: [WIKI_PHOTORECEPTOR],
    funFact: 'In the dark the outer segment lets sodium ions in continuously, so the pump in the inner segment has to work constantly to push them back out.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'rodSoma',
    name: 'Rod cell body',
    category: 'rod',
    color: '#a3c853',
    summary: 'The part of the rod that holds the nucleus and the cell’s organelles. It sits between the inner segment and the fibre leading to the terminal.',
    functions: ['Contains the nucleus', 'Is where the cell’s proteins are made'],
    sources: [WIKI_PHOTORECEPTOR, WIKI_ROD_CELL],
    funFact: 'A human retina holds about 120 million rods, spread across the retina but absent from the fovea.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'rodTerminal',
    name: 'Rod synaptic terminal',
    category: 'rod',
    color: '#8fb83e',
    summary:
      'The spherule at the end of the rod nearest the incoming light. It releases the neurotransmitter glutamate onto bipolar cells.',
    functions: [
      'Releases glutamate continuously in the dark, when the cell is depolarised',
      'Releases less glutamate when light hyperpolarises the cell',
    ],
    note: 'The ribbon synapse inside the terminal is not modelled.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_ROD_CELL],
    funFact: 'Photoreceptors do the opposite of most sensory cells: light reduces their signalling instead of increasing it.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'coneOuter',
    name: 'Cone outer segment',
    category: 'cone',
    color: '#b3d3e0',
    summary:
      'The light-absorbing end of the cone. Unlike the rod’s, it tapers to a point, which is what gives the cone its name.',
    functions: [
      'Holds the membrane disks that contain photopsins, the cone pigments',
      'Three cone classes (S, M and L) absorb best at different wavelengths, and the visual system compares them to estimate colour',
    ],
    note: 'Drawn shorter and wider than a real cone outer segment.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_CONE_CELL],
    funFact: 'The S cone’s sensitivity peaks near 420 nm, so it responds most strongly to short-wavelength (blue) light.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'coneDisks',
    name: 'Cone disks (photopsins)',
    category: 'cone',
    color: '#7ea6b8',
    summary:
      'Membrane disks in the cone outer segment. Unlike rod disks they stay attached to the plasma membrane, so they are open to the space outside the cell. Their pigment is a photopsin: an opsin bound to retinal.',
    functions: [
      'Each cone class carries a different photopsin, so it prefers a different range of wavelengths',
      'Absorbing a photon triggers the same phototransduction cascade used in rods, but with faster kinetics',
    ],
    note: 'Disks are drawn as separate plates; in life their edges are continuous with the outer membrane.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_CONE_CELL],
    funFact: 'A single cone cannot see colour. Colour comes from comparing the responses of the three cone classes, because one receptor only reports how many photons it absorbed.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'coneInner',
    name: 'Cone inner segment',
    category: 'cone',
    color: '#a9cfdd',
    summary: 'The mitochondria-rich segment of the cone, between the cell body and the tapering outer segment.',
    functions: [
      'Supplies ATP for the ion pumps that restore the cell after light',
      'Builds the opsin destined for the outer segment',
    ],
    sources: [WIKI_PHOTORECEPTOR],
    funFact: 'Cones respond to light faster than rods, which is why they can follow rapid changes in a scene.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'coneSoma',
    name: 'Cone cell body',
    category: 'cone',
    color: '#b9d9e6',
    summary: 'The part of the cone that holds the nucleus. Cone cell bodies sit in the same outer nuclear layer as the rods.',
    functions: ['Contains the nucleus', 'Is where the cell’s proteins are made'],
    sources: [WIKI_PHOTORECEPTOR, WIKI_CONE_CELL],
    funFact: 'A human retina has only about 6 million cones, against roughly 120 million rods.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'coneTerminal',
    name: 'Cone pedicle',
    category: 'cone',
    color: '#9fc6d6',
    summary:
      'The broad, flattened synaptic ending of the cone. It is larger than the rod’s spherule and contacts several bipolar cells.',
    functions: [
      'Releases glutamate onto bipolar cells and horizontal cells',
      'Like the rod terminal, it releases more glutamate in the dark and less in the light',
    ],
    note: 'The multiple ribbon synapses of a real pedicle are not modelled.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_CONE_CELL],
    funFact: 'Glutamate can excite one bipolar cell and inhibit its neighbour, depending on which receptor that cell carries, so one signal splits into “on” and “off” pathways.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
  {
    id: 'iprgc',
    name: 'ipRGC (melanopsin cell)',
    category: 'other',
    color: '#a9c7dd',
    summary:
      'An intrinsically photosensitive retinal ganglion cell. A small fraction of ganglion cells make their own photopigment, melanopsin, so they respond to light even without input from rods and cones.',
    functions: [
      'Help set the circadian rhythm and drive the pupillary light reflex',
      'Do not contribute directly to forming an image',
    ],
    note: 'Drawn small and below the rods and cones. Real ipRGCs sit in the ganglion cell layer, on the opposite side of the retina from the outer segments.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_IPRGC],
    funFact: 'These cells were only confirmed in humans in 2007, in people who had lost both rods and cones but still kept a light-driven body clock and pupil response.',
    funFactSource: WIKI_IPRGC,
  },
  {
    id: 'retinalMosaic',
    name: 'Retinal mosaic',
    category: 'mosaic',
    color: '#9aa7b8',
    summary:
      'The pattern of rods and cones across the retina. The fovea, at the centre, holds only cones and gives the sharpest vision; elsewhere rods and cones are mixed, and the blind spot has no photoreceptors at all.',
    functions: [
      'Cones packed in the fovea provide high visual acuity',
      'Rods across the rest of the retina provide vision in dim light',
    ],
    note: 'The strip above the cells is a schematic of the mosaic, not to scale: the fovea is shown as a cone-only patch.',
    sources: [WIKI_PHOTORECEPTOR, WIKI_FOVEA, WIKI_RETINA],
    funFact: 'There are no S (blue) cones in the very centre of the fovea, and the ratio of L to M cones differs from person to person.',
    funFactSource: WIKI_PHOTORECEPTOR,
  },
]

export const PHOTORECEPTOR_PART_LIST: PhotoreceptorPartInfo[] = CONTENT.map((c) => {
  const f = FOCUS[c.id]
  return { ...c, focus: f.focus, focusDistance: f.distance, labelAt: f.label }
})
