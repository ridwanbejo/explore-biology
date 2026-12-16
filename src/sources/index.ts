/**
 * Reference list for the organelle descriptions and "Did you know?" facts.
 *
 * Every statement in data/organelles.ts is summarised in our own words from one of these
 * sources. Each source was checked by hand to confirm that it says what we attribute to it.
 * When you edit a description, keep it consistent with its listed sources or add a new one here.
 */
export interface Source {
  /** Short citation shown in the app. */
  label: string
  url: string
}

// --- Open textbooks (CC BY 4.0, free to read) -------------------------------------------

export const OPENSTAX_BIO_4_3: Source = {
  label: 'OpenStax Biology 2e, §4.3 Eukaryotic Cells',
  url: 'https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells',
}

export const OPENSTAX_BIO_4_4: Source = {
  label: 'OpenStax Biology 2e, §4.4 The Endomembrane System and Proteins',
  url: 'https://openstax.org/books/biology-2e/pages/4-4-the-endomembrane-system-and-proteins',
}

export const OPENSTAX_BIO_4_5: Source = {
  label: 'OpenStax Biology 2e, §4.5 The Cytoskeleton',
  url: 'https://openstax.org/books/biology-2e/pages/4-5-the-cytoskeleton',
}

export const OPENSTAX_AP_3_1: Source = {
  label: 'OpenStax Anatomy and Physiology, §3.1 The Cell Membrane',
  url: 'https://openstax.org/books/anatomy-and-physiology/pages/3-1-the-cell-membrane',
}

export const OPENSTAX_AP_3_2: Source = {
  label: 'OpenStax Anatomy and Physiology 2e, §3.2 The Cytoplasm and Cellular Organelles',
  url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/3-2-the-cytoplasm-and-cellular-organelles',
}

// --- Reference textbooks on NCBI Bookshelf ------------------------------------------------

export const COOPER_CHROMATIN: Source = {
  label: 'Cooper GM. The Cell: A Molecular Approach, 2nd ed. (2000): Chromosomes and Chromatin',
  url: 'https://www.ncbi.nlm.nih.gov/books/NBK9863/',
}

export const COOPER_LYSOSOMES: Source = {
  label: 'Cooper GM. The Cell: A Molecular Approach, 2nd ed. (2000): Lysosomes',
  url: 'https://www.ncbi.nlm.nih.gov/books/NBK9953/',
}

export const LODISH_ACTIN: Source = {
  label: 'Lodish et al. Molecular Cell Biology, 8th ed., §17.3: Actin Is Ancient, Abundant, and Highly Conserved',
  url: 'https://digfir-published.macmillanusa.com/lodish8e/lodish8e_ch17_3.html',
}

export const LODISH_SNARE: Source = {
  label: 'Lodish et al. Molecular Cell Biology, 8th ed., §14: Paired Sets of SNARE Proteins Mediate Fusion of Vesicles',
  url: 'https://digfir-published.macmillanusa.com/lodish8e/lodish8e_ch14_12.html',
}

// --- NIH / National Library of Medicine -----------------------------------------------------

export const MEDLINEPLUS_MTDNA: Source = {
  label: 'MedlinePlus Genetics (NIH): Mitochondrial DNA',
  url: 'https://medlineplus.gov/genetics/chromosome/mitochondrial-dna/',
}

export const MEDLINEPLUS_TAY_SACHS: Source = {
  label: 'MedlinePlus Genetics (NIH): Tay-Sachs disease',
  url: 'https://medlineplus.gov/genetics/condition/tay-sachs-disease/',
}

export const MEDLINEPLUS_PROGERIA: Source = {
  label: 'MedlinePlus Genetics (NIH): Hutchinson-Gilford progeria syndrome',
  url: 'https://medlineplus.gov/genetics/condition/hutchinson-gilford-progeria-syndrome/',
}

export const MEDLINEPLUS_LMNA: Source = {
  label: 'MedlinePlus Genetics (NIH): LMNA gene (lamins are intermediate filament proteins)',
  url: 'https://medlineplus.gov/genetics/gene/lmna/',
}

// --- Research papers and reviews ---------------------------------------------------------

export const FLIP_FLOP_REVIEW: Source = {
  label: 'Review: mechanisms of lipid flip-flop across membranes (PubMed Central, PMC5127727)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5127727/',
}

export const ELLIS_2001: Source = {
  label: 'Ellis RJ (2001). Macromolecular crowding: obvious but underappreciated. Trends Biochem Sci 26:597–604',
  url: 'https://pubmed.ncbi.nlm.nih.gov/11590012/',
}

export const SCITABLE_DNA_PACKAGING: Source = {
  label: 'Annunziato A (2008). DNA Packaging: Nucleosomes and Chromatin. Nature Education (Scitable)',
  url: 'https://www.nature.com/scitable/topicpage/dna-packaging-nucleosomes-and-chromatin-310',
}

