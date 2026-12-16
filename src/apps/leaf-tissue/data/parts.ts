import { Vector3, type Matrix4, type Vector3Tuple } from 'three'
import type { PartInfo } from '../../../engine/types'
import {
  OPENSTAX_BIO_30_4,
  OPENSTAX_BIO_4_3,
  WIKI_CELL_WALL,
  WIKI_CHLOROPLAST,
  WIKI_EPIDERMIS_BOTANY,
  WIKI_LEAF,
  WIKI_PALISADE_CELL,
  WIKI_PLANT_CELL,
  WIKI_PLANT_CUTICLE,
  WIKI_STOMA,
  WIKI_VACUOLE,
} from '../../../sources'
import { LAYERS, layerMatrices } from './layout'

export const LEAF_TISSUE_CATEGORIES = {
  surface: 'Protective surface',
  gas: 'Gas exchange',
  mesophyll: 'Photosynthetic tissue',
  cell: 'Inside the cells',
} as const

export type LeafTissueCategory = keyof typeof LEAF_TISSUE_CATEGORIES

export const LEAF_TISSUE_PART_IDS = [
  'cuticle',
  'upperEpidermis',
  'lowerEpidermis',
  'stoma',
  'guardCell',
  'mesophyll',
  'palisade',
  'spongy',
  'chloroplast',
  'vacuole',
  'nucleus',
  'cellWall',
  'cytoplasm',
] as const

export type LeafTissuePartId = (typeof LEAF_TISSUE_PART_IDS)[number]
export type LeafTissuePartInfo = PartInfo & { id: LeafTissuePartId; category: LeafTissueCategory }

const at = (x: number, y: number, z: number): Vector3Tuple => [x, y, z]
const position = (m: Matrix4 | undefined, fallback: Vector3Tuple): Vector3Tuple => {
  if (!m) return fallback
  const v = new Vector3().setFromMatrixPosition(m)
  return [v.x, v.y, v.z]
}

// A representative palisade cell in the cut row (the fourth column) for the cell-structure parts
const palisadeMatrices = layerMatrices(LAYERS().find((l) => l.id === 'palisade')!)
const CELL = 3
const chloroplastAt = position(palisadeMatrices.chloroplasts[CELL * 9], at(-1.45, 2.3, 0))
const vacuoleAt = position(palisadeMatrices.vacuoles[CELL], at(-1.45, 2.3, 0))
const nucleusAt = position(palisadeMatrices.nuclei[CELL], at(-1.2, 1.6, 0))

const BRACKET_LABEL_X = -7.6

