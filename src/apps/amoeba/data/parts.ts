import type { PartInfo } from '../../../engine/types'
import {
  CAROLINA_AMOEBA,
  WIKI_AMOEBA,
  WIKI_AMOEBA_GENUS,
  WIKI_AMOEBA_PROTEUS,
  WIKI_CELL_NUCLEUS,
  WIKI_CONTRACTILE_VACUOLE,
  WIKI_ECTOPLASM,
  WIKI_ENDOPLASM,
  WIKI_PHAGOCYTOSIS,
  WIKI_PSEUDOPODIA,
} from '../../../sources'
import { CONTRACTILE_VACUOLE, lobePoint, NUCLEUS } from './layout'

export const AMOEBA_CATEGORIES = {
  surface: 'Surface & movement',
  cytoplasm: 'Cytoplasm',
  organelles: 'Organelles',
} as const

export type AmoebaCategory = keyof typeof AMOEBA_CATEGORIES

export const AMOEBA_PART_IDS = [
  'pseudopod',
  'membrane',
  'ectoplasm',
  'endoplasm',
  'nucleus',
  'contractileVacuole',
  'foodVacuole',
] as const

export type AmoebaPartId = (typeof AMOEBA_PART_IDS)[number]
export type AmoebaPartInfo = PartInfo & { id: AmoebaPartId; category: AmoebaCategory }

/**
 * Colours: the sources describe Amoeba proteus as colourless (it can hold coloured food inclusions)
 * and a lab guide calls the whole cell a "grayish mass". The cell itself is therefore drawn in
 * neutral grey-blues, with a few tints, noted on each part, that are there only so the parts can
 * be told apart.
 */