export const NOR_GENES_DEV_2019: Source = {
  label: 'van Sluis et al. (2019). Human NORs … are located within dynamic chromosomal regions. Genes Dev 33:1688–1701',
  url: 'https://pubmed.ncbi.nlm.nih.gov/31727772/',
}

export const BOLENDER_WEIBEL_1973: Source = {
  label: 'Bolender RP & Weibel ER (1973). Morphometric study of phenobarbital-induced membranes in hepatocytes. J Cell Biol',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2108940/',
}

export const CECH_2000: Source = {
  label: 'Cech TR (2000). Structural biology: The ribosome is a ribozyme. Science 289:878–879',
  url: 'https://pubmed.ncbi.nlm.nih.gov/10960319/',
}

export const GOLGI_HISTORY_1998: Source = {
  label: 'History of the Golgi apparatus, from Golgi’s 1898 discovery to electron microscopy (1998 review, PubMed)',
  url: 'https://pubmed.ncbi.nlm.nih.gov/9610881/',
}

export const SUDHOF_2013: Source = {
  label: 'Südhof TC (2013). Neurotransmitter release: the last millisecond in the life of a synaptic vesicle. Neuron 80:675–690',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3866025/',
}

export const SKOWYRA_RAPOPORT_2022: Source = {
  label: 'Skowyra ML & Rapoport TA (2022). PEX5 translocation into and out of peroxisomes drives matrix protein import. Mol Cell',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9444985/',
}

export const STATPEARLS_PACLITAXEL: Source = {
  label: 'StatPearls: Paclitaxel (mechanism of action)',
  url: 'https://www.statpearls.com/point-of-care/26519',
}

export const OPENSTAX_BIO_3_2: Source = {
  label: 'OpenStax Biology 2e, §3.2 Carbohydrates',
  url: 'https://openstax.org/books/biology-2e/pages/3-2-carbohydrates',
}

// --- Euglena / euglenids ----------------------------------------------------------------------

export const WIKI_EUGLENA: Source = {
  label: 'Wikipedia: Euglena (and the references it cites)',
  url: 'https://en.wikipedia.org/wiki/Euglena',
}

export const WIKI_EUGLENID: Source = {
  label: 'Wikipedia: Euglenid (body-plan list and references)',
  url: 'https://en.wikipedia.org/wiki/Euglenid',
}

/** Expert review chapter that both Wikipedia pages cite; the authors host a copy. */
export const LEANDER_2017: Source = {
  label: 'Leander BS, Lax G, Karnkowska A & Simpson AGB (2017). Euglenida. In: Handbook of the Protists, 2nd ed. Springer',
  url: 'https://www3.botany.ubc.ca/bleander/images/EuglenidaHandbook.pdf',
}

export const TOL_EUGLENIDA: Source = {
  label: 'Leander BS. Euglenida. Tree of Life Web Project',
  url: 'https://tolweb.org/Euglenida',
}

export const BOUCK_1978: Source = {
  label: 'Bouck GB, Rogalski A & Valaitis A (1978). Surface organization and composition of Euglena. II. Flagellar mastigonemes. J Cell Biol 77:805–826',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2110158/',
}

export const ISEKI_2002: Source = {
  label: 'Iseki M et al. (2002). A blue-light-activated adenylyl cyclase mediates photoavoidance in Euglena gracilis. Nature 415:1047–1051',
  url: 'https://doi.org/10.1038/4151047a',
}

export const PFR_SPRING_2012: Source = {
  label: 'Three-dimensional structure of the trypanosome flagellum suggests that the paraflagellar rod functions as a biomechanical spring. PLoS One 7(1):e25700 (2012)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3250385/',
}

export const TRYPANOSOME_DMT: Source = {
  label: 'Trypanosome doublet microtubule structures reveal flagellum assembly and motility mechanisms (Science; author copy)',
  url: 'https://strobe.colorado.edu/wp-content/uploads/Trypanosome-doublet-microtubule-structures-reveal-flagellum-assembly-and-motility-mechanisms.pdf',
}

// --- Paramecium -------------------------------------------------------------------------------

export const WIKI_PARAMECIUM: Source = {
  label: 'Wikipedia: Paramecium (and the references it cites)',
  url: 'https://en.wikipedia.org/wiki/Paramecium',
}

export const WIKI_P_CAUDATUM: Source = {
  label: 'Wikipedia: Paramecium caudatum',
  url: 'https://en.wikipedia.org/wiki/Paramecium_caudatum',
}

export const WIKI_CONTRACTILE_VACUOLE: Source = {
  label: 'Wikipedia: Contractile vacuole',
  url: 'https://en.wikipedia.org/wiki/Contractile_vacuole',
}

