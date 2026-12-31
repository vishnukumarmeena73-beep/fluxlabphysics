import { SYLLABUS } from './dataLoader';
import { JEE_PHYSICS_CHAPTERS_ORDERED } from './jeePhysicsChapters';
import { PYQ_BANK_CHAPTERS } from './pyqBankCatalog';
import { SCIENCE10_PYQ_CHAPTERS } from './science10PyqCatalog';

export type GlobalSearchSubject = 'Physics' | 'Chemistry' | 'Mathematics' | 'Economics';
export type GlobalSearchCategory = 'Chapter' | 'JEE PYQ' | 'CBSE PYQ' | 'Lab & Tool';
export type GlobalSearchClassLevel = '9' | '10' | '11' | '12' | 'JEE';
export type GlobalSearchFilterId =
  | 'all'
  | 'Physics'
  | 'Chemistry'
  | 'Mathematics'
  | 'Economics'
  | 'JEE PYQ'
  | 'CBSE PYQ'
  | 'Lab & Tool';

export interface GlobalSearchItem {
  id: string;
  title: string;
  subtitle: string;
  subject: GlobalSearchSubject;
  category: GlobalSearchCategory;
  classLevel?: GlobalSearchClassLevel;
  keywords: string[];
  href: string;
  external: boolean;
}

const PHYSICS_CLASS_MAP: Array<{ key: 'IX' | 'X' | 'XI' | 'XII'; slug: string; level: '9' | '10' | '11' | '12' }> = [
  { key: 'IX', slug: 'class-9', level: '9' },
  { key: 'X', slug: 'class-10', level: '10' },
  { key: 'XI', slug: 'class-11', level: '11' },
  { key: 'XII', slug: 'class-12', level: '12' },
];

const PHYSICS_EXTRA_KEYWORDS: Record<string, string[]> = {
  'thermodynamics': ['thermo', 'carnot', 'entropy', 'heat engine', 'isothermal', 'adiabatic', 'first law', 'second law'],
  'electric charges and fields': ['electrostatics', 'coulomb', 'gauss', 'dipole', 'electric flux'],
  'electrostatic potential and capacitance': ['electrostatics', 'capacitor', 'capacitance', 'potential', 'dielectric'],
  'current electricity': ['ohm', 'kirchhoff', 'wheatstone', 'drift velocity', 'resistance', 'circuit'],
  'moving charges and magnetism': ['biot savart', 'ampere', 'lorentz', 'galvanometer', 'cyclotron', 'magnetic'],
  'magnetism and matter': ['magnet', 'susceptibility', 'diamagnetic', 'paramagnetic', 'ferromagnetic'],
  'electromagnetic induction': ['emi', 'faraday', 'lenz', 'inductance', 'eddy current'],
  'alternating current': ['ac', 'lcr', 'resonance', 'transformer', 'phasor', 'rms'],
  'electromagnetic waves': ['em waves', 'maxwell', 'spectrum', 'displacement current'],
  'ray optics and optical instruments': ['optics', 'mirror', 'lens', 'prism', 'tir', 'snell', 'microscope', 'telescope'],
  'wave optics': ['optics', 'ydse', 'interference', 'diffraction', 'polarisation', 'huygens'],
  'dual nature of radiation and matter': ['photoelectric', 'de broglie', 'einstein', 'photon', 'work function'],
  'atoms': ['bohr', 'hydrogen spectrum', 'rutherford', 'rydberg'],
  'nuclei': ['binding energy', 'radioactivity', 'fission', 'fusion', 'mass defect'],
  'semiconductor electronics': ['diode', 'p-n junction', 'rectifier', 'logic gate', 'transistor', 'zener'],
  'units and measurements': ['dimensions', 'dimensional analysis', 'significant figures', 'error'],
  'motion in a straight line': ['kinematics', '1d motion', 'velocity', 'acceleration', 'free fall'],
  'motion in a plane': ['kinematics', 'projectile', 'vectors', 'circular motion', 'relative velocity'],
  'laws of motion': ['nlm', 'newton', 'friction', 'tension', 'pulley', 'momentum'],
  'work, energy and power': ['wep', 'kinetic energy', 'potential energy', 'collision', 'conservation'],
  'system of particles and rotational motion': ['rotation', 'torque', 'moment of inertia', 'angular momentum', 'rolling'],
  'gravitation': ['kepler', 'orbital velocity', 'escape velocity', 'satellite', 'gravity'],
  'mechanical properties of solids': ['elasticity', 'youngs modulus', 'stress', 'strain', 'hooke'],
  'mechanical properties of fluids': ['fluids', 'bernoulli', 'viscosity', 'surface tension', 'pascal', 'buoyancy'],
  'thermal properties of matter': ['heat', 'calorimetry', 'conduction', 'radiation', 'stefan', 'wien'],
  'kinetic theory': ['ktg', 'ideal gas', 'rms speed', 'degrees of freedom', 'equipartition'],
  'oscillations': ['shm', 'pendulum', 'spring', 'resonance', 'simple harmonic'],
  'waves': ['sound', 'standing waves', 'doppler', 'beats', 'organ pipe'],
};

function extraPhysicsKeywords(title: string): string[] {
  const lower = title.toLowerCase();
  for (const [key, kws] of Object.entries(PHYSICS_EXTRA_KEYWORDS)) {
    if (lower.includes(key)) return kws;
  }
  return [];
}

// ---------- PHYSICS ----------
const PHYSICS_PORTAL_ITEMS: GlobalSearchItem[] = [
  {
    id: 'phys-portal',
    title: 'Physics Portal',
    subtitle: 'FluxLab Physics · Classes IX–XII NCERT notes, derivations & labs',
    subject: 'Physics',
    category: 'Lab & Tool',
    keywords: ['physics', 'home', 'portal', 'ncert', 'derivations', 'notes', 'formulas', '042'],
    href: '/physics',
    external: false,
  },
  {
    id: 'phys-graphs-atlas',
    title: 'Physics Graphs Atlas',
    subtitle: 'Interactive curves, slope & area breakdowns for Class XI–XII',
    subject: 'Physics',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['graphs', 'atlas', 'curves', 'plots', 'formulas', 'physics', '11th', '12th'],
    href: '/graphs-atlas',
    external: false,
  },
  {
    id: 'phys-ray-optics-practice',
    title: 'Ray Optics 10-Question Practice Set',
    subtitle: 'Class XII CBSE board numericals with ray diagrams & step solutions',
    subject: 'Physics',
    category: 'CBSE PYQ',
    classLevel: '12',
    keywords: ['ray optics', 'practice', 'numericals', 'lens', 'mirror', 'prism', '12th', 'cbse'],
    href: '/practice/class-12/ray-optics',
    external: false,
  },
  {
    id: 'phys-simulations',
    title: 'Interactive Physics Simulations',
    subtitle: 'Standalone visual labs for Optics, Electricity, Mechanics & Waves',
    subject: 'Physics',
    category: 'Lab & Tool',
    keywords: ['simulations', 'sim', 'labs', 'virtual lab', 'interactive', 'physics', 'optics', 'circuit'],
    href: '/simulations/',
    external: true,
  },
  {
    id: 'phys-pyq-bank-12',
    title: 'Class XII Physics PYQ Bank (042)',
    subtitle: 'All 14 chapters · Board PDF readers & interactive MCQ/AR quizzes',
    subject: 'Physics',
    category: 'CBSE PYQ',
    classLevel: '12',
    keywords: ['pyq', 'pyqs', 'physics pyq', 'class 12', '12th', 'cbse', 'board', '042', 'previous year'],
    href: '/pyq-bank',
    external: false,
  },
  {
    id: 'sci-pyq-bank-10',
    title: 'Class X Science PYQ Bank (086)',
    subtitle: 'All 13 chapters · Physics, Chemistry & Biology boards + quizzes',
    subject: 'Physics',
    category: 'CBSE PYQ',
    classLevel: '10',
    keywords: ['pyq', 'pyqs', 'science pyq', 'class 10', '10th', 'cbse', '086', 'board', 'light', 'electricity'],
    href: '/pyq-bank/class-10-science',
    external: false,
  },
  {
    id: 'jee-physics-hub',
    title: 'JEE Main Physics PYQ Bank (2017–2026)',
    subtitle: '2,126 PYQs · 28 chapters, 64 shifts with syllabus filters & solutions',
    subject: 'Physics',
    category: 'JEE PYQ',
    classLevel: 'JEE',
    keywords: ['jee', 'jee main', 'jee physics', 'pyq', 'pyqs', 'trilogy', 'pcm', '2126', 'archive'],
    href: '/jee-physics',
    external: false,
  },
  {
    id: 'jee-cbt-test',
    title: 'NTA JEE Main CBT Mock & Quiz Engine',
    subtitle: 'Full PCM (75 Qs / 180m), Subject Mocks (60m) & Chapter Quizzes with official palette',
    subject: 'Physics',
    category: 'Lab & Tool',
    classLevel: 'JEE',
    keywords: [
      'jee',
      'jee main',
      'cbt',
      'nta',
      'mock',
      'mock test',
      'test',
      'quiz',
      'full pcm',
      'timer',
      'jee-test',
      'simulator',
      'paper 1',
      'scorecard',
    ],
    href: '/jee-test',
    external: false,
  },
];

