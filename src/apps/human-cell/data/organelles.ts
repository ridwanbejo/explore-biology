import type { PartInfo } from '../../../engine/types'
import {
  BOLENDER_WEIBEL_1973,
  CECH_2000,
  COOPER_CHROMATIN,
  COOPER_LYSOSOMES,
  ELLIS_2001,
  FLIP_FLOP_REVIEW,
  GOLGI_HISTORY_1998,
  LODISH_ACTIN,
  LODISH_SNARE,
  MEDLINEPLUS_LMNA,
  MEDLINEPLUS_MTDNA,
  MEDLINEPLUS_PROGERIA,
  MEDLINEPLUS_TAY_SACHS,
  NOR_GENES_DEV_2019,
  OPENSTAX_AP_3_1,
  OPENSTAX_AP_3_2,
  OPENSTAX_BIO_4_3,
  OPENSTAX_BIO_4_4,
  OPENSTAX_BIO_4_5,
  SCITABLE_DNA_PACKAGING,
  SKOWYRA_RAPOPORT_2022,
  STATPEARLS_PACLITAXEL,
  SUDHOF_2013,
} from '../../../sources'

export const ORGANELLE_IDS = [
  'plasmaMembrane',
  'cytoplasm',
  'nucleus',
  'nucleolus',
  'chromatin',
  'roughER',
  'smoothER',
  'ribosomes',
  'golgi',
  'golgiVesicle',
  'secretoryVesicle',
  'mitochondria',
  'lysosome',
  'peroxisome',
  'vacuole',
  'centrosome',
  'microtubule',
  'microfilament',
  'intermediateFilament',
] as const

export type OrganelleId = (typeof ORGANELLE_IDS)[number]

export type OrganelleCategory = 'boundary' | 'control' | 'endomembrane' | 'energy' | 'digestion' | 'cytoskeleton'

export const CATEGORY_LABELS: Record<OrganelleCategory, string> = {
  boundary: 'Boundary & interior',
  control: 'Control centre',
  endomembrane: 'Protein & lipid factory',
  energy: 'Energy',
  digestion: 'Breakdown & storage',
  cytoskeleton: 'Cytoskeleton',
}

export type OrganelleInfo = PartInfo & { id: OrganelleId; category: OrganelleCategory }