export const BRITANNICA_PARAMECIUM: Source = {
  label: 'Encyclopaedia Britannica: Paramecium',
  url: 'https://www.britannica.com/science/Paramecium',
}

export const UCMP_CILIATE_MORPHOLOGY: Source = {
  label: 'UC Museum of Paleontology (Berkeley): Ciliate morphology (Paramecium)',
  url: 'https://ucmp.berkeley.edu/protista/ciliata/ciliatamm.html',
}

export const NIES_PARAMECIUM: Source = {
  label: 'NIES, The World of Protozoa: Paramecium morphology',
  url: 'https://www.nies.go.jp/chiiki1/protoz/morpho/ciliopho/parameci.htm',
}

export const CIL_ORAL_APPARATUS: Source = {
  label: 'Allen RD. Cell Image Library CIL:36692, Paramecium oral apparatus (vestibulum, buccal overture, buccal cavity)',
  url: 'https://fibroblast.crbs.ucsd.edu/images/36692',
}

export const CIL_MEMBRANELLES: Source = {
  label: 'Allen RD. Cell Image Library CIL:36778, the three ciliary membranelles of the buccal cavity',
  url: 'https://fibroblast.crbs.ucsd.edu/images/36778',
}

export const CIL_CYTOSTOME: Source = {
  label: 'Allen RD. Cell Image Library CIL:36696, cytostome and cytopharynx',
  url: 'https://fibroblast.crbs.ucsd.edu/images/36696',
}

export const CIL_CYTOPROCT: Source = {
  label: 'Allen RD. Cell Image Library CIL:12343, the cytoproct (closed)',
  url: 'https://fibroblast.crbs.ucsd.edu/images/12343',
}

export const CIL_DEFECATION: Source = {
  label: 'Allen RD. Cell Image Library CIL:13132, the cytoproct during defecation',
  url: 'https://fibroblast.crbs.ucsd.edu/images/13132',
}

export const CIL_CV_COMPLEX: Source = {
  label: 'Allen RD. Cell Image Library CIL:9692, video of the contractile vacuole complex',
  url: 'https://fibroblast.crbs.ucsd.edu/images/9692',
}

export const ALLEN_1974: Source = {
  label: 'Allen RD (1974). Food vacuole membrane growth with microtubule-associated membrane transport in Paramecium. J Cell Biol 63:904–922',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2109358/',
}

export const ALLEN_FOK_1988: Source = {
  label: 'Allen RD & Fok AK (1988). Membrane dynamics of the contractile vacuole complex of Paramecium. J Protozool 35:63–71 (NIES summary)',
  url: 'https://www.nies.go.jp/chiiki1/protoz/refere/id3999/3676.htm',
}

export const TOMINAGA_1998: Source = {
  label: 'Tominaga T, Allen RD & Naitoh Y (1998). Cyclic changes in the tension of the contractile vacuole complex membrane control its exocytotic cycle. J Exp Biol 201:2647–2658',
  url: 'https://journals.biologists.com/jeb/article/201/18/2647/7766/Cyclic-changes-in-the-tension-of-the-contractile',
}

export const PLATTNER_TRICHOCYSTS: Source = {
  label: 'Plattner H. Paramecium secretory organelles (Springer book chapter); trichocyst release lasts <1 ms',
  url: 'https://rd.springer.com/chapter/10.1007/978-3-030-22989-4_13',
}

export const KATSU_KIMURA_2009: Source = {
  label: 'Katsu-Kimura Y et al. (2009). Substantial energy expenditure for locomotion in ciliates. J Exp Biol 212:1819–1824',
  url: 'https://doi.org/10.1242/jeb.028894',
}

export const AURY_2006: Source = {
  label: 'Aury J-M et al. (2006). Global trends of whole-genome duplications revealed by the ciliate Paramecium tetraurelia. Nature 444:171–178',
  url: 'https://pubmed.ncbi.nlm.nih.gov/17086204/',
}

export const P_BURSARIA_STREAMING: Source = {
  label: 'Cytoplasmic streaming and endosymbiotic algae in Paramecium bursaria (PubMed Central, PMC2131778)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2131778/',
}

export const ALLEN_ATLAS_ORAL: Source = {
  label: 'Allen RD. Paramecium electron-microscopy atlas, Ch. 10a Fig. 24: oral region at the cytopharynx (University of Hawaii)',
  url: 'https://www6.pbrc.hawaii.edu/allen/ch10a/24-pca740131-40.html',
}

export const WIKI_ANAL_PORE: Source = {
  label: 'Wikipedia: Anal pore',
  url: 'https://en.wikipedia.org/wiki/Anal_pore',
}

// --- Plant cell and leaf tissue -------------------------------------------------------------

const wiki = (title: string, path: string): Source => ({
  label: `Wikipedia: ${title}`,
  url: `https://en.wikipedia.org/wiki/${path}`,
})

