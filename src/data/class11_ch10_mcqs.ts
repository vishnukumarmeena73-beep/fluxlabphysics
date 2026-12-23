import type { ChapterMcqItem } from './types';

/**
 * Class XI Physics Chapter 10 — Thermal Properties of Matter
 * 20 verified, non-duplicate NCERT / CBSE / NEET-calibrated MCQs
 * (10 Conceptual + 10 Numerical, covering §10.1–10.10).
 */
export const CLASS11_CH10_MCQS: ChapterMcqItem[] = [
  /* ==========================================================================
     10 CONCEPTUAL MCQs (Q1–Q10)
     ========================================================================== */
  {
    id: 'xi-10-mcq-1',
    questionNum: 1,
    topicTag: '10.3 Temperature Scales',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'At what temperature do the **Celsius** and **Fahrenheit** scales show the exact same numerical reading?',
    options: {
      A: '$0^\\circ$',
      B: '$-32^\\circ$',
      C: '$-40^\\circ$',
      D: '$-273.15^\\circ$',
    },
    correctAnswer: 'C',
    explanation:
      'Setting $t_F = t_C = t$ in $t_F = (9/5)t_C + 32$: $$\\begin{aligned} t &= \\frac{9}{5}t + 32 \\\\[4pt] -\\frac{4}{5}t &= 32 \\implies t = -40 \\end{aligned}$$ Thus $-40^\\circ\\text{C} = -40^\\circ\\text{F}$.',
  },
  {
    id: 'xi-10-mcq-2',
    questionNum: 2,
    topicTag: '10.4 Absolute Zero & Ideal Gas',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'On a pressure versus temperature ($P$–$t$) graph for three different low-density real gases kept at constant volume, extrapolating all three straight lines backward to zero pressure yields:',
    options: {
      A: 'Three different negative temperatures depending on molar mass',
      B: 'The same universal temperature $-273.15^\\circ\\text{C}$ ($0\\text{ K}$)',
      C: 'The triple point of water $0.01^\\circ\\text{C}$',
      D: 'The normal ice point $0^\\circ\\text{C}$',
    },
    correctAnswer: 'B',
    explanation:
      'At low densities, all real gases behave ideally ($P \\propto T$ at fixed $V$), so every gas line extrapolates to zero pressure at the universal **Absolute Zero** ($-273.15^\\circ\\text{C} = 0\\text{ K}$).',
  },
  {
    id: 'xi-10-mcq-3',
    questionNum: 3,
    topicTag: '10.5.1 Cavity Expansion Rule',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'A uniform flat metallic disc has a circular hole punched at its center. When the disc is heated uniformly, the diameter of the hole:',
    options: {
      A: 'Increases at the same fractional rate as a solid disc of the same material',
      B: 'Decreases because the surrounding metal expands inward',
      C: 'Remains strictly constant',
      D: 'First shrinks and then expands',
    },
    correctAnswer: 'A',
    explanation:
      'Uniform thermal expansion scales every linear dimension identically like a photographic enlargement—every cavity or hole expands at the exact same rate ($\\Delta d = d\\,\\alpha_l\\,\\Delta T$) as solid metal.',
  },
  {
    id: 'xi-10-mcq-4',
    questionNum: 4,
    topicTag: '10.5.4 Anomalous Expansion of Water',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'When pure liquid water is heated steadily from $0^\\circ\\text{C}$ to $10^\\circ\\text{C}$ at standard atmospheric pressure, its volume:',
    options: {
      A: 'Increases continuously from $0^\\circ\\text{C}$ to $10^\\circ\\text{C}$',
      B: 'Decreases continuously from $0^\\circ\\text{C}$ to $10^\\circ\\text{C}$',
      C: 'First increases up to $4^\\circ\\text{C}$ and then decreases',
      D: 'First decreases up to $4^\\circ\\text{C}$ (minimum volume / maximum density) and then increases above $4^\\circ\\text{C}$',
    },
    correctAnswer: 'D',
    explanation:
      'Due to anomalous expansion, water contracts as temperature rises from $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$ (reaching maximum density $1000\\text{ kg m}^{-3}$ at $4^\\circ\\text{C}$) and expands normally above $4^\\circ\\text{C}$.',
  },
  {
    id: 'xi-10-mcq-5',
    questionNum: 5,
    topicTag: '10.6 Specific Heat Capacity',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'Why does a coastal city experience a much milder climate (smaller day–night temperature swing) than an inland desert at the same latitude?',
    options: {
      A: 'Seawater has a much lower thermal conductivity than dry sand',
      B: 'Water has a very high specific heat capacity, so the sea heats up and cools down much more slowly than land',
      C: 'Sand has a higher specific heat capacity than seawater',
      D: 'Sea-level air pressure blocks solar radiation completely',
    },
    correctAnswer: 'B',
    explanation:
      "Water's high specific heat ($s_w = 4186\\text{ J kg}^{-1}\\text{ K}^{-1}$) allows oceans to absorb and release huge thermal energy with minimal temperature change, moderating coastal climates via sea and land breezes.",
  },
  {
    id: 'xi-10-mcq-6',
    questionNum: 6,
    topicTag: '10.8.1 Change of State & Latent Heat',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'During the melting of pure ice at $0^\\circ\\text{C}$ under $1\\text{ atm}$ pressure, heat is continuously supplied yet the temperature stays fixed at $0^\\circ\\text{C}$. Where does this supplied heat energy go?',
    options: {
      A: 'It escapes completely to the surroundings by thermal radiation',
      B: 'It increases the average translational kinetic energy of water molecules',
      C: 'It increases intermolecular potential energy to break rigid crystal lattice bonds',
      D: 'It increases the total mass of the liquid water formed',
    },
    correctAnswer: 'C',
    explanation:
      'Temperature tracks average molecular kinetic energy. During a phase transition, supplied latent heat goes solely into **increasing intermolecular potential energy** to overcome lattice binding forces.',
  },
  {
    id: 'xi-10-mcq-7',
    questionNum: 7,
    topicTag: '10.8.2 Pressure Effect & Regelation',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'Increasing the external pressure acting on pure **ice** (near $0^\\circ\\text{C}$) and on pure **liquid water** (near $100^\\circ\\text{C}$) respectively:',
    options: {
      A: 'Lowers the melting point of ice and raises the boiling point of water',
      B: 'Raises both the melting point of ice and the boiling point of water',
      C: 'Lowers both the melting point of ice and the boiling point of water',
      D: 'Raises the melting point of ice and lowers the boiling point of water',
    },
    correctAnswer: 'A',
    explanation:
      "Ice contracts upon melting, so higher pressure favours the liquid phase and **lowers** the melting point (enabling regelation). Higher pressure suppresses vapour bubble formation, **raising** water's boiling point (as in a pressure cooker).",
  },
  {
    id: 'xi-10-mcq-8',
    questionNum: 8,
    topicTag: '10.9.1 Conduction & Dimensions',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'Which of the following is the correct dimensional formula for the **coefficient of thermal conductivity ($K$)**?',
    options: {
      A: '$[M L T^{-2} K^{-1}]$',
      B: '$[M L^2 T^{-3} K^{-1}]$',
      C: '$[M L^{-1} T^{-3} K^{-1}]$',
      D: '$[M L T^{-3} K^{-1}]$',
    },
    correctAnswer: 'D',
    explanation:
      "Rearranging Fourier's law $K = H L / (A\\,\\Delta T)$ with $[H] = [M L^2 T^{-3}]$: $$[K] = \\frac{[M L^2 T^{-3}][L]}{[L^2][K]} = [M L T^{-3} K^{-1}]$$",
  },
  {
    id: 'xi-10-mcq-9',
    questionNum: 9,
    topicTag: "10.9.3 Blackbody Spectrum & Wien's Law",
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'As an ideal blackbody furnace is heated progressively from $1000\\text{ K}$ to $6000\\text{ K}$, how does its spectral intensity curve ($E_\\lambda$ vs. $\\lambda$) change?',
    options: {
      A: 'Total area under the curve stays fixed while the peak shifts to longer wavelengths',
      B: 'The curve rises higher at every wavelength and its peak shifts toward shorter wavelengths',
      C: 'The curve crosses the lower-temperature curve in the infrared region',
      D: 'The peak wavelength stays fixed in the visible red region',
    },
    correctAnswer: 'B',
    explanation:
      "By Stefan–Boltzmann law ($E = \\sigma T^4$), total emitted flux rises steeply so higher-$T$ Planck curves lie strictly above lower-$T$ curves at every wavelength (never crossing), while Wien's law ($\\lambda_m = b/T$) shifts the peak strictly leftward toward shorter wavelengths.",
  },
  {
    id: 'xi-10-mcq-10',
    questionNum: 10,
    topicTag: "10.10 Newton's Law of Cooling",
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: "A hot liquid cools in a room kept at constant temperature $T_s$ obeying Newton's law of cooling. What is the shape of the graph of $\\ln(T - T_s)$ plotted against elapsed time $t$?",
    options: {
      A: 'A straight line with a negative slope ($-K$)',
      B: 'A straight line passing through the origin with a positive slope',
      C: 'A parabola opening upward',
      D: 'A horizontal straight line',
    },
    correctAnswer: 'A',
    explanation:
      'Integrating $dT/dt = -K(T - T_s)$ gives $\\ln(T - T_s) = -Kt + \\ln(T_0 - T_s)$, which matches $y = mx + c$ — a straight line with vertical intercept $\\ln(T_0 - T_s)$ and constant negative slope $-K$.',
  },

  /* ==========================================================================
     10 NUMERICAL-BASED MCQs (Q11–Q20)
     ========================================================================== */
  {
    id: 'xi-10-mcq-11',
    questionNum: 11,
    topicTag: '10.3 Temperature Interval Conversion',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'The temperature of a metal block rises by $40^\\circ\\text{C}$. The corresponding **rise in temperature** on the Fahrenheit scale ($\\Delta t_F$) and Kelvin scale ($\\Delta T$) are respectively:',
    options: {
      A: '$104^\\circ\\text{F}$ and $313.15\\text{ K}$',
      B: '$72^\\circ\\text{F}$ and $313.15\\text{ K}$',
      C: '$72^\\circ\\text{F}$ and $40\\text{ K}$',
      D: '$22.2^\\circ\\text{F}$ and $40\\text{ K}$',
    },
    correctAnswer: 'C',
    explanation:
      'For a temperature change (interval), the constant offsets ($+32$ and $+273.15$) cancel out: $$\\begin{aligned} \\Delta t_F &= \\frac{9}{5}\\,\\Delta t_C = \\frac{9}{5}(40) = 72^\\circ\\text{F} \\\\[4pt] \\Delta T &= \\Delta t_C = 40\\text{ K} \\end{aligned}$$ **Exam trap:** Option A mistakenly converts an absolute reading of $40^\\circ\\text{C}$ instead of a change $\\Delta t_C$.',
  },
  {
    id: 'xi-10-mcq-12',
    questionNum: 12,
    topicTag: '10.5.2 Volume Expansion of a Cube',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A solid metal cube of volume $1000\\text{ cm}^3$ and linear expansion coefficient $\\alpha_l = 1.5 \\times 10^{-5}\\text{ K}^{-1}$ is heated through a temperature rise of $200\\text{ K}$. The increase in its volume ($\\Delta V$) is:',
    options: {
      A: '$3.0\\text{ cm}^3$',
      B: '$6.0\\text{ cm}^3$',
      C: '$4.5\\text{ cm}^3$',
      D: '$9.0\\text{ cm}^3$',
    },
    correctAnswer: 'D',
    explanation:
      'Using $\\alpha_V = 3\\alpha_l = 4.5 \\times 10^{-5}\\text{ K}^{-1}$: $$\\begin{aligned} \\Delta V &= V\\,\\alpha_V\\,\\Delta T \\\\[4pt] &= (1000\\text{ cm}^3)(4.5 \\times 10^{-5}\\text{ K}^{-1})(200\\text{ K}) = 9.0\\text{ cm}^3 \\end{aligned}$$ **Exam trap:** forgetting the factor of $3$ in $\\alpha_V = 3\\alpha_l$ yields Option A.',
  },
  {
    id: 'xi-10-mcq-13',
    questionNum: 13,
    topicTag: '10.5.5 Thermal Stress Numerical',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: "A steel rod of Young's modulus $Y = 2.0 \\times 10^{11}\\text{ Pa}$ and linear expansion coefficient $\\alpha_l = 1.2 \\times 10^{-5}\\text{ K}^{-1}$ is rigidly clamped between two immovable walls. If its temperature rises by $50\\text{ K}$, the compressive **thermal stress** developed in the rod is:",
    options: {
      A: '$1.2 \\times 10^8\\text{ Pa}$',
      B: '$2.4 \\times 10^7\\text{ Pa}$',
      C: '$6.0 \\times 10^7\\text{ Pa}$',
      D: '$2.4 \\times 10^8\\text{ Pa}$',
    },
    correctAnswer: 'A',
    explanation:
      'Applying $\\sigma_{\\text{thermal}} = Y\\,\\alpha_l\\,\\Delta T$: $$\\begin{aligned} \\sigma_{\\text{thermal}} &= (2.0 \\times 10^{11}\\text{ Pa})(1.2 \\times 10^{-5}\\text{ K}^{-1})(50\\text{ K}) \\\\[4pt] &= 120 \\times 10^6\\text{ Pa} = 1.2 \\times 10^8\\text{ Pa} \\end{aligned}$$',
  },
  {
    id: 'xi-10-mcq-14',
    questionNum: 14,
    topicTag: '10.7 Calorimetry Equilibrium',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: '$200\\text{ g}$ of a liquid at $80^\\circ\\text{C}$ is mixed with $300\\text{ g}$ of the **same liquid** at $30^\\circ\\text{C}$ in an insulated calorimeter. The final equilibrium temperature ($T_f$) of the mixture is:',
    options: {
      A: '$55^\\circ\\text{C}$',
      B: '$50^\\circ\\text{C}$',
      C: '$45^\\circ\\text{C}$',
      D: '$60^\\circ\\text{C}$',
    },
    correctAnswer: 'B',
    explanation:
      'Since both samples have the same specific heat $s$, it cancels cleanly: $$\\begin{aligned} T_f &= \\frac{m_1 T_1 + m_2 T_2}{m_1 + m_2} \\\\[4pt] &= \\frac{(200)(80) + (300)(30)}{200 + 300} = \\frac{25000}{500} = 50^\\circ\\text{C} \\end{aligned}$$',
  },
  {
    id: 'xi-10-mcq-15',
    questionNum: 15,
    topicTag: '10.8.3 Latent Heat & Steam Condensation',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'How much heat energy is released when $20\\text{ g}$ of steam at $100^\\circ\\text{C}$ condenses completely into liquid water and cools down to $60^\\circ\\text{C}$? (Take $L_v = 540\\text{ cal g}^{-1}$, $s_w = 1\\text{ cal g}^{-1}\\text{ K}^{-1}$)',
    options: {
      A: '$0.8\\text{ kcal}$',
      B: '$10.8\\text{ kcal}$',
      C: '$11.6\\text{ kcal}$',
      D: '$12.4\\text{ kcal}$',
    },
    correctAnswer: 'C',
    explanation:
      'Summing condensation latent heat ($Q_1$) and sensible cooling heat ($Q_2$): $$\\begin{aligned} Q_1 &= m L_v = (20)(540) = 10800\\text{ cal} \\\\[4pt] Q_2 &= m s_w \\Delta T = (20)(1)(100 - 60) = 800\\text{ cal} \\\\[4pt] Q_{\\text{total}} &= 10800 + 800 = 11600\\text{ cal} = 11.6\\text{ kcal} \\end{aligned}$$',
  },
  {
    id: 'xi-10-mcq-16',
    questionNum: 16,
    topicTag: '10.9.1 Fourier Conduction Numerical',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A uniform copper rod of length $0.50\\text{ m}$, cross-sectional area $2.0 \\times 10^{-4}\\text{ m}^2$, and thermal conductivity $K = 400\\text{ W m}^{-1}\\text{ K}^{-1}$ has its ends maintained at $100^\\circ\\text{C}$ and $20^\\circ\\text{C}$. In steady state, the **heat current ($H$)** through the rod is:',
    options: {
      A: '$6.4\\text{ W}$',
      B: '$16.0\\text{ W}$',
      C: '$25.6\\text{ W}$',
      D: '$12.8\\text{ W}$',
    },
    correctAnswer: 'D',
    explanation:
      "Applying Fourier's conduction law: $$\\begin{aligned} H &= \\frac{K A (T_1 - T_2)}{L} \\\\[4pt] &= \\frac{(400)(2.0 \\times 10^{-4})(100 - 20)}{0.50} \\\\[4pt] &= \\frac{6.4}{0.50} = 12.8\\text{ W} \\end{aligned}$$",
  },
  {
    id: 'xi-10-mcq-17',
    questionNum: 17,
    topicTag: '10.9.1 Composite Slabs in Series',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'Two slabs of **equal thickness $L$** and equal cross-sectional area $A$, having thermal conductivities $K_1 = 60\\text{ W m}^{-1}\\text{ K}^{-1}$ and $K_2 = 120\\text{ W m}^{-1}\\text{ K}^{-1}$, are joined in **series**. The equivalent thermal conductivity ($K_{\\text{eq}}$) of the composite slab is:',
    options: {
      A: '$80\\text{ W m}^{-1}\\text{ K}^{-1}$',
      B: '$90\\text{ W m}^{-1}\\text{ K}^{-1}$',
      C: '$40\\text{ W m}^{-1}\\text{ K}^{-1}$',
      D: '$180\\text{ W m}^{-1}\\text{ K}^{-1}$',
    },
    correctAnswer: 'A',
    explanation:
      'For two equal-thickness slabs in series, $K_{\\text{eq}}$ is the harmonic mean (not the arithmetic mean $90$!): $$\\begin{aligned} K_{\\text{eq}} &= \\frac{2 K_1 K_2}{K_1 + K_2} \\\\[4pt] &= \\frac{2(60)(120)}{60 + 120} = \\frac{14400}{180} = 80\\text{ W m}^{-1}\\text{ K}^{-1} \\end{aligned}$$',
  },
  {
    id: 'xi-10-mcq-18',
    questionNum: 18,
    topicTag: "10.9.3 Wien's Displacement Law Numerical",
    category: 'numerical',
    difficulty: 'Numerical',
    stem: "A blackbody furnace emits maximum spectral intensity at a wavelength $\\lambda_m = 1.45\\text{ }\\mu\\text{m}$. Taking Wien's constant $b = 2.9 \\times 10^{-3}\\text{ m K}$, the absolute temperature ($T$) of the furnace is:",
    options: {
      A: '$1000\\text{ K}$',
      B: '$2000\\text{ K}$',
      C: '$2900\\text{ K}$',
      D: '$4000\\text{ K}$',
    },
    correctAnswer: 'B',
    explanation:
      "Converting $\\lambda_m = 1.45\\text{ }\\mu\\text{m} = 1.45 \\times 10^{-6}\\text{ m}$ into Wien's law $\\lambda_m T = b$: $$\\begin{aligned} T &= \\frac{b}{\\lambda_m} \\\\[4pt] &= \\frac{2.9 \\times 10^{-3}\\text{ m K}}{1.45 \\times 10^{-6}\\text{ m}} = 2000\\text{ K} \\end{aligned}$$",
  },
  {
    id: 'xi-10-mcq-19',
    questionNum: 19,
    topicTag: '10.9.3 Stefan–Boltzmann Power Scaling',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A spherical blackbody at $300\\text{ K}$ radiates energy at a rate of $20\\text{ W}$. If its absolute temperature is raised to $600\\text{ K}$ (radius unchanged), the new rate of thermal radiation becomes:',
    options: {
      A: '$40\\text{ W}$',
      B: '$80\\text{ W}$',
      C: '$320\\text{ W}$',
      D: '$160\\text{ W}$',
    },
    correctAnswer: 'C',
    explanation:
      'By Stefan–Boltzmann law, radiant power scales as $H \\propto T^4$: $$\\begin{aligned} \\frac{H\'}{H} &= \\left(\\frac{T\'}{T}\\right)^4 = \\left(\\frac{600}{300}\\right)^4 = 2^4 = 16 \\\\[4pt] H\' &= 16 \\times 20\\text{ W} = 320\\text{ W} \\end{aligned}$$',
  },
  {
    id: 'xi-10-mcq-20',
    questionNum: 20,
    topicTag: "10.10 Newton's Law of Cooling Numerical",
    category: 'numerical',
    difficulty: 'Numerical',
    stem: "A cup of tea cools from $70^\\circ\\text{C}$ to $60^\\circ\\text{C}$ in $4\\text{ min}$ when room temperature is $25^\\circ\\text{C}$. Using Newton's law of cooling (average-temperature form), how long will it take to cool from $50^\\circ\\text{C}$ to $40^\\circ\\text{C}$ in the same room?",
    options: {
      A: '$4\\text{ min}$',
      B: '$6\\text{ min}$',
      C: '$10\\text{ min}$',
      D: '$8\\text{ min}$',
    },
    correctAnswer: 'D',
    explanation:
      'Applying $(T_1 - T_2)/t = K\\,[(T_1 + T_2)/2 - T_s]$ to both intervals: $$\\begin{aligned} \\text{Interval 1:} \\quad \\frac{70 - 60}{4} &= K(65 - 25) \\implies K = \\frac{10}{160} = \\frac{1}{16}\\text{ min}^{-1} \\\\[6pt] \\text{Interval 2:} \\quad \\frac{50 - 40}{t} &= \\left(\\frac{1}{16}\\right)(45 - 25) = \\frac{20}{16} = \\frac{5}{4} \\\\[4pt] \\implies t &= \\frac{10 \\times 4}{5} = 8\\text{ min} \\end{aligned}$$',
  },
];
