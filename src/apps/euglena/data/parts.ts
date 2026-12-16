import type { Vector3Tuple } from 'three'
import type { PartInfo } from '../../../engine/types'
import {
  BOUCK_1978,
  COOPER_LYSOSOMES,
  GOLGI_HISTORY_1998,
  ISEKI_2002,
  LEANDER_2017,
  OPENSTAX_BIO_3_2,
  OPENSTAX_BIO_4_3,
  OPENSTAX_BIO_4_4,
  OPENSTAX_BIO_4_5,
  PFR_SPRING_2012,
  TOL_EUGLENIDA,
  TRYPANOSOME_DMT,
  WIKI_EUGLENA,
  WIKI_EUGLENID,
} from '../../../sources'
import { CHLOROPLASTS } from './layout'

export const EUGLENA_CATEGORIES = {
  surface: 'Cell surface',
  movement: 'Flagella & movement',
  sensing: 'Light & water',
  control: 'Control centre',
  processing: 'Making, eating & digesting',
  energy: 'Photosynthesis & energy',
} as const

export type EuglenaCategory = keyof typeof EUGLENA_CATEGORIES

export const EUGLENA_PART_IDS = [
  'pellicle',
  'muciferousBodies',
  'dorsalFlagellum',
  'axoneme',
  'paraflagellarRod',
  'mastigonemes',
  'ventralFlagellum',
  'flagellarPocket',
  'ventralRoot',
  'paraxialSwelling',
  'eyespot',
  'contractileVacuole',
  'nucleus',
  'nucleolus',
  'endoplasmicReticulum',
  'golgi',
  'feedingApparatus',
  'phagosome',
  'lysosome',
  'plastidMembranes',
  'thylakoids',
  'pyrenoid',
  'paramylon',
  'mitochondrion',
] as const

export type EuglenaPartId = (typeof EUGLENA_PART_IDS)[number]

export type EuglenaPartInfo = PartInfo & { id: EuglenaPartId; category: EuglenaCategory }

const plastid = (i: number, dx = 0, dy = 0, dz = 0): Vector3Tuple => {
  const p = CHLOROPLASTS[i].position
  return [p.x + dx, p.y + dy, p.z + dz]
}

const PHAGOTROPH_NOTE =
  'This structure belongs to the general euglenid body plan shown in the diagram. Euglena itself feeds by photosynthesis or by absorbing dissolved organic substances (osmotrophy); in photosynthetic and osmotrophic euglenids the feeding apparatus is highly reduced.'