const PHYSICS_NCERT_ITEMS: GlobalSearchItem[] = PHYSICS_CLASS_MAP.flatMap(({ key, slug, level }) => {
  const chapters = SYLLABUS[key] ?? [];
  return chapters.map((ch) => ({
    id: `phys-ncert-${level}-ch${ch.num}`,
    title: ch.title,
    subtitle: `Class ${key} Physics · Ch ${ch.num} NCERT Notes & Derivations`,
    subject: 'Physics' as const,
    category: 'Chapter' as const,
    classLevel: level,
    keywords: [
      'physics',
      `class ${level}`,
      `${level}th`,
      `ch ${ch.num}`,
      `chapter ${ch.num}`,
      'ncert',
      'notes',
      'derivations',
      ...extraPhysicsKeywords(ch.title),
    ],
    href: `/study/${slug}/${ch.num}`,
    external: false,
  }));
});

const PHYSICS_PYQ_CHAPTER_ITEMS: GlobalSearchItem[] = PYQ_BANK_CHAPTERS.map((ch) => ({
  id: `phys-pyq12-${ch.slug}`,
  title: `${ch.title} — PYQs`,
  subtitle: `Class XII Physics (042) · Ch ${ch.chapterNo} · ${ch.questions} board Qs`,
  subject: 'Physics' as const,
  category: 'CBSE PYQ' as const,
  classLevel: '12',
  keywords: ['pyq', 'cbse', 'class 12', '12th', 'physics', 'board', ...extraPhysicsKeywords(ch.title)],
  href: `/pyq-bank/${ch.slug}`,
  external: false,
}));

const SCIENCE10_PYQ_CHAPTER_ITEMS: GlobalSearchItem[] = SCIENCE10_PYQ_CHAPTERS.map((ch) => ({
  id: `sci10-pyq-${ch.slug}`,
  title: `${ch.title} — Class X Science PYQs`,
  subtitle: `Class X ${ch.branch} (086) · Ch ${ch.chapterNo} · ${ch.pyqCount} board Qs`,
  subject: ch.branch === 'Chemistry' ? 'Chemistry' : 'Physics',
  category: 'CBSE PYQ' as const,
  classLevel: '10',
  keywords: [
    'pyq',
    'class 10',
    '10th',
    'science',
    '086',
    'cbse',
    ch.branch.toLowerCase(),
    ...(ch.slug === 'ch01' ? ['chemical reactions', 'equations'] : []),
    ...(ch.slug === 'ch04' ? ['carbon', 'organic', 'iupac'] : []),
    ...(ch.slug === 'ch11' ? ['ohm', 'circuits', 'power'] : []),
  ],
  href: `/pyq-bank/class-10-science/${ch.slug}`,
  external: false,
}));

const JEE_PHYSICS_ITEMS: GlobalSearchItem[] = JEE_PHYSICS_CHAPTERS_ORDERED.map((ch) => ({
  id: `jee-phys-${ch.urlSlug}`,
  title: `${ch.chapter} (JEE Physics)`,
  subtitle: `JEE Main Physics PYQs · Class ${ch.classLevel} NCERT Ch ${ch.ncertNum}`,
  subject: 'Physics' as const,
  category: 'JEE PYQ' as const,
  classLevel: 'JEE',
  keywords: [
    'jee',
    'jee main',
    'pyq',
    'physics',
    ch.classLevel === 'XI' ? 'class 11' : 'class 12',
    ch.classLevel === 'XI' ? '11th' : '12th',
    ...extraPhysicsKeywords(ch.chapter),
  ],
  href: `/jee-physics/${ch.urlSlug}`,
  external: false,
}));

