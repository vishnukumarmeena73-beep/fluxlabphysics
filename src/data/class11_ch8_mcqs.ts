import type { ChapterMcqItem } from './types';

/**
 * Class XI Physics Chapter 8 — Mechanical Properties of Solids
 * 10 verified, non-duplicate NCERT / CBSE / NEET-calibrated MCQs (covering §8.1–8.6).
 */
export const CLASS11_CH8_MCQS: ChapterMcqItem[] = [
  {
    id: 'xi-8-mcq-1',
    questionNum: 1,
    topicTag: '8.5.3 Bulk Modulus & Dimensions',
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
];
