import type { ComponentType } from 'react'
import { AMOEBA_PART_LIST } from './apps/amoeba/data/parts'
import { EUGLENA_PART_LIST } from './apps/euglena/data/parts'
import { ORGANELLE_LIST } from './apps/human-cell/data/organelles'
import { LEAF_TISSUE_PART_LIST } from './apps/leaf-tissue/data/parts'
import { NEURON_PART_LIST } from './apps/neuron/data/organelles'
import { PHOTORECEPTOR_PART_LIST } from './apps/photoreceptor/data/parts'
import { PARAMECIUM_PART_LIST } from './apps/paramecium/data/parts'
import { PLANT_CELL_PART_LIST } from './apps/plant-cell/data/parts'
import {
  AmoebaThumbnail,
  EuglenaThumbnail,
  HumanCellThumbnail,
  LeafTissueThumbnail,
  NeuronThumbnail,
  PhotoreceptorThumbnail,
  ParameciumThumbnail,
  PlantCellThumbnail,
} from './landing/thumbnails'

export const GROUPS = ['Animal cells', 'Plant cells & tissues', 'Protists'] as const
export type Group = (typeof GROUPS)[number]

export interface SubApp {
  id: string
  title: string
  /** Organism or cell type, shown in italics where it is a scientific name. */
  organism: string
  italicOrganism: boolean
  summary: string
  group: Group
  topics: string[]
  /** Names of the explorable parts: searchable from the gallery. */
  partNames: string[]
  Thumbnail: ComponentType
  /** Lazy import: each sub-app's 3D code is only downloaded when it is opened. */
  load: () => Promise<{ default: ComponentType }>
}

/**
 * Registry of sub-applications shown in the gallery.
 * To add one: create src/apps/<id>/index.tsx (default-exporting an <Explorer>), then add an entry here.
 */
export const CATALOG: SubApp[] = [
  {
    id: 'human-cell',
    title: 'The Human Cell',
    organism: 'Generalised human (animal) cell',
    italicOrganism: false,
    summary:
      'Explore 19 structures of a typical human cell, from the nucleus and mitochondria to the cytoskeleton, with a cutaway view and sourced explanations.',
    group: 'Animal cells',
    topics: ['Organelles', 'Cytoskeleton', 'Energy', 'Cell membrane'],
    partNames: ORGANELLE_LIST.map((p) => p.name),
    Thumbnail: HumanCellThumbnail,
    load: () => import('./apps/human-cell'),
  },
  {
    id: 'plant-cell',
    title: 'The Plant Cell',
    organism: 'Generalised plant (parenchyma) cell',
    italicOrganism: false,
    summary:
      'A boxy, walled cell cut open to show 22 structures: the cell wall and plasmodesmata, the huge central vacuole, chloroplasts with their stacked thylakoids and starch grains, and the nucleus wrapped in rough ER.',
    group: 'Plant cells & tissues',
    topics: ['Organelles', 'Photosynthesis', 'Cell membrane', 'Energy', 'Cytoskeleton', 'Water balance'],
    partNames: PLANT_CELL_PART_LIST.map((p) => p.name),
    Thumbnail: PlantCellThumbnail,
    load: () => import('./apps/plant-cell'),
  },
  {
    id: 'leaf-tissue',
    title: 'Leaf Tissue',
    organism: 'Leaf cross-section (dicot-style, with palisade and spongy mesophyll)',
    italicOrganism: false,
    summary:
      'A block of leaf cut through its thickness. Explore 13 structures: the waxy cuticle, upper and lower epidermis, tall palisade cells, loosely packed spongy cells, and a stoma with its two guard cells.',
    group: 'Plant cells & tissues',
    topics: ['Tissues', 'Photosynthesis', 'Gas exchange', 'Water balance', 'Organelles'],
    partNames: LEAF_TISSUE_PART_LIST.map((p) => p.name),
    Thumbnail: LeafTissueThumbnail,
    load: () => import('./apps/leaf-tissue'),
  },
  {
    id: 'euglena',
    title: 'Euglena',
    organism: 'Euglena (euglenid flagellate)',
    italicOrganism: true,
    summary:
      'A single-celled flagellate that can photosynthesise. Explore 24 structures, including its light-sensing eyespot, flexible striped pellicle, three-membrane chloroplasts and hairy flagellum.',
    group: 'Protists',
    topics: ['Organelles', 'Photosynthesis', 'Movement', 'Energy', 'Microbiology'],
    partNames: EUGLENA_PART_LIST.map((p) => p.name),
    Thumbnail: EuglenaThumbnail,
    load: () => import('./apps/euglena'),
  },
  {
    id: 'amoeba',
    title: 'Amoeba',
    organism: 'Amoeba (amoeboid protist)',
    italicOrganism: true,
    summary:
      'A single cell with no fixed shape. Explore 7 structures: blunt pseudopods that crawl and engulf, the clear ectoplasm and granular endoplasm, the nucleus, a water-pumping contractile vacuole and food vacuoles.',
    group: 'Protists',
    topics: ['Organelles', 'Movement', 'Microbiology', 'Feeding & digestion', 'Water balance'],
    partNames: AMOEBA_PART_LIST.map((p) => p.name),
    Thumbnail: AmoebaThumbnail,
    load: () => import('./apps/amoeba'),
  },
  {
    id: 'paramecium',
    title: 'Paramecium',
    organism: 'Paramecium (ciliate)',
    italicOrganism: true,
    summary:
      'The “slipper animalcule”: a single cell covered in thousands of beating cilia. Explore 12 structures, from its oral groove and food vacuoles to its star-shaped contractile vacuoles and two kinds of nucleus.',
    group: 'Protists',
    topics: ['Organelles', 'Movement', 'Microbiology', 'Feeding & digestion', 'Water balance'],
    partNames: PARAMECIUM_PART_LIST.map((p) => p.name),
    Thumbnail: ParameciumThumbnail,
    load: () => import('./apps/paramecium'),
  },
  {
    id: 'photoreceptor',
    title: 'Photoreceptor Cell (Retina)',
    organism: 'Rod and cone cells of the retina',
    italicOrganism: false,
    summary:
      'The light-sensing cells of the eye. Explore 13 structures in a strip of retina: rods and cones from outer segment to synaptic terminal, their pigment disks, the connecting cilium, a melanopsin ganglion cell, and the mosaic of rods and cones across the retina.',
    group: 'Animal cells',
    topics: ['Nervous system', 'Sensory systems', 'Vision', 'Cell membrane', 'Organelles'],
    partNames: PHOTORECEPTOR_PART_LIST.map((p) => p.name),
    Thumbnail: PhotoreceptorThumbnail,
    load: () => import('./apps/photoreceptor'),
  },
  {
    id: 'neuron',
    title: 'The Neuron',
    organism: 'Multipolar neuron (nerve cell)',
    italicOrganism: false,
    summary:
      'A signalling cell of the nervous system. Explore 15 structures: the cell body, nucleus and organelles, the dendrites and spines that receive input, the axon hillock, the myelinated axon with its nodes of Ranvier, and the axon terminals with their synaptic vesicles.',
    group: 'Animal cells',
    topics: ['Nervous system', 'Electrical signaling', 'Synapse', 'Organelles', 'Cell membrane'],
    partNames: NEURON_PART_LIST.map((p) => p.name),
    Thumbnail: NeuronThumbnail,
    load: () => import('./apps/neuron'),
  },
]

export const ALL_TOPICS = [...new Set(CATALOG.flatMap((a) => a.topics))].sort()