// ---------- CHEMISTRY (ChemAtelier — all external: true) ----------
const CHEMISTRY_PORTAL_ITEMS: GlobalSearchItem[] = [
  {
    id: 'chem-portal',
    title: 'ChemAtelier — Chemistry Portal',
    subtitle: 'Classes IX–XII Chemistry, 3D Orbitals, Named Reactions & PYQ Banks',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    keywords: ['chemistry', 'chem', 'chematelier', 'home', 'portal', 'ncert', 'notes'],
    href: '/chemistry/',
    external: true,
  },
  {
    id: 'chem-wing-9',
    title: 'Class IX Chemistry Wing',
    subtitle: 'ChemAtelier · Rationalised NCERT notes & interactive models',
    subject: 'Chemistry',
    category: 'Chapter',
    classLevel: '9',
    keywords: ['chemistry', 'class 9', '9th', 'atoms', 'molecules', 'matter', 'wing'],
    href: '/chemistry/wing/9',
    external: true,
  },
  {
    id: 'chem-wing-10',
    title: 'Class X Chemistry Wing',
    subtitle: 'ChemAtelier · Reactions, Acids-Bases, Metals & Carbon Compounds',
    subject: 'Chemistry',
    category: 'Chapter',
    classLevel: '10',
    keywords: ['chemistry', 'class 10', '10th', 'acids', 'bases', 'salts', 'carbon', 'metals', 'wing'],
    href: '/chemistry/wing/10',
    external: true,
  },
  {
    id: 'chem-wing-11',
    title: 'Class XI Chemistry Wing',
    subtitle: 'ChemAtelier · Atomic Structure, Bonding, Thermo, Equilibrium & GOC',
    subject: 'Chemistry',
    category: 'Chapter',
    classLevel: '11',
    keywords: ['chemistry', 'class 11', '11th', 'goc', 'thermodynamics', 'bonding', 'equilibrium', 'wing'],
    href: '/chemistry/wing/11',
    external: true,
  },
  {
    id: 'chem-wing-12',
    title: 'Class XII Chemistry Wing',
    subtitle: 'ChemAtelier · Solutions, Electrochemistry, Kinetics, d-Block & Organic',
    subject: 'Chemistry',
    category: 'Chapter',
    classLevel: '12',
    keywords: ['chemistry', 'class 12', '12th', '043', 'organic', 'electrochemistry', 'kinetics', 'wing'],
    href: '/chemistry/wing/12',
    external: true,
  },
  {
    id: 'chem-dojo',
    title: 'Physical Chemistry Numericals Dojo',
    subtitle: 'Step-by-step practice: Mole, Solutions, Electrochemistry & Kinetics',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    keywords: ['dojo', 'numericals', 'physical chemistry', 'mole', 'nernst', 'kinetics', 'practice', 'lab'],
    href: '/chemistry/dojo',
    external: true,
  },
  {
    id: 'chem-periodic-atlas',
    title: '118-Element Periodic Atlas',
    subtitle: 'Interactive Periodic Table with trends, configs & block filters',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    keywords: ['periodic table', 'periodic atlas', 'elements', '118', 's-block', 'p-block', 'd-block', 'f-block', 'trends'],
    href: '/chemistry/atlas',
    external: true,
  },
  {
    id: 'chem-named-reactions',
    title: 'Top 25 Named Reactions & Short Notes',
    subtitle: 'ChemAtelier Notes Hub · Organic conversions, reagents & mechanisms',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['named reactions', 'organic', 'conversions', 'reagents', 'aldol', 'cannizzaro', 'reimer tiemann', 'formulas', 'notes', '12th'],
    href: '/chemistry/notes',
    external: true,
  },
  {
    id: 'chem-lab-orbitals',
    title: '3D Atomic Orbitals Visualizer',
    subtitle: 'Interactive s, p, d, f orbital shapes & quantum numbers lab',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    classLevel: '11',
    keywords: ['3d orbitals', 'orbitals', 'quantum numbers', 's p d f', 'atomic structure', 'lab', '11th'],
    href: '/chemistry/labs/orbitals-3d',
    external: true,
  },
  {
    id: 'chem-lab-kinetics',
    title: 'Chemical Kinetics Graphs Lab',
    subtitle: 'Zero, first & second order rate plots and half-life explorer',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['kinetics', 'graphs', 'rate law', 'arrhenius', 'half life', 'lab', '12th'],
    href: '/chemistry/labs/chemical-kinetics-graphs',
    external: true,
  },
  {
    id: 'chem-lab-she',
    title: 'SHE Half-Cell EMF Lab',
    subtitle: 'Interactive electrochemical series & standard electrode potentials',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['electrochemistry', 'electro', 'she', 'emf', 'cell potential', 'nernst', 'lab', '12th'],
    href: '/chemistry/labs/she-half-cell-emf',
    external: true,
  },
  {
    id: 'chem-lab-rutherford',
    title: 'Rutherford Scattering Lab',
    subtitle: 'Gold foil alpha-particle scattering simulation',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    classLevel: '11',
    keywords: ['rutherford', 'alpha scattering', 'atomic structure', 'lab', 'simulation'],
    href: '/chemistry/labs/rutherford-scattering',
    external: true,
  },
  {
    id: 'chem-lab-valency',
    title: 'Valency & Criss-Cross Charge Lab',
    subtitle: 'Build ionic formulas with live cation/anion balancing',
    subject: 'Chemistry',
    category: 'Lab & Tool',
    classLevel: '9',
    keywords: ['valency', 'charge', 'criss cross', 'ionic formula', 'polyatomic', '9th', '10th', 'lab'],
    href: '/chemistry/labs/valency-charge',
    external: true,
  },
  {
    id: 'chem-pyq-bank-12',
    title: 'Class XII Chemistry PYQ Bank (043)',
    subtitle: 'All 10 chapters · Board PDFs, mechanisms & MCQ/AR quizzes',
    subject: 'Chemistry',
    category: 'CBSE PYQ',
    classLevel: '12',
    keywords: ['pyq', 'pyqs', 'chemistry pyq', 'class 12', '12th', 'cbse', 'board', '043', 'previous year'],
    href: '/chemistry/pyq-bank',
    external: true,
  },
  {
    id: 'jee-chem-hub',
    title: 'JEE Main Chemistry PYQ Bank (2017–2026)',
    subtitle: '1,686 PYQs · 21 chapters, 237 diagrams, 64 shifts & solutions',
    subject: 'Chemistry',
    category: 'JEE PYQ',
    classLevel: 'JEE',
    keywords: ['jee', 'jee main', 'jee chemistry', 'pyq', 'pyqs', 'trilogy', 'pcm', '1686', 'diagrams'],
    href: '/chemistry/jee-chemistry',
    external: true,
  },
];

const CHEM_CBSE12_PYQ_CHAPTERS: Array<{ slug: string; title: string; ch: number; kw: string[] }> = [
  { slug: 'solutions', title: 'Solutions', ch: 1, kw: ['raoult', 'colligative', 'molarity', 'van t hoff'] },
  { slug: 'electrochemistry', title: 'Electrochemistry', ch: 2, kw: ['electro', 'nernst', 'kohlrausch', 'faraday', 'cell'] },
  { slug: 'chemical-kinetics', title: 'Chemical Kinetics', ch: 3, kw: ['rate law', 'arrhenius', 'order', 'half life'] },
  { slug: 'd-and-f-block-elements', title: 'The d- and f-Block Elements', ch: 4, kw: ['d-block', 'f-block', 'transition', 'lanthanoid', 'kmno4'] },
  { slug: 'coordination-compounds', title: 'Coordination Compounds', ch: 5, kw: ['ligands', 'cft', 'vbt', 'werner', 'isomerism'] },
  { slug: 'haloalkanes-and-haloarenes', title: 'Haloalkanes and Haloarenes', ch: 6, kw: ['sn1', 'sn2', 'organic', 'alkyl halide'] },
  { slug: 'alcohols-phenols-and-ethers', title: 'Alcohols, Phenols and Ethers', ch: 7, kw: ['alcohol', 'phenol', 'ether', 'reimer tiemann', 'organic'] },
  { slug: 'aldehydes-ketones-and-carboxylic-acids', title: 'Aldehydes, Ketones and Carboxylic Acids', ch: 8, kw: ['carbonyl', 'aldol', 'cannizzaro', 'tollens', 'organic'] },
  { slug: 'amines', title: 'Amines', ch: 9, kw: ['diazonium', 'hoffmann', 'carbylamine', 'basicity', 'organic'] },
  { slug: 'biomolecules', title: 'Biomolecules', ch: 10, kw: ['glucose', 'protein', 'dna', 'rna', 'vitamins', 'carbohydrates'] },
];

const CHEM_CBSE12_PYQ_ITEMS: GlobalSearchItem[] = CHEM_CBSE12_PYQ_CHAPTERS.map((ch) => ({
  id: `chem-pyq12-${ch.slug}`,
  title: `${ch.title} — Chemistry PYQs`,
  subtitle: `Class XII Chemistry (043) · Ch ${ch.ch} Board Archive`,
  subject: 'Chemistry' as const,
  category: 'CBSE PYQ' as const,
  classLevel: '12',
  keywords: ['chemistry', 'pyq', 'class 12', '12th', 'cbse', '043', ...ch.kw],
  href: `/chemistry/pyq-bank/${ch.slug}`,
  external: true,
}));

