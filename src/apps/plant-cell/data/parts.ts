import type { Vector3Tuple } from 'three'
import type { PartInfo } from '../../../engine/types'
import {
  CESA_MICROTUBULES_RESEARCH,
  CORTICAL_MT_REVIEW,
  OPENSTAX_BIO_4_3,
  OPENSTAX_BIO_4_4,
  WIKI_AMYLOPLAST,
  WIKI_CELL_MEMBRANE,
  WIKI_CELL_WALL,
  WIKI_CHLOROPLAST,
  WIKI_CYTOKINESIS,
  WIKI_GOLGI,
  WIKI_LEAF,
  WIKI_NUCLEAR_PORE,
  WIKI_NUCLEOLUS,
  WIKI_PEROXISOME,
  WIKI_PLANT_CELL,
  WIKI_PLASMODESMA,
  WIKI_VACUOLE,
} from '../../../sources'
import { scatterInCytoplasm } from './layout'

export const PLANT_CELL_CATEGORIES = {
  wall: 'Wall & membrane',
  energy: 'Chloroplast & energy',
  storage: 'Vacuole & storage',
  nucleus: 'Nucleus',
  secretory: 'Protein & secretion',
  cytosol: 'Cytoplasm & skeleton',
} as const

export type PlantCellCategory = keyof typeof PLANT_CELL_CATEGORIES

export const PLANT_CELL_PART_IDS = [
  'cellWall',
  'plasmaMembrane',
  'plasmodesmata',
  'chloroplast',
  'thylakoids',
  'starchGrain',
  'mitochondrion',
  'vacuole',
  'tonoplast',
  'peroxisome',
  'nucleus',
  'nuclearEnvelope',
  'nuclearPore',
  'nucleolus',
  'ribosomes',
  'roughER',
  'smoothER',
  'golgiBody',
  'golgiVesicles',
  'smallVesicles',
  'cytoplasm',
  'cytoskeleton',
] as const

export type PlantCellPartId = (typeof PLANT_CELL_PART_IDS)[number]
export type PlantCellPartInfo = PartInfo & { id: PlantCellPartId; category: PlantCellCategory }

const at = (x: number, y: number, z: number): Vector3Tuple => [x, y, z]
const firstVesicle = scatterInCytoplasm(77, 18)[0]
const vesiclePoint: Vector3Tuple = firstVesicle ? [firstVesicle.x, firstVesicle.y, firstVesicle.z] : at(0, -1, -0.5)

