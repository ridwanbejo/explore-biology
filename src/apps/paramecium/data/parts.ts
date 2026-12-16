import type { Vector3Tuple } from 'three'
import type { PartInfo } from '../../../engine/types'
import {
  ALLEN_1974,
  ALLEN_ATLAS_ORAL,
  ALLEN_FOK_1988,
  AURY_2006,
  BRITANNICA_PARAMECIUM,
  CIL_CV_COMPLEX,
  CIL_CYTOPROCT,
  CIL_CYTOSTOME,
  CIL_DEFECATION,
  CIL_MEMBRANELLES,
  CIL_ORAL_APPARATUS,
  KATSU_KIMURA_2009,
  NIES_PARAMECIUM,
  P_BURSARIA_STREAMING,
  PLATTNER_TRICHOCYSTS,
  TOMINAGA_1998,
  UCMP_CILIATE_MORPHOLOGY,
  WIKI_ANAL_PORE,
  WIKI_CONTRACTILE_VACUOLE,
  WIKI_P_CAUDATUM,
  WIKI_PARAMECIUM,
} from '../../../sources'
import {
  ANAL_PORE,
  bodyPoint,
  CONTRACTILE_VACUOLES,
  cytostomePoint,
  FOOD_VACUOLES,
  MACRONUCLEUS,
  MICRONUCLEUS,
  overturePoint,
} from './layout'

export const PARAMECIUM_CATEGORIES = {
  surface: 'Surface & movement',
  feeding: 'Feeding & digestion',
  water: 'Water balance',
  control: 'Nuclei',
  interior: 'Interior',
} as const

export type ParameciumCategory = keyof typeof PARAMECIUM_CATEGORIES

export const PARAMECIUM_PART_IDS = [
  'cilia',
  'pellicle',
  'oralGroove',
  'buccalOverture',
  'cytostome',
  'foodVacuoles',
  'analPore',
  'contractileVacuole',
  'radiatingCanals',
  'macronucleus',
  'micronucleus',
  'cytoplasm',
] as const

export type ParameciumPartId = (typeof PARAMECIUM_PART_IDS)[number]
export type ParameciumPartInfo = PartInfo & { id: ParameciumPartId; category: ParameciumCategory }

const v = (p: { x: number; y: number; z: number }, dx = 0, dy = 0, dz = 0): Vector3Tuple => [p.x + dx, p.y + dy, p.z + dz]
const surface = (s: number, phi: number, dz = 0.3): Vector3Tuple => v(bodyPoint(s, phi, 1.08), 0, 0, dz)