export const AMOEBA_PARTS: Record<AmoebaPartId, AmoebaPartInfo> = {
  // ------------------------------------------------------------------ surface & movement
  pseudopod: {
    id: 'pseudopod',
    name: 'Pseudopod',
    category: 'surface',
    color: '#9fb7c9',
    summary:
      'A temporary, arm-like projection of the cell, filled with cytoplasm and used for moving and feeding. In Amoeba the pseudopods are lobose: roughly tubular and rounded at the ends. They form when microfilaments in the cytoplasm push the plasma membrane outward.',
    functions: [
      'Crawling: a freely floating amoeba may put out many pseudopods at once, while a quickly crawling one may take a roughly single-pseudopod form with one dominant lobe',
      'Feeding: the cell extends pseudopods around prey or particles and engulfs them, with no mouth involved',
      'Built mainly from actin filaments; chemical attractants switch on actin growth at the leading edge',
      'This blunt kind (lobopodia) contains both ectoplasm and endoplasm',
    ],
    note: 'The diagram shows one moment: real pseudopods extend and retract constantly, so their number and positions change. Other amoeboid protists make thread-like, net-like or needle-like ones. The lobes are tinted slightly darker than the rest of the membrane so you can pick them out.',
    sources: [WIKI_AMOEBA_GENUS, WIKI_AMOEBA, WIKI_PSEUDOPODIA],
    funFact:
      'The name Amoeba comes from the Greek amoibè, “change”. In 1755 August Rösel von Rosenhof drew the earliest known amoeba-like cell and called it “the little Proteus”, after the shape-shifting Greek sea-god.',
    funFactSource: WIKI_AMOEBA_GENUS,
    focus: lobePoint(103, 0.78),
    focusDistance: 6.5,
    labelAt: lobePoint(103, 1.02, 0.3),
  },
  membrane: {
    id: 'membrane',
    name: 'Cell membrane',
    category: 'surface',
    color: '#b7c8d6',
    summary:
      'The flexible plasma membrane (plasmalemma) that encloses the whole cell. An amoeba has no cell wall, which is what lets it change shape so freely.',
    functions: [
      'Bulges outward as pseudopods when microfilaments push on it',
      'Wraps around prey and particles of about 0.5 µm or more to engulf them (phagocytosis)',
      'Takes in dissolved nutrients (pinocytosis) through small vesicles that form from the membrane',
      'Water crosses it by osmosis: fresh water makes the cell swell, salty water makes it shrink',
    ],
    note: 'Drawn as a pale, translucent skin. The real membrane is far too thin to show at this scale.',
    sources: [WIKI_AMOEBA_GENUS, WIKI_AMOEBA, WIKI_PHAGOCYTOSIS, CAROLINA_AMOEBA],
    funFact:
      'Under a classroom microscope the membrane is too thin to see. What you see at the cell’s edge is the clear thin layer of cytoplasm just beneath it, called the hyaline layer.',
    funFactSource: CAROLINA_AMOEBA,
    focus: lobePoint(222, 0.9),
    focusDistance: 6,
    labelAt: lobePoint(222, 1.02, 0.3),
  },

  // ------------------------------------------------------------------ cytoplasm
  ectoplasm: {
    id: 'ectoplasm',
    name: 'Ectoplasm',
    category: 'cytoplasm',
    color: '#dfe9ee',
    summary:
      'The outer cytoplasm of a protist, lying just beneath the cell membrane. It is clear, gel-like and free of granules, and it completely surrounds the more fluid endoplasm. Its stiffness comes from a rich supply of actin and actomyosin.',
    functions: [
      'Gives the cell shape and elasticity: actin runs throughout it',
      'Helps drive movement: at the front of an extending pseudopod it turns from gel to sol and streams forward, while at the rear it turns from gel to sol and pushes the contents forward',
    ],
    note: 'The Amoeba article says researchers have historically divided the cytoplasm into a clear outer ectoplasm and a granular inner endoplasm. Some lab guides name finer layers (a clear hyaline layer, a gel-like plasmagel and a streaming plasmasol); the sources used here do not spell out how those match the two-layer picture, so this model follows the diagram. The layer is drawn at an even thickness.',
    sources: [WIKI_ECTOPLASM, WIKI_AMOEBA_GENUS, WIKI_PSEUDOPODIA, CAROLINA_AMOEBA],
    funFact:
      'Ectoplasm switches between gel and sol by converting actin between its globular form (G-actin, sol) and its filament form (F-actin, gel). Low ion levels favour G-actin; metal cations and ATP favour F-actin.',
    funFactSource: WIKI_ECTOPLASM,
    focus: lobePoint(274, 0.85),
    focusDistance: 5.5,
    labelAt: lobePoint(274, 0.97, 0.3),
  },
  endoplasm: {
    id: 'endoplasm',
    name: 'Endoplasm',
    category: 'cytoplasm',
    color: '#b9b29d',
    summary:
      'The granular inner cytoplasm, lying between the ectoplasm and the nucleus. It holds most of the cell’s organelles and is metabolically active; its granules are suspended in the watery cytosol.',
    functions: [
      'Carries the nucleus, vacuoles and other organelles around the cell',
      'Is pushed forward into a growing pseudopod by osmotic pressure, then stiffens into a gel as actin and myosin reassemble',
      'Contains granules and crystals of various kinds',
    ],
    note: 'Granules and crystals are drawn as generic specks; their number, size and kind vary between cells. The exact mechanism of amoeboid movement is still not fully understood. The tan colour is only for contrast: a lab guide describes the whole cell as a grayish mass.',
    sources: [WIKI_ENDOPLASM, WIKI_ECTOPLASM, WIKI_AMOEBA_GENUS, CAROLINA_AMOEBA],
    funFact:
      'The two layers keep swapping: at the tip of an extending pseudopod endoplasm turns into ectoplasm, and at the back of the cell ectoplasm turns back into endoplasm, so the cycle can repeat.',
    funFactSource: WIKI_ECTOPLASM,
    focus: [-0.7, 0.3, 0],
    focusDistance: 9,
    labelAt: [-2.2, -0.9, 0.3],
  },

  // ------------------------------------------------------------------ organelles
  nucleus: {
    id: 'nucleus',
    name: 'Nucleus',
    category: 'organelles',
    color: '#7b6f99',
    summary:
      'Usually a single granular nucleus that holds most of the cell’s DNA. In Amoeba proteus it has a thick wall and granular chromatin. A lab guide describes it as a disk-shaped, granular body carried along in the streaming cytoplasm, usually near the centre, though its position changes.',
    functions: [
      'Stores the cell’s DNA',
      'Controls gene expression and mediates DNA replication during the cell cycle',
      'Is enclosed by a double-membrane nuclear envelope perforated by nuclear pores',
      'Amoeba reproduces asexually, by mitosis and cytokinesis',
    ],
    note: 'Drawn as a flattened disc with a speckled interior, echoing the dotted nucleus in the diagram. The violet tint is only for contrast; the sources describe amoebae as colourless or grayish.',
    sources: [WIKI_AMOEBA_GENUS, WIKI_AMOEBA_PROTEUS, CAROLINA_AMOEBA, WIKI_CELL_NUCLEUS],
    funFact:
      'If an amoeba is forcibly divided, the piece that keeps the nucleus often survives and forms a new cell.',
    funFactSource: WIKI_AMOEBA_GENUS,
    focus: [NUCLEUS.position.x, NUCLEUS.position.y, NUCLEUS.position.z],
    focusDistance: 4.2,
    labelAt: [NUCLEUS.position.x - 0.9, NUCLEUS.position.y - 0.9, 0.4],
  },
  contractileVacuole: {
    id: 'contractileVacuole',
    name: 'Contractile vacuole',
    category: 'organelles',
    color: '#cfe9f5',
    typicalSize: 'Average diameter about 45 µm in Amoeba',
    summary:
      'A clear, spherical vacuole that regulates the cell’s water. Amoeba proteus has one. It fills slowly (diastole) and then contracts quickly (systole), releasing its water outside the cell by exocytosis.',
    functions: [
      'Expels excess water to keep the cell’s osmotic balance: fresh water flows in by osmosis, and without the vacuole the cell would eventually burst',
      'When full it moves to the cell surface and empties; it also collects excretory waste such as ammonia',
      'After it empties, small vesicles collect water and fuse with it, and it swells for a number of minutes before contracting again',
      'Aquaporin water channels and the V-ATPase pump are embedded in the membranes of the vacuole and its vesicles',
      'Marine amoebae usually lack it',
    ],
    note: 'Drawn full, as in the diagram. A real vacuole vanishes each time it empties and then re-forms, so you may see it at any stage. The small vesicles around it illustrate the refilling.',
    sources: [WIKI_AMOEBA_GENUS, WIKI_AMOEBA, WIKI_CONTRACTILE_VACUOLE, CAROLINA_AMOEBA],
    funFact:
      'Amoeba has a single contractile vacuole, but giant amoebae such as Chaos carolinensis have many.',
    funFactSource: WIKI_CONTRACTILE_VACUOLE,
    focus: [CONTRACTILE_VACUOLE.position.x, CONTRACTILE_VACUOLE.position.y, CONTRACTILE_VACUOLE.position.z],
    focusDistance: 3.6,
    labelAt: [CONTRACTILE_VACUOLE.position.x + 0.3, CONTRACTILE_VACUOLE.position.y + 0.9, 0.5],
  },
  foodVacuole: {
    id: 'foodVacuole',
    name: 'Food vacuoles',
    category: 'organelles',
    color: '#a7c46b',
    summary:
      'Membrane-bound bubbles in the cytoplasm that hold engulfed food while it is digested. Enzymes slowly break the food down. Amoeba proteus eats protozoans, algae, rotifers and smaller amoebae.',
    functions: [
      'Form when the cell engulfs a particle of about 0.5 µm or more, enclosing it in a compartment called a phagosome',
      'The phagosome may merge with lysosomes (which are called food vacuoles) full of digestive enzymes; the food is digested and the nutrients pass into the cytosol',
    ],
    note: 'Contents are coloured only for illustration (green for algae, dark for other prey). The sources say just that food can give an amoeba coloured inclusions.',
    sources: [WIKI_AMOEBA_GENUS, WIKI_AMOEBA_PROTEUS, WIKI_PHAGOCYTOSIS],
    funFact:
      'An amoeba has no mouth and no fixed feeding spot: it can engulf food at any point by wrapping pseudopods around it.',
    funFactSource: WIKI_AMOEBA,
    focus: [1.2, -0.3, 0],
    focusDistance: 10,
    labelAt: [2.5, -2.4, 0.4],
  },
}

export const AMOEBA_PART_LIST: AmoebaPartInfo[] = AMOEBA_PART_IDS.map((id) => AMOEBA_PARTS[id])