export const PLANT_CELL_PARTS: Record<PlantCellPartId, PlantCellPartInfo> = {
  // ------------------------------------------------------------------ wall & membrane
  cellWall: {
    id: 'cellWall',
    name: 'Cell wall',
    category: 'wall',
    color: '#3f9a45',
    typicalSize: '0.1 to several µm thick',
    summary:
      'A tough but flexible layer outside the plasma membrane, built mainly of cellulose, hemicelluloses and pectin. In a growing cell this primary wall is thin and stretchable; some cells later add a thick secondary wall inside it, stiffened with lignin. Neighbouring cells are glued together by a pectin-rich middle lamella.',
    functions: [
      'Gives shape and support to cells, tissues and organs',
      'Resists the pressure of the water inside the cell, so the cell cannot burst',
      'Takes part in communication between cells and in interactions with microbes',
      'In the epidermis of leaves and stems, cutin is laid down outside it to form the cuticle',
    ],
    note: 'Drawn far thicker than a real primary wall so that it is visible. The middle lamella is not drawn.',
    sources: [WIKI_PLANT_CELL, WIKI_CELL_WALL, OPENSTAX_BIO_4_3],
    funFact:
      'Plant tissue looks rigid mainly because its cells are inflated with water, not because the walls are stiff. The walls themselves are flexible, which is why a wilting plant droops.',
    funFactSource: WIKI_CELL_WALL,
    focus: at(-6.5, 3.4, 0.2),
    focusDistance: 8,
    labelAt: at(-7.1, 3.0, 0.3),
  },
  plasmaMembrane: {
    id: 'plasmaMembrane',
    name: 'Plasma membrane',
    category: 'wall',
    color: '#ffd83d',
    summary:
      'The thin lipid-bilayer membrane that encloses the living contents of the cell, just inside the wall. Membrane proteins sit in it, including the cellulose synthase complexes that make the cellulose fibres of the wall at the cell surface.',
    functions: [
      'Separates the cell interior from its surroundings and is semipermeable: small, uncharged molecules cross more easily than large or charged ones',
      'Channels, pumps and transporters in it move ions and molecules that cannot cross the bilayer directly',
      'Cellulose synthase complexes in the membrane spin out the cellulose microfibrils of the wall',
      'It continues from cell to cell as the lining of every plasmodesma',
    ],
    note: 'The small rings on the inside face are cellulose synthase complexes (“rosettes”). Their number and spacing here are illustrative.',
    sources: [WIKI_CELL_MEMBRANE, WIKI_CELL_WALL, WIKI_PLASMODESMA, CESA_MICROTUBULES_RESEARCH],
    funFact: 'Plant membranes contain no cholesterol: other sterols do its job of keeping the membrane fluid.',
    funFactSource: WIKI_CELL_MEMBRANE,
    focus: at(6.4, -1.8, 0.1),
    focusDistance: 6,
    labelAt: at(6.6, -2.6, 0.2),
  },
  plasmodesmata: {
    id: 'plasmodesmata',
    name: 'Plasmodesmata',
    category: 'wall',
    color: '#e8a53a',
    typicalSize: 'Channel about 50–60 nm wide at its midpoint; roughly 1,000–100,000 per cell',
    summary:
      'Microscopic channels that pass through the walls of neighbouring cells and link their cytoplasm. Each is lined by the plasma membrane and has a central tube of endoplasmic reticulum, the desmotubule, with a fluid-filled sleeve around it.',
    functions: [
      'Let small molecules such as sugars, amino acids and ions pass from cell to cell without extra energy',
      'Carry proteins (including transcription factors), small RNAs and messenger RNA between cells',
      'Can be narrowed by callose, a polymer deposited at the neck of the channel',
      'Are used by viruses to spread from cell to cell',
    ],
    note: 'Shown as pit fields on the top and sides of the wall, reaching out to where a neighbouring cell would sit. Their number and positions are illustrative.',
    sources: [WIKI_PLASMODESMA, WIKI_PLANT_CELL],
    funFact:
      'Flowering Locus T, a protein that helps trigger flowering, is one of the proteins listed as moving through plasmodesmata, on its way from the leaves to the shoot tip.',
    funFactSource: WIKI_PLASMODESMA,
    focus: at(-0.4, 4.9, -1.3),
    focusDistance: 5.5,
    labelAt: at(-0.4, 5.6, -1.3),
  },

  // ------------------------------------------------------------------ chloroplast & energy
  chloroplast: {
    id: 'chloroplast',
    name: 'Chloroplast',
    category: 'energy',
    color: '#4fae4f',
    typicalSize: 'About 3–10 µm across and 1–3 µm thick in land plants',
    summary:
      'The organelle where photosynthesis happens: a lens-shaped body wrapped in two membranes. Its fluid stroma holds the thylakoid system, starch granules, a circular genome and its own ribosomes.',
    functions: [
      'Uses light, carbon dioxide and water to make sugar and oxygen (photosynthesis)',
      'The light reactions run in the thylakoid membranes; the Calvin cycle, which fixes CO₂ into sugars, runs in the stroma',
      'The inner membrane controls what passes in and out and is where fatty acids, lipids and carotenoids are made',
      'Its own DNA and ribosomes are a legacy of its origin as a cyanobacterium engulfed by an early cell',
    ],
    note: 'Three chloroplasts are drawn, as in the diagram. A plant cell can hold up to about 100.',
    sources: [WIKI_CHLOROPLAST, OPENSTAX_BIO_4_3],
    funFact:
      'Only about 100 genes remain in the chloroplast genome, and roughly 95% of its approximately 3,000 proteins are encoded by genes in the nucleus.',
    funFactSource: WIKI_CHLOROPLAST,
    focus: at(-5.5, 2.5, 0.05),
    focusDistance: 4.5,
    labelAt: at(-5.5, 3.4, 0.1),
  },
  thylakoids: {
    id: 'thylakoids',
    name: 'Thylakoid membrane',
    category: 'energy',
    color: '#2b8a3a',
    typicalSize: 'Granal thylakoids: discs about 300–600 nm across, 10–20 per stack',
    summary:
      'Flattened, membrane-bound sacs inside the chloroplast where the light reactions take place. In most vascular plants they are stacked into grana, and sheet-like stromal thylakoids wrap around the stacks and link them together.',
    functions: [
      'Their membranes hold the chlorophyll, in light-harvesting complexes of Photosystems I and II',
      'Capture light energy and run the light reactions of photosynthesis',
      'The stroma around them holds the Calvin cycle, which fixes CO₂ into sugars',
    ],
    note: 'Stacks here have 4–7 discs, fewer than real grana, so that each disc stays visible.',
    sources: [WIKI_CHLOROPLAST, OPENSTAX_BIO_4_3],
    funFact: 'The green of a leaf comes from chlorophyll, and that chlorophyll sits in the thylakoid membranes.',
    funFactSource: WIKI_LEAF,
    focus: at(-5.5, 2.5, 0.05),
    focusDistance: 3.2,
    labelAt: at(-5.2, 2.2, 0.25),
  },
  starchGrain: {
    id: 'starchGrain',
    name: 'Starch grain',
    category: 'energy',
    color: '#f6f1dc',
    typicalSize: 'Can take up about 15% of a chloroplast’s volume',
    summary:
      'A granule of starch, a storage carbohydrate built from glucose. In the chloroplast the granules sit in the stroma and are not enclosed by a membrane.',
    functions: [
      'Store carbohydrate made during the day, to be used at night',
      'Starch is also made and stored in colourless plastids called amyloplasts, common in roots and in tubers such as potato',
    ],
    note: 'Two grains per chloroplast, at the ends of the lens, is a drawing choice; number and position vary.',
    sources: [WIKI_CHLOROPLAST, WIKI_AMYLOPLAST],
    funFact:
      'Dense starch-filled amyloplasts settle to the bottom of gravity-sensing cells, and this settling is thought to be a key step in how plants sense which way is down.',
    funFactSource: WIKI_AMYLOPLAST,
    focus: at(-6.29, 1.86, 0.1),
    focusDistance: 2.6,
    labelAt: at(-6.6, 1.4, 0.2),
  },
  mitochondrion: {
    id: 'mitochondrion',
    name: 'Mitochondrion',
    category: 'energy',
    color: '#ef8b3a',
    summary:
      'The organelle where cellular respiration makes ATP from glucose and other nutrients, using oxygen and releasing carbon dioxide. Plant cells have mitochondria as well as chloroplasts: photosynthesis supplies the sugars that feed respiration in plant mitochondria.',
    functions: [
      'Make ATP by cellular respiration',
      'Are wrapped in an outer and an inner membrane, as chloroplasts are',
      'Have their own DNA and ribosomes, and are thought to descend from engulfed aerobic bacteria',
    ],
    note: 'Four are drawn cut open; real number, size and shape vary between cells.',
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'A plant cell carries the descendants of two different engulfed bacteria: mitochondria came from aerobic bacteria and chloroplasts from cyanobacteria.',
    funFactSource: OPENSTAX_BIO_4_3,
    focus: at(6.0, 1.9, 0.05),
    focusDistance: 3.5,
    labelAt: at(6.0, 2.8, 0.1),
  },

  // ------------------------------------------------------------------ vacuole & storage
  vacuole: {
    id: 'vacuole',
    name: 'Vacuole',
    category: 'storage',
    color: '#4a6bd0',
    typicalSize: 'Usually over 30% of the cell volume, up to about 80% in some cells',
    summary:
      'A large fluid-filled sac. Most mature plant cells have one big central vacuole, filled with cell sap: water with dissolved inorganic and organic molecules, including enzymes.',
    functions: [
      'Water enters by osmosis and presses the cell against its wall (turgor), keeping the cell firm and supporting upright plants',
      'Lets the cell grow larger mostly by filling with water, instead of making new cytoplasm',
      'Stores phosphorus and nitrogen and keeps some defensive chemicals apart from the rest of the cell',
      'Breaks down and recycles waste proteins and organelles: in plant cells, digestion happens here rather than in lysosomes',
    ],
    sources: [WIKI_VACUOLE, WIKI_PLANT_CELL, OPENSTAX_BIO_4_3],
    funFact:
      'In garlic, alliin and the enzyme alliinase form allicin only when the vacuole is broken open by damage, so the two chemicals stay apart while the cell is intact.',
    funFactSource: WIKI_VACUOLE,
    focus: at(-1.8, 0.4, -0.4),
    focusDistance: 9.5,
    labelAt: at(-1.8, 0.4, 0.3),
  },
  tonoplast: {
    id: 'tonoplast',
    name: 'Tonoplast',
    category: 'storage',
    color: '#9db4f4',
    summary:
      'The single membrane that surrounds the vacuole, also called the vacuolar membrane. It separates the cell sap from the cytoplasm and regulates what moves between them.',
    functions: [
      'Aquaporin proteins in it control the flow of water',
      'Active transport moves potassium ions in and out',
      'Pumping protons from the cytosol into the vacuole keeps the cytoplasm’s pH stable, makes the vacuole acidic and sets up a gradient that helps move nutrients',
    ],
    sources: [WIKI_VACUOLE],
    funFact: 'The botanist Hugo de Vries named the tonoplast in 1885.',
    funFactSource: WIKI_VACUOLE,
    focus: at(-3.95, -1.05, -0.4),
    focusDistance: 6,
    labelAt: at(-4.3, -1.3, 0.1),
  },
  peroxisome: {
    id: 'peroxisome',
    name: 'Peroxisome',
    category: 'storage',
    color: '#9ccc65',
    typicalSize: 'About 0.1–1 µm across',
    summary:
      'A small, round organelle with a single membrane, where oxidation reactions break down fatty acids and amino acids. The hydrogen peroxide these reactions release is converted to water and oxygen by the enzyme catalase.',
    functions: [
      'Break down very long-chain fatty acids: in plants and yeast this happens only in peroxisomes',
      'In germinating seeds, specialised peroxisomes called glyoxysomes convert stored fat into sugars',
      'Take part in photorespiration in leaves',
      'Plant peroxisomes also work in defence against pathogens and in stress responses',
    ],
    sources: [WIKI_PEROXISOME, OPENSTAX_BIO_4_3],
    funFact: 'Christian de Duve, who identified peroxisomes as organelles in 1966, named them after their role in peroxide metabolism.',
    funFactSource: WIKI_PEROXISOME,
    focus: at(-5.7, 0.1, 0.1),
    focusDistance: 3,
    labelAt: at(-5.7, 0.75, 0.2),
  },

  // ------------------------------------------------------------------ nucleus
  nucleus: {
    id: 'nucleus',
    name: 'Nucleus',
    category: 'nucleus',
    color: '#6f84d4',
    summary:
      'Usually the most prominent organelle. It houses the cell’s DNA and directs the synthesis of ribosomes and proteins. A double-membrane envelope with pores surrounds it, and the nucleolus sits inside.',
    functions: [
      'Stores the cell’s DNA',
      'Directs the making of ribosomes and proteins',
      'Contains the nucleolus, where ribosomal subunits are assembled',
    ],
    sources: [OPENSTAX_BIO_4_3],
    funFact:
      'Some plant cells work without a nucleus: the sieve tube elements of the phloem have none, and their metabolism is regulated by the neighbouring companion cells.',
    funFactSource: WIKI_PLANT_CELL,
    focus: at(3.7, -0.6, -0.2),
    focusDistance: 8,
    labelAt: at(3.2, 0.5, 0.35),
  },
  nuclearEnvelope: {
    id: 'nuclearEnvelope',
    name: 'Nuclear envelope',
    category: 'nucleus',
    color: '#7b8fe0',
    summary:
      'The double membrane (two phospholipid bilayers) that surrounds the nucleus. It is continuous with the endoplasmic reticulum.',
    functions: [
      'Separates the nucleoplasm from the cytoplasm',
      'Its pores control the passage of ions, molecules and RNA between the two',
      'Ribosomes can attach to its outer membrane',
    ],
    sources: [OPENSTAX_BIO_4_3],
    funFact: 'The nucleus, mitochondria and chloroplasts are all enclosed by two membranes.',
    funFactSource: OPENSTAX_BIO_4_3,
    focus: at(2.2, -1.5, -0.2),
    focusDistance: 4,
    labelAt: at(1.8, -1.9, 0.1),
  },
  nuclearPore: {
    id: 'nuclearPore',
    name: 'Nuclear pore',
    category: 'nucleus',
    color: '#2f3d8c',
    typicalSize: 'About 120 nm across (vertebrate measurement)',
    summary:
      'A large protein complex that forms a channel through the nuclear envelope. Ions, water and small proteins can diffuse through; larger cargo such as RNA and big proteins needs soluble transport receptors.',
    functions: [
      'Control traffic between the nucleoplasm and the cytoplasm',
      'Export the ribosomal subunits built in the nucleolus',
    ],
    note: 'Size and count come from vertebrate studies; the source gives no plant figures. A vertebrate nucleus typically has about 2,000 pores; 170 are drawn here.',
    sources: [WIKI_NUCLEAR_PORE, OPENSTAX_BIO_4_3],
    funFact: 'Each pore can carry up to about 1,000 translocations per second.',
    funFactSource: WIKI_NUCLEAR_PORE,
    focus: at(4.0, 1.15, -0.1),
    focusDistance: 3.5,
    labelAt: at(4.4, 1.7, 0.1),
  },
  nucleolus: {
    id: 'nucleolus',
    name: 'Nucleolus',
    category: 'nucleus',
    color: '#4a1f5c',
    summary:
      'The largest structure inside the nucleus, best known as the place where ribosomes are made. It forms around specific chromosome regions called nucleolar organizing regions.',
    functions: [
      'Ribosomal RNA is made and combined with proteins here to assemble ribosomal subunits',
      'The subunits are exported to the cytoplasm through the nuclear pores',
    ],
    sources: [WIKI_NUCLEOLUS, OPENSTAX_BIO_4_3],
    funFact: 'Plant nucleoli have very high iron concentrations, unlike those of humans and other animals.',
    funFactSource: WIKI_NUCLEOLUS,
    focus: at(3.85, -0.75, 0.05),
    focusDistance: 4.5,
    labelAt: at(3.85, -0.75, 0.6),
  },

  // ------------------------------------------------------------------ protein & secretion
  ribosomes: {
    id: 'ribosomes',
    name: 'Ribosomes',
    category: 'secretory',
    color: '#4d3b6e',
    summary:
      'Tiny molecular machines made of RNA and protein, in a large and a small subunit, that translate the sequence of bases in messenger RNA into a chain of amino acids. They float free in the cytoplasm, attach to the rough ER or the outer nuclear membrane, or form clusters called polyribosomes.',
    functions: [
      'Make proteins',
      'Attached to the rough ER, they feed new proteins into it',
    ],
    note: 'Drawn far larger than life so that they are visible; the number is illustrative.',
    sources: [OPENSTAX_BIO_4_3, OPENSTAX_BIO_4_4],
    funFact:
      'Chloroplasts carry their own ribosomes, which are smaller than the ones in the cytoplasm (about 17 nm against 25 nm).',
    funFactSource: WIKI_CHLOROPLAST,
    focus: at(5.2, 0.8, -0.3),
    focusDistance: 3.5,
    labelAt: at(5.5, 1.1, 0.0),
  },
  roughER: {
    id: 'roughER',
    name: 'Rough endoplasmic reticulum',
    category: 'secretory',
    color: '#e0a63e',
    summary:
      'Flattened membrane sheets studded with ribosomes on the cytoplasmic side. The ribosomes feed new proteins into the interior, where they are folded and given side chains. The rough ER is continuous with the nuclear envelope.',
    functions: [
      'Proteins made here become part of membranes or are secreted from the cell',
      'Makes phospholipids for cell membranes',
    ],
    note: 'Three stacked sheets are drawn; real ER is a continuous network of sheets and tubes.',
    sources: [OPENSTAX_BIO_4_4, OPENSTAX_BIO_4_3],
    funFact:
      'The ER of neighbouring plant cells is connected through plasmodesmata: the desmotubule at the centre of each channel is a tube of flattened ER.',
    funFactSource: WIKI_PLASMODESMA,
    focus: at(5.6, -0.4, -0.2),
    focusDistance: 5.5,
    labelAt: at(6.4, 0.3, 0.0),
  },
  smoothER: {
    id: 'smoothER',
    name: 'Smooth endoplasmic reticulum',
    category: 'secretory',
    color: '#e3743c',
    summary:
      'The part of the ER that connects to the rough ER but has few or no ribosomes. It is drawn here as branching tubes.',
    functions: [
      'Makes carbohydrates, lipids and steroid hormones',
      'Detoxifies drugs and poisons',
      'Stores calcium ions',
    ],
    sources: [OPENSTAX_BIO_4_4],
    funFact:
      'In muscle cells a specialised smooth ER, the sarcoplasmic reticulum, stores the calcium needed for contraction.',
    funFactSource: OPENSTAX_BIO_4_4,
    focus: at(4.9, 2.6, -0.5),
    focusDistance: 4.5,
    labelAt: at(5.4, 3.0, -0.2),
  },
  golgiBody: {
    id: 'golgiBody',
    name: 'Golgi body (Golgi apparatus)',
    category: 'secretory',
    color: '#e46f86',
    summary:
      'A stack of flattened membrane sacs (cisternae). It receives proteins and lipids from the ER at its cis face, modifies them, mostly by adding short sugar chains, and sorts and packages them for release from the trans face.',
    functions: [
      'Modifies, sorts and packages proteins and lipids',
      'In plant cells it also makes polysaccharides, some of them for the cell wall',
      'In collenchyma, the ER and Golgi multiply to secrete extra primary wall material',
    ],
    note: 'One stack is drawn, as in the diagram. The source describes plant Golgi stacks as separate units that work independently.',
    sources: [OPENSTAX_BIO_4_4, WIKI_GOLGI, WIKI_PLANT_CELL],
    funFact:
      'Plant Golgi stacks are not clustered near the centrosome and do not join into ribbons; each stack seems to work on its own, and they rely on actin cables rather than microtubules.',
    funFactSource: WIKI_GOLGI,
    focus: at(-0.3, -3.5, 0.1),
    focusDistance: 5,
    labelAt: at(-0.3, -2.75, 0.2),
  },
  golgiVesicles: {
    id: 'golgiVesicles',
    name: 'Golgi vesicles',
    category: 'secretory',
    color: '#e46f86',
    summary:
      'Small membrane-bound bubbles that bud from the Golgi carrying its products. Three main kinds leave the trans Golgi network: vesicles for continuous secretion, vesicles stored until a signal arrives, and vesicles bound for lysosomes.',
    functions: [
      'Carry products to the plasma membrane, where they fuse and release their contents',
      'When a cell divides, vesicles thought to come largely from the Golgi bring wall materials to the middle of the cell',
    ],
    sources: [WIKI_GOLGI, OPENSTAX_BIO_4_4, WIKI_CYTOKINESIS],
    funFact:
      'The first materials to arrive in the vesicles that build a new wall between daughter cells are pectins, hemicelluloses and arabinogalactan proteins.',
    funFactSource: WIKI_CYTOKINESIS,
    focus: at(-1.0, -3.55, 0.1),
    focusDistance: 5,
    labelAt: at(1.3, -3.9, 0.2),
  },
  smallVesicles: {
    id: 'smallVesicles',
    name: 'Small membranous vesicles',
    category: 'secretory',
    color: '#ffd54a',
    summary:
      'Small membrane-bound sacs that shuttle cargo between compartments. Transport vesicles bud from the rough ER and carry proteins and lipids to the Golgi; secretory vesicles bud from its trans face.',
    functions: [
      'Move proteins and lipids between the ER, the Golgi and the plasma membrane',
      'Some fuse with the plasma membrane and release their contents outside the cell',
    ],
    note: 'Their number and positions are illustrative.',
    sources: [OPENSTAX_BIO_4_4],
    funFact:
      'When a plant cell divides, vesicles fuse into a flat sheet called the cell plate, which becomes the new wall; its middle lamella develops from the plate.',
    funFactSource: WIKI_CYTOKINESIS,
    focus: vesiclePoint,
    focusDistance: 4,
  },

  // ------------------------------------------------------------------ cytoplasm & skeleton
  cytoplasm: {
    id: 'cytoplasm',
    name: 'Cytoplasm',
    category: 'cytosol',
    color: '#a9def0',
    summary:
      'The living substance inside the plasma membrane, in which the organelles sit. In a mature plant cell the large central vacuole pushes it into a thin layer against the cell edge, which keeps the chloroplasts close to the light.',
    functions: [
      'In parenchyma cells it carries out many biochemical tasks, such as secreting nectar and making defensive compounds',
      'Pressed against the edge of the cell by the vacuole, it keeps chloroplasts near the light',
    ],
    sources: [WIKI_PLANT_CELL, WIKI_VACUOLE],
    funFact:
      'Some plant cells end up with no cytoplasm at all: mature sclerenchyma cells, the tough support cells, have lost it.',
    funFactSource: WIKI_PLANT_CELL,
    focus: at(1.4, -1.3, -0.4),
    focusDistance: 8,
    labelAt: at(1.4, -1.3, 0.0),
  },
  cytoskeleton: {
    id: 'cytoskeleton',
    name: 'Filamentous cytoskeleton',
    category: 'cytosol',
    color: '#c9d8e6',
    summary:
      'The cell’s internal scaffold of protein filaments, including microtubules and actin. In growing plant cells the microtubules form a cortical array just under the plasma membrane, a feature unique to plants.',
    functions: [
      'Cortical microtubules guide the cellulose synthase complexes in the plasma membrane, so they help set the direction in which cellulose fibres are laid down',
      'Fibre direction affects how a cell can expand, so this helps shape the cell',
      'In cell division, a microtubule array called the phragmoplast guides vesicles to the middle of the cell to build the new wall',
      'Plant Golgi stacks rely on actin cables rather than microtubules',
    ],
    note: 'The hoops and strands are schematic: real arrays vary between cell types and change as the cell grows.',
    sources: [CORTICAL_MT_REVIEW, CESA_MICROTUBULES_RESEARCH, WIKI_CYTOKINESIS, WIKI_GOLGI],
    funFact: 'The cortical microtubule array, hugging the inside of the plasma membrane, is a feature found only in plants.',
    funFactSource: CORTICAL_MT_REVIEW,
    focus: at(-3.1, -4.3, -0.5),
    focusDistance: 8,
    labelAt: at(-3.1, -4.3, -0.3),
  },
}

export const PLANT_CELL_PART_LIST: PlantCellPartInfo[] = PLANT_CELL_PART_IDS.map((id) => PLANT_CELL_PARTS[id])