// Exact underscore slugs verified from fluxlab-chemistry/public/jee-chemistry/index.json
const JEE_CHEM_CHAPTERS: Array<{ slug: string; title: string; count: number; branch: string; kw: string[] }> = [
  { slug: 'some_basic_concepts_of_chemistry', title: 'Some Basic Concepts of Chemistry', count: 77, branch: 'Physical', kw: ['mole', 'stoichiometry', 'limiting reagent', 'molarity'] },
  { slug: 'structure_of_atom', title: 'Structure of Atom', count: 75, branch: 'Physical', kw: ['atomic structure', 'bohr', 'quantum numbers', 'orbitals', 'de broglie'] },
  { slug: 'classification_of_elements_and_periodicity_in_properties', title: 'Classification of Elements & Periodicity', count: 62, branch: 'Inorganic', kw: ['periodic table', 'periodicity', 'ionization', 'electronegativity', 'atomic radius'] },
  { slug: 'chemical_bonding_and_molecular_structure', title: 'Chemical Bonding & Molecular Structure', count: 80, branch: 'Inorganic', kw: ['vsepr', 'mot', 'hybridization', 'bond order', 'dipole', 'bonding'] },
  { slug: 'thermodynamics', title: 'Thermodynamics', count: 89, branch: 'Physical', kw: ['thermo', 'enthalpy', 'entropy', 'gibbs', 'hess law', 'first law'] },
  { slug: 'equilibrium', title: 'Equilibrium', count: 83, branch: 'Physical', kw: ['ionic', 'chemical equilibrium', 'kp', 'kc', 'ph', 'buffer', 'ksp', 'le chatelier'] },
  { slug: 'redox_reactions', title: 'Redox Reactions', count: 34, branch: 'Physical', kw: ['oxidation', 'reduction', 'balancing', 'equivalent'] },
  { slug: 'solutions', title: 'Solutions', count: 95, branch: 'Physical', kw: ['raoult', 'colligative', 'van t hoff', 'molality', 'osmotic'] },
  { slug: 'electrochemistry', title: 'Electrochemistry', count: 75, branch: 'Physical', kw: ['electro', 'nernst', 'kohlrausch', 'faraday', 'conductance', 'cell'] },
  { slug: 'chemical_kinetics', title: 'Chemical Kinetics', count: 90, branch: 'Physical', kw: ['kinetics', 'rate law', 'arrhenius', 'half life', 'order'] },
  { slug: 'the_p_block_elements', title: 'The p-Block Elements', count: 133, branch: 'Inorganic', kw: ['p-block', 'p block', 'group 13', 'group 14', 'group 15', 'group 16', 'group 17', 'group 18', 'oxyacids'] },
  { slug: 'the_d_and_f_block_elements', title: 'The d- and f-Block Elements', count: 104, branch: 'Inorganic', kw: ['d-block', 'f-block', 'd block', 'transition metals', 'lanthanoid', 'kmno4', 'k2cr2o7'] },
  { slug: 'coordination_compounds', title: 'Coordination Compounds', count: 112, branch: 'Inorganic', kw: ['coordination', 'cft', 'vbt', 'ligands', 'werner', 'isomerism', 'magnetic moment'] },
  { slug: 'organic_chemistry_some_basic_principles_and_techniques', title: 'Organic Chemistry: Basic Principles (GOC)', count: 136, branch: 'Organic', kw: ['goc', 'organic', 'iupac', 'isomerism', 'resonance', 'inductive', 'hyperconjugation', 'aromaticity'] },
  { slug: 'hydrocarbons', title: 'Hydrocarbons', count: 68, branch: 'Organic', kw: ['alkane', 'alkene', 'alkyne', 'benzene', 'ozonolysis', 'organic'] },
  { slug: 'haloalkanes_and_haloarenes', title: 'Haloalkanes and Haloarenes', count: 53, branch: 'Organic', kw: ['sn1', 'sn2', 'e1', 'e2', 'alkyl halide', 'organic'] },
  { slug: 'alcohols_phenols_and_ethers', title: 'Alcohols, Phenols and Ethers', count: 49, branch: 'Organic', kw: ['alcohol', 'phenol', 'ether', 'reimer tiemann', 'organic'] },
  { slug: 'aldehydes_ketones_and_carboxylic_acids', title: 'Aldehydes, Ketones & Carboxylic Acids', count: 61, branch: 'Organic', kw: ['aldol', 'cannizzaro', 'carbonyl', 'tollens', 'organic'] },
  { slug: 'amines', title: 'Amines', count: 55, branch: 'Organic', kw: ['amine', 'diazonium', 'basicity', 'hoffmann', 'organic'] },
  { slug: 'biomolecules', title: 'Biomolecules', count: 103, branch: 'Organic', kw: ['glucose', 'protein', 'amino acids', 'carbohydrates', 'dna', 'rna', 'vitamins'] },
  { slug: 'principles_related_to_practical_chemistry', title: 'Principles Related to Practical Chemistry', count: 52, branch: 'Practical', kw: ['salt analysis', 'qualitative', 'practical', 'flame test', 'lassaigne'] },
];

const JEE_CHEM_ITEMS: GlobalSearchItem[] = JEE_CHEM_CHAPTERS.map((ch) => ({
  id: `jee-chem-${ch.slug}`,
  title: `${ch.title} (JEE Chemistry)`,
  subtitle: `JEE Main ${ch.branch} Chemistry · ${ch.count} PYQs (2017–2026)`,
  subject: 'Chemistry' as const,
  category: 'JEE PYQ' as const,
  classLevel: 'JEE',
  keywords: ['jee', 'jee main', 'pyq', 'chemistry', ch.branch.toLowerCase(), ...ch.kw],
  href: `/chemistry/jee-chemistry/${ch.slug}`,
  external: true,
}));