export const PARAMECIUM_PARTS: Record<ParameciumPartId, ParameciumPartInfo> = {
  // ------------------------------------------------------------------ surface & movement
  cilia: {
    id: 'cilia',
    name: 'Cilia',
    category: 'surface',
    color: '#5a6f8f',
    summary:
      'Short, hair-like projections covering the whole cell surface in tightly spaced rows. They beat in coordinated waves that travel across this “ciliary carpet”.',
    functions: [
      'Propel the cell: each beat has a fast power stroke and a slower recovery stroke',
      'Sweep food particles into the oral groove',
      'Reverse their beat to back the cell away from obstacles (the avoiding reaction)',
    ],
    sources: [WIKI_PARAMECIUM, WIKI_P_CAUDATUM, UCMP_CILIATE_MORPHOLOGY],
    funFact:
      'Swimming is expensive for Paramecium: in one study, about 70% of its total energy use went into swimming at normal speed.',
    funFactSource: KATSU_KIMURA_2009,
    focus: surface(0.3, 1.2, 0),
    focusDistance: 3,
    labelAt: surface(0.12, 0.6),
  },
  pellicle: {
    id: 'pellicle',
    name: 'Pellicle',
    category: 'surface',
    color: '#8fb0e0',
    summary:
      'The cell’s flexible outer covering: the cell membrane over a layer of flattened sacs (alveoli) and an inner layer called the epiplasm. Its surface is patterned with small hexagonal or rectangular depressions, each with an opening for one cilium.',
    functions: [
      'Gives the cell its characteristic slipper-like shape',
      'Each surface depression holds the base of one cilium, keeping the cilia in regular rows',
      'Holds trichocysts, spindle-shaped organelles between the alveolar sacs that can shoot out thin threads, often for defence',
    ],
    sources: [WIKI_PARAMECIUM, WIKI_P_CAUDATUM],
    funFact:
      'Discharging its trichocysts is the fastest secretion of its kind known: a single release takes less than a millisecond.',
    funFactSource: PLATTNER_TRICHOCYSTS,
    focus: [0, 0, 0],
    focusDistance: 13,
    labelAt: surface(0.42, 2.2, 0.1),
  },

  // ------------------------------------------------------------------ feeding & digestion
  oralGroove: {
    id: 'oralGroove',
    name: 'Oral groove (vestibulum)',
    category: 'feeding',
    color: '#c9d9f2',
    summary:
      'A deep groove on one side of the cell, running from the front to about the middle. It is lined with cilia that beat continuously.',
    functions: [
      'Its cilia sweep prey such as bacteria, along with some water, toward the cell mouth',
      'Funnels food into the buccal overture at its inner end',
    ],
    sources: [WIKI_PARAMECIUM, CIL_ORAL_APPARATUS],
    funFact:
      'The groove is easy to see under a microscope, but the small opening at its end is rarely visible unless the cell is stained with silver.',
    funFactSource: NIES_PARAMECIUM,
    focus: v(bodyPoint(0.35, 0.0, 1)),
    focusDistance: 3.6,
    labelAt: v(bodyPoint(0.3, 0.0, 1.12), 0, 0, 0.2),
  },
  buccalOverture: {
    id: 'buccalOverture',
    name: 'Buccal overture',
    category: 'feeding',
    color: '#7fa3d6',
    summary:
      'The opening at the inner end of the oral groove (vestibulum) that leads into the tube-like buccal cavity, sometimes called the gullet.',
    functions: [
      'Passes food from the oral groove into the buccal cavity',
      'Inside the cavity, bands of closely packed cilia (membranelles) line the walls as food passes on to the cell mouth',
    ],
    sources: [CIL_ORAL_APPARATUS, WIKI_PARAMECIUM],
    funFact:
      'The buccal cavity contains three ciliary membranelles (two peniculi and a quadrulus). The class of ciliates Paramecium belongs to, Oligohymenophorea, is named after them.',
    funFactSource: CIL_MEMBRANELLES,
    focus: v(overturePoint()),
    focusDistance: 2.2,
    labelAt: v(overturePoint(), 0.45, 0.1, 0.35),
  },
  cytostome: {
    id: 'cytostome',
    name: 'Cell mouth (cytostome)',
    category: 'feeding',
    color: '#4f78b8',
    summary:
      'A small opening at the end of the buccal cavity through which food particles pass into the interior of the cell.',
    functions: [
      'Opens into the cytopharynx, where new food vacuoles are formed',
      'Microtubule tracks guide each newly released food vacuole toward the back of the cell',
    ],
    sources: [WIKI_PARAMECIUM, CIL_CYTOSTOME, ALLEN_ATLAS_ORAL],
    funFact:
      'Paramecium recycles membrane: old food-vacuole membrane is turned into small disk-shaped vesicles that travel back to the mouth to build new food vacuoles.',
    funFactSource: ALLEN_1974,
    focus: v(cytostomePoint()),
    focusDistance: 2,
    labelAt: v(cytostomePoint(), 0.35, -0.3, 0.45),
  },
  foodVacuoles: {
    id: 'foodVacuoles',
    name: 'Food vacuoles',
    category: 'feeding',
    color: '#a7d14f',
    summary:
      'Membrane sacs that enclose swallowed food. They are carried around the cell by the streaming of the cytoplasm while their contents are digested.',
    functions: [
      'Digest food: enzymes break it down and nutrients pass into the cytoplasm',
      'Shrink as digestion proceeds, then empty their leftovers at the anal pore',
    ],
    sources: [WIKI_PARAMECIUM, WIKI_P_CAUDATUM, WIKI_ANAL_PORE],
    funFact:
      'Within about five minutes of forming, a food vacuole becomes strongly acidic: its pH drops from about 7 to about 3.',
    funFactSource: WIKI_PARAMECIUM,
    focus: FOOD_VACUOLES[5].position,
    focusDistance: 2.4,
    labelAt: [FOOD_VACUOLES[5].position[0] + 0.3, FOOD_VACUOLES[5].position[1] - 0.25, 0.5],
  },
  analPore: {
    id: 'analPore',
    name: 'Anal pore (cytoproct)',
    category: 'feeding',
    color: '#3d5f96',
    summary:
      'A site on the same side as the oral groove, in the back half of the cell, where spent food vacuoles empty their undigested waste. When closed it is a narrow, wavy ridge.',
    functions: [
      'Releases undigested waste from food vacuoles to the outside',
      'Opens only when a spent food vacuole fuses with it',
    ],
    sources: [WIKI_PARAMECIUM, CIL_CYTOPROCT, CIL_DEFECATION, WIKI_ANAL_PORE],
    funFact:
      'No membrane is lost during defecation: the vacuole’s membrane is pulled back into the cell as small vesicles and reused.',
    funFactSource: CIL_DEFECATION,
    focus: v(bodyPoint(ANAL_PORE.s, ANAL_PORE.phi, 1)),
    focusDistance: 2.2,
    labelAt: v(bodyPoint(ANAL_PORE.s, ANAL_PORE.phi, 1.15), 0, -0.1, 0.3),
  },

  // ------------------------------------------------------------------ water balance
  contractileVacuole: {
    id: 'contractileVacuole',
    name: 'Contractile vacuole',
    category: 'water',
    color: '#e8f0fb',
    summary:
      'A water-pumping organelle. Paramecium caudatum has two, and a Paramecium contractile vacuole averages about 13 µm across.',
    functions: [
      'Collects the excess water that constantly enters the cell by osmosis in fresh water',
      'Expels it to the outside at regular intervals through a fixed pore, keeping the cell’s internal concentration constant',
    ],
    sources: [WIKI_P_CAUDATUM, WIKI_CONTRACTILE_VACUOLE, TOMINAGA_1998],
    funFact:
      'Despite the name, electron microscopy found no cage of contracting filaments around the vacuole, so researchers think the force that empties it comes from the membranes themselves.',
    funFactSource: ALLEN_FOK_1988,
    focus: v(CONTRACTILE_VACUOLES[0].position),
    focusDistance: 2.2,
    labelAt: v(CONTRACTILE_VACUOLES[0].position, -0.2, 0.75, 0.6),
  },
  radiatingCanals: {
    id: 'radiatingCanals',
    name: 'Radiating canals',
    category: 'water',
    color: '#d6e2f5',
    summary:
      'Collecting canals that radiate from each contractile vacuole, giving it a star-like shape. Each vacuole has about 5 to 10 of these arms.',
    functions: [
      'Gather excess water from the surrounding cytoplasm',
      'Deliver it to the swollen end of each arm (the ampulla) next to the vacuole, which then fills it',
    ],
    sources: [WIKI_P_CAUDATUM, CIL_CV_COMPLEX, TOMINAGA_1998],
    funFact:
      'The arms disconnect from the vacuole just before it empties, then reconnect once it has emptied.',
    funFactSource: TOMINAGA_1998,
    focus: v(CONTRACTILE_VACUOLES[1].position),
    focusDistance: 2.2,
    labelAt: v(CONTRACTILE_VACUOLES[1].position, -0.4, -0.6, 0.55),
  },

  // ------------------------------------------------------------------ nuclei
  macronucleus: {
    id: 'macronucleus',
    name: 'Macronucleus',
    category: 'control',
    color: '#9a8f86',
    summary:
      'The large, oval nucleus. It is polyploid, holding many copies of the genes, and runs the cell’s everyday, non-reproductive functions.',
    functions: [
      'Expresses the genes needed for daily life: the cell cannot survive without it',
      'Divides by a simple splitting (amitosis) during binary fission',
    ],
    sources: [WIKI_PARAMECIUM, BRITANNICA_PARAMECIUM],
    funFact:
      'The genome of Paramecium tetraurelia has nearly 40,000 genes, most of which arose through at least three successive duplications of the whole genome.',
    funFactSource: AURY_2006,
    focus: v(MACRONUCLEUS.position),
    focusDistance: 3.2,
    labelAt: v(MACRONUCLEUS.position, -0.3, -0.6, 0.6),
  },
  micronucleus: {
    id: 'micronucleus',
    name: 'Micronucleus',
    category: 'control',
    color: '#8a3b46',
    summary:
      'A small nucleus beside the macronucleus. It is diploid (two copies of each chromosome) and keeps the germline genes for the next generation. P. caudatum has one; some species have several.',
    functions: [
      'Stores the germline genetic material passed on to the next generation: the cell cannot reproduce without it',
      'Divides by mitosis during binary fission and by meiosis during conjugation',
    ],
    sources: [WIKI_PARAMECIUM, WIKI_P_CAUDATUM, UCMP_CILIATE_MORPHOLOGY, BRITANNICA_PARAMECIUM],
    funFact:
      'Paramecium lines age: P. tetraurelia dies out after about 200 divisions unless the micronucleus is renewed through self-fertilisation (autogamy) or conjugation with a partner.',
    funFactSource: WIKI_PARAMECIUM,
    focus: v(MICRONUCLEUS.position),
    focusDistance: 1.6,
    labelAt: v(MICRONUCLEUS.position, 0.4, 0.2, 0.4),
  },

  // ------------------------------------------------------------------ interior
  cytoplasm: {
    id: 'cytoplasm',
    name: 'Cytoplasm',
    category: 'interior',
    color: '#a9c4ec',
    summary:
      'The fluid interior of the cell, holding the nuclei, vacuoles and many small granules. Its inner part streams slowly around the cell in a circuit called cyclosis.',
    functions: [
      'Carries food vacuoles around the cell by cyclosis while they are digested',
      'Receives the digested nutrients that pass out of food vacuoles',
    ],
    sources: [WIKI_P_CAUDATUM, WIKI_PARAMECIUM, WIKI_ANAL_PORE],
    funFact:
      'In the green species Paramecium bursaria, the cytoplasm carries several hundred symbiotic algae that flow around the cell in one constant direction.',
    funFactSource: P_BURSARIA_STREAMING,
    focus: [0, -0.5, 0],
    focusDistance: 8,
    labelAt: [-1.0, -0.9, 0.3],
  },
}

export const PARAMECIUM_PART_LIST: ParameciumPartInfo[] = PARAMECIUM_PART_IDS.map((id) => PARAMECIUM_PARTS[id])