export const ORGANELLES: Record<OrganelleId, OrganelleInfo> = {
  plasmaMembrane: {
    id: 'plasmaMembrane',
    name: 'Plasma membrane',
    category: 'boundary',
    color: '#f2c98c',
    summary:
      'A phospholipid bilayer with embedded proteins that surrounds the cell and separates its contents from the outside environment.',
    functions: [
      'Controls the passage of molecules, ions, water and oxygen into and out of the cell',
      'Is selectively permeable: only a limited number of substances can diffuse straight through the lipid bilayer',
      'Moves materials by passive transport (no energy needed) and active transport (uses energy)',
    ],
    sources: [OPENSTAX_BIO_4_3, OPENSTAX_AP_3_1],
    funFact:
      'Membrane lipids move sideways within their layer very quickly, but flipping to the other layer on their own is very slow (on the order of hours to days). Cells use dedicated proteins to speed this up.',
    funFactSource: FLIP_FLOP_REVIEW,
    focus: [0, 0, 0],
    focusDistance: 15,
    labelAt: [3.25, 4.05, 0],
  },
  cytoplasm: {
    id: 'cytoplasm',
    name: 'Cytoplasm',
    category: 'boundary',
    color: '#fbe6bd',
    summary:
      'The region between the plasma membrane and the nuclear envelope. It is 70–80% water but has a semi-solid consistency because of the proteins in it.',
    functions: [
      'Holds the organelles and the cytoskeleton',
      'Contains dissolved sugars, amino acids, nucleic acids, fatty acids and ions',
      'Is where many metabolic reactions, including protein synthesis, take place',
    ],
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'The cell interior is crowded: taken together, macromolecules typically occupy 20–30% of its volume, which affects how fast molecules move and react.',
    funFactSource: ELLIS_2001,
    focus: [0.5, 0.5, 0],
    focusDistance: 11,
    labelAt: [-4.4, -1.5, 0],
  },
  nucleus: {
    id: 'nucleus',
    name: 'Nucleus',
    category: 'control',
    color: '#6f84d4',
    summary:
      'Houses the cell’s DNA. It is enclosed by the nuclear envelope, a double membrane made of two phospholipid bilayers.',
    functions: [
      'Stores the cell’s genetic material as chromatin',
      'Nuclear pores control what passes between the nucleus and cytoplasm, such as ions, molecules and RNA',
      'Contains the nucleolus, where ribosome subunits are assembled',
    ],
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'A human diploid cell holds about 6 billion base pairs of DNA. Stretched out end to end, that is roughly 2 metres, packed into a nucleus only micrometres wide.',
    funFactSource: SCITABLE_DNA_PACKAGING,
    focus: [-2.5, 0.1, 0],
    focusDistance: 7,
    labelAt: [-3.4, 1.4, 1.0],
  },
  nucleolus: {
    id: 'nucleolus',
    name: 'Nucleolus',
    category: 'control',
    color: '#4a1f5c',
    summary: 'A darkly staining, dense region inside the nucleus.',
    functions: [
      'Assembles ribosomal RNA (rRNA) with proteins into ribosome subunits',
      'Sends the finished subunits out to the cytoplasm through the nuclear pores',
    ],
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'In humans, the genes that build the nucleolus (ribosomal DNA) sit on the short arms of five chromosomes: 13, 14, 15, 21 and 22.',
    funFactSource: NOR_GENES_DEV_2019,
    focus: [-2.85, -0.2, 0.15],
    focusDistance: 3.5,
  },
  chromatin: {
    id: 'chromatin',
    name: 'Chromatin',
    category: 'control',
    color: '#8e5bb5',
    summary: 'DNA combined with proteins. When the cell prepares to divide, chromatin condenses into visible chromosomes.',
    functions: [
      'Packages the cell’s DNA inside the nucleus',
      'Forms the chromosomes: human body cells have 46',
    ],
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'The basic packing unit is the nucleosome: about 146 base pairs of DNA wrapped around a core of eight histone proteins (two each of H2A, H2B, H3 and H4).',
    funFactSource: COOPER_CHROMATIN,
    focus: [-2.0, 0.6, 0],
    focusDistance: 4,
    labelAt: [-1.6, 0.9, 0.5],
  },
  roughER: {
    id: 'roughER',
    name: 'Rough endoplasmic reticulum',
    category: 'endomembrane',
    color: '#7d8fd8',
    summary:
      'A network of membrane sacs whose surface is studded with ribosomes. Its membrane is continuous with the nuclear envelope.',
    functions: [
      'Its ribosomes make proteins and insert them into the ER, where they are folded and modified',
      'Adds sugar chains to proteins (glycosylation)',
      'Makes phospholipids for cell membranes',
    ],
    sources: [OPENSTAX_BIO_4_4, OPENSTAX_AP_3_2],
    funFact:
      'Rough ER is especially abundant in cells that secrete proteins, such as liver and pancreas cells.',
    funFactSource: OPENSTAX_BIO_4_4,
    focus: [-0.4, 1.2, 0],
    focusDistance: 6,
    labelAt: [-0.25, 1.4, 0.6],
  },
  smoothER: {
    id: 'smoothER',
    name: 'Smooth endoplasmic reticulum',
    category: 'endomembrane',
    color: '#6f86d0',
    summary: 'The part of the ER with few or no ribosomes on its surface.',
    functions: [
      'Makes lipids, phospholipids and steroid hormones',
      'Detoxifies medications and poisons',
      'Stores calcium ions. In muscle cells this is the sarcoplasmic reticulum, which releases calcium to trigger contraction',
    ],
    sources: [OPENSTAX_BIO_4_4, OPENSTAX_AP_3_2],
    funFact:
      'In a classic rat study, treatment with the drug phenobarbital roughly doubled the volume of smooth ER in liver cells, along with the enzymes that break the drug down.',
    funFactSource: BOLENDER_WEIBEL_1973,
    focus: [1.1, -0.9, 0],
    focusDistance: 4.2,
    labelAt: [1.3, -0.6, 0.6],
  },
  ribosomes: {
    id: 'ribosomes',
    name: 'Ribosomes',
    category: 'endomembrane',
    color: '#a3202f',
    summary:
      'Small structures made of a large and a small subunit that carry out protein synthesis. Some float free in the cytoplasm; others are attached to membranes like the rough ER.',
    functions: [
      'Carry out protein synthesis, building the proteins the cell needs',
      'Are especially numerous in cells that make lots of protein, such as pancreas cells',
    ],
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'The part of the ribosome that links amino acids together is made of RNA, not protein. The ribosome is a ribozyme, an RNA enzyme.',
    funFactSource: CECH_2000,
    focus: [-0.2, -0.6, 0],
    focusDistance: 2.6,
    labelAt: [-0.15, -0.4, 0.6],
  },
  golgi: {
    id: 'golgi',
    name: 'Golgi apparatus',
    category: 'endomembrane',
    color: '#ef8fa0',
    summary:
      'A stack of flattened membrane sacs. The cis face (closer to the ER) receives material; the trans face ships it out.',
    functions: [
      'Modifies proteins and lipids, most commonly by adding short sugar chains',
      'Sorts and packages its products into vesicles that bud from the trans face',
      'Packages digestive enzymes into new lysosomes',
    ],
    sources: [OPENSTAX_BIO_4_4, OPENSTAX_AP_3_2],
    funFact:
      'Camillo Golgi reported this organelle in 1898. For decades many scientists thought it was an artefact of his staining method, until electron microscopy confirmed it in the 1950s.',
    funFactSource: GOLGI_HISTORY_1998,
    focus: [-2.7, -2.95, 0],
    focusDistance: 4.5,
    labelAt: [-3.0, -2.6, 0.6],
  },
  golgiVesicle: {
    id: 'golgiVesicle',
    name: 'Golgi vesicles',
    category: 'endomembrane',
    color: '#f48fb1',
    summary: 'Small membrane sacs that carry cargo between compartments of the cell.',
    functions: [
      'Transport vesicles carry new proteins from the rough ER to the cis face of the Golgi',
      'Vesicles from the trans face carry finished products to other parts of the cell or to the plasma membrane',
      'Vesicle membranes can fuse with other membranes to deliver their contents',
    ],
    sources: [OPENSTAX_BIO_4_4, OPENSTAX_BIO_4_3],
    funFact:
      'Vesicles carry v-SNARE proteins and target membranes carry matching t-SNAREs. The two pair up specifically to fuse the vesicle with the right membrane.',
    funFactSource: LODISH_SNARE,
    focus: [-1.65, -3.25, 0.1],
    focusDistance: 2.6,
  },
  secretoryVesicle: {
    id: 'secretoryVesicle',
    name: 'Secretory vesicle',
    category: 'endomembrane',
    color: '#f2a541',
    summary: 'A vesicle that buds from the trans face of the Golgi and carries products to the plasma membrane.',
    functions: [
      'Fuses with the plasma membrane to release its contents outside the cell (exocytosis)',
      'Delivers some of its contents to other parts of the cell',
    ],
    sources: [OPENSTAX_BIO_4_4],
    funFact:
      'At nerve endings, calcium entering during an electrical signal triggers vesicles to fuse and release neurotransmitter in less than a millisecond.',
    funFactSource: SUDHOF_2013,
    focus: [2.0, -4.1, 0.2],
    focusDistance: 3,
  },
  mitochondria: {
    id: 'mitochondria',
    name: 'Mitochondria',
    category: 'energy',
    color: '#ef8b3a',
    summary:
      'Oval organelles with a double membrane. The inner membrane folds into cristae, and the space it encloses is called the matrix.',
    functions: [
      'Produce ATP, the cell’s main energy currency, through cellular respiration',
      'Have their own DNA and ribosomes',
      'Are more numerous in cells that use a lot of energy: a neuron can have over a thousand',
    ],
    sources: [OPENSTAX_BIO_4_3, OPENSTAX_AP_3_2],
    funFact:
      'Human mitochondria carry their own small genome, about 16,500 base pairs long, with 37 genes that are all essential for normal mitochondrial function.',
    funFactSource: MEDLINEPLUS_MTDNA,
    focus: [0.4, 3.15, 0.1],
    focusDistance: 3.4,
  },
  lysosome: {
    id: 'lysosome',
    name: 'Lysosomes',
    category: 'digestion',
    color: '#f06292',
    summary:
      'The cell’s digestive and recycling compartments, filled with enzymes that work only in their acidic interior (about pH 5, compared with about 7.2 in the cytosol).',
    functions: [
      'Digest unneeded components, including the cell’s own structures (autophagy, “self-eating”)',
      'Destroy bacteria and other material engulfed by the cell',
      'Their enzymes are inactive at neutral pH, which protects the cell if a lysosome leaks',
    ],
    sources: [OPENSTAX_BIO_4_4, OPENSTAX_AP_3_2, COOPER_LYSOSOMES],
    funFact:
      'In Tay-Sachs disease, a lysosomal enzyme (beta-hexosaminidase A) does not work, so a fatty substance called GM2 ganglioside builds up and damages nerve cells.',
    funFactSource: MEDLINEPLUS_TAY_SACHS,
    focus: [3.0, -1.9, 0.1],
    focusDistance: 3,
  },
  peroxisome: {
    id: 'peroxisome',
    name: 'Peroxisomes',
    category: 'digestion',
    color: '#9ccc65',
    summary: 'Small, round organelles bounded by a single membrane.',
    functions: [
      'Break down fatty acids and amino acids',
      'Detoxify poisons, for example alcohol in liver cells',
      'Their reactions make hydrogen peroxide, which their enzymes convert into water and oxygen',
    ],
    sources: [OPENSTAX_BIO_4_3, OPENSTAX_AP_3_2],
    funFact:
      'Most peroxisome proteins carry a short “SKL” tag at their tail end. Unusually, peroxisomes can import proteins that are already fully folded.',
    funFactSource: SKOWYRA_RAPOPORT_2022,
    focus: [3.1, 1.6, 0.1],
    focusDistance: 2.6,
  },
  vacuole: {
    id: 'vacuole',
    name: 'Vacuole',
    category: 'digestion',
    color: '#d5d9ec',
    summary:
      'A membrane-bound sac for storage and transport, somewhat larger than a vesicle. Unlike vesicle membranes, vacuole membranes do not fuse with other membranes.',
    functions: ['Stores materials', 'Helps transport materials within the cell'],
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'Plant cells have a large central vacuole that takes up most of the cell’s volume. Animal cells like this one do not.',
    funFactSource: OPENSTAX_BIO_4_3,
    focus: [-0.5, -3.55, 0],
    focusDistance: 3,
  },
  centrosome: {
    id: 'centrosome',
    name: 'Centrosome',
    category: 'cytoskeleton',
    color: '#b08a6a',
    summary:
      'The main microtubule-organising centre of animal cells, found near the nucleus. It holds two centrioles at right angles; each centriole is a cylinder of nine triplets of microtubules.',
    functions: ['Organises microtubules', 'Duplicates before cell division'],
    sources: [OPENSTAX_BIO_4_3, OPENSTAX_BIO_4_5],
    funFact:
      'Its exact role in division is still unclear: cells whose centrosome is removed can still divide, and plant cells have no centrosomes at all.',
    funFactSource: OPENSTAX_BIO_4_3,
    focus: [1.6, 1.4, 0.1],
    focusDistance: 2.4,
  },
  microtubule: {
    id: 'microtubule',
    name: 'Microtubules',
    category: 'cytoskeleton',
    color: '#cbb89d',
    typicalSize: '~25 nm diameter',
    summary:
      'The widest cytoskeleton fibres: hollow tubes whose walls are made of 13 strands of α- and β-tubulin.',
    functions: [
      'Help the cell resist compression',
      'Act as tracks along which vesicles move',
      'Pull the copied chromosomes apart when the cell divides',
      'Build cilia, flagella and centrioles',
    ],
    sources: [OPENSTAX_BIO_4_5],
    funFact:
      'The cancer drug paclitaxel (Taxol) binds microtubules and stops them from taking apart, which blocks cell division.',
    funFactSource: STATPEARLS_PACLITAXEL,
    focus: [2.6, 2.0, 0.2],
    focusDistance: 4,
    labelAt: [2.3, 1.9, 0.5],
  },
  microfilament: {
    id: 'microfilament',
    name: 'Microfilaments',
    category: 'cytoskeleton',
    color: '#7cb342',
    typicalSize: '~7 nm diameter',
    summary:
      'The thinnest cytoskeleton fibres, made of two twisted strands of actin. A dense layer of them (the cortex) lies just under the plasma membrane.',
    functions: [
      'Power cell movement and changes of shape',
      'Pinch the cell in two during division',
      'With the motor protein myosin, drive muscle contraction',
    ],
    sources: [OPENSTAX_BIO_4_5],
    funFact:
      'Actin is one of the most abundant proteins in eukaryotic cells: about 10% of all protein in muscle cells and 1–5% in other cells.',
    funFactSource: LODISH_ACTIN,
    focus: [4.6, 1.5, 0.2],
    focusDistance: 3.6,
    labelAt: [5.2, 1.6, 0.3],
  },
  intermediateFilament: {
    id: 'intermediateFilament',
    name: 'Intermediate filaments',
    category: 'cytoskeleton',
    color: '#b07aa1',
    typicalSize: '8–10 nm diameter',
    summary:
      'Rope-like fibres made of several intertwined protein strands. They are the most varied group of cytoskeleton proteins; keratin is an example.',
    functions: [
      'Bear tension and help the cell keep its shape',
      'Anchor the nucleus and other organelles in place',
      'Play a purely structural role (no part in cell movement)',
    ],
    sources: [OPENSTAX_BIO_4_5, MEDLINEPLUS_LMNA],
    funFact:
      'Lamin A, an intermediate filament protein that helps shape the nucleus, is altered in Hutchinson-Gilford progeria syndrome, which causes rapid ageing that begins in childhood.',
    funFactSource: MEDLINEPLUS_PROGERIA,
    focus: [-1.0, 3.0, 0.2],
    focusDistance: 4,
    labelAt: [-1.2, 3.5, 0.3],
  },
}

export const ORGANELLE_LIST: OrganelleInfo[] = ORGANELLE_IDS.map((id) => ORGANELLES[id])