export const LEAF_TISSUE_PARTS: Record<LeafTissuePartId, LeafTissuePartInfo> = {
  // ------------------------------------------------------------------ protective surface
  cuticle: {
    id: 'cuticle',
    name: 'Cuticle',
    category: 'surface',
    color: '#9ad58a',
    summary:
      'A waxy film over the outer surface of the leaf, on both the upper and the lower epidermis. It is built mainly from cutin, a polyester, with waxes embedded in it, and it is made only by epidermal cells.',
    functions: [
      'Limits water loss by evaporation and keeps outside water and solutes out; the waxes give most of the water resistance',
      'Can act as a physical barrier against viruses, bacteria and fungal spores',
      'Wax coatings can shield the plant from strong sunlight and wind',
      'Often thinner on the lower epidermis, and thicker on leaves from dry climates',
    ],
    note: 'Drawn far thicker than in life so that it is visible. The opening in the lower cuticle is the stoma.',
    sources: [WIKI_PLANT_CUTICLE, WIKI_LEAF, WIKI_EPIDERMIS_BOTANY],
    funFact: 'The cuticle evolved more than 450 million years ago, as plants moved from water onto land.',
    funFactSource: WIKI_PLANT_CUTICLE,
    focus: at(2.5, 4.52, -1.5),
    focusDistance: 8,
    labelAt: at(3.0, 4.62, -1.0),
  },
  upperEpidermis: {
    id: 'upperEpidermis',
    name: 'Upper epidermis',
    category: 'surface',
    color: '#7fb86a',
    summary:
      'The outer cell layer on the top of the leaf, usually a single cell thick. Its cells are the most numerous in the leaf and the least specialised. They are usually transparent, with few or no chloroplasts, so light passes through to the tissue below.',
    functions: [
      'Protects against water loss and regulates gas exchange',
      'Secretes some metabolic compounds',
      'Gives the leaf mechanical strength and protection',
      'Upper and lower surfaces are built differently and usually serve different roles',
    ],
    note: 'Select the coloured bracket on the left edge to pick a whole tissue. Cells are drawn as simple boxes; real epidermal pavement cells have wavy outlines.',
    sources: [WIKI_EPIDERMIS_BOTANY, WIKI_LEAF],
    funFact: 'Not every plant has a single-layered epidermis: the rubber plant (Ficus elastica) and Peperomia have several layers.',
    funFactSource: WIKI_EPIDERMIS_BOTANY,
    focus: at(-4.9, 4.0, 0),
    focusDistance: 5.5,
    labelAt: at(BRACKET_LABEL_X, 4.0, -0.15),
  },
  lowerEpidermis: {
    id: 'lowerEpidermis',
    name: 'Lower epidermis',
    category: 'surface',
    color: '#6aa84f',
    summary:
      'The outer cell layer on the underside of the leaf. Like the upper epidermis it is usually one cell thick and covered by a cuticle, but in most plants it carries more stomata.',
    functions: [
      'Regulates gas exchange through its stomata',
      'Limits water loss',
      'Stomata are usually more numerous on the lower surface',
    ],
    sources: [WIKI_EPIDERMIS_BOTANY, WIKI_LEAF],
    funFact:
      'Where the stomata sit depends on the plant: floating leaves have most or all of them on the upper surface, and vertical leaves such as those of many grasses have roughly equal numbers on both sides.',
    funFactSource: WIKI_EPIDERMIS_BOTANY,
    focus: at(3.8, -2.65, 0),
    focusDistance: 5.5,
    labelAt: at(BRACKET_LABEL_X, -2.65, -0.15),
  },

  // ------------------------------------------------------------------ gas exchange
  stoma: {
    id: 'stoma',
    name: 'Stoma',
    category: 'gas',
    color: '#bfe6ff',
    typicalSize: 'Pores about 10–80 µm long; about 1,000 to 100,000 stomata per cm²',
    summary:
      'A pore in the epidermis, bordered by a pair of guard cells that control its opening. The pore and its guard cells together form the stomatal complex. Air moves through it by diffusion.',
    functions: [
      'Lets carbon dioxide in for photosynthesis and oxygen in for respiration',
      'Lets water vapour diffuse out (transpiration)',
      'In the spongy mesophyll, air spaces connect to each stoma through a substomatal chamber',
      'Most dicots have more stomata on the lower leaf surface, many monocots have roughly equal numbers on both, and most trees have them only on the lower surface',
    ],
    note: 'The faint blue shape marks the open pore. A stoma is shown partly open; real pores open and close during the day.',
    sources: [WIKI_STOMA, WIKI_LEAF],
    funFact:
      'A plant cannot take in carbon dioxide without losing water, because the air inside the leaf is saturated with water vapour. CAM plants limit the loss by opening their stomata at night.',
    funFactSource: WIKI_STOMA,
    focus: at(-2.6, -2.65, 0),
    focusDistance: 3.2,
    labelAt: at(-2.6, -3.55, 0.1),
  },
  guardCell: {
    id: 'guardCell',
    name: 'Guard cell',
    category: 'gas',
    color: '#1f7a30',
    summary:
      'One of a pair of bean-shaped cells that flank each stoma and open and close it by changing their turgor pressure. Unlike the other epidermal cells they contain chloroplasts and make sugar. They are usually accompanied by two to four subsidiary cells that have no chloroplasts.',
    functions: [
      'Open the pore: potassium ions and other solutes build up, water enters by osmosis, turgor rises, and the cells bow apart because of how their cellulose fibres are arranged',
      'Close the pore when abscisic acid (ABA), a drought signal, arrives: ions leave, water follows and turgor falls',
      'Blue light is much more effective than red light at triggering opening',
    ],
    note: 'The diagram shows each guard cell in cross-section; here they are drawn as bean-shaped tubes. The subsidiary cells are not drawn.',
    sources: [WIKI_STOMA, WIKI_EPIDERMIS_BOTANY, WIKI_LEAF],
    funFact:
      'The pigment zeaxanthin in guard cells acts as the blue-light photoreceptor for opening the stoma, and green light reverses the effect.',
    funFactSource: WIKI_STOMA,
    focus: at(-1.97, -2.65, -0.4),
    focusDistance: 3.2,
    labelAt: at(-1.5, -3.5, 0.1),
  },

  // ------------------------------------------------------------------ photosynthetic tissue
  mesophyll: {
    id: 'mesophyll',
    name: 'Mesophyll',
    category: 'mesophyll',
    color: '#2d6a4f',
    summary:
      'The interior tissue between the upper and lower epidermis and the main site of photosynthesis. The name means “middle leaf”. In ferns and most flowering plants it has two layers: palisade mesophyll above and spongy mesophyll below.',
    functions: [
      'Main site of photosynthesis in the leaf',
      'Chloroplasts concentrated in mesophyll cells make leaves green through chlorophyll',
      'Some plants also have accessory pigments, such as carotenoids',
    ],
    note: 'A tissue, not a single structure: select it to light up both mesophyll layers.',
    sources: [WIKI_LEAF, OPENSTAX_BIO_30_4],
    funFact:
      'Wax for the cuticle starts to be made in chloroplasts in the mesophyll and is finished in the endoplasmic reticulum of epidermal cells, then carried to the surface.',
    funFactSource: WIKI_PLANT_CUTICLE,
    focus: at(0, 0.7, 0),
    focusDistance: 11,
    labelAt: at(-8.15, 0.7, -0.15),
  },
  palisade: {
    id: 'palisade',
    name: 'Palisade mesophyll',
    category: 'mesophyll',
    color: '#3f9a45',
    typicalSize: 'About 50 µm tall and 10 µm wide in the OpenStax example micrograph',
    summary:
      'The upper layer of the mesophyll: tightly packed, vertically elongated cells standing side by side just under the upper epidermis, one to three cells deep. They are packed with chloroplasts, positioned near the cell walls.',
    functions: [
      'Do most of the photosynthesis in a leaf',
      'The large central vacuole pushes the chloroplasts toward the cell edges, which helps the cell absorb more light',
    ],
    sources: [WIKI_LEAF, WIKI_PALISADE_CELL, OPENSTAX_BIO_30_4],
    funFact: 'Sun leaves tend to have several palisade layers, while shade leaves have just one.',
    funFactSource: WIKI_LEAF,
    focus: at(-2.9, 2.3, 0),
    focusDistance: 7.5,
    labelAt: at(BRACKET_LABEL_X, 2.3, -0.15),
  },
  spongy: {
    id: 'spongy',
    name: 'Spongy mesophyll',
    category: 'mesophyll',
    color: '#a9c96a',
    summary:
      'The lower layer of the mesophyll, beneath the palisade. Its cells are more branched or irregular and loosely packed, leaving large air spaces between them. The air spaces connect to the stomata through substomatal chambers.',
    functions: [
      'The air spaces let carbon dioxide, oxygen and water vapour diffuse between the stomata and the cells',
      'Its cells contain many chloroplasts, so it photosynthesises too',
      'The leaf’s vascular bundles (veins) sit in this layer',
    ],
    note: 'The diagram does not show veins, so they are not modelled here.',
    sources: [WIKI_LEAF, OPENSTAX_BIO_30_4],
    funFact: 'In aquatic plants the air spaces of the spongy layer help the leaf to float.',
    funFactSource: OPENSTAX_BIO_30_4,
    focus: at(1.4, -0.8, 0),
    focusDistance: 7.5,
    labelAt: at(BRACKET_LABEL_X, -0.65, -0.15),
  },

  // ------------------------------------------------------------------ inside the cells
  chloroplast: {
    id: 'chloroplast',
    name: 'Chloroplast',
    category: 'cell',
    color: '#7cc043',
    typicalSize: 'About 3–10 µm across in land plants',
    summary:
      'The organelle where photosynthesis takes place. In a leaf, chloroplasts are concentrated in the mesophyll cells, where their chlorophyll makes the leaf green; in the palisade layer they sit near the cell walls.',
    functions: [
      'Make sugar and oxygen from carbon dioxide, water and light energy',
      'Most epidermal cells have none: the guard cells are the exception',
    ],
    note: 'Drawn as small ellipsoids. See the Plant Cell model for the full structure of a chloroplast.',
    sources: [WIKI_LEAF, WIKI_EPIDERMIS_BOTANY, OPENSTAX_BIO_4_3, WIKI_CHLOROPLAST],
    funFact:
      'Chloroplasts carry their own circular DNA and ribosomes, a legacy of their origin as cyanobacteria engulfed by an early cell about two billion years ago.',
    funFactSource: WIKI_CHLOROPLAST,
    focus: chloroplastAt,
    focusDistance: 3.5,
    labelAt: [chloroplastAt[0], chloroplastAt[1] + 0.3, chloroplastAt[2] + 0.1],
  },
  vacuole: {
    id: 'vacuole',
    name: 'Vacuole',
    category: 'cell',
    color: '#d9dee5',
    summary:
      'The large fluid-filled sac in the middle of the cell, enclosed by the tonoplast. In palisade cells it pushes the chloroplasts out toward the cell edges.',
    functions: [
      'Water pressure inside it (turgor) keeps the cell firm',
      'Turgor in the guard cells opens and closes the stomata',
    ],
    sources: [WIKI_VACUOLE, WIKI_PALISADE_CELL, WIKI_STOMA],
    funFact: 'Rapid expansion of the vacuole lets leaves grow quickly, mostly by taking in water.',
    funFactSource: WIKI_VACUOLE,
    focus: vacuoleAt,
    focusDistance: 3.5,
    labelAt: [vacuoleAt[0], vacuoleAt[1], vacuoleAt[2] + 0.2],
  },
  nucleus: {
    id: 'nucleus',
    name: 'Nucleus',
    category: 'cell',
    color: '#fbcf98',
    summary:
      'The membrane-bound organelle that houses the cell’s DNA and directs the synthesis of ribosomes and proteins. In the diagram it sits at the cell edge, pressed between the vacuole and the wall.',
    functions: ['Stores the cell’s DNA', 'Directs the making of ribosomes and proteins'],
    note: 'Epidermal cells have nuclei too; they are drawn smaller and flatter.',
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'Even in a leaf cell, the nucleus encodes roughly 95% of the approximately 3,000 proteins found in the chloroplasts.',
    funFactSource: WIKI_CHLOROPLAST,
    focus: nucleusAt,
    focusDistance: 3.2,
    labelAt: [nucleusAt[0], nucleusAt[1], nucleusAt[2] + 0.2],
  },
  cellWall: {
    id: 'cellWall',
    name: 'Cell wall',
    category: 'cell',
    color: '#2d8a3b',
    typicalSize: '0.1 to several µm thick',
    summary:
      'The cellulose-based wall outside each cell’s plasma membrane. In the epidermis of above-ground parts the walls contain cutin, and the cuticle covers them. In guard cells, a thicker wall on the pore side is thought to make the cells curve open.',
    functions: [
      'Gives shape and support to cells and tissues',
      'Resists the pressure of the water inside the cell, so the cell cannot burst',
    ],
    note: 'Drawn thicker than a real wall so that it is visible.',
    sources: [WIKI_CELL_WALL, WIKI_EPIDERMIS_BOTANY, OPENSTAX_BIO_4_3],
    funFact: 'Robert Hooke first observed plant cell walls in 1665.',
    funFactSource: WIKI_CELL_WALL,
    focus: at(-3.625, 2.3, 0),
    focusDistance: 3.5,
    labelAt: at(-3.625, 3.6, 0.1),
  },
  cytoplasm: {
    id: 'cytoplasm',
    name: 'Cytoplasm',
    category: 'cell',
    color: '#a9def0',
    summary:
      'The living substance inside each cell’s membrane, in which the organelles sit. In the diagram it is the pale-blue layer between the wall and the vacuole.',
    functions: [
      'In parenchyma cells it carries out many biochemical tasks, such as secreting nectar and making defensive compounds',
      'Pressed against the cell edge by the vacuole, it keeps chloroplasts near the light',
    ],
    sources: [WIKI_PLANT_CELL, WIKI_VACUOLE],
    funFact:
      'The two mesophyll layers are parenchyma tissue: OpenStax calls them palisade parenchyma and spongy parenchyma.',
    funFactSource: OPENSTAX_BIO_30_4,
    focus: at(1.45, 2.3, 0),
    focusDistance: 3.5,
    labelAt: at(1.45, 3.1, 0.1),
  },
}

export const LEAF_TISSUE_PART_LIST: LeafTissuePartInfo[] = LEAF_TISSUE_PART_IDS.map((id) => LEAF_TISSUE_PARTS[id])
