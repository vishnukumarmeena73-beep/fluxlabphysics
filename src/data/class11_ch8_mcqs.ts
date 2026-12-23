import type { ChapterMcqItem } from './types';

/**
 * Class XI Physics Chapter 8 — Mechanical Properties of Solids
 * 20 verified, non-duplicate NCERT / CBSE / NEET-calibrated MCQs (covering §8.1–8.6).
 */
export const CLASS11_CH8_MCQS: ChapterMcqItem[] = [
  {
    id: 'xi-8-mcq-1',
    questionNum: 1,
    topicTag: '8.5.3 Bulk Modulus & Dimensions',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'Which of the following physical quantities has the same dimensions as the **reciprocal of compressibility** ($1/k$)?',
    options: {
      A: 'Force',
      B: 'Energy per unit volume',
      C: 'Impulse',
      D: 'Surface tension',
    },
    correctAnswer: 'B',
    explanation:
      'Since compressibility is $k = 1/B$, its reciprocal $1/k = B$ (bulk modulus) has dimensions $[M L^{-1} T^{-2}]$. Energy per unit volume is $[M L^2 T^{-2}]/[L^3] = [M L^{-1} T^{-2}]$ — identical to stress, pressure, and all elastic moduli.',
  },
  {
    id: 'xi-8-mcq-2',
    questionNum: 2,
    topicTag: "8.5.1 Young's Modulus Scaling",
    category: 'numerical',
    difficulty: 'CBSE Standard',
    stem: 'A uniform wire of length $L$ and diameter $d$ stretches by $4\\text{ mm}$ under a load $W$. What will be the elongation of another wire of the **same material**, length $2L$, and diameter $d/2$ under the same load $W$?',
    options: {
      A: '$8\\text{ mm}$',
      B: '$16\\text{ mm}$',
      C: '$32\\text{ mm}$',
      D: '$64\\text{ mm}$',
    },
    correctAnswer: 'C',
    explanation:
      '$$\\begin{aligned}\n\\Delta L &= \\frac{4WL}{\\pi d^2 Y} \\propto \\frac{L}{d^2} \\\\[4pt]\n\\frac{\\Delta L\'}{\\Delta L} &= \\left(\\frac{2L}{L}\\right)\\left(\\frac{d}{d/2}\\right)^2 = 2 \\times 4 = 8 \\\\[4pt]\n\\Delta L\' &= 8 \\times 4\\text{ mm} = 32\\text{ mm}\n\\end{aligned}$$',
  },
  {
    id: 'xi-8-mcq-3',
    questionNum: 3,
    topicTag: '8.4 Stress–Strain Curve',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'On the stress–strain curve of a material, if the ultimate tensile strength point ($D$) and the fracture point ($E$) lie **very close** to each other, the material is classified as:',
    options: {
      A: 'Ductile',
      B: 'Brittle',
      C: 'Elastomer',
      D: 'Perfectly plastic',
    },
    correctAnswer: 'B',
    explanation:
      'When $D$ and $E$ lie very close together, the material undergoes almost no plastic deformation before snapping suddenly — the defining signature of a **brittle** solid (e.g., glass, cast iron).',
  },
  {
    id: 'xi-8-mcq-4',
    questionNum: 4,
    topicTag: '8.4 Ultimate Tensile Strength',
    category: 'numerical',
    difficulty: 'CBSE Standard',
    stem: 'A copper wire of radius $r$ breaks under a maximum tensile load of $100\\text{ N}$. What is the breaking load for another copper wire of **radius $2r$**?',
    options: {
      A: '$50\\text{ N}$',
      B: '$100\\text{ N}$',
      C: '$200\\text{ N}$',
      D: '$400\\text{ N}$',
    },
    correctAnswer: 'D',
    explanation:
      'Breaking stress $\\sigma_u$ depends solely on the material. Since $F_{\\max} = \\sigma_u A = \\sigma_u \\pi r^2 \\propto r^2$, doubling $r$ quadruples area and breaking load: $$F\'_{\\max} = 4 \\times 100\\text{ N} = 400\\text{ N}$$',
  },
  {
    id: 'xi-8-mcq-5',
    questionNum: 5,
    topicTag: '8.5.2 Shear Modulus',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'Which of the following statements about the **Shear Modulus ($G$)** is strictly correct?',
    options: {
      A: 'Ideal static liquids have a very large shear modulus',
      B: 'Shear modulus is zero for ideal static fluids, and stretching a helical spring is governed by $G$',
      C: 'Shear modulus measures resistance to uniform volume change',
      D: "For all engineering metals, $G$ is greater than Young's modulus $Y$",
    },
    correctAnswer: 'B',
    explanation:
      'Ideal static fluids cannot sustain a tangential shear stress, so $G = 0$. Pulling a helical coil spring twists the wire cross-section, which is controlled by $G$; for most isotropic metals, $G \\approx Y/3 < Y$.',
  },
  {
    id: 'xi-8-mcq-6',
    questionNum: 6,
    topicTag: '8.5.3 Bulk Modulus Numerical',
    category: 'numerical',
    difficulty: 'CBSE Standard',
    stem: 'A liquid experiences a fractional decrease in volume of $0.2\\%$ when subjected to an excess hydraulic pressure of $4.0 \\times 10^6\\text{ Pa}$. The **bulk modulus ($B$)** of the liquid is:',
    options: {
      A: '$2.0 \\times 10^8\\text{ Pa}$',
      B: '$2.0 \\times 10^9\\text{ Pa}$',
      C: '$8.0 \\times 10^9\\text{ Pa}$',
      D: '$5.0 \\times 10^8\\text{ Pa}$',
    },
    correctAnswer: 'B',
    explanation:
      'Converting $|\\Delta V/V| = 0.2\\% = 2.0 \\times 10^{-3}$: $$B = \\frac{\\Delta P}{|\\Delta V / V|} = \\frac{4.0 \\times 10^6\\text{ Pa}}{2.0 \\times 10^{-3}} = 2.0 \\times 10^9\\text{ Pa}$$',
  },
  {
    id: 'xi-8-mcq-7',
    questionNum: 7,
    topicTag: "8.5.4 Poisson's Ratio",
    category: 'conceptual',
    difficulty: 'HOTS',
    stem: "If an elastic cylindrical rod is stretched longitudinally such that its **total volume remains strictly constant** ($\\Delta V = 0$), its Poisson's ratio ($\\sigma$) must be:",
    options: {
      A: '$0$',
      B: '$0.25$',
      C: '$0.50$',
      D: '$1.00$',
    },
    correctAnswer: 'C',
    explanation:
      'For small strains, fractional volume change is $\\Delta V/V = (1 - 2\\sigma)\\varepsilon$. Setting $\\Delta V = 0$ for $\\varepsilon \\neq 0$ yields: $$1 - 2\\sigma = 0 \\implies \\sigma = 0.50$$ This is the upper theoretical limit for an incompressible elastic solid such as rubber.',
  },
  {
    id: 'xi-8-mcq-8',
    questionNum: 8,
    topicTag: '8.5.5 Elastic Potential Energy',
    category: 'numerical',
    difficulty: 'HOTS',
    stem: "Two wires $P$ and $Q$ of the **same length and cross-sectional area** have Young's moduli $Y_P = 2Y_Q$. If both wires are stretched by the **same tensile force $F$**, the ratio of elastic potential energy stored in them ($U_P : U_Q$) is:",
    options: {
      A: '$2 : 1$',
      B: '$1 : 2$',
      C: '$4 : 1$',
      D: '$1 : 4$',
    },
    correctAnswer: 'B',
    explanation:
      'Under identical force $F$, length $L$, and area $A$: $$\\begin{aligned}\nU &= \\frac{F^2 L}{2AY} \\propto \\frac{1}{Y} \\\\[4pt]\n\\frac{U_P}{U_Q} &= \\frac{Y_Q}{Y_P} = \\frac{1}{2}\n\\end{aligned}$$ The softer wire $Q$ stretches twice as much and stores twice the energy.',
  },
  {
    id: 'xi-8-mcq-9',
    questionNum: 9,
    topicTag: '8.5.5 Self-Weight Elongation',
    category: 'numerical',
    difficulty: 'CBSE Standard',
    stem: 'A uniform vertical steel rod of length $L$ elongates by $e$ under its own weight. If the length of the rod is **doubled** to $2L$ (same material and cross-section), its new elongation under self-weight becomes:',
    options: {
      A: '$e$',
      B: '$2e$',
      C: '$4e$',
      D: '$8e$',
    },
    correctAnswer: 'C',
    explanation:
      'Self-weight elongation scales as the square of length: $$\\Delta L = \\frac{\\rho g L^2}{2Y} \\propto L^2$$ Doubling $L$ to $2L$ multiplies elongation by $2^2 = 4$, giving $4e$.',
  },
  {
    id: 'xi-8-mcq-10',
    questionNum: 10,
    topicTag: '8.6.2 Beam Bending & I-Girders',
    category: 'numerical',
    difficulty: 'CBSE Standard',
    stem: 'A rectangular bridge beam of span $l$, breadth $b$, and depth $d$ sags by $\\delta$ under a central load $W$. If its **depth $d$ is doubled** while keeping $l$, $b$, and $W$ unchanged, the new sag becomes:',
    options: {
      A: '$\\delta / 2$',
      B: '$\\delta / 4$',
      C: '$\\delta / 8$',
      D: '$\\delta / 16$',
    },
    correctAnswer: 'C',
    explanation:
      'Beam depression follows: $$\\delta = \\frac{W l^3}{4 b d^3 Y} \\propto \\frac{1}{d^3}$$ Doubling depth $d$ reduces sag by $2^3 = 8$, yielding $\\delta / 8$ — which is why bridge girders use tall I-shaped cross-sections.',
  },
  /* ---- 5 New Conceptual & Application MCQs (Q11–Q15) ---- */
  {
    id: 'xi-8-mcq-11',
    questionNum: 11,
    topicTag: '8.1 Elasticity & Temperature',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: "For most pure metals, how does **Young's modulus ($Y$)** change as temperature increases?",
    options: {
      A: 'It generally decreases because increased thermal vibrations weaken interatomic restoring forces',
      B: 'It increases linearly with absolute temperature $T$',
      C: 'It remains strictly constant at all temperatures below the melting point',
      D: 'It drops instantaneously to zero at $100\\,^\\circ\\text{C}$',
    },
    correctAnswer: 'A',
    explanation:
      'Rising temperature increases the amplitude of atomic vibrations and equilibrium interatomic spacing, weakening cohesive restoring forces; thus $Y$ generally decreases with temperature (special alloys like Invar are engineered to minimize this drift).',
  },
  {
    id: 'xi-8-mcq-12',
    questionNum: 12,
    topicTag: '8.4 Elastomers & Aorta Curve',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'Which of the following accurately characterizes the stress–strain curve of an **elastomer** (such as vulcanised rubber or the human aorta)?',
    options: {
      A: "It obeys Hooke's law strictly up to $100\\%$ strain and exhibits a broad plastic region",
      B: 'It has a steeper linear elastic slope than structural steel',
      C: "It does not obey Hooke's law over most of its range, sustains very large elastic strain, and has practically no plastic region",
      D: 'It fractures immediately at strains below $0.1\\%$',
    },
    correctAnswer: 'C',
    explanation:
      'Elastomers can be stretched to several times their original length without permanent set, returning along a non-linear elastic path with virtually zero plastic zone (NCERT Fig. 8.3).',
  },
  {
    id: 'xi-8-mcq-13',
    questionNum: 13,
    topicTag: '8.4 Ultimate Tensile Strength',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'A uniform steel wire of length $L$ and cross-sectional area $A$ is cut into **two equal halves**, each of length $L/2$. The **breaking stress** and **maximum breaking load** of each half wire will:',
    options: {
      A: 'Both decrease to half their original values',
      B: 'Breaking stress remains unchanged, while breaking load becomes half',
      C: 'Breaking stress doubles, while breaking load remains unchanged',
      D: 'Both remain completely unchanged',
    },
    correctAnswer: 'D',
    explanation:
      'Breaking stress ($\\sigma_u$) is an intrinsic material property independent of wire dimensions, and maximum breaking load $F_{\\max} = \\sigma_u A$ depends only on cross-sectional area $A$ — not on length $L$.',
  },
  {
    id: 'xi-8-mcq-14',
    questionNum: 14,
    topicTag: '8.5.3 Bulk Modulus & States of Matter',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'Why are gases roughly a million times more compressible than solids?',
    options: {
      A: 'Gases possess a much larger shear modulus than solids',
      B: 'Gas molecules have huge intermolecular spacing and weak binding forces, resulting in a very small bulk modulus $B$',
      C: 'Individual gas molecules shrink easily under hydraulic pressure',
      D: "Gases obey Hooke's law with a negative bulk modulus",
    },
    correctAnswer: 'B',
    explanation:
      'Compressibility is $k = 1/B$. Because gas molecules are widely separated with negligible intermolecular repulsion until collision, a small pressure increase causes a large fractional volume drop (very small $B \\implies$ huge $k$).',
  },
  {
    id: 'xi-8-mcq-15',
    questionNum: 15,
    topicTag: '8.5.5 Equal-Strain Energy Comparison',
    category: 'conceptual',
    difficulty: 'HOTS',
    stem: 'A steel wire and a brass wire of identical original length $L$ and cross-sectional area $A$ are stretched by the **same elongation $\\Delta L$** ($Y_{\\text{steel}} > Y_{\\text{brass}}$). Which statement is correct?',
    options: {
      A: 'The steel wire requires greater tension and stores more elastic potential energy',
      B: 'The brass wire stores more elastic potential energy',
      C: 'Both wires experience identical tensile stress',
      D: 'The steel wire develops a smaller longitudinal strain than the brass wire',
    },
    correctAnswer: 'A',
    explanation:
      'Equal $L$ and $\\Delta L$ mean equal strain $\\varepsilon = \\Delta L/L$. Since $F = YA\\varepsilon$ and $U = \\frac{1}{2}Y\\varepsilon^2(AL)$, both tension and stored energy scale directly with $Y$ at constant strain — so steel requires more force and stores more energy (opposite to the constant-force case in Q8!).',
  },
  /* ---- 5 New Numerical-Based MCQs (Q16–Q20) ---- */
  {
    id: 'xi-8-mcq-16',
    questionNum: 16,
    topicTag: "8.5.1 Young's Modulus Numerical",
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A steel wire of length $2.0\\text{ m}$ and cross-sectional area $1.0\\text{ mm}^2$ is stretched by a tensile force of $100\\text{ N}$. Given $Y = 2.0 \\times 10^{11}\\text{ Pa}$, the elongation $\\Delta L$ of the wire is:',
    options: {
      A: '$0.5\\text{ mm}$',
      B: '$1.0\\text{ mm}$',
      C: '$2.0\\text{ mm}$',
      D: '$4.0\\text{ mm}$',
    },
    correctAnswer: 'B',
    explanation:
      'Converting $A = 1.0\\text{ mm}^2 = 1.0 \\times 10^{-6}\\text{ m}^2$: $$\\begin{aligned}\n\\Delta L &= \\frac{FL}{AY} \\\\[4pt]\n         &= \\frac{(100\\text{ N})(2.0\\text{ m})}{(1.0 \\times 10^{-6}\\text{ m}^2)(2.0 \\times 10^{11}\\text{ Pa})} \\\\[4pt]\n         &= \\frac{200}{2.0 \\times 10^{5}}\\text{ m} = 1.0 \\times 10^{-3}\\text{ m} = 1.0\\text{ mm}\n\\end{aligned}$$',
  },
  {
    id: 'xi-8-mcq-17',
    questionNum: 17,
    topicTag: '8.5.5 Energy Density Numerical',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A metal wire of length $4.0\\text{ m}$ and cross-sectional area $2.0\\text{ mm}^2$ stretches by $1.0\\text{ mm}$ under a tensile load of $80\\text{ N}$. The **elastic potential energy density ($u$)** stored in the wire is:',
    options: {
      A: '$4.0 \\times 10^{-2}\\text{ J m}^{-3}$',
      B: '$2.5 \\times 10^{3}\\text{ J m}^{-3}$',
      C: '$5.0 \\times 10^{3}\\text{ J m}^{-3}$',
      D: '$1.0 \\times 10^{4}\\text{ J m}^{-3}$',
    },
    correctAnswer: 'C',
    explanation:
      'Using wire volume $V = AL = (2.0 \\times 10^{-6}\\text{ m}^2)(4.0\\text{ m}) = 8.0 \\times 10^{-6}\\text{ m}^3$: $$\\begin{aligned}\nU &= \\frac{1}{2}F\\,\\Delta L = \\frac{1}{2}(80\\text{ N})(1.0 \\times 10^{-3}\\text{ m}) = 4.0 \\times 10^{-2}\\text{ J} \\\\[4pt]\nu &= \\frac{U}{V} = \\frac{4.0 \\times 10^{-2}\\text{ J}}{8.0 \\times 10^{-6}\\text{ m}^3} = 5.0 \\times 10^{3}\\text{ J m}^{-3}\n\\end{aligned}$$ Option A is the total stored energy $U$, not energy per unit volume $u$.',
  },
  {
    id: 'xi-8-mcq-18',
    questionNum: 18,
    topicTag: '8.5.2 Shear Modulus Numerical',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A metal cube of side $20\\text{ cm}$ has its bottom face rigidly fixed and experiences a tangential shearing force of $4.0 \\times 10^{4}\\text{ N}$ across its top face. If its shear modulus is $G = 2.5 \\times 10^{10}\\text{ Pa}$, the lateral displacement $\\Delta x$ of the top face is:',
    options: {
      A: '$2.0\\ \\mu\\text{m}$',
      B: '$4.0\\ \\mu\\text{m}$',
      C: '$16\\ \\mu\\text{m}$',
      D: '$8.0\\ \\mu\\text{m}$',
    },
    correctAnswer: 'D',
    explanation:
      'With side $L = 0.20\\text{ m}$ and top face area $A = L^2 = 0.04\\text{ m}^2$: $$\\begin{aligned}\n\\Delta x &= \\frac{FL}{AG} \\\\[4pt]\n         &= \\frac{(4.0 \\times 10^{4}\\text{ N})(0.20\\text{ m})}{(0.04\\text{ m}^2)(2.5 \\times 10^{10}\\text{ Pa})} \\\\[4pt]\n         &= \\frac{8.0 \\times 10^{3}}{1.0 \\times 10^{9}}\\text{ m} = 8.0 \\times 10^{-6}\\text{ m} = 8.0\\ \\mu\\text{m}\n\\end{aligned}$$',
  },
  {
    id: 'xi-8-mcq-19',
    questionNum: 19,
    topicTag: '8.6.1 Crane Cable Design Numerical',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A cylindrical steel crane cable must lift a maximum load of $6.28 \\times 10^{4}\\text{ N}$ without exceeding a safe working stress of $5.0 \\times 10^{7}\\text{ Pa}$. Taking $\\pi = 3.14$, the **minimum required radius ($r$)** of the cable is:',
    options: {
      A: '$2.0\\text{ cm}$',
      B: '$1.0\\text{ cm}$',
      C: '$4.0\\text{ cm}$',
      D: '$0.5\\text{ cm}$',
    },
    correctAnswer: 'A',
    explanation:
      'Requiring $\\sigma = F/(\\pi r^2) \\le \\sigma_{\\text{safe}}$: $$\\begin{aligned}\nA_{\\min} = \\pi r^2 &= \\frac{F}{\\sigma_{\\text{safe}}} = \\frac{6.28 \\times 10^{4}\\text{ N}}{5.0 \\times 10^{7}\\text{ Pa}} = 1.256 \\times 10^{-3}\\text{ m}^2 \\\\[4pt]\nr^2 &= \\frac{1.256 \\times 10^{-3}}{3.14} = 4.0 \\times 10^{-4}\\text{ m}^2 \\\\[4pt]\nr &= 2.0 \\times 10^{-2}\\text{ m} = 2.0\\text{ cm}\n\\end{aligned}$$',
  },
  {
    id: 'xi-8-mcq-20',
    questionNum: 20,
    topicTag: "8.5.4 Poisson's Ratio Numerical",
    category: 'numerical',
    difficulty: 'Numerical',
    stem: "A cylindrical metal wire of original length $2.0\\text{ m}$ and diameter $4.0\\text{ mm}$ is stretched longitudinally by $2.0\\text{ mm}$. If its Poisson's ratio is $\\sigma = 0.25$, the resulting **decrease in diameter ($|\\Delta d|$)** is:",
    options: {
      A: '$0.5\\ \\mu\\text{m}$',
      B: '$2.0\\ \\mu\\text{m}$',
      C: '$1.0\\ \\mu\\text{m}$',
      D: '$4.0\\ \\mu\\text{m}$',
    },
    correctAnswer: 'C',
    explanation:
      'Computing longitudinal strain $\\varepsilon = \\Delta L/L = (2.0 \\times 10^{-3}\\text{ m})/(2.0\\text{ m}) = 1.0 \\times 10^{-3}$: $$\\begin{aligned}\n\\left|\\frac{\\Delta d}{d}\\right| &= \\sigma\\,\\varepsilon = 0.25 \\times (1.0 \\times 10^{-3}) = 2.5 \\times 10^{-4} \\\\[4pt]\n|\\Delta d| &= (2.5 \\times 10^{-4})(4.0\\text{ mm}) = 1.0 \\times 10^{-3}\\text{ mm} = 1.0\\ \\mu\\text{m}\n\\end{aligned}$$',
  },
];