export const WIKI_PLANT_CELL = wiki('Plant cell', 'Plant_cell')
export const WIKI_EPIDERMIS_BOTANY = wiki('Epidermis (botany)', 'Epidermis_(botany)')
export const WIKI_LEAF = wiki('Leaf', 'Leaf')
export const WIKI_CELL_WALL = wiki('Cell wall', 'Cell_wall')
export const WIKI_CELL_MEMBRANE = wiki('Cell membrane', 'Cell_membrane')
export const WIKI_PLASMODESMA = wiki('Plasmodesma', 'Plasmodesma')
export const WIKI_CHLOROPLAST = wiki('Chloroplast', 'Chloroplast')
export const WIKI_AMYLOPLAST = wiki('Amyloplast', 'Amyloplast')
export const WIKI_VACUOLE = wiki('Vacuole', 'Vacuole')
export const WIKI_PLASMOLYSIS = wiki('Plasmolysis', 'Plasmolysis')
export const WIKI_PEROXISOME = wiki('Peroxisome', 'Peroxisome')
export const WIKI_GOLGI = wiki('Golgi apparatus', 'Golgi_apparatus')
export const WIKI_NUCLEAR_PORE = wiki('Nuclear pore', 'Nuclear_pore')
export const WIKI_NUCLEOLUS = wiki('Nucleolus', 'Nucleolus')
export const WIKI_CYTOKINESIS = wiki('Cytokinesis (plant cells section)', 'Cytokinesis')
export const WIKI_STOMA = wiki('Stoma', 'Stoma')
export const WIKI_PALISADE_CELL = wiki('Palisade cell', 'Palisade_cell')
export const WIKI_PLANT_CUTICLE = wiki('Plant cuticle', 'Plant_cuticle')

export const OPENSTAX_BIO_30_4: Source = {
  label: 'OpenStax Biology 2e, §30.4 Leaves',
  url: 'https://openstax.org/books/biology-2e/pages/30-4-leaves',
}

export const CORTICAL_MT_REVIEW: Source = {
  label: 'Review: the intimate relationship between cellulose microfibrils and cortical microtubules (PMC3952479)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3952479/',
}

export const CESA_MICROTUBULES_RESEARCH: Source = {
  label: 'Research article: CSI1/POM2 links cellulose synthases to cortical microtubules (PMC3289571)',
  url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3289571',
}

// --- Amoeba ---------------------------------------------------------------------------------

export const WIKI_AMOEBA_GENUS = wiki('Amoeba (genus)', 'Amoeba_(genus)')
export const WIKI_AMOEBA = wiki('Amoeba', 'Amoeba')
export const WIKI_AMOEBA_PROTEUS = wiki('Amoeba proteus', 'Amoeba_proteus')
export const WIKI_PSEUDOPODIA = wiki('Pseudopodia', 'Pseudopodia')
export const WIKI_ECTOPLASM = wiki('Ectoplasm (cell biology)', 'Ectoplasm_(cell_biology)')
export const WIKI_ENDOPLASM = wiki('Endoplasm', 'Endoplasm')
export const WIKI_PHAGOCYTOSIS = wiki('Phagocytosis', 'Phagocytosis')
export const WIKI_CELL_NUCLEUS = wiki('Cell nucleus', 'Cell_nucleus')

export const CAROLINA_AMOEBA: Source = {
  label: 'Carolina Biological: Introduction to Protista: Amoeba (student lab sheet)',
  url: 'https://knowledge.carolina.com/wp-content/uploads/2024/04/amoeba-stu-labsheet.pdf',
}

export const WIKI_NEURON = wiki('Neuron', 'Neuron')
export const WIKI_AXON = wiki('Axon', 'Axon')
export const WIKI_DENDRITE = wiki('Dendrite', 'Dendrite')

// --- Photoreceptor cell (retina) -------------------------------------------------------------

export const WIKI_PHOTORECEPTOR = wiki('Photoreceptor cell', 'Photoreceptor_cell')
export const WIKI_ROD_CELL = wiki('Rod cell', 'Rod_cell')
export const WIKI_CONE_CELL = wiki('Cone cell', 'Cone_cell')
export const WIKI_IPRGC = wiki('Intrinsically photosensitive retinal ganglion cell', 'Intrinsically_photosensitive_retinal_ganglion_cell')
export const WIKI_FOVEA = wiki('Fovea centralis', 'Fovea_centralis')
export const WIKI_RHODOPSIN = wiki('Rhodopsin', 'Rhodopsin')
export const WIKI_VISUAL_PHOTOTRANSDUCTION = wiki('Visual phototransduction', 'Visual_phototransduction')
export const WIKI_RETINAL_PIGMENT_EPITHELIUM = wiki('Retinal pigment epithelium', 'Retinal_pigment_epithelium')
export const WIKI_RETINA = wiki('Retina', 'Retina')
