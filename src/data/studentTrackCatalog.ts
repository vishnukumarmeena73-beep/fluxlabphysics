import type { StudentTrackId } from '../context/StudentTrackContext';

export type TrackLinkKind = 'link' | 'anchor';

export type TrackAccent =
  | 'cyan'
  | 'teal'
  | 'violet'
  | 'amber'
  | 'emerald'
  | 'rose'
  | 'indigo'
  | 'sky';

export type TrackIconKey =
  | 'atom'
  | 'flask'
  | 'math'
  | 'line-chart'
  | 'globe'
  | 'dna'
  | 'sparkles'
  | 'trending'
  | 'book'
  | 'sliders';

export type TrackDiagramKey = 'physics' | 'chemistry' | 'mathematics' | 'economics';

export interface TrackLinkAction {
  label: string;
  href: string;
  kind: TrackLinkKind;
}

export interface TrackQuickChip {
  id: string;
  label: string;
  dotClass: string;
  kind: TrackLinkKind;
  href: string;
}

export interface TrackSubjectCard {
  id: string;
  subjectName: string;
  brandLabel: string;
  badge: string;
  icon: TrackIconKey;
  accent: TrackAccent;
  diagram?: TrackDiagramKey;
  range: string;
  description: string;
  primaryCta: TrackLinkAction;
  secondaryLinks: TrackLinkAction[];
  extraJumps?: TrackLinkAction[];
  comingSoon?: boolean;
}

export interface TrackLabCard {
  id: string;
  subjectBadge: string;
  icon: TrackIconKey;
  accent: TrackAccent;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  kind: TrackLinkKind;
}

export interface TrackPyqCard {
  id: string;
  badge: string;
  statusBadge?: string;
  meta?: string;
  metaChips?: string[];
  title: string;
  description: string;
  accent: TrackAccent;
  ctaLabel: string;
  ctaHref: string;
  ctaKind: TrackLinkKind;
  /** Optional click override (e.g., programmatic navigate to /pyq-bank) */
  onClickAction?: 'open-physics-pyq';
  secondaryCta?: TrackLinkAction;
  isFeaturedGradient?: boolean;
  comingSoon?: boolean;
  comingSoonFooterNote?: string;
}

export interface StudentTrackConfig {
  id: StudentTrackId;
  label: string;
  shortLabel: string;
  dropdownHint: string;
  dotClass: string;
  heroBadge: string;
  headline: string;
  subheadline: string;
  quickChips: TrackQuickChip[];
  subjectsEyebrow: string;
  subjectsHeading: string;
  subjects: TrackSubjectCard[];
  showBiologyStrip?: boolean;
  labsEyebrow: string;
  labsHeading: string;
  labs: TrackLabCard[];
  pyqEyebrow?: string;
  pyqHeading?: string;
  pyqCards: TrackPyqCard[];
  pyqComingSoonCards?: TrackPyqCard[];
}

export const ORDERED_TRACK_IDS: readonly StudentTrackId[] = [
  'all',
  'class9',
  'class10',
  'class11',
  'class12-science',
  'class12-economics',
] as const;