// ---------- MATHEMATICS (MathAtelier — all external: true) ----------
const MATH_PORTAL_ITEMS: GlobalSearchItem[] = [
  {
    id: 'math-portal',
    title: 'MathAtelier — Mathematics Portal',
    subtitle: 'Classes IX–XII chapters, visual labs, Grapher Pro & Calculus Solver',
    subject: 'Mathematics',
    category: 'Lab & Tool',
    keywords: ['math', 'maths', 'mathematics', 'mathatelier', 'home', 'portal', 'formulas'],
    href: '/mathematics/',
    external: true,
  },
  {
    id: 'math-classes-hub',
    title: 'Classes IX–XII Mathematics Chapters',
    subtitle: 'MathAtelier · Complete NCERT chapter notes, proofs & formula sheets',
    subject: 'Mathematics',
    category: 'Chapter',
    keywords: ['math', 'maths', 'mathematics', 'classes', 'ncert', 'chapters', 'formulas', 'class 9', 'class 10', 'class 11', 'class 12'],
    href: '/mathematics/classes',
    external: true,
  },
  {
    id: 'math-grapher-pro',
    title: 'Atelier Grapher Pro',
    subtitle: 'Interactive function plotter, tangents, integrals & curve studio',
    subject: 'Mathematics',
    category: 'Lab & Tool',
    keywords: ['grapher', 'plotter', 'graphs', 'functions', 'tangent', 'integral', 'lab', 'studio', 'calculus'],
    href: '/mathematics/studio',
    external: true,
  },
  {
    id: 'math-calculus-solver',
    title: 'Calculus Step-by-Step Solver',
    subtitle: 'Symbolic differentiation, integration & limit walkthroughs',
    subject: 'Mathematics',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['calculus', 'integration', 'derivatives', 'differentiation', 'limits', 'solver', '12th', 'studio', 'math'],
    href: '/mathematics/studio',
    external: true,
  },
  {
    id: 'math-visual-labs',
    title: 'MathAtelier Visual Labs',
    subtitle: 'Interactive labs for Geometry, Trigonometry, Vectors & Probability',
    subject: 'Mathematics',
    category: 'Lab & Tool',
    keywords: ['labs', 'math labs', 'visualizers', 'interactive', 'geometry', 'trigonometry', 'vectors'],
    href: '/mathematics/labs',
    external: true,
  },
  {
    id: 'math-pyq-12',
    title: 'Class XII Mathematics PYQ Bank (Code 041)',
    subtitle: '13 chapters · 1,591 PYQs · 202 pages · 713 worked-solution quizzes',
    subject: 'Mathematics',
    category: 'CBSE PYQ',
    classLevel: '12',
    keywords: [
      'pyq',
      'pyqs',
      'math pyq',
      'maths pyq',
      'class 12 math',
      'class 12 maths',
      'class xii math',
      '12th math',
      '041',
      'cbse',
      'worked solutions',
      'quiz',
      'calculus',
      'matrices',
      'probability',
      'vectors',
      '3d geometry',
    ],
    href: '/mathematics/pyq-bank/class-12-math',
    external: true,
  },
  {
    id: 'math-pyq-hub',
    title: 'Class X Maths PYQ Banks (041 & 241)',
    subtitle: 'MathAtelier · Standard (041) & Basic (241) board PDFs + quizzes',
    subject: 'Mathematics',
    category: 'CBSE PYQ',
    classLevel: '10',
    keywords: ['pyq', 'pyqs', 'maths pyq', 'class 10', '10th', 'standard', 'basic', '041', '241', 'cbse'],
    href: '/mathematics/pyq-bank',
    external: true,
  },
  {
    id: 'math-pyq-std-10',
    title: 'Class X Maths Standard PYQ Bank (041)',
    subtitle: '14 chapters · CBSE board questions & interactive practice quizzes',
    subject: 'Mathematics',
    category: 'CBSE PYQ',
    classLevel: '10',
    keywords: ['pyq', 'standard', '041', 'class 10', '10th', 'maths', 'cbse'],
    href: '/mathematics/pyq-bank/class-10-math-standard',
    external: true,
  },
  {
    id: 'math-pyq-basic-10',
    title: 'Class X Maths Basic PYQ Bank (241)',
    subtitle: '14 chapters · Foundational board papers & quizzes',
    subject: 'Mathematics',
    category: 'CBSE PYQ',
    classLevel: '10',
    keywords: ['pyq', 'basic', '241', 'class 10', '10th', 'maths', 'cbse'],
    href: '/mathematics/pyq-bank/class-10-math-basic',
    external: true,
  },
  {
    id: 'math-ch12-calculus',
    title: 'Class XII Calculus (Continuity, Derivatives & Integrals)',
    subtitle: 'MathAtelier · Chapters 5–9 notes, theorems & board formulas',
    subject: 'Mathematics',
    category: 'Chapter',
    classLevel: '12',
    keywords: ['calculus', 'integration', 'derivatives', 'differentiation', 'continuity', 'differential equations', 'class 12', '12th', '041'],
    href: '/mathematics/classes',
    external: true,
  },
  {
    id: 'math-ch12-matrices',
    title: 'Class XII Matrices, Determinants & Linear Algebra',
    subtitle: 'MathAtelier · Inverse, adjoint, Cramer’s rule & AX = B systems',
    subject: 'Mathematics',
    category: 'Chapter',
    classLevel: '12',
    keywords: ['matrices', 'matrix', 'determinants', 'inverse', 'class 12', '12th', '041'],
    href: '/mathematics/classes',
    external: true,
  },
  {
    id: 'math-ch12-vectors-3d',
    title: 'Class XII Vectors, 3D Geometry & Probability',
    subtitle: 'MathAtelier · Dot/cross product, skew lines & Bayes’ theorem',
    subject: 'Mathematics',
    category: 'Chapter',
    classLevel: '12',
    keywords: ['vectors', '3d geometry', 'probability', 'bayes', 'skew lines', 'class 12', '12th', '041'],
    href: '/mathematics/classes',
    external: true,
  },
  {
    id: 'math-ch10-algebra',
    title: 'Class X Quadratic, AP, Trigonometry & Circles',
    subtitle: 'MathAtelier · Board-focused proofs, BPT & formula vault',
    subject: 'Mathematics',
    category: 'Chapter',
    classLevel: '10',
    keywords: ['quadratic', 'arithmetic progression', 'trigonometry', 'circles', 'bpt', 'class 10', '10th', '041', '241'],
    href: '/mathematics/classes',
    external: true,
  },
  {
    id: 'jee-math-hub',
    title: 'JEE Main Mathematics PYQ Bank (2017–2026)',
    subtitle: '1,764 PYQs · 14 chapters, 64 shifts with syllabus filters & solutions',
    subject: 'Mathematics',
    category: 'JEE PYQ',
    classLevel: 'JEE',
    keywords: ['jee', 'jee main', 'jee math', 'jee maths', 'pyq', 'pyqs', 'trilogy', 'pcm', '1764', 'calculus'],
    href: '/mathematics/jee-mathematics',
    external: true,
  },
];

// Exact underscore slugs verified from fluxlab-mathematics/public/jee-mathematics/index.json
const JEE_MATH_CHAPTERS: Array<{ slug: string; title: string; count: number; kw: string[] }> = [
  { slug: 'sets_relations_and_functions', title: 'Sets, Relations and Functions', count: 137, kw: ['sets', 'relations', 'functions', 'domain', 'range', 'equivalence'] },
  { slug: 'complex_numbers_and_quadratic_equations', title: 'Complex Numbers & Quadratic Equations', count: 128, kw: ['complex', 'argand', 'roots', 'quadratic', 'de moivre'] },
  { slug: 'matrices_and_determinants', title: 'Matrices and Determinants', count: 122, kw: ['matrices', 'matrix', 'determinant', 'adjoint', 'cramer', 'system of equations'] },
  { slug: 'permutations_and_combinations', title: 'Permutations and Combinations', count: 78, kw: ['pnc', 'p&c', 'combinatorics', 'counting', 'arrangement'] },
  { slug: 'binomial_theorem_and_its_simple_applications', title: 'Binomial Theorem', count: 84, kw: ['binomial', 'general term', 'expansion', 'remainder'] },
  { slug: 'sequence_and_series', title: 'Sequence and Series', count: 110, kw: ['ap', 'gp', 'am gm', 'series', 'progression', 'sigma'] },
  { slug: 'limit_continuity_and_differentiability', title: 'Limit, Continuity & Differentiability', count: 167, kw: ['limits', 'continuity', 'differentiability', 'derivatives', 'calculus', 'aod', 'maxima', 'minima'] },
  { slug: 'integral_calculus', title: 'Integral Calculus', count: 167, kw: ['integration', 'integrals', 'definite', 'indefinite', 'area under curve', 'calculus'] },
  { slug: 'differential_equations', title: 'Differential Equations', count: 89, kw: ['differential equations', 'linear de', 'variable separable', 'calculus'] },
  { slug: 'coordinate_geometry', title: 'Coordinate Geometry', count: 243, kw: ['straight line', 'circle', 'parabola', 'ellipse', 'hyperbola', 'conic', 'coordinate'] },
  { slug: 'three_dimensional_geometry', title: 'Three Dimensional Geometry', count: 138, kw: ['3d', '3d geometry', 'skew lines', 'plane', 'direction cosines', 'shortest distance'] },
  { slug: 'vector_algebra', title: 'Vector Algebra', count: 87, kw: ['vectors', 'dot product', 'cross product', 'scalar triple'] },
  { slug: 'statistics_and_probability', title: 'Statistics and Probability', count: 124, kw: ['statistics', 'variance', 'mean', 'probability', 'bayes', 'conditional'] },
  { slug: 'trigonometry', title: 'Trigonometry', count: 90, kw: ['trig', 'identities', 'inverse trig', 'itf', 'equations'] },
];