export const EUGLENA_PARTS: Record<EuglenaPartId, EuglenaPartInfo> = {
  // ------------------------------------------------------------------ surface
  pellicle: {
    id: 'pellicle',
    name: 'Pellicular strips (pellicle)',
    category: 'surface',
    color: '#f3cf63',
    summary:
      'Euglena has no cell wall. Instead, its surface is a pellicle: protein strips, made mostly of proteins called articulins, lying just beneath the cell membrane and supported by microtubules. In Euglena the strips spiral around the cell.',
    functions: [
      'Gives the cell its shape while still letting it bend and change shape',
      'Neighbouring strips slide past each other to produce “metaboly” (euglenid motion), a pulsing change of shape',
      'Before the cell divides, the number of strips doubles, so each daughter cell usually gets the parent’s number',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017],
    funFact:
      'Euglenids have anywhere from 4 or 5 strips (some tiny species) to about 120 (some very large ones). Cells with 4–12 strips are rigid, while most cells with 16 or more strips can perform metaboly.',
    funFactSource: LEANDER_2017,
    focus: [0, 0, 0],
    focusDistance: 13,
    labelAt: [2.05, 0.2, 0.5],
  },
  muciferousBodies: {
    id: 'muciferousBodies',
    name: 'Muciferous bodies (mucocysts)',
    category: 'surface',
    color: '#4fbf7f',
    summary:
      'Small sacs lying beneath the pellicle in rows that follow the strips. They contain mucilaginous (slimy) threads.',
    functions: [
      'Store mucilage beneath pores in the grooves between pellicle strips',
      'Found in some, but not all, groups of Euglena',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017],
    funFact:
      'Whether a Euglena has mucocysts, and whether they are spherical or spindle-shaped, is one of the features used to tell species apart.',
    funFactSource: WIKI_EUGLENA,
    focus: [1.6, -1.4, 0.5],
    focusDistance: 2.2,
    labelAt: [1.45, -1.6, 0.8],
  },

  // ------------------------------------------------------------------ movement
  dorsalFlagellum: {
    id: 'dorsalFlagellum',
    name: 'Dorsal flagellum',
    category: 'movement',
    color: '#9bbf7a',
    summary:
      'The long, whip-like flagellum that emerges from the front of the cell. Euglena has two flagella rooted in a reservoir at the front; in most photosynthetic euglenids, only this dorsal one emerges.',
    functions: [
      'May help the cell swim (the long flagellum is visible with a light microscope)',
      'Carries the light-sensing paraxial swelling near its base',
      'Contains an axoneme and a paraflagellar rod, and is covered in fine hairs',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017],
    funFact:
      'Some marine relatives of Euglena (the Eutreptiales) have two emergent flagella, and a few have four.',
    funFactSource: LEANDER_2017,
    focus: [-2.0, 4.4, 0],
    focusDistance: 7,
    labelAt: [-1.2, 6.1, 0.3],
  },
  axoneme: {
    id: 'axoneme',
    name: 'Axoneme',
    category: 'movement',
    color: '#4f9a35',
    summary:
      'The core of each flagellum: a “9 + 2” array of microtubules, with nine doublets arranged in a ring around a central pair.',
    functions: [
      'Forms the internal skeleton of the flagellum',
      'The same structure is found in flagella and cilia across eukaryotes',
    ],
    sources: [OPENSTAX_BIO_4_5],
    funFact:
      'Human sperm tails and the cilia lining your airways are built on the same 9 + 2 pattern as the Euglena flagellum.',
    funFactSource: OPENSTAX_BIO_4_5,
    focus: [-0.6, 5.55, 0.2],
    focusDistance: 1.6,
    labelAt: [-0.75, 5.85, 0.4],
  },
  paraflagellarRod: {
    id: 'paraflagellarRod',
    name: 'Paraflagellar rod',
    category: 'movement',
    color: '#8ac7e6',
    summary:
      'A rod of protein filaments that runs alongside the axoneme inside the flagellum. In euglenids, the dorsal flagellum’s rod has a whorled structure that looks tubular in cross-section, while the ventral flagellum’s rod is a three-dimensional lattice.',
    functions: [
      'Makes euglenid flagella conspicuously thick under the light microscope',
      'In related trypanosomes it is attached along the axoneme and is required for normal motility',
    ],
    sources: [LEANDER_2017, TOL_EUGLENIDA, PFR_SPRING_2012],
    funFact:
      'This rod is found only in Euglenozoa: Euglena shares it with trypanosomes, parasites that cause severe disease in humans and other mammals. In trypanosomes it gives the flagellum elastic resistance against bending.',
    funFactSource: TRYPANOSOME_DMT,
    focus: [-0.3, 5.35, 0.2],
    focusDistance: 1.4,
    labelAt: [0.25, 5.45, 0.4],
  },
  mastigonemes: {
    id: 'mastigonemes',
    name: 'Mastigonemes (flagellar hairs)',
    category: 'movement',
    color: '#6c8f4c',
    summary: 'Fine hair-like filaments that coat the surface of the flagellum, arranged in rows and tufts.',
    functions: [
      'Rows of hairs are firmly attached to the axoneme microtubules or to the paraflagellar rod',
      'Euglena has two types: longer hairs (about 3 µm) that attach to the paraflagellar rod, and shorter ones (about 1.5 µm)',
    ],
    sources: [BOUCK_1978, LEANDER_2017],
    funFact: 'A single Euglena flagellum is coated with about 30,000 of these fine filaments.',
    funFactSource: BOUCK_1978,
    focus: [-2.9, 4.6, 0],
    focusDistance: 2.2,
    labelAt: [-3.5, 4.9, 0.2],
  },
  ventralFlagellum: {
    id: 'ventralFlagellum',
    name: 'Ventral flagellum',
    category: 'movement',
    color: '#7ea65a',
    summary:
      'The second flagellum. In Euglena it is typically very short and stays inside the reservoir without emerging; in most photosynthetic euglenids it is reduced or absent.',
    functions: [
      'In euglenids where it is long, it bends to run toward the back of the cell',
      'Its paraflagellar rod is a three-dimensional lattice',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017],
    funFact:
      'In many gliding euglenids that eat other cells, the ventral flagellum trails behind and is used for gliding along surfaces.',
    funFactSource: WIKI_EUGLENID,
    focus: [0.33, 2.9, 0.05],
    focusDistance: 1.6,
    labelAt: [0.55, 2.75, 0.4],
  },
  flagellarPocket: {
    id: 'flagellarPocket',
    name: 'Flagellar pocket (reservoir & vestibulum)',
    category: 'movement',
    color: '#c9a86a',
    summary:
      'A pocket at the front of the cell from which the flagella arise. In photosynthetic euglenids like Euglena it is enlarged into a “reservoir” that opens to the outside through a narrower “canal”. The diagram labels its entrance as the vestibulum.',
    functions: [
      'Holds the basal bodies where both flagella are rooted',
      'In freshwater euglenids, contractile vacuoles sit beside it',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017, WIKI_EUGLENID],
    funFact:
      'In some species, such as Euglena mutabilis, both flagella stay inside the reservoir, so you can’t see them with a light microscope.',
    funFactSource: WIKI_EUGLENA,
    focus: [0.15, 3.4, 0],
    focusDistance: 3,
    labelAt: [0.2, 4.15, 0.5],
  },
  ventralRoot: {
    id: 'ventralRoot',
    name: 'Ventral root',
    category: 'movement',
    color: '#9a8660',
    summary:
      'A band of microtubules (a flagellar root) that arises from the side of the ventral basal body. Euglenids have three flagellar roots: dorsal, intermediate and ventral.',
    functions: [
      'Is one of the three microtubule roots attached to the flagellar basal bodies',
      'In euglenids that eat other cells, the microtubules of the feeding apparatus originate from the ventral root',
    ],
    sources: [LEANDER_2017, WIKI_EUGLENID],
    funFact:
      'The flagellar roots organise the cell’s skeleton: the pellicle’s microtubules originate together with the dorsal root.',
    funFactSource: LEANDER_2017,
    focus: [-0.15, 1.85, 0],
    focusDistance: 2.4,
    labelAt: [-0.25, 1.6, 0.4],
  },

  // ------------------------------------------------------------------ sensing
  paraxialSwelling: {
    id: 'paraxialSwelling',
    name: 'Paraxial swelling (photoreceptor)',
    category: 'sensing',
    color: '#9a6b3d',
    summary:
      'A swelling at the base of the emergent dorsal flagellum, inside the reservoir, also called the paraflagellar body. It is the cell’s light-sensing organelle.',
    functions: [
      'Detects light, working with the eyespot so the cell can orient to light',
      'Lets Euglena swim toward light or turn away from strong light',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017, ISEKI_2002],
    funFact:
      'Its light sensor is a blue-light receptor called photoactivated adenylyl cyclase (PAC), which turns light directly into a chemical signal. Switching off PAC stops Euglena avoiding sudden bright light.',
    funFactSource: ISEKI_2002,
    focus: [0.2, 3.25, 0],
    focusDistance: 1.4,
    labelAt: [0.2, 3.55, 0.45],
  },
  eyespot: {
    id: 'eyespot',
    name: 'Eyespot (stigma)',
    category: 'sensing',
    color: '#d2452c',
    summary:
      'A red-orange cluster of carotenoid pigment granules near the reservoir. It is not thought to be light-sensitive itself.',
    functions: [
      'Shades the paraxial swelling as the cell rotates while swimming',
      'This shading lets the cell detect the direction of light and steer toward it (phototaxis)',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017],
    funFact:
      'Unlike the eyespots of many algae, the euglenid eyespot sits free in the cytoplasm instead of being embedded inside a chloroplast.',
    funFactSource: LEANDER_2017,
    focus: [0.68, 3.25, 0.15],
    focusDistance: 1.8,
    labelAt: [1.0, 3.5, 0.45],
  },
  contractileVacuole: {
    id: 'contractileVacuole',
    name: 'Contractile vacuole',
    category: 'sensing',
    color: '#8cd3f5',
    summary: 'A water-collecting vacuole next to the reservoir.',
    functions: ['Regulates the amount of water inside the cell'],
    sources: [WIKI_EUGLENA, WIKI_EUGLENID],
    funFact: 'Contractile vacuoles are a feature of freshwater euglenids, where they sit right beside the reservoir.',
    funFactSource: LEANDER_2017,
    focus: [0.82, 2.45, 0],
    focusDistance: 2.2,
    labelAt: [1.2, 2.45, 0.4],
  },

  // ------------------------------------------------------------------ control
  nucleus: {
    id: 'nucleus',
    name: 'Nucleus',
    category: 'control',
    color: '#d9a35a',
    summary:
      'A single large nucleus with a conspicuous nucleolus and permanently condensed chromosomes, which give it a lumpy look under a light microscope.',
    functions: [
      'Stores the cell’s genetic material',
      'Its envelope stays intact during mitosis, and the spindle forms inside the nucleus',
      'Division starts with mitosis, followed by lengthwise splitting of the cell (binary fission)',
    ],
    sources: [LEANDER_2017, WIKI_EUGLENA, OPENSTAX_BIO_4_3],
    funFact:
      'Euglenid chromosomes stay condensed all the time, even between divisions. In human cells, chromosomes become distinct mainly when the cell prepares to divide.',
    funFactSource: LEANDER_2017,
    focus: [0, -0.35, 0],
    focusDistance: 4.5,
    labelAt: [0.45, -1.0, 0.9],
  },
  nucleolus: {
    id: 'nucleolus',
    name: 'Nucleolus',
    category: 'control',
    color: '#d4572a',
    summary: 'A conspicuous, roughly central body inside the nucleus.',
    functions: ['Assembles ribosomal RNA and proteins into ribosome subunits'],
    sources: [LEANDER_2017, OPENSTAX_BIO_4_3],
    funFact:
      'In euglenids the nucleolus does not break down during mitosis. Instead it stretches out and divides in two.',
    funFactSource: LEANDER_2017,
    focus: [0.05, -0.4, 0.05],
    focusDistance: 2.2,
    labelAt: [0.1, -0.25, 0.5],
  },

  // ------------------------------------------------------------------ processing
  endoplasmicReticulum: {
    id: 'endoplasmicReticulum',
    name: 'Endoplasmic reticulum',
    category: 'processing',
    color: '#b0607e',
    summary:
      'A network of membrane sacs and tubes. Parts studded with ribosomes (rough ER) make proteins; parts without (smooth ER) make lipids.',
    functions: [
      'Makes and modifies proteins (rough ER)',
      'Makes lipids and phospholipids (smooth ER)',
    ],
    sources: [OPENSTAX_BIO_4_4],
    funFact: 'The ER membrane is continuous with the outer membrane of the nuclear envelope.',
    funFactSource: OPENSTAX_BIO_4_4,
    focus: [0, 1.0, 0],
    focusDistance: 3.5,
    labelAt: [-0.35, 1.05, 0.5],
  },
  golgi: {
    id: 'golgi',
    name: 'Golgi apparatus',
    category: 'processing',
    color: '#6fb6e8',
    summary: 'Stacks of flattened membrane sacs (cisternae). In euglenids they are usually elaborate, with many cisternae.',
    functions: [
      'Modifies proteins and lipids, for example by adding sugar chains',
      'Sorts and packages its products into vesicles',
    ],
    sources: [LEANDER_2017, OPENSTAX_BIO_4_4],
    funFact:
      'Camillo Golgi reported this organelle in 1898. For decades many scientists thought it was an artefact of his staining method, until electron microscopy confirmed it in the 1950s.',
    funFactSource: GOLGI_HISTORY_1998,
    focus: [0.95, 1.5, 0.1],
    focusDistance: 2.2,
    labelAt: [1.3, 1.65, 0.45],
  },
  feedingApparatus: {
    id: 'feedingApparatus',
    name: 'Feeding apparatus',
    category: 'processing',
    color: '#b49a5c',
    summary:
      'In euglenids that eat other cells, a feeding structure made of two robust rods of ordered microtubules, with four to five folded vanes between them.',
    note: PHAGOTROPH_NOTE,
    functions: [
      'Captures prey and ingests it, usually whole',
      'Its microtubules originate from the ventral flagellar root',
    ],
    sources: [LEANDER_2017, WIKI_EUGLENA],
    funFact:
      'In the euglenid Entosiphon, the vanes open like the blades of a pinwheel during prey capture, and the rods form an extendable siphon.',
    funFactSource: LEANDER_2017,
    focus: [-0.47, 3.0, 0],
    focusDistance: 2.8,
    labelAt: [-0.95, 3.4, 0.5],
  },
  phagosome: {
    id: 'phagosome',
    name: 'Phagosome (food vacuole)',
    category: 'processing',
    color: '#e8b9a8',
    summary:
      'A membrane-bound vacuole holding food that the cell has taken in. In euglenids that eat other cells, prey enters such a vacuole after capture.',
    note: PHAGOTROPH_NOTE,
    functions: ['Holds engulfed food until it is digested', 'Fuses with lysosomes, whose enzymes digest the contents'],
    sources: [LEANDER_2017, OPENSTAX_BIO_4_4, WIKI_EUGLENA],
    funFact:
      'The euglenid Peranema can feed by myzocytosis: instead of swallowing prey whole, it draws the prey’s contents into a phagosome.',
    funFactSource: LEANDER_2017,
    focus: [-1.25, 0.95, -0.1],
    focusDistance: 2,
    labelAt: [-1.55, 1.25, 0.4],
  },
  lysosome: {
    id: 'lysosome',
    name: 'Lysosome',
    category: 'processing',
    color: '#f1c7d6',
    summary: 'A small digestive compartment filled with enzymes that break down large molecules.',
    functions: [
      'Digests material brought in by the cell and worn-out cell parts',
      'Its enzymes only work in its acidic interior',
    ],
    sources: [OPENSTAX_BIO_4_4, COOPER_LYSOSOMES],
    funFact:
      'Lysosome enzymes work at about pH 5 but not at the neutral pH (about 7.2) of the rest of the cell, so a leaking lysosome does little harm.',
    funFactSource: COOPER_LYSOSOMES,
    focus: [-1.55, 0.55, 0.15],
    focusDistance: 1.5,
    labelAt: [-1.8, 0.45, 0.5],
  },

  // ------------------------------------------------------------------ energy
  plastidMembranes: {
    id: 'plastidMembranes',
    name: 'Plastid membranes (3, secondary)',
    category: 'energy',
    color: '#8cc76a',
    summary:
      'Euglena chloroplasts are surrounded by three membranes, while plant and green-algal chloroplasts have two. They contain chlorophylls a and b.',
    functions: [
      'Enclose the photosynthetic machinery, letting Euglena make its own food',
      'Most Euglena can switch between photosynthesis and absorbing dissolved food (mixotrophy)',
    ],
    sources: [WIKI_EUGLENA, LEANDER_2017],
    funFact:
      'The extra membrane is a clue to its origin: a euglenid engulfed a green alga (related to Pyramimonas) and kept it as its chloroplast. This is called secondary endosymbiosis.',
    funFactSource: LEANDER_2017,
    focus: plastid(1),
    focusDistance: 2.2,
    labelAt: plastid(1, 0.3, 0.45, 0.5),
  },
  thylakoids: {
    id: 'thylakoids',
    name: 'Thylakoids',
    category: 'energy',
    color: '#3f8f3a',
    summary: 'Flattened membrane sacs inside the chloroplast. In euglenids they are arranged in stacks of three.',
    functions: ['Site of the light-dependent reactions of photosynthesis'],
    sources: [LEANDER_2017, WIKI_EUGLENID],
    funFact: 'The chloroplast of Euglena gracilis has its own small genome, about 143 kilobases long.',
    funFactSource: LEANDER_2017,
    focus: plastid(2),
    focusDistance: 2.2,
    labelAt: plastid(2, -0.3, 0.45, 0.5),
  },
  pyrenoid: {
    id: 'pyrenoid',
    name: 'Pyrenoid',
    category: 'energy',
    color: '#1f5e2a',
    summary:
      'A dense region in the chloroplast and a centre of carbon fixation. Most photosynthetic euglenids have one; it can be capped with paramylon on one side or on both sides.',
    functions: ['Fixes carbon during photosynthesis', 'Is used to make paramylon, the cell’s energy store'],
    sources: [WIKI_EUGLENID, WIKI_EUGLENA, LEANDER_2017],
    funFact:
      'Some genera (Discoplastis, Lepocinclis, Phacus and Euglenaformis) have no pyrenoids at all, and pyrenoid type helps scientists tell groups apart.',
    funFactSource: LEANDER_2017,
    focus: plastid(4),
    focusDistance: 1.8,
    labelAt: plastid(4, 0.35, 0.3, 0.5),
  },
  paramylon: {
    id: 'paramylon',
    name: 'Paramylon granules',
    category: 'energy',
    color: '#f3ecc8',
    summary:
      'The main storage carbohydrate of most (perhaps all) euglenids: a distinctive β-1,3-glucan stored as granules, which can be small or very large, scattered through the cytoplasm.',
    functions: [
      'Stores energy made by photosynthesis',
      'Can also form caps on the pyrenoid (one cap or two)',
    ],
    sources: [LEANDER_2017, WIKI_EUGLENA],
    funFact:
      'Paramylon and plant starch are both made of glucose, but they are linked differently: β-1,3 links in paramylon versus α-1,4 (and α-1,6) links in starch.',
    funFactSource: OPENSTAX_BIO_3_2,
    focus: [0.35, -2.6, 0],
    focusDistance: 3,
    labelAt: [-0.3, -2.7, 0.6],
  },
  mitochondrion: {
    id: 'mitochondrion',
    name: 'Mitochondrion (discoid cristae)',
    category: 'energy',
    color: '#a0505a',
    summary:
      'The cell’s ATP producer. Its inner folds (cristae) are paddle-shaped, “discoidal” plates, a feature shared with other euglenozoans.',
    functions: ['Produces ATP, the energy currency of the cell'],
    sources: [LEANDER_2017, WIKI_EUGLENA],
    funFact:
      'In Euglena gracilis the mitochondria form one large, branching (reticulated) network rather than many separate beans.',
    funFactSource: LEANDER_2017,
    focus: [-0.9, -1.2, -0.8],
    focusDistance: 3,
    labelAt: [-1.0, -2.4, -0.5],
  },
}

export const EUGLENA_PART_LIST: EuglenaPartInfo[] = EUGLENA_PART_IDS.map((id) => EUGLENA_PARTS[id])