export const STUDENT_TRACK_CATALOG: Record<StudentTrackId, StudentTrackConfig> = {
  all: {
    id: 'all',
    label: 'All Classes & Streams',
    shortLabel: 'All',
    dropdownHint: 'Full multi-subject hub',
    dotClass: 'bg-cyan-400',
    heroBadge: 'CBSE Classes IX–XII · Physics, Chemistry, Mathematics & Economics',
    headline: 'FluxLab Learning Hub',
    subheadline:
      'A unified multi-subject gallery of NCERT study notes, interactive STEM & Economics labs, and verified CBSE board PYQ banks.',
    quickChips: [
      { id: 'phys-ray-optics', label: 'Ray Optics', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-12/9' },
      { id: 'phys-electrostatics', label: 'Electrostatics', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-12/1' },
      { id: 'chem-orbitals', label: '3D Orbitals', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/' },
      { id: 'chem-pyqs', label: 'Chemistry PYQs', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/pyq-bank' },
      { id: 'math-class10-pyqs', label: 'Class X Math PYQs', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/pyq-bank' },
      { id: 'math-labs', label: 'Math Labs', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/' },
      { id: 'econ-national-income', label: 'National Income', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/pyq-bank/national-income' },
      { id: 'acc-pyqs', label: 'Accountancy PYQs', dotClass: 'bg-emerald-400', kind: 'anchor', href: '/economics/pyq-bank/class-12-accountancy' },
      { id: 'econ-curves', label: 'Econ Curves', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/' },
    ],
    subjectsEyebrow: 'Multi-Subject Portals',
    subjectsHeading: 'Explore Subjects',
    subjects: [
      {
        id: 'physics',
        subjectName: 'Physics',
        brandLabel: 'FluxLab Physics',
        badge: 'Live Portal',
        icon: 'atom',
        accent: 'cyan',
        diagram: 'physics',
        range: 'Classes IX–XII',
        description: 'NCERT notes, derivations, Graphs Atlas, simulators & board PYQ archives.',
        primaryCta: { label: 'Enter Physics', href: '/physics', kind: 'link' },
        secondaryLinks: [
          { label: 'PYQ Bank', href: '/pyq-bank', kind: 'link' },
          { label: 'Graphs Atlas', href: '/graphs', kind: 'link' },
        ],
      },
      {
        id: 'chemistry',
        subjectName: 'Chemistry',
        brandLabel: 'ChemAtelier',
        badge: 'Live Portal',
        icon: 'flask',
        accent: 'teal',
        diagram: 'chemistry',
        range: 'Classes IX–XII',
        description: '3D Orbitals, Rutherford, SHE EMF, Kinetics labs & board PYQ banks.',
        primaryCta: { label: 'Enter Chemistry ↗', href: '/chemistry/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'PYQ Bank ↗', href: '/chemistry/pyq-bank', kind: 'anchor' },
          { label: '3D Labs ↗', href: '/chemistry/', kind: 'anchor' },
        ],
      },
      {
        id: 'mathematics',
        subjectName: 'Mathematics',
        brandLabel: 'MathAtelier',
        badge: 'Live Portal',
        icon: 'math',
        accent: 'violet',
        diagram: 'mathematics',
        range: 'Classes IX–XII',
        description: 'Class XII (041) PYQ Bank & 713 worked-solution quizzes, Class X PYQs, Calculus & Grapher Pro.',
        primaryCta: { label: 'Enter Mathematics ↗', href: '/mathematics/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'Class XII PYQs ↗', href: '/mathematics/pyq-bank/class-12-math', kind: 'anchor' },
          { label: 'Class X PYQs ↗', href: '/mathematics/pyq-bank', kind: 'anchor' },
        ],
      },
      {
        id: 'economics',
        subjectName: 'Economics',
        brandLabel: 'EconAtelier',
        badge: 'Live Portal',
        icon: 'line-chart',
        accent: 'amber',
        diagram: 'economics',
        range: 'Classes XI–XII',
        description: 'Macroeconomics, Statistics, curve labs & verified Class XII Economics (030) + Accountancy (055) PYQs.',
        primaryCta: { label: 'Enter Economics ↗', href: '/economics/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'PYQ Bank ↗', href: '/economics/pyq-bank', kind: 'anchor' },
          { label: 'Accountancy ↗', href: '/economics/pyq-bank/class-12-accountancy', kind: 'anchor' },
        ],
      },
    ],
    showBiologyStrip: true,
    labsEyebrow: 'Hands-On Visual Learning',
    labsHeading: 'Interactive Labs Across All Subjects',
    labs: [
      {
        id: 'lab-physics',
        subjectBadge: 'Physics',
        icon: 'atom',
        accent: 'cyan',
        title: 'Ray Optics & Wave Simulators',
        description: 'Interactive mirror/lens ray-tracing, projectile vectors & Graphs Atlas.',
        ctaLabel: 'Explore Labs',
        href: '/physics',
        kind: 'link',
      },
      {
        id: 'lab-chemistry',
        subjectBadge: 'Chemistry',
        icon: 'flask',
        accent: 'teal',
        title: '3D Orbitals, VSEPR & SHE Labs',
        description: 'Interactive molecular geometry, Rutherford scattering, EMF half-cells & kinetics.',
        ctaLabel: 'Open ChemAtelier ↗',
        href: '/chemistry/',
        kind: 'anchor',
      },
      {
        id: 'lab-math',
        subjectBadge: 'Mathematics',
        icon: 'sparkles',
        accent: 'violet',
        title: 'Unit Circle & Function Visualizers',
        description: 'Dynamic trigonometry, calculus curves, matrices & 3D vector geometry.',
        ctaLabel: 'Open MathAtelier ↗',
        href: '/mathematics/',
        kind: 'anchor',
      },
      {
        id: 'lab-econ',
        subjectBadge: 'Economics',
        icon: 'trending',
        accent: 'amber',
        title: 'Macro & Market Curve Studio',
        description: 'Live AD–AS equilibrium, Keynesian Cross, price controls & elasticity curves.',
        ctaLabel: 'Open EconAtelier ↗',
        href: '/economics/',
        kind: 'anchor',
      },
    ],
    pyqEyebrow: 'CBSE Board Archives · 2022–26',
    pyqHeading: 'Unified PYQ Bank & Quiz Hub',
    pyqCards: [
      {
        id: 'pyq-jee-physics',
        badge: 'LIVE · Interactive',
        meta: '28 Chapters · 2,126 PYQs · 76 Shifts · 422 Diagrams',
        title: 'JEE Main Physics (2017–2026 • 2,126 PYQs)',
        description:
          'Complete NCERT chapter-wise JEE Main Physics archive with instant MCQ & numerical checking, active-syllabus filter, crisp diagrams, bookmarks, and step-by-step KaTeX solutions.',
        accent: 'cyan',
        ctaLabel: 'Open JEE Main Physics',
        ctaHref: '/jee-physics',
        ctaKind: 'link',
        isFeaturedGradient: true,
      },
      {
        id: 'pyq-jee-chemistry',
        badge: 'LIVE · ChemAtelier',
        meta: '1,686 PYQs · 237 Diagrams',
        title: 'JEE Main Chemistry (2017–2026 · 1,686 PYQs · 237 Diagrams)',
        description:
          'Dedicated JEE Main Chemistry PYQ bank spanning 2017–2026 with 1,686 questions and 237 diagrams — hosted natively inside ChemAtelier.',
        accent: 'teal',
        ctaLabel: 'Open JEE Main Chemistry ↗',
        ctaHref: '/chemistry/jee-chemistry',
        ctaKind: 'anchor',
        isFeaturedGradient: true,
      },
      {
        id: 'pyq-jee-mathematics',
        badge: 'LIVE · MathAtelier',
        meta: '1,764 PYQs · 2017–2026',
        title: 'JEE Main Mathematics (2017–2026 · 1,764 PYQs)',
        description:
          'Dedicated JEE Main Mathematics PYQ bank spanning 2017–2026 with 1,764 questions — hosted natively inside MathAtelier.',
        accent: 'violet',
        ctaLabel: 'Open JEE Main Mathematics ↗',
        ctaHref: '/mathematics/jee-mathematics',
        ctaKind: 'anchor',
        isFeaturedGradient: true,
      },
      {
        id: 'pyq-class12-physics',
        badge: 'New · Free Read-Only Archive',
        meta: '14 Chapters · 1,121 Qs · 217 Pages',
        title: 'CBSE Class XII Physics PYQ Bank (2022–26)',
        description:
          '30 official CBSE Set-1 papers organized topic-wise by NCERT sections, strictly aligned to the rationalised 2026–27 syllabus.',
        accent: 'cyan',
        ctaLabel: 'Open Physics PYQ Bank',
        ctaHref: '/pyq-bank',
        ctaKind: 'link',
        onClickAction: 'open-physics-pyq',
      },
      {
        id: 'pyq-class12-chemistry',
        badge: 'ChemAtelier · Code 043 + Quiz',
        meta: '10 Chapters · 2022–26 & SQPs · Read-Only + Quiz',
        title: 'CBSE Class XII Chemistry PYQ Bank (2022–26)',
        description:
          'Chapter-wise board PYQs, Assertion–Reason sets, and interactive objective quizzes across Physical, Inorganic & Organic Chemistry — hosted natively inside ChemAtelier.',
        accent: 'teal',
        ctaLabel: 'Open in ChemAtelier ↗',
        ctaHref: '/chemistry/pyq-bank',
        ctaKind: 'anchor',
      },
      {
        id: 'pyq-class12-economics',
        badge: 'EconAtelier · Code 030 + Quiz',
        meta: '8 Units · 990 Verified Qs · 233 Pages · Read-Only + Quiz',
        title: 'CBSE Class XII Economics PYQ Bank (2022–26)',
        description:
          'Topic-wise board archives and interactive quizzes spanning Introductory Macroeconomics & Indian Economic Development — hosted natively inside EconAtelier.',
        accent: 'amber',
        ctaLabel: 'Open in EconAtelier ↗',
        ctaHref: '/economics/pyq-bank',
        ctaKind: 'anchor',
      },
      {
        id: 'pyq-class12-accountancy',
        badge: 'EconAtelier · Code 055 + Quiz',
        statusBadge: 'LIVE',
        metaChips: [
          '11 Chapters',
          '1,600 PYQs',
          '4,196 Marks',
          '371 Pages',
          '790 Interactive Quiz Qs (760 MCQ + 30 A–R)',
        ],
        title: 'Class XII Accountancy (Code 055) — 2026–27 PYQ Bank',
        description:
          'Read-only chapter-wise PYQ viewer and interactive quizzes spanning Partnership Firms, Company Accounts & Financial Statement Analysis — hosted natively inside EconAtelier.',
        accent: 'emerald',
        ctaLabel: 'Open PYQ Bank →',
        ctaHref: '/economics/pyq-bank/class-12-accountancy',
        ctaKind: 'anchor',
        secondaryCta: {
          label: 'Start Quiz',
          href: '/economics/pyq-bank/class-12-accountancy/partnership-fundamentals?tab=quiz',
          kind: 'anchor',
        },
      },
      {
        id: 'pyq-class12-math',
        badge: 'MathAtelier · Code 041 + Quiz',
        statusBadge: 'LIVE',
        metaChips: ['13 Chapters', '1,591 PYQs', '713 Quiz Qs', '202 Pages'],
        title: 'Class XII Mathematics (Code 041)',
        description:
          'CBSE 2026–27 Rationalized Syllabus · Read-Only Book Viewer + Interactive Quizzes with Worked Solutions.',
        accent: 'indigo',
        ctaLabel: 'Open PYQ Bank →',
        ctaHref: '/mathematics/pyq-bank/class-12-math',
        ctaKind: 'anchor',
        secondaryCta: {
          label: 'Start Quiz',
          href: '/mathematics/pyq-bank/class-12-math/ch01?tab=quiz',
          kind: 'anchor',
        },
      },
      {
        id: 'pyq-class12-cs',
        badge: 'Interactive Studio · Code 083',
        statusBadge: 'LIVE',
        meta: '231 PYQs · 8 Chapters · Live SQL & Python Labs',
        title: 'Class XII Computer Science (Code 083) — Interactive PYQ Studio',
        description:
          '231 verified CBSE board & SQP questions (2022–2027) across 8 chapters with interactive MCQs, Python dry-run traces, Spot-the-Error diffs, live SQLite SQL labs, and Network Case Studies.',
        accent: 'cyan',
        ctaLabel: 'Open CS PYQ Studio',
        ctaHref: '/pyq-bank/class-12-computer-science',
        ctaKind: 'link',
      },
      {
        id: 'pyq-class10-science',
        badge: 'New · Free Read-Only Archive + Quiz',
        meta: '13 Chapters · 1,671 Qs · 354 Pages · 726 Quiz Qs',
        title: 'CBSE Class X Science PYQ Bank (2022–26)',
        description:
          'All-zone CBSE Main, Compartment & SQP papers across Chemistry, Biology & Physics, organized topic-wise for the rationalised 2026–27 syllabus.',
        accent: 'emerald',
        ctaLabel: 'Open Science PYQ Bank',
        ctaHref: '/pyq-bank/class-10-science',
        ctaKind: 'link',
        secondaryCta: {
          label: '726 Quiz Qs',
          href: '/pyq-bank/class-10-science/ch01?tab=quiz',
          kind: 'link',
        },
      },
      {
        id: 'pyq-class10-math',
        badge: 'MathAtelier · Standard (041) & Basic (241) + Quiz',
        meta: '14 Chapters Each · 422 Pages · 1,315 Quiz Qs',
        title: 'CBSE Class X Mathematics PYQ Bank (Standard & Basic)',
        description:
          'Separate all-zone CBSE Standard (041) and Basic (241) PYQ archives with interactive KaTeX quizzes, diagrams, and official CBSE keys — hosted natively inside MathAtelier.',
        accent: 'violet',
        ctaLabel: 'Open in MathAtelier ↗',
        ctaHref: '/mathematics/pyq-bank',
        ctaKind: 'anchor',
      },
      {
        id: 'pyq-class10-sst',
        badge: 'CBSE Class X · Social Science (Code 087) · 2022–2027',
        statusBadge: 'LIVE',
        metaChips: ['4 Books · 19 Chapters', '178 Pages', '1,080 Board PYQs', '509 Interactive Quiz Qs'],
        title: 'Class X Social Science PYQ Bank & Quiz Studio',
        description:
          'All 4 CBSE 2026–27 rationalized books — History, Geography, Political Science & Economics — in a read-only board paper viewer with cropped cartoons, maps, data tables, and instant quizzes.',
        accent: 'amber',
        ctaLabel: 'Open SST PYQ Bank & Quizzes →',
        ctaHref: '/economics/pyq-bank/class-10-social-science',
        ctaKind: 'anchor',
      },
    ],
    pyqComingSoonCards: [
      {
        id: 'soon-class12-bio',
        badge: 'Biology · Code 044',
        title: 'CBSE Class XII Biology PYQ Bank',
        description:
          '13 rationalised NCERT chapters across Reproduction, Genetics & Evolution, Biotechnology, and Ecology with diagram-based board PYQs and NCERT quizzes.',
        accent: 'rose',
        ctaLabel: '',
        ctaHref: '',
        ctaKind: 'link',
        comingSoon: true,
        comingSoonFooterNote: 'In Production · 2026–27',
      },
    ],
  },

  class9: {
    id: 'class9',
    label: 'Class 9',
    shortLabel: 'Class 9',
    dropdownHint: 'Foundation · Phy, Chem & Math',
    dotClass: 'bg-sky-400',
    heroBadge: 'CBSE Class IX · NCERT Rationalised 2026–27 Foundation',
    headline: 'Class 9 Foundation Workspace',
    subheadline:
      'Focused Class IX Physics (4 NCERT chapters & labs), Chemistry (Class 9 wing & atomic labs), and Mathematics visualizers — free from senior-class clutter.',
    quickChips: [
      { id: 'c9-motion', label: 'Motion', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-9/1' },
      { id: 'c9-forces', label: 'Forces & Laws', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-9/2' },
      { id: 'c9-work-energy', label: 'Work & Energy', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-9/3' },
      { id: 'c9-sound', label: 'Sound Waves', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-9/4' },
      { id: 'c9-chem-wing', label: 'Chemistry Wing 9', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/wing/9' },
      { id: 'c9-valency', label: 'Valency Lab', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/labs/valency-charge' },
      { id: 'c9-math', label: 'MathAtelier 9', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/classes' },
    ],
    subjectsEyebrow: 'Class IX Foundation Portals',
    subjectsHeading: 'Your Class 9 Subjects',
    subjects: [
      {
        id: 'c9-physics',
        subjectName: 'Physics',
        brandLabel: 'FluxLab Physics',
        badge: '4 Chapters + Labs',
        icon: 'atom',
        accent: 'cyan',
        diagram: 'physics',
        range: 'Class IX · NCERT 2026–27',
        description:
          'Describing Motion, Forces, Work–Energy & Simple Machines, and Sound Waves with interactive visual simulations.',
        extraJumps: [
          { label: 'Ch 1: Motion', href: '/study/class-9/1', kind: 'link' },
          { label: 'Ch 2: Forces', href: '/study/class-9/2', kind: 'link' },
          { label: 'Ch 3: Work & Energy', href: '/study/class-9/3', kind: 'link' },
          { label: 'Ch 4: Sound', href: '/study/class-9/4', kind: 'link' },
        ],
        primaryCta: { label: 'Start Class 9 Physics', href: '/study/class-9/1', kind: 'link' },
        secondaryLinks: [
          { label: 'All Chapters', href: '/physics?tab=classes', kind: 'link' },
          { label: '3D Sims ↗', href: '/simulations/', kind: 'anchor' },
        ],
      },
      {
        id: 'c9-chemistry',
        subjectName: 'Chemistry',
        brandLabel: 'ChemAtelier',
        badge: 'Class 9 Wing',
        icon: 'flask',
        accent: 'teal',
        diagram: 'chemistry',
        range: 'Class IX · Science 086',
        description:
          'Atoms & Molecules, Valency & Polyatomic Charges, and Rutherford atomic structure inside ChemAtelier’s Class 9 wing.',
        primaryCta: { label: 'Open Chemistry Wing 9 ↗', href: '/chemistry/wing/9', kind: 'anchor' },
        secondaryLinks: [
          { label: 'Valency Lab ↗', href: '/chemistry/labs/valency-charge', kind: 'anchor' },
          { label: 'Rutherford ↗', href: '/chemistry/labs/rutherford-scattering', kind: 'anchor' },
        ],
      },
      {
        id: 'c9-mathematics',
        subjectName: 'Mathematics',
        brandLabel: 'MathAtelier',
        badge: 'Class 9 Wing',
        icon: 'math',
        accent: 'violet',
        diagram: 'mathematics',
        range: 'Class IX · Mathematics',
        description:
          'Number Systems, Polynomials, Coordinate Geometry, Lines, Triangles & visual geometry explorations.',
        primaryCta: { label: 'Open MathAtelier 9 ↗', href: '/mathematics/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'Classes ↗', href: '/mathematics/classes', kind: 'anchor' },
          { label: 'Visual Labs ↗', href: '/mathematics/labs', kind: 'anchor' },
        ],
      },
    ],
    labsEyebrow: 'Interactive Foundation Labs',
    labsHeading: 'Hands-On Labs for Class 9',
    labs: [
      {
        id: 'c9-lab-motion',
        subjectBadge: 'Physics · Ch 1–4',
        icon: 'atom',
        accent: 'cyan',
        title: 'Motion, Force, Energy & Sound Labs',
        description: 'Interactive NCERT simulations for velocity–time graphs, Newton’s laws, work–energy & sound waves.',
        ctaLabel: 'Open Ch 1 Notes & Lab',
        href: '/study/class-9/1',
        kind: 'link',
      },
      {
        id: 'c9-lab-valency',
        subjectBadge: 'Chemistry · 9',
        icon: 'flask',
        accent: 'teal',
        title: 'Valency & Polyatomic Charge Studio',
        description: 'Build chemical formulas interactively with cation/anion balancing and crisscross validation.',
        ctaLabel: 'Open Valency Lab ↗',
        href: '/chemistry/labs/valency-charge',
        kind: 'anchor',
      },
      {
        id: 'c9-lab-rutherford',
        subjectBadge: 'Chemistry · 9',
        icon: 'sliders',
        accent: 'teal',
        title: 'Rutherford Alpha Scattering',
        description: 'Observe alpha-particle trajectories, nuclear deflection angles & atomic model insights.',
        ctaLabel: 'Open Scattering Lab ↗',
        href: '/chemistry/labs/rutherford-scattering',
        kind: 'anchor',
      },
      {
        id: 'c9-lab-math',
        subjectBadge: 'Mathematics · 9',
        icon: 'sparkles',
        accent: 'violet',
        title: 'MathAtelier Interactive Visualizers',
        description: 'Explore coordinate geometry, triangles, functions & algebraic identities visually.',
        ctaLabel: 'Open Math Labs ↗',
        href: '/mathematics/labs',
        kind: 'anchor',
      },
    ],
    pyqCards: [],
  },

  class10: {
    id: 'class10',
    label: 'Class 10 CBSE',
    shortLabel: 'Class 10',
    dropdownHint: 'Board Hub · Science, Math & SST',
    dotClass: 'bg-emerald-400',
    heroBadge: 'CBSE Class X Board Hub · Science (086), Math (041/241) & SST (087)',
    headline: 'Class 10 Board Prep Hub',
    subheadline:
      'Your one-stop CBSE Class 10 workspace combining Science (086), Mathematics Standard & Basic, and Social Science / SST (087) PYQs & interactive quizzes.',
    quickChips: [
      { id: 'c10-sci-pyq', label: 'Science PYQs (086)', dotClass: 'bg-emerald-400', kind: 'link', href: '/pyq-bank/class-10-science' },
      { id: 'c10-sci-quiz', label: '726 Science Quiz Qs', dotClass: 'bg-emerald-400', kind: 'link', href: '/pyq-bank/class-10-science/ch01?tab=quiz' },
      { id: 'c10-math-std', label: 'Math Standard (041)', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/pyq-bank/class-10-math-standard' },
      { id: 'c10-math-basic', label: 'Math Basic (241)', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/pyq-bank/class-10-math-basic' },
      { id: 'c10-sst-pyq', label: 'Social Science / SST (087)', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/pyq-bank/class-10-social-science' },
      { id: 'c10-light', label: 'Light & Optics Notes', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-10/1' },
      { id: 'c10-chem', label: 'Chemistry Wing 10', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/wing/10' },
    ],
    subjectsEyebrow: 'One-Stop Class X Board Portals',
    subjectsHeading: 'Core Class 10 Board Subjects',
    subjects: [
      {
        id: 'c10-science',
        subjectName: 'Science',
        brandLabel: 'Code 086',
        badge: 'PYQs + 726 Quiz Qs',
        icon: 'atom',
        accent: 'emerald',
        diagram: 'physics',
        range: 'Class X · Physics, Chemistry & Bio',
        description:
          'Complete Science (086) PYQ Bank (1,671 Qs + 726 quizzes), Light/Electricity/Magnetism notes, and Chemistry Wing 10.',
        extraJumps: [
          { label: 'Ch 1: Light', href: '/study/class-10/1', kind: 'link' },
          { label: 'Ch 3: Electricity', href: '/study/class-10/3', kind: 'link' },
          { label: 'Chemistry 10 ↗', href: '/chemistry/wing/10', kind: 'anchor' },
        ],
        primaryCta: { label: 'Open Science PYQ Bank', href: '/pyq-bank/class-10-science', kind: 'link' },
        secondaryLinks: [
          { label: '726 Quiz Qs', href: '/pyq-bank/class-10-science/ch01?tab=quiz', kind: 'link' },
          { label: 'Physics Notes', href: '/study/class-10/1', kind: 'link' },
        ],
      },
      {
        id: 'c10-math',
        subjectName: 'Mathematics',
        brandLabel: '041 & 241',
        badge: 'Std + Basic PYQs',
        icon: 'math',
        accent: 'violet',
        diagram: 'mathematics',
        range: 'Class X · Standard (041) & Basic (241)',
        description:
          'Separate all-zone CBSE Standard & Basic PYQ banks (14 chapters each, 1,315 interactive KaTeX quiz Qs) & visualizers.',
        primaryCta: { label: 'Open Math PYQ Bank ↗', href: '/mathematics/pyq-bank', kind: 'anchor' },
        secondaryLinks: [
          { label: 'Standard 041 ↗', href: '/mathematics/pyq-bank/class-10-math-standard', kind: 'anchor' },
          { label: 'Basic 241 ↗', href: '/mathematics/pyq-bank/class-10-math-basic', kind: 'anchor' },
        ],
      },
      {
        id: 'c10-sst',
        subjectName: 'Social Science / SST',
        brandLabel: 'Code 087',
        badge: '4 Books · 509 Quizzes',
        icon: 'globe',
        accent: 'amber',
        diagram: 'economics',
        range: 'Class X · Social Science / SST (087)',
        description:
          'History, Geography, Political Science & Economics — 19 rationalised chapters, 1,080 board PYQs, maps, cartoons & instant quizzes.',
        primaryCta: {
          label: 'Open SST (087) PYQ Bank ↗',
          href: '/economics/pyq-bank/class-10-social-science',
          kind: 'anchor',
        },
        secondaryLinks: [
          { label: 'All 4 Books ↗', href: '/economics/pyq-bank/class-10-social-science', kind: 'anchor' },
          { label: 'Quiz Studio ↗', href: '/economics/pyq-bank/class-10-social-science', kind: 'anchor' },
        ],
      },
    ],
    labsEyebrow: 'Class X Visual Learning',
    labsHeading: 'Interactive Labs for Class 10 Boards',
    labs: [
      {
        id: 'c10-lab-optics',
        subjectBadge: 'Physics · 086',
        icon: 'atom',
        accent: 'cyan',
        title: 'Mirror, Lens & Prism Ray Benches',
        description: 'Interactive ray tracing for Light (Ch 1), Human Eye dispersion (Ch 2) & Ohm’s Law / Magnetism labs.',
        ctaLabel: 'Open Ch 1 Notes & Lab',
        href: '/study/class-10/1',
        kind: 'link',
      },
      {
        id: 'c10-lab-chem',
        subjectBadge: 'Chemistry · 086',
        icon: 'flask',
        accent: 'teal',
        title: 'ChemAtelier Class 10 Wing',
        description: 'Reactions, Acids & Bases, Metals & Carbon Compounds interactive revision & visual tools.',
        ctaLabel: 'Open Chemistry 10 ↗',
        href: '/chemistry/wing/10',
        kind: 'anchor',
      },
      {
        id: 'c10-lab-math',
        subjectBadge: 'Math · 041 / 241',
        icon: 'sparkles',
        accent: 'violet',
        title: 'Geometry & Trigonometry Visualizers',
        description: 'Explore circles, coordinate geometry, triangles & trigonometric ratios dynamically.',
        ctaLabel: 'Open Math Labs ↗',
        href: '/mathematics/labs',
        kind: 'anchor',
      },
      {
        id: 'c10-lab-sims',
        subjectBadge: '3D Sandbox',
        icon: 'sliders',
        accent: 'emerald',
        title: 'FluxLab 3D Simulations Gallery',
        description: 'Browser-based interactive science simulations aligned to NCERT concepts.',
        ctaLabel: 'Launch Simulations ↗',
        href: '/simulations/',
        kind: 'anchor',
      },
    ],
    pyqEyebrow: 'CBSE Class X Board Archives · 2022–26',
    pyqHeading: 'Class 10 PYQ Banks & Interactive Quizzes',
    pyqCards: [
      {
        id: 'c10-pyq-science',
        badge: 'Science · Code 086 + Quiz',
        statusBadge: 'LIVE',
        meta: '13 Chapters · 1,671 Qs · 354 Pages · 726 Quiz Qs',
        title: 'CBSE Class X Science PYQ Bank (2022–26)',
        description:
          'All-zone CBSE Main, Compartment & SQP papers across Chemistry, Biology & Physics, organized topic-wise for the rationalised 2026–27 syllabus.',
        accent: 'emerald',
        ctaLabel: 'Open Science PYQ Bank',
        ctaHref: '/pyq-bank/class-10-science',
        ctaKind: 'link',
        secondaryCta: {
          label: '726 Quiz Qs',
          href: '/pyq-bank/class-10-science/ch01?tab=quiz',
          kind: 'link',
        },
        isFeaturedGradient: true,
      },
      {
        id: 'c10-pyq-math',
        badge: 'MathAtelier · Standard (041) & Basic (241) + Quiz',
        meta: '14 Chapters Each · 422 Pages · 1,315 Quiz Qs',
        title: 'CBSE Class X Mathematics PYQ Bank (Standard & Basic)',
        description:
          'Separate all-zone CBSE Standard (041) and Basic (241) PYQ archives with interactive KaTeX quizzes, diagrams, and official CBSE keys.',
        accent: 'violet',
        ctaLabel: 'Open Math PYQ Bank ↗',
        ctaHref: '/mathematics/pyq-bank',
        ctaKind: 'anchor',
        secondaryCta: {
          label: 'Standard (041) ↗',
          href: '/mathematics/pyq-bank/class-10-math-standard',
          kind: 'anchor',
        },
      },
      {
        id: 'c10-pyq-sst',
        badge: 'Social Science / SST · Code 087 · 2022–2027',
        statusBadge: 'LIVE',
        metaChips: ['4 Books · 19 Chapters', '178 Pages', '1,080 Board PYQs', '509 Interactive Quiz Qs'],
        title: 'Class X Social Science / SST (087) PYQ Bank & Quiz Studio',
        description:
          'All 4 CBSE 2026–27 rationalised books — History, Geography, Political Science & Economics — with maps, cartoons, data tables & instant quizzes.',
        accent: 'amber',
        ctaLabel: 'Open SST (087) PYQ Bank ↗',
        ctaHref: '/economics/pyq-bank/class-10-social-science',
        ctaKind: 'anchor',
      },
    ],
  },

  class11: {
    id: 'class11',
    label: 'Class 11 Science',
    shortLabel: 'Class 11',
    dropdownHint: 'PCM + Early JEE Foundation',
    dotClass: 'bg-orange-400',
    heroBadge: 'CBSE Class XI · 14 NCERT Chapters, Labs & Early JEE Foundation',
    headline: 'Class 11 Science Workspace',
    subheadline:
      'Focused Class XI Physics (14 NCERT chapters + interactive labs), Chemistry Wing 11, Mathematics Wing 11, and early JEE Main Physics foundation prep.',
    quickChips: [
      { id: 'c11-kinematics', label: 'Kinematics', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-11/2' },
      { id: 'c11-fluids', label: 'Fluids Lab', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-11/9' },
      { id: 'c11-thermo', label: 'Thermodynamics', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-11/11' },
      { id: 'c11-orbitals', label: '3D Orbitals', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/labs/orbitals-3d' },
      { id: 'c11-chem-wing', label: 'Chemistry Wing 11', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/wing/11' },
      { id: 'c11-math', label: 'MathAtelier 11', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/classes' },
      { id: 'c11-jee', label: 'JEE Foundation PYQs', dotClass: 'bg-sky-400', kind: 'link', href: '/jee-physics' },
    ],
    subjectsEyebrow: 'Class XI Science Portals',
    subjectsHeading: 'Your Class 11 Subjects',
    subjects: [
      {
        id: 'c11-physics',
        subjectName: 'Physics',
        brandLabel: 'Code 042',
        badge: '14 Chapters + Labs',
        icon: 'atom',
        accent: 'cyan',
        diagram: 'physics',
        range: 'Class XI · 14 NCERT Chapters',
        description:
          'Units, Kinematics, Projectile, Laws of Motion, Rotation, Fluids, Thermal, Thermodynamics, SHM & Waves with interactive labs.',
        extraJumps: [
          { label: 'Ch 1: Units', href: '/study/class-11/1', kind: 'link' },
          { label: 'Ch 9: Fluids', href: '/study/class-11/9', kind: 'link' },
          { label: 'Ch 11: Thermo', href: '/study/class-11/11', kind: 'link' },
        ],
        primaryCta: { label: 'Start Class 11 Physics', href: '/study/class-11/1', kind: 'link' },
        secondaryLinks: [
          { label: 'All Chapters', href: '/physics?tab=classes', kind: 'link' },
          { label: 'Graphs Atlas', href: '/graphs', kind: 'link' },
        ],
      },
      {
        id: 'c11-chemistry',
        subjectName: 'Chemistry',
        brandLabel: 'ChemAtelier',
        badge: 'Class 11 Wing',
        icon: 'flask',
        accent: 'teal',
        diagram: 'chemistry',
        range: 'Class XI · Code 043',
        description:
          'Atomic Structure, 3D Orbitals, Rutherford & Millikan labs, Thermodynamics, Equilibrium & Chemical Bonding.',
        primaryCta: { label: 'Open Chemistry Wing 11 ↗', href: '/chemistry/wing/11', kind: 'anchor' },
        secondaryLinks: [
          { label: '3D Orbitals ↗', href: '/chemistry/labs/orbitals-3d', kind: 'anchor' },
          { label: 'All Labs ↗', href: '/chemistry/labs', kind: 'anchor' },
        ],
      },
      {
        id: 'c11-mathematics',
        subjectName: 'Mathematics',
        brandLabel: 'MathAtelier',
        badge: 'Class 11 Wing',
        icon: 'math',
        accent: 'violet',
        diagram: 'mathematics',
        range: 'Class XI · Code 041',
        description:
          'Trigonometry, Unit Circle, Complex Numbers, Conic Sections, Limits & visual calculus explorations.',
        primaryCta: { label: 'Open MathAtelier 11 ↗', href: '/mathematics/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'Classes ↗', href: '/mathematics/classes', kind: 'anchor' },
          { label: 'Visual Labs ↗', href: '/mathematics/labs', kind: 'anchor' },
        ],
      },
    ],
    labsEyebrow: 'Interactive Class XI Labs',
    labsHeading: 'Hands-On Labs for Class 11',
    labs: [
      {
        id: 'c11-lab-mech',
        subjectBadge: 'Physics · Ch 1–14',
        icon: 'atom',
        accent: 'cyan',
        title: '14 Built-In Chapter Simulators',
        description: 'Projectile vectors, FBD ramps, Kepler orbits, Fluids Bernoulli, P–V thermo cycles & acoustic beats.',
        ctaLabel: 'Open Physics Labs',
        href: '/study/class-11/3',
        kind: 'link',
      },
      {
        id: 'c11-lab-orbitals',
        subjectBadge: 'Chemistry · 11',
        icon: 'flask',
        accent: 'teal',
        title: '3D Orbitals & Quantum Nodes',
        description: 'Explore interactive s, p, d & f orbital probability clouds, nodal planes & electron density.',
        ctaLabel: 'Open 3D Orbitals ↗',
        href: '/chemistry/labs/orbitals-3d',
        kind: 'anchor',
      },
      {
        id: 'c11-lab-photo',
        subjectBadge: 'Chemistry · 11',
        icon: 'sliders',
        accent: 'teal',
        title: 'Photoelectric & Atomic Labs',
        description: 'Test threshold frequency, stopping potential, Millikan oil drop & Rutherford scattering live.',
        ctaLabel: 'Open Photoelectric Lab ↗',
        href: '/chemistry/labs/photoelectric-effect',
        kind: 'anchor',
      },
      {
        id: 'c11-lab-math',
        subjectBadge: 'Mathematics · 11',
        icon: 'sparkles',
        accent: 'violet',
        title: 'Unit Circle & Function Visualizers',
        description: 'Interactive trigonometry, conic sections, limits & derivative previews in MathAtelier.',
        ctaLabel: 'Open Math Labs ↗',
        href: '/mathematics/labs',
        kind: 'anchor',
      },
    ],
    pyqEyebrow: 'Early Competitive Foundation',
    pyqHeading: 'Foundation PYQ Practice for Class 11',
    pyqCards: [
      {
        id: 'c11-pyq-jee-foundation',
        badge: 'Early Foundation Prep · Class XI Mechanics, Fluids, Thermo & Waves',
        statusBadge: 'LIVE',
        meta: '28 Chapters · 2,126 PYQs · Instant MCQ & Numerical Checking',
        title: 'JEE Main Physics PYQs (2017–2026) — Early Foundation Prep',
        description:
          'Practice Class XI chapters (Kinematics, Laws of Motion, Work–Energy, Rotation, Gravitation, Fluids, Thermal, SHM & Waves) early with active-syllabus filtering and step-by-step KaTeX solutions.',
        accent: 'sky',
        ctaLabel: 'Start JEE Foundation PYQs',
        ctaHref: '/jee-physics',
        ctaKind: 'link',
        isFeaturedGradient: true,
      },
    ],
  },

  'class12-science': {
    id: 'class12-science',
    label: 'Class 12 • Science (PCMB)',
    shortLabel: '12 • PCMB',
    dropdownHint: 'Phy, Chem, Math, Bio & JEE',
    dotClass: 'bg-cyan-400',
    heroBadge: 'CBSE Class XII Science (PCMB) · Boards 2026–27 & JEE Main Prep',
    headline: 'Class 12 Science Workspace',
    subheadline:
      'Focused Board & JEE prep for Physics (042), Chemistry (043), Mathematics (041), and Biology (044) — with Top 25 derivations, interactive labs, and verified PYQs.',
    quickChips: [
      { id: 'c12s-ray-optics', label: 'Ray Optics', dotClass: 'bg-cyan-400', kind: 'link', href: '/study/class-12/9' },
      { id: 'c12s-ray-practice', label: '10 Ray Numericals', dotClass: 'bg-cyan-400', kind: 'link', href: '/practice/class-12/ray-optics' },
      { id: 'c12s-phy-pyq', label: 'Physics PYQs (042)', dotClass: 'bg-cyan-400', kind: 'link', href: '/pyq-bank' },
      { id: 'c12s-jee', label: 'JEE Main Physics', dotClass: 'bg-sky-400', kind: 'link', href: '/jee-physics' },
      { id: 'c12s-chem-pyq', label: 'Chemistry PYQs (043)', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/pyq-bank' },
      { id: 'c12s-chem-emf', label: 'SHE EMF Lab', dotClass: 'bg-teal-400', kind: 'anchor', href: '/chemistry/labs/she-half-cell-emf' },
      { id: 'c12s-math', label: 'MathAtelier 12', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/' },
    ],
    subjectsEyebrow: 'Class XII Science (PCMB) Portals',
    subjectsHeading: 'Your Class 12 Science Subjects',
    subjects: [
      {
        id: 'c12s-physics',
        subjectName: 'Physics',
        brandLabel: 'Code 042',
        badge: 'Notes · PYQs · Practice',
        icon: 'atom',
        accent: 'cyan',
        diagram: 'physics',
        range: 'Class XII · Code 042',
        description:
          '14 NCERT chapters, Top 25 board derivations, Graphs Atlas, 10 Ray Optics numericals & 1,121 verified PYQs.',
        extraJumps: [
          { label: 'Ch 1: Electrostatics', href: '/study/class-12/1', kind: 'link' },
          { label: 'Ray Optics Set', href: '/practice/class-12/ray-optics', kind: 'link' },
        ],
        primaryCta: { label: 'Enter Physics', href: '/physics', kind: 'link' },
        secondaryLinks: [
          { label: 'PYQ Bank', href: '/pyq-bank', kind: 'link' },
          { label: 'Graphs Atlas', href: '/graphs', kind: 'link' },
        ],
      },
      {
        id: 'c12s-chemistry',
        subjectName: 'Chemistry',
        brandLabel: 'ChemAtelier',
        badge: 'Code 043 + Quiz',
        icon: 'flask',
        accent: 'teal',
        diagram: 'chemistry',
        range: 'Class XII · Code 043',
        description:
          'Physical, Inorganic & Organic Chemistry notes, Kinetics & SHE EMF labs, and 10-chapter board PYQ quizzes.',
        primaryCta: { label: 'Open Chemistry 12 ↗', href: '/chemistry/wing/12', kind: 'anchor' },
        secondaryLinks: [
          { label: 'PYQ Bank ↗', href: '/chemistry/pyq-bank', kind: 'anchor' },
          { label: 'Notes ↗', href: '/chemistry/notes', kind: 'anchor' },
        ],
      },
      {
        id: 'c12s-mathematics',
        subjectName: 'Mathematics',
        brandLabel: 'MathAtelier',
        badge: 'Code 041 Labs',
        icon: 'math',
        accent: 'violet',
        diagram: 'mathematics',
        range: 'Class XII · Code 041',
        description:
          'Class XII (041) PYQ Bank & 713 worked-solution quizzes, Calculus, Matrices, Vectors, 3D Geometry & visualizers.',
        primaryCta: { label: 'Enter Mathematics ↗', href: '/mathematics/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'PYQ Bank ↗', href: '/mathematics/pyq-bank/class-12-math', kind: 'anchor' },
          { label: 'Visual Labs ↗', href: '/mathematics/labs', kind: 'anchor' },
        ],
      },
      {
        id: 'c12s-biology',
        subjectName: 'Biology',
        brandLabel: 'Code 044',
        badge: 'Coming Soon',
        icon: 'dna',
        accent: 'rose',
        range: 'Class XII · Code 044',
        description:
          '13 rationalised NCERT chapters across Reproduction, Genetics, Biotechnology & Ecology with diagram PYQs.',
        primaryCta: { label: 'In Production · 2026–27', href: '', kind: 'link' },
        secondaryLinks: [],
        comingSoon: true,
      },
    ],
    labsEyebrow: 'Science & Math Visual Labs',
    labsHeading: 'Interactive Labs for Class 12 PCMB',
    labs: [
      {
        id: 'c12s-lab-ray',
        subjectBadge: 'Physics · Ch 9',
        icon: 'atom',
        accent: 'cyan',
        title: 'Ray Optics Practice & Simulators',
        description: '10 live ray-tracing numericals covering Lens Maker, lens combinations & prism deviation.',
        ctaLabel: 'Open Ray Optics Set',
        href: '/practice/class-12/ray-optics',
        kind: 'link',
      },
      {
        id: 'c12s-lab-she',
        subjectBadge: 'Chemistry · 043',
        icon: 'flask',
        accent: 'teal',
        title: 'SHE Half-Cell EMF Lab',
        description: 'Pair electrodes against the Standard Hydrogen Electrode and inspect live voltmeter E° readings.',
        ctaLabel: 'Open SHE EMF Lab ↗',
        href: '/chemistry/labs/she-half-cell-emf',
        kind: 'anchor',
      },
      {
        id: 'c12s-lab-kinetics',
        subjectBadge: 'Chemistry · 043',
        icon: 'sliders',
        accent: 'teal',
        title: 'Chemical Kinetics Graph Lab',
        description: 'Zero, first & second-order integrated rate plots, half-life scaling & Arrhenius slope.',
        ctaLabel: 'Open Kinetics Lab ↗',
        href: '/chemistry/labs/chemical-kinetics-graphs',
        kind: 'anchor',
      },
      {
        id: 'c12s-lab-math',
        subjectBadge: 'Math · 041',
        icon: 'sparkles',
        accent: 'violet',
        title: 'Calculus, Matrices & 3D Vectors',
        description: 'Interactive mathematical visualizers hosted natively inside MathAtelier.',
        ctaLabel: 'Open Math Labs ↗',
        href: '/mathematics/labs',
        kind: 'anchor',
      },
    ],
    pyqEyebrow: 'Class XII Boards & JEE Main Archives',
    pyqHeading: 'PCMB & JEE Main PYQ Banks',
    pyqCards: [
      {
        id: 'c12s-pyq-jee',
        badge: 'LIVE · Interactive',
        meta: '28 Chapters · 2,126 PYQs · 76 Shifts · 422 Diagrams',
        title: 'JEE Main Physics (2017–2026 • 2,126 PYQs)',
        description:
          'Complete NCERT chapter-wise JEE Main Physics archive with instant MCQ & numerical checking, active-syllabus filter, crisp diagrams, bookmarks, and step-by-step KaTeX solutions.',
        accent: 'sky',
        ctaLabel: 'Open JEE Main Physics',
        ctaHref: '/jee-physics',
        ctaKind: 'link',
        isFeaturedGradient: true,
      },
      {
        id: 'c12s-pyq-jee-chemistry',
        badge: 'LIVE · ChemAtelier',
        meta: '1,686 PYQs · 237 Diagrams',
        title: 'JEE Main Chemistry (2017–2026 · 1,686 PYQs · 237 Diagrams)',
        description:
          'Dedicated JEE Main Chemistry PYQ bank spanning 2017–2026 with 1,686 questions and 237 diagrams — hosted natively inside ChemAtelier.',
        accent: 'teal',
        ctaLabel: 'Open JEE Main Chemistry ↗',
        ctaHref: '/chemistry/jee-chemistry',
        ctaKind: 'anchor',
        isFeaturedGradient: true,
      },
      {
        id: 'c12s-pyq-jee-mathematics',
        badge: 'LIVE · MathAtelier',
        meta: '1,764 PYQs · 2017–2026',
        title: 'JEE Main Mathematics (2017–2026 · 1,764 PYQs)',
        description:
          'Dedicated JEE Main Mathematics PYQ bank spanning 2017–2026 with 1,764 questions — hosted natively inside MathAtelier.',
        accent: 'violet',
        ctaLabel: 'Open JEE Main Mathematics ↗',
        ctaHref: '/mathematics/jee-mathematics',
        ctaKind: 'anchor',
        isFeaturedGradient: true,
      },
      {
        id: 'c12s-pyq-physics',
        badge: 'New · Free Read-Only Archive',
        meta: '14 Chapters · 1,121 Qs · 217 Pages',
        title: 'CBSE Class XII Physics PYQ Bank (2022–26)',
        description:
          '30 official CBSE Set-1 papers organized topic-wise by NCERT sections, strictly aligned to the rationalised 2026–27 syllabus.',
        accent: 'cyan',
        ctaLabel: 'Open Physics PYQ Bank',
        ctaHref: '/pyq-bank',
        ctaKind: 'link',
        onClickAction: 'open-physics-pyq',
      },
      {
        id: 'c12s-pyq-chemistry',
        badge: 'ChemAtelier · Code 043 + Quiz',
        meta: '10 Chapters · 2022–26 & SQPs · Read-Only + Quiz',
        title: 'CBSE Class XII Chemistry PYQ Bank (2022–26)',
        description:
          'Chapter-wise board PYQs, Assertion–Reason sets, and interactive objective quizzes across Physical, Inorganic & Organic Chemistry.',
        accent: 'teal',
        ctaLabel: 'Open in ChemAtelier ↗',
        ctaHref: '/chemistry/pyq-bank',
        ctaKind: 'anchor',
      },
      {
        id: 'c12s-pyq-mathematics',
        badge: 'MathAtelier · Code 041 + Quiz',
        statusBadge: 'LIVE',
        metaChips: ['13 Chapters', '1,591 PYQs', '713 Quiz Qs', '202 Pages'],
        title: 'Class XII Mathematics (Code 041)',
        description:
          'CBSE 2026–27 Rationalized Syllabus · Read-Only Book Viewer + Interactive Quizzes with Worked Solutions.',
        accent: 'indigo',
        ctaLabel: 'Open PYQ Bank →',
        ctaHref: '/mathematics/pyq-bank/class-12-math',
        ctaKind: 'anchor',
        secondaryCta: {
          label: 'Start Quiz',
          href: '/mathematics/pyq-bank/class-12-math/ch01?tab=quiz',
          kind: 'anchor',
        },
      },
      {
        id: 'c12s-pyq-cs',
        badge: 'Interactive Studio · Code 083',
        statusBadge: 'LIVE',
        meta: '231 PYQs · 8 Chapters · Live SQL & Python Labs',
        title: 'Class XII Computer Science (Code 083) — Interactive PYQ Studio',
        description:
          '231 verified CBSE board & SQP questions (2022–2027) across 8 chapters with interactive MCQs, Python dry-run traces, Spot-the-Error diffs, live SQLite SQL labs, and Network Case Studies.',
        accent: 'cyan',
        ctaLabel: 'Open CS PYQ Studio',
        ctaHref: '/pyq-bank/class-12-computer-science',
        ctaKind: 'link',
      },
    ],
    pyqComingSoonCards: [
      {
        id: 'c12s-soon-bio',
        badge: 'Biology · Code 044',
        title: 'CBSE Class XII Biology PYQ Bank',
        description:
          '13 rationalised NCERT chapters across Reproduction, Genetics & Evolution, Biotechnology, and Ecology with diagram-based PYQs.',
        accent: 'rose',
        ctaLabel: '',
        ctaHref: '',
        ctaKind: 'link',
        comingSoon: true,
        comingSoonFooterNote: 'In Production · 2026–27',
      },
    ],
  },

  'class12-economics': {
    id: 'class12-economics',
    label: 'Class 12 • Social Science (Economics)',
    shortLabel: '12 • Econ',
    dropdownHint: 'Economics (030), Accountancy (055) & Math (041)',
    dotClass: 'bg-amber-400',
    heroBadge: 'CBSE Class XII · Economics (030), Accountancy (055) & Mathematics (041)',
    headline: 'Class 12 Economics & Commerce',
    subheadline:
      'A distraction-free Class XII Economics (030), Accountancy (055), and Mathematics (041) workspace — verified PYQ banks, interactive quizzes, revision notes, Board Arena, and 20-Mark Project & Viva Studio.',
    quickChips: [
      { id: 'c12e-econ-home', label: 'EconAtelier Hub', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/' },
      { id: 'c12e-econ-pyq', label: 'Economics PYQs (030)', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/pyq-bank' },
      { id: 'c12e-acc-pyq', label: 'Accountancy PYQs (055)', dotClass: 'bg-emerald-400', kind: 'anchor', href: '/economics/pyq-bank/class-12-accountancy' },
      { id: 'c12e-nat-inc', label: 'National Income', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/pyq-bank/national-income' },
      { id: 'c12e-notes', label: 'Revision Reader', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/revision-notes/CBSE_Class_XII_Economics_030_Revision_Reader.html' },
      { id: 'c12e-bop', label: 'Money & Banking', dotClass: 'bg-amber-400', kind: 'anchor', href: '/economics/pyq-bank/money-and-banking' },
      { id: 'c12e-math', label: 'MathAtelier 12', dotClass: 'bg-violet-400', kind: 'anchor', href: '/mathematics/' },
    ],
    subjectsEyebrow: 'Class XII Commerce, Economics & Math Portals',
    subjectsHeading: 'Your Class 12 Subjects',
    subjects: [
      {
        id: 'c12e-economics',
        subjectName: 'Economics',
        brandLabel: 'EconAtelier · Code 030',
        badge: 'PYQs · Arena · Viva Studio',
        icon: 'line-chart',
        accent: 'amber',
        diagram: 'economics',
        range: 'Class XII · Code 030',
        description:
          'Macroeconomics & Indian Economic Development — PYQ Bank (990 verified Qs & 576 quiz Qs), Revision Notes, Board Arena, and 20-Mark Project & Viva Studio.',
        extraJumps: [
          {
            label: 'Revision Notes ↗',
            href: '/economics/revision-notes/CBSE_Class_XII_Economics_030_Revision_Reader.html',
            kind: 'anchor',
          },
          { label: 'National Income PYQs ↗', href: '/economics/pyq-bank/national-income', kind: 'anchor' },
        ],
        primaryCta: { label: 'Open EconAtelier Studio ↗', href: '/economics/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'PYQ Bank & Quiz ↗', href: '/economics/pyq-bank', kind: 'anchor' },
          {
            label: 'Revision Notes ↗',
            href: '/economics/revision-notes/CBSE_Class_XII_Economics_030_Revision_Reader.html',
            kind: 'anchor',
          },
        ],
      },
      {
        id: 'c12e-accountancy',
        subjectName: 'Accountancy',
        brandLabel: 'EconAtelier · Code 055',
        badge: 'LIVE · PYQs + 790 Quiz Qs',
        icon: 'book',
        accent: 'emerald',
        diagram: 'economics',
        range: 'Class XII · Code 055 · 2026–27',
        description:
          '11 Chapters • 1,600 PYQs • 4,196 Marks • 371 Pages • 790 Interactive Quiz Qs (760 MCQ + 30 A–R) across Partnership, Company Accounts & Financial Analysis.',
        primaryCta: {
          label: 'Open Accountancy PYQ Bank ↗',
          href: '/economics/pyq-bank/class-12-accountancy',
          kind: 'anchor',
        },
        secondaryLinks: [
          {
            label: 'Start Quiz ↗',
            href: '/economics/pyq-bank/class-12-accountancy/partnership-fundamentals?tab=quiz',
            kind: 'anchor',
          },
          { label: 'EconAtelier ↗', href: '/economics/', kind: 'anchor' },
        ],
      },
      {
        id: 'c12e-mathematics',
        subjectName: 'Mathematics',
        brandLabel: 'MathAtelier · Code 041',
        badge: 'Calculus · Matrices · Labs',
        icon: 'math',
        accent: 'violet',
        diagram: 'mathematics',
        range: 'Class XII · Code 041',
        description:
          'Class XII (041) PYQ Bank & 713 worked-solution quizzes, Calculus, Matrices, Linear Programming & Probability.',
        primaryCta: { label: 'Enter Mathematics ↗', href: '/mathematics/', kind: 'anchor' },
        secondaryLinks: [
          { label: 'PYQ Bank ↗', href: '/mathematics/pyq-bank/class-12-math', kind: 'anchor' },
          { label: 'Visual Labs ↗', href: '/mathematics/labs', kind: 'anchor' },
        ],
      },
    ],
    labsEyebrow: 'Interactive Curve & Quantitative Studios',
    labsHeading: 'Interactive Labs for Economics & Math',
    labs: [
      {
        id: 'c12e-lab-curves',
        subjectBadge: 'Economics · 030',
        icon: 'trending',
        accent: 'amber',
        title: 'Macro & Market Curve Studio',
        description: 'Live AD–AS equilibrium, Keynesian Cross, Board Arena & 20-Mark Project & Viva Studio.',
        ctaLabel: 'Open EconAtelier ↗',
        href: '/economics/',
        kind: 'anchor',
      },
      {
        id: 'c12e-lab-notes',
        subjectBadge: 'Economics · 030',
        icon: 'book',
        accent: 'amber',
        title: 'Class XII Revision Notes Reader',
        description: 'High-yield structured revision guide covering Macroeconomics & Indian Economic Development.',
        ctaLabel: 'Open Revision Reader ↗',
        href: '/economics/revision-notes/CBSE_Class_XII_Economics_030_Revision_Reader.html',
        kind: 'anchor',
      },
      {
        id: 'c12e-lab-math',
        subjectBadge: 'Math · 041',
        icon: 'sparkles',
        accent: 'violet',
        title: 'MathAtelier Function & Matrix Labs',
        description: 'Dynamic calculus curves, matrices & linear programming intuition visualizers.',
        ctaLabel: 'Open Math Labs ↗',
        href: '/mathematics/labs',
        kind: 'anchor',
      },
    ],
    pyqEyebrow: 'CBSE Class XII Economics · Code 030',
    pyqHeading: 'PYQ Bank, Revision Notes & Board Studios',
    pyqCards: [
      {
        id: 'c12e-pyq-econ',
        badge: 'EconAtelier · Code 030 + Quiz',
        statusBadge: 'LIVE',
        metaChips: ['8 Units', '990 Verified Qs', '576 Quiz Qs', '233 Pages'],
        title: 'CBSE Class XII Economics PYQ Bank & 576 Quiz Qs',
        description:
          'Topic-wise board archives and interactive quizzes spanning Introductory Macroeconomics & Indian Economic Development — hosted natively inside EconAtelier.',
        accent: 'amber',
        ctaLabel: 'Open Economics PYQ Bank ↗',
        ctaHref: '/economics/pyq-bank',
        ctaKind: 'anchor',
        secondaryCta: {
          label: 'National Income ↗',
          href: '/economics/pyq-bank/national-income',
          kind: 'anchor',
        },
        isFeaturedGradient: true,
      },
      {
        id: 'c12e-pyq-accountancy',
        badge: 'EconAtelier · Code 055 + Quiz',
        statusBadge: 'LIVE',
        metaChips: [
          '11 Chapters',
          '1,600 PYQs',
          '4,196 Marks',
          '371 Pages',
          '790 Interactive Quiz Qs (760 MCQ + 30 A–R)',
        ],
        title: 'Class XII Accountancy (Code 055) — 2026–27 PYQ Bank',
        description:
          'Read-only chapter-wise PYQ viewer and interactive quizzes spanning Partnership Firms, Company Accounts & Financial Statement Analysis — hosted natively inside EconAtelier.',
        accent: 'emerald',
        ctaLabel: 'Open PYQ Bank →',
        ctaHref: '/economics/pyq-bank/class-12-accountancy',
        ctaKind: 'anchor',
        secondaryCta: {
          label: 'Start Quiz',
          href: '/economics/pyq-bank/class-12-accountancy/partnership-fundamentals?tab=quiz',
          kind: 'anchor',
        },
      },
      {
        id: 'c12e-pyq-revision',
        badge: 'Code 030 · Revision Reader',
        meta: 'Full Syllabus · Printable Study Edition',
        title: 'Class XII Economics Revision Notes Reader',
        description:
          'Quick-revision HTML reader synthesizing key formulas, definitions, AD–AS graphs, and Indian Economic Development timelines.',
        accent: 'amber',
        ctaLabel: 'Read Revision Notes ↗',
        ctaHref: '/economics/revision-notes/CBSE_Class_XII_Economics_030_Revision_Reader.html',
        ctaKind: 'anchor',
      },
      {
        id: 'c12e-pyq-mathematics',
        badge: 'MathAtelier · Code 041 + Quiz',
        statusBadge: 'LIVE',
        metaChips: ['13 Chapters', '1,591 PYQs', '713 Quiz Qs', '202 Pages'],
        title: 'Class XII Mathematics (Code 041)',
        description:
          'CBSE 2026–27 Rationalized Syllabus · Read-Only Book Viewer + Interactive Quizzes with Worked Solutions.',
        accent: 'indigo',
        ctaLabel: 'Open PYQ Bank →',
        ctaHref: '/mathematics/pyq-bank/class-12-math',
        ctaKind: 'anchor',
        secondaryCta: {
          label: 'Start Quiz',
          href: '/mathematics/pyq-bank/class-12-math/ch01?tab=quiz',
          kind: 'anchor',
        },
      },
      {
        id: 'c12e-pyq-studio',
        badge: 'EconAtelier · Board Arena + 20-Mark Project',
        meta: 'Interactive Curves · Board Arena · Viva Studio',
        title: 'Board Arena & 20-Mark Project / Viva Studio',
        description:
          'Launch EconAtelier’s Board Arena challenges and structured 20-Mark Economics Project & Viva preparation studio.',
        accent: 'amber',
        ctaLabel: 'Open Board Arena & Viva ↗',
        ctaHref: '/economics/',
        ctaKind: 'anchor',
      },
    ],
    pyqComingSoonCards: [],
  },
};