const JEE_MATH_ITEMS: GlobalSearchItem[] = JEE_MATH_CHAPTERS.map((ch) => ({
  id: `jee-math-${ch.slug}`,
  title: `${ch.title} (JEE Mathematics)`,
  subtitle: `JEE Main Mathematics · ${ch.count} PYQs (2017–2026)`,
  subject: 'Mathematics' as const,
  category: 'JEE PYQ' as const,
  classLevel: 'JEE',
  keywords: ['jee', 'jee main', 'pyq', 'math', 'maths', 'mathematics', ...ch.kw],
  href: `/mathematics/jee-mathematics/${ch.slug}`,
  external: true,
}));

// ---------- ECONOMICS (EconAtelier — all external: true) ----------
const ECONOMICS_PORTAL_ITEMS: GlobalSearchItem[] = [
  {
    id: 'econ-portal',
    title: 'EconAtelier — Economics Portal',
    subtitle: 'Classes XI–XII Macroeconomics, IED, curve labs & board PYQ banks',
    subject: 'Economics',
    category: 'Lab & Tool',
    keywords: ['economics', 'econ', 'econatelier', 'home', 'portal', 'macro', 'micro', 'ied', '030'],
    href: '/economics/',
    external: true,
  },
  {
    id: 'econ-revision-reader',
    title: 'Class XII Economics (030) Revision Reader',
    subtitle: 'High-yield Macroeconomics & Indian Economic Development notes',
    subject: 'Economics',
    category: 'Chapter',
    classLevel: '12',
    keywords: ['economics', 'revision', 'notes', '030', 'class 12', '12th', 'macro', 'ied', 'formulas'],
    href: '/economics/revision-notes/CBSE_Class_XII_Economics_030_Revision_Reader.html',
    external: true,
  },
  {
    id: 'econ-pyq-bank-12',
    title: 'Class XII Economics PYQ Bank (030)',
    subtitle: 'All 8 units · 990+ board Qs, reader pages & interactive quizzes',
    subject: 'Economics',
    category: 'CBSE PYQ',
    classLevel: '12',
    keywords: ['pyq', 'pyqs', 'economics pyq', 'class 12', '12th', 'cbse', '030', 'board', 'macro', 'ied'],
    href: '/economics/pyq-bank',
    external: true,
  },
  {
    id: 'econ-pyq-bank-acc-12',
    title: 'Class XII Accountancy (Code 055) — 2026–27 PYQ Bank',
    subtitle: '11 Chapters · 1,600 PYQs · 4,196 Marks · 371 Pages · 790 Interactive Quiz Qs (760 MCQ + 30 A–R)',
    subject: 'Economics',
    category: 'CBSE PYQ',
    classLevel: '12',
    keywords: [
      'accountancy',
      'accounting',
      'accounts',
      'commerce',
      '055',
      'pyq',
      'pyqs',
      'class 12',
      'class xii',
      '12th',
      'cbse',
      'board',
      'quiz',
      'mcq',
      'assertion reason',
      'partnership',
      'goodwill',
      'share capital',
      'debentures',
      'accounting ratios',
      'cash flow statement',
      'financial statements',
      'econatelier',
    ],
    href: '/economics/pyq-bank/class-12-accountancy',
    external: true,
  },
  {
    id: 'econ-sst-pyq-10',
    title: 'Class X Social Science PYQ Bank (087)',
    subtitle: 'All 19 chapters · History, Geography, Civics & Economics quizzes',
    subject: 'Economics',
    category: 'CBSE PYQ',
    classLevel: '10',
    keywords: ['pyq', 'pyqs', 'sst', 'social science', 'class 10', '10th', '087', 'cbse', 'economics', 'history', 'civics', 'geography'],
    href: '/economics/pyq-bank/class-10-social-science',
    external: true,
  },
  {
    id: 'econ-board-arena',
    title: 'Economics Board Arena & Quizzes',
    subtitle: 'EconAtelier · Timed CBSE MCQs, assertion-reason & case drills',
    subject: 'Economics',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['board arena', 'arena', 'quiz', 'mcq', 'practice', 'economics', '12th'],
    href: '/economics/',
    external: true,
  },
  {
    id: 'econ-play-simulators',
    title: 'Play Simulators: RBI Governor & Forex Lab',
    subtitle: 'EconAtelier · Interactive AD-AS, equilibrium, monetary & BOP sims',
    subject: 'Economics',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['simulators', 'play', 'rbi', 'forex', 'equilibrium', 'curves', 'monetary', 'multiplier', 'lab', 'economics'],
    href: '/economics/',
    external: true,
  },
  {
    id: 'econ-viva-studio',
    title: 'Project & Viva Studio (Economics 030)',
    subtitle: 'EconAtelier · CBSE project blueprints, viva Q&A & checklist',
    subject: 'Economics',
    category: 'Lab & Tool',
    classLevel: '12',
    keywords: ['project', 'viva', 'studio', 'practical', 'internal assessment', 'economics', '030', '12th'],
    href: '/economics/',
    external: true,
  },
];

// Exact slugs verified from fluxlab-economics/public/pyq-pages/manifest.json
const ECON_12_UNITS: Array<{ slug: string; title: string; part: string; num: number; qs: number; kw: string[] }> = [
  { slug: 'national-income', title: 'National Income and Related Aggregates', part: 'Macro', num: 1, qs: 109, kw: ['national income', 'gdp', 'gnp', 'nnp', 'value added', 'macro', 'circular flow'] },
  { slug: 'money-and-banking', title: 'Money and Banking', part: 'Macro', num: 2, qs: 98, kw: ['money', 'banking', 'rbi', 'repo rate', 'credit creation', 'money multiplier', 'macro'] },
  { slug: 'income-and-employment', title: 'Determination of Income and Employment', part: 'Macro', num: 3, qs: 149, kw: ['income determination', 'ad as', 'mpc', 'mps', 'multiplier', 'inflation', 'deflation', 'macro'] },
  { slug: 'government-budget', title: 'Government Budget and the Economy', part: 'Macro', num: 4, qs: 52, kw: ['budget', 'fiscal deficit', 'revenue deficit', 'primary deficit', 'tax', 'macro'] },
  { slug: 'balance-of-payments', title: 'Balance of Payments', part: 'Macro', num: 5, qs: 92, kw: ['bop', 'balance of payments', 'forex', 'exchange rate', 'current account', 'capital account', 'macro'] },
  { slug: 'development-experience-1947-90', title: 'Development Experience (1947–90) & 1991 Reforms', part: 'IED', num: 6, qs: 127, kw: ['lpg', '1991 reforms', 'liberalisation', 'privatisation', 'globalisation', 'five year plan', 'ied'] },
  { slug: 'current-challenges', title: 'Current Challenges Facing Indian Economy', part: 'IED', num: 7, qs: 239, kw: ['human capital', 'rural development', 'employment', 'sustainable development', 'ied'] },
  { slug: 'comparison-with-neighbours', title: 'India — A Comparison with Neighbours', part: 'IED', num: 8, qs: 124, kw: ['india china pakistan', 'neighbours', 'hdi', 'great leap forward', 'ied'] },
];

const ECON_12_UNIT_ITEMS: GlobalSearchItem[] = ECON_12_UNITS.map((u) => ({
  id: `econ-u${u.num}-${u.slug}`,
  title: u.title,
  subtitle: `Class XII Economics (${u.part}) · Unit ${u.num} Notes & ${u.qs} PYQs`,
  subject: 'Economics' as const,
  category: 'CBSE PYQ' as const,
  classLevel: '12',
  keywords: ['economics', 'econ', 'class 12', '12th', '030', 'pyq', `unit ${u.num}`, ...u.kw],
  href: `/economics/pyq-bank/${u.slug}`,
  external: true,
}));

const ACC_12_CHAPTERS: Array<{
  num: number;
  slug: string;
  title: string;
  section: string;
  qs: number;
  marks: number;
  quiz: number;
  kw: string[];
}> = [
  { num: 1, slug: 'partnership-fundamentals', title: 'Accounting for Partnership Firms — Fundamentals', section: 'Partnership', qs: 206, marks: 320, quiz: 150, kw: ['partnership', 'fundamentals', 'deed', 'appropriation', 'interest on capital', 'drawings', 'past adjustments', 'guarantee'] },
  { num: 2, slug: 'goodwill-nature-and-valuation', title: 'Goodwill: Nature and Valuation', section: 'Partnership', qs: 54, marks: 128, quiz: 17, kw: ['partnership', 'goodwill', 'valuation', 'average profit', 'super profit', 'capitalisation'] },
  { num: 3, slug: 'change-in-profit-sharing-ratio', title: 'Change in Profit-Sharing Ratio among Existing Partners', section: 'Partnership', qs: 72, marks: 144, quiz: 42, kw: ['partnership', 'profit sharing ratio', 'reconstitution', 'sacrificing ratio', 'gaining ratio', 'revaluation', 'reserves', 'workmen compensation'] },
  { num: 4, slug: 'admission-of-a-partner', title: 'Admission of a Partner', section: 'Partnership', qs: 145, marks: 328, quiz: 96, kw: ['partnership', 'admission', 'new partner', 'goodwill', 'revaluation', 'sacrificing ratio', 'capital adjustment'] },
  { num: 5, slug: 'retirement-and-death-of-a-partner', title: 'Retirement and Death of a Partner', section: 'Partnership', qs: 185, marks: 558, quiz: 73, kw: ['partnership', 'retirement', 'death', 'gaining ratio', 'executor', 'loan account', 'goodwill'] },
  { num: 6, slug: 'dissolution-of-partnership-firm', title: 'Dissolution of a Partnership Firm', section: 'Partnership', qs: 118, marks: 421, quiz: 49, kw: ['partnership', 'dissolution', 'realisation account', 'realization', 'settlement', 'winding up'] },
  { num: 7, slug: 'accounting-for-share-capital', title: 'Accounting for Share Capital', section: 'Company Accounts', qs: 229, marks: 727, quiz: 114, kw: ['share capital', 'shares', 'company accounts', 'forfeiture', 'reissue', 'pro rata', 'oversubscription', 'calls in arrears', 'securities premium', 'equity'] },
  { num: 8, slug: 'issue-of-debentures', title: 'Issue of Debentures', section: 'Company Accounts', qs: 199, marks: 552, quiz: 89, kw: ['debentures', 'issue of debentures', 'company accounts', 'collateral security', 'redemption', 'discount', 'interest', 'writing off'] },
  { num: 9, slug: 'financial-statements-and-analysis', title: 'Financial Statements of a Company & Tools of Analysis', section: 'Financial Statement Analysis', qs: 149, marks: 421, quiz: 20, kw: ['financial statements', 'schedule iii', 'balance sheet', 'profit and loss', 'comparative statements', 'common size', 'analysis'] },
  { num: 10, slug: 'accounting-ratios', title: 'Accounting Ratios', section: 'Financial Statement Analysis', qs: 123, marks: 307, quiz: 54, kw: ['accounting ratios', 'ratio analysis', 'liquidity', 'solvency', 'current ratio', 'quick ratio', 'debt equity', 'turnover', 'profitability', 'roi', 'gross profit'] },
  { num: 11, slug: 'cash-flow-statement', title: 'Cash Flow Statement', section: 'Financial Statement Analysis', qs: 120, marks: 290, quiz: 86, kw: ['cash flow statement', 'cash flow', 'as-3', 'operating activities', 'investing activities', 'financing activities', 'indirect method'] },
];

const ACC_12_CHAPTER_ITEMS: GlobalSearchItem[] = ACC_12_CHAPTERS.map((ch) => ({
  id: `acc12-ch${ch.num}-${ch.slug}`,
  title: ch.title,
  subtitle: `Class XII Accountancy (055) · ${ch.section} · Ch ${ch.num} · ${ch.qs} PYQs · ${ch.marks} Marks · ${ch.quiz} Quiz Qs`,
  subject: 'Economics' as const,
  category: 'CBSE PYQ' as const,
  classLevel: '12',
  keywords: ['accountancy', 'accounting', 'accounts', 'commerce', 'class 12', '12th', '055', 'pyq', `ch ${ch.num}`, `chapter ${ch.num}`, ch.section.toLowerCase(), ...ch.kw],
  href: '/economics/pyq-bank/class-12-accountancy',
  external: true,
}));

const SST10_HIGHLIGHT_ITEMS: GlobalSearchItem[] = [
  { slug: 'development', title: 'Development (Class X Economics)', unit: 'Economics' },
  { slug: 'sectors-of-the-indian-economy', title: 'Sectors of the Indian Economy', unit: 'Economics' },
  { slug: 'money-and-credit', title: 'Money and Credit', unit: 'Economics' },
  { slug: 'globalisation-and-the-indian-economy', title: 'Globalisation and the Indian Economy', unit: 'Economics' },
  { slug: 'power-sharing', title: 'Power-sharing (Class X SST)', unit: 'Political Science' },
  { slug: 'federalism', title: 'Federalism (Class X SST)', unit: 'Political Science' },
].map((ch) => ({
  id: `sst10-${ch.slug}`,
  title: `${ch.title} — PYQs`,
  subtitle: `Class X Social Science (087) · ${ch.unit} Board Archive`,
  subject: 'Economics' as const,
  category: 'CBSE PYQ' as const,
  classLevel: '10',
  keywords: ['sst', 'social science', 'class 10', '10th', '087', 'pyq', ch.unit.toLowerCase()],
  href: `/economics/pyq-bank/class-10-social-science/${ch.slug}`,
  external: true,
}));

export const GLOBAL_SEARCH_INDEX: GlobalSearchItem[] = [
  ...PHYSICS_PORTAL_ITEMS,
  ...CHEMISTRY_PORTAL_ITEMS,
  ...MATH_PORTAL_ITEMS,
  ...ECONOMICS_PORTAL_ITEMS,
  ...JEE_PHYSICS_ITEMS,
  ...JEE_CHEM_ITEMS,
  ...JEE_MATH_ITEMS,
  ...PHYSICS_NCERT_ITEMS,
  ...PHYSICS_PYQ_CHAPTER_ITEMS,
  ...CHEM_CBSE12_PYQ_ITEMS,
  ...ECON_12_UNIT_ITEMS,
  ...ACC_12_CHAPTER_ITEMS,
  ...SCIENCE10_PYQ_CHAPTER_ITEMS,
  ...SST10_HIGHLIGHT_ITEMS,
];

export const QUICK_JUMP_IDS: string[] = [
  'phys-portal',
  'phys-pyq-bank-12',
  'chem-portal',
  'chem-periodic-atlas',
  'math-portal',
  'math-grapher-pro',
  'econ-portal',
  'econ-pyq-bank-12',
];

export const JEE_TRILOGY_IDS: string[] = [
  'jee-cbt-test',
  'jee-physics-hub',
  'jee-chem-hub',
  'jee-math-hub',
];

const SUBJECT_ORDER: GlobalSearchSubject[] = [
  'Physics',
  'Chemistry',
  'Mathematics',
  'Economics',
];

export interface SearchOptions {
  filter?: GlobalSearchFilterId;
  classFilter?: '9' | '10' | '11' | '12' | null;
  limit?: number;
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9&+]+/g, ' ').trim();
}

function scoreItem(item: GlobalSearchItem, rawQuery: string, tokens: string[]): number {
  const titleNorm = normalizeText(item.title);
  const subtitleNorm = normalizeText(item.subtitle);
  const subjectNorm = item.subject.toLowerCase();
  const categoryNorm = normalizeText(item.category);
  const keywordNorms = item.keywords.map((k) => normalizeText(k));
  const combined = `${titleNorm} ${subtitleNorm} ${subjectNorm} ${categoryNorm} ${keywordNorms.join(' ')}`;

  // All query tokens must match somewhere in the item
  for (const token of tokens) {
    if (!combined.includes(token)) return 0;
  }

  let score = 10;

  // Exact/phrase title boosts
  if (titleNorm === rawQuery) score += 200;
  else if (titleNorm.startsWith(rawQuery)) score += 120;
  else if (titleNorm.includes(rawQuery)) score += 85;

  // Exact keyword phrase match
  if (keywordNorms.some((k) => k === rawQuery)) score += 90;
  else if (keywordNorms.some((k) => k.startsWith(rawQuery))) score += 55;
  else if (subtitleNorm.includes(rawQuery)) score += 35;

  // Per-token granularity
  for (const token of tokens) {
    if (titleNorm === token || titleNorm.split(' ').includes(token)) score += 24;
    else if (titleNorm.includes(token)) score += 14;
    if (keywordNorms.some((k) => k === token)) score += 18;
    else if (keywordNorms.some((k) => k.includes(token))) score += 8;
    if (subtitleNorm.includes(token)) score += 5;
  }

  // Gentle boost for primary hubs/PYQ bank portals so e.g. "pyq" surfaces main banks first
  if (
    item.id.endsWith('-portal') ||
    item.id.includes('-hub') ||
    item.id.includes('-pyq-bank-') ||
    item.id === 'econ-sst-pyq-10' ||
    item.id === 'math-pyq-hub' ||
    item.id === 'sci-pyq-bank-10'
  ) {
    score += 22;
  }

  // Slight boost for JEE PYQ trilogy hubs when user searches "jee"
  if (rawQuery.includes('jee') && JEE_TRILOGY_IDS.includes(item.id)) {
    score += 45;
  }

  return score;
}

function matchesFilter(item: GlobalSearchItem, filter: GlobalSearchFilterId): boolean {
  if (filter === 'all') return true;
  if (
    filter === 'Physics' ||
    filter === 'Chemistry' ||
    filter === 'Mathematics' ||
    filter === 'Economics'
  ) {
    return item.subject === filter;
  }
  return item.category === filter;
}

/**
 * Balanced, anti-bias cross-subject search.
 * When filter === 'all' and multiple subjects match, top results are interleaved
 * round-robin across matching subjects so no single subject floods the palette.
 */
export function searchGlobalIndex(
  query: string,
  options: SearchOptions = {},
): GlobalSearchItem[] {
  const { filter = 'all', classFilter = null, limit = 36 } = options;
  const rawQuery = normalizeText(query);
  const tokens = rawQuery ? rawQuery.split(' ').filter(Boolean) : [];

  const pool = GLOBAL_SEARCH_INDEX.filter((item) => {
    if (!matchesFilter(item, filter)) return false;
    if (classFilter) {
      // Allow matching classLevel; untagged portal hubs only appear when user clears the filter.
      if (item.classLevel !== classFilter) return false;
    }
    return true;
  });

  if (tokens.length === 0) {
    if (filter === 'all' && !classFilter) {
      return [];
    }
    return interleaveBySubject(
      pool.map((item) => ({ item, score: 10 })),
      limit,
    );
  }

  const scored = pool
    .map((item) => ({ item, score: scoreItem(item, rawQuery, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) return [];

  if (filter === 'all' || filter === 'JEE PYQ' || filter === 'CBSE PYQ' || filter === 'Lab & Tool') {
    return interleaveBySubject(scored, limit);
  }

  return scored.slice(0, limit).map((e) => e.item);
}

function interleaveBySubject(
  scored: Array<{ item: GlobalSearchItem; score: number }>,
  limit: number,
): GlobalSearchItem[] {
  const buckets = new Map<GlobalSearchSubject, Array<{ item: GlobalSearchItem; score: number }>>();
  for (const subj of SUBJECT_ORDER) {
    buckets.set(subj, []);
  }
  for (const entry of scored) {
    buckets.get(entry.item.subject)?.push(entry);
  }

  // Order subjects by their highest-scoring hit first (tie-break by SUBJECT_ORDER)
  const activeSubjects = SUBJECT_ORDER.filter((subj) => (buckets.get(subj)?.length ?? 0) > 0).sort(
    (a, b) => {
      const aTop = buckets.get(a)?.[0]?.score ?? 0;
      const bTop = buckets.get(b)?.[0]?.score ?? 0;
      return bTop - aTop;
    },
  );

  if (activeSubjects.length <= 1) {
    return scored.slice(0, limit).map((e) => e.item);
  }

  const result: GlobalSearchItem[] = [];
  let round = 0;
  while (result.length < limit) {
    let added = false;
    for (const subj of activeSubjects) {
      const list = buckets.get(subj);
      if (list && round < list.length) {
        result.push(list[round].item);
        added = true;
        if (result.length >= limit) break;
      }
    }
    if (!added) break;
    round += 1;
  }

  return result;
}
