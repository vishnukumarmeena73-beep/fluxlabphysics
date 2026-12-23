import type { ChapterMcqItem } from './types';

/**
 * Class XII Physics Chapter 11 — Dual Nature of Radiation and Matter
 * 20 verified, non-duplicate NCERT / CBSE / NEET-calibrated MCQs
 * (10 Conceptual + 10 Numerical, strictly rationalized 2026–27 NCERT §11.1–11.8).
 * Strictly excludes deleted Davisson–Germer content.
 */
export const CLASS12_CH11_MCQS: ChapterMcqItem[] = [
  /* ==========================================================================
     10 CONCEPTUAL MCQs (Q1–Q10)
     ========================================================================== */
  {
    id: 'xii-11-mcq-1',
    questionNum: 1,
    topicTag: '11.2 Work Function & Metals',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'Among the following metals listed in NCERT, which one has the **lowest work function ($\\phi_0$)** and is therefore most commonly used in visible-light photocells?',
    options: {
      A: 'Platinum ($\\text{Pt}$)',
      B: 'Copper ($\\text{Cu}$)',
      C: 'Caesium ($\\text{Cs}$)',
      D: 'Zinc ($\\text{Zn}$)',
    },
    correctAnswer: 'C',
    explanation:
      'Caesium has the lowest work function in NCERT Table 11.1 ($\\phi_0 = 2.14\\text{ eV}$), allowing visible photons to liberate photoelectrons readily; Platinum has the highest ($5.65\\text{ eV}$), while Copper ($4.65\\text{ eV}$) and Zinc ($4.30\\text{ eV}$) require ultraviolet light.',
  },
  {
    id: 'xii-11-mcq-2',
    questionNum: 2,
    topicTag: '11.4.2 Intensity & Stopping Potential',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'In a photoelectric experiment using monochromatic light of frequency $\\nu > \\nu_0$, if the **intensity** of the incident beam is tripled while keeping its frequency fixed:',
    options: {
      A: 'Saturation photocurrent triples, while stopping potential $V_0$ remains unchanged',
      B: 'Both saturation photocurrent and stopping potential triple',
      C: 'Stopping potential triples, while saturation photocurrent remains unchanged',
      D: 'Neither saturation photocurrent nor stopping potential changes',
    },
    correctAnswer: 'A',
    explanation:
      'Tripling intensity at fixed frequency triples the photon arrival rate (tripling saturation current), but each photon still carries the exact same energy $h\\nu$, leaving $K_{\\max} = eV_0 = h\\nu - \\phi_0$ strictly unchanged.',
  },
  {
    id: 'xii-11-mcq-3',
    questionNum: 3,
    topicTag: '11.4.3 Frequency & Collector Potential',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'When the **frequency** of monochromatic radiation incident on a photosensitive plate is increased (above $\\nu_0$) while keeping the number of photons arriving per second constant:',
    options: {
      A: 'Saturation photocurrent increases, while stopping potential stays fixed',
      B: 'Stopping potential becomes more negative (larger $|V_0|$), while saturation photocurrent remains constant',
      C: 'Both saturation photocurrent and $|V_0|$ decrease',
      D: 'Threshold frequency $\\nu_0$ of the metal increases proportionally',
    },
    correctAnswer: 'B',
    explanation:
      'Higher frequency delivers more energy per photon ($h\\nu$), raising $K_{\\max} = eV_0$ so a stronger retarding voltage is needed; since photon flux is fixed, the maximum number of electrons ejected per second (saturation current) stays constant.',
  },
  {
    id: 'xii-11-mcq-4',
    questionNum: 4,
    topicTag: "11.6 Millikan's Slope",
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'When stopping potential $V_0$ is plotted against incident frequency $\\nu$ for two different photosensitive metals, the two straight lines are **strictly parallel** because their slope equals:',
    options: {
      A: '$h$',
      B: '$\\phi_0 / e$',
      C: '$e / h$',
      D: '$h / e$',
    },
    correctAnswer: 'D',
    explanation:
      "From Einstein's relation $V_0 = (h/e)\\nu - \\phi_0/e$, the slope is the universal constant $h/e$, independent of the cathode metal (only the intercepts $-\\phi_0/e$ and $\\nu_0$ vary with the metal).",
  },
  {
    id: 'xii-11-mcq-5',
    questionNum: 5,
    topicTag: '11.6 Kinetic Energy Spread',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'Even when strictly monochromatic light ($\\nu > \\nu_0$) strikes a uniform clean metal surface, emitted photoelectrons emerge with kinetic energies ranging from **$0$ up to $K_{\\max}$** because:',
    options: {
      A: 'Photons of the same frequency carry different energies',
      B: 'Electrons originating deeper inside the metal lose part of their energy in internal collisions before escaping',
      C: 'Work function $\\phi_0$ fluctuates randomly with time',
      D: 'The collector plate absorbs part of the incident photon energy',
    },
    correctAnswer: 'B',
    explanation:
      'Only surface electrons escape by spending the bare minimum energy $\\phi_0$ (emerging with $K_{\\max}$); deeper electrons suffer additional lattice collisions on their way out and emerge with kinetic energies below $K_{\\max}$.',
  },
  {
    id: 'xii-11-mcq-6',
    questionNum: 6,
    topicTag: '11.7 Properties of a Photon',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: 'Which of the following statements about a **photon** is strictly **INCORRECT**?',
    options: {
      A: 'A photon is electrically neutral and is not deflected by electric or magnetic fields',
      B: 'All photons of a given frequency carry the same energy $h\\nu$ independent of light intensity',
      C: 'A photon has zero rest mass and travels at speed $c$ in vacuum',
      D: 'In every photon–particle collision, the total number of photons must remain strictly conserved',
    },
    correctAnswer: 'D',
    explanation:
      'In photon–particle interactions, **total energy and total linear momentum are conserved**, whereas the **number of photons is not necessarily conserved** (photons can be completely absorbed or newly emitted).',
  },
  {
    id: 'xii-11-mcq-7',
    questionNum: 7,
    topicTag: '11.7 Photon Entering a Medium',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'Which physical property of a photon **remains strictly unchanged** when a monochromatic light beam passes from air into glass?',
    options: {
      A: 'Frequency ($\\nu$) and photon energy ($E = h\\nu$)',
      B: 'Wavelength ($\\lambda$)',
      C: 'Speed of propagation',
      D: 'Both wavelength and speed',
    },
    correctAnswer: 'A',
    explanation:
      'Frequency $\\nu$ is fixed solely by the emitting source, so photon energy $E = h\\nu$ remains strictly invariant across media, while both wave speed and wavelength decrease by the refractive index $n$.',
  },
  {
    id: 'xii-11-mcq-8',
    questionNum: 8,
    topicTag: '11.8 de Broglie Matter Waves',
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: "According to de Broglie's hypothesis, a **neutral particle** (such as a moving free neutron) has:",
    options: {
      A: 'Zero de Broglie wavelength because its electric charge $q = 0$',
      B: 'An infinite de Broglie wavelength',
      C: 'A well-defined de Broglie wavelength $\\lambda = h/(mv)$, because matter waves depend on linear momentum rather than electric charge',
      D: 'A de Broglie wavelength equal to that of radio waves',
    },
    correctAnswer: 'C',
    explanation:
      'Matter waves are associated with **all moving material particles** via $\\lambda = h/p = h/(mv)$ regardless of whether the particle is charged or electrically neutral (thermal neutrons readily produce crystal diffraction!).',
  },
  {
    id: 'xii-11-mcq-9',
    questionNum: 9,
    topicTag: '11.8 Equal-Velocity Comparison',
    category: 'conceptual',
    difficulty: 'CBSE Standard',
    stem: 'An **electron**, a **proton**, and an **$\\alpha$-particle** are all travelling with the **exact same speed $v$**. Which particle has the **longest** de Broglie wavelength?',
    options: {
      A: '$\\alpha$-particle',
      B: 'Proton',
      C: 'All three have identical wavelengths',
      D: 'Electron',
    },
    correctAnswer: 'D',
    explanation:
      'At identical speed $v$, de Broglie wavelength scales inversely with mass ($\\lambda = h/(mv) \\propto 1/m$). Since $m_e \\ll m_p < m_\\alpha$, the **electron** has by far the longest de Broglie wavelength.',
  },
  {
    id: 'xii-11-mcq-10',
    questionNum: 10,
    topicTag: "11.6 Dimensions of Planck's Constant",
    category: 'conceptual',
    difficulty: 'NCERT Concept',
    stem: "Planck's constant ($h$) has the exact same dimensional formula as which of the following physical quantities?",
    options: {
      A: 'Linear momentum',
      B: 'Angular momentum',
      C: 'Power',
      D: 'Force',
    },
    correctAnswer: 'B',
    explanation:
      'From $E = h\\nu$: $$[h] = \\frac{[E]}{[\\nu]} = \\frac{[M L^2 T^{-2}]}{[T^{-1}]} = [M L^2 T^{-1}]$$ This matches **angular momentum** ($L = mvr \\implies [M][L T^{-1}][L] = [M L^2 T^{-1}]$).',
  },

  /* ==========================================================================
     10 NUMERICAL MCQs (Q11–Q20)
     ========================================================================== */
  {
    id: 'xii-11-mcq-11',
    questionNum: 11,
    topicTag: '11.7 Photon Energy in eV',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'What is the energy (in $\\text{eV}$) of a visible-light photon of wavelength $\\lambda = 620\\text{ nm}$? (Take $hc = 1240\\text{ eV nm}$)',
    options: {
      A: '$2.0\\text{ eV}$',
      B: '$1.0\\text{ eV}$',
      C: '$3.1\\text{ eV}$',
      D: '$4.0\\text{ eV}$',
    },
    correctAnswer: 'A',
    explanation:
      'Applying the standard $\\text{eV}$–$\\text{nm}$ shortcut: $$E = \\frac{hc}{\\lambda} = \\frac{1240\\text{ eV nm}}{620\\text{ nm}} = 2.0\\text{ eV}$$',
  },
  {
    id: 'xii-11-mcq-12',
    questionNum: 12,
    topicTag: '11.6 Stopping Potential Numerical',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'Ultraviolet photons of energy $5.5\\text{ eV}$ strike a metal surface whose work function is $\\phi_0 = 2.3\\text{ eV}$. The **stopping potential ($V_0$)** required to halt the fastest photoelectrons is:',
    options: {
      A: '$2.3\\text{ V}$',
      B: '$7.8\\text{ V}$',
      C: '$3.2\\text{ V}$',
      D: '$1.6\\text{ V}$',
    },
    correctAnswer: 'C',
    explanation:
      "Applying Einstein's photoelectric equation directly in $\\text{eV}$: $$\\begin{aligned} e V_0 &= K_{\\max} = h\\nu - \\phi_0 \\\\[4pt] &= 5.5\\text{ eV} - 2.3\\text{ eV} = 3.2\\text{ eV} \\\\[4pt] \\implies V_0 &= 3.2\\text{ V} \\end{aligned}$$",
  },
  {
    id: 'xii-11-mcq-13',
    questionNum: 13,
    topicTag: '11.6 Threshold Wavelength Numerical',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A photosensitive metal has a work function of $\\phi_0 = 3.1\\text{ eV}$. Taking $hc = 1240\\text{ eV nm}$, its **threshold wavelength ($\\lambda_0$)** is:',
    options: {
      A: '$200\\text{ nm}$',
      B: '$400\\text{ nm}$',
      C: '$600\\text{ nm}$',
      D: '$800\\text{ nm}$',
    },
    correctAnswer: 'B',
    explanation:
      'Using $\\phi_0 = hc / \\lambda_0$: $$\\lambda_0 = \\frac{hc}{\\phi_0} = \\frac{1240\\text{ eV nm}}{3.1\\text{ eV}} = 400\\text{ nm}$$',
  },
  {
    id: 'xii-11-mcq-14',
    questionNum: 14,
    topicTag: '11.6 Maximum Speed Ratio Trap',
    category: 'numerical',
    difficulty: 'HOTS',
    stem: 'Photons of energies $3.0\\text{ eV}$ and $5.0\\text{ eV}$ successively illuminate a metal of work function $\\phi_0 = 1.0\\text{ eV}$. The ratio of the **maximum speeds ($v_{\\max,1} : v_{\\max,2}$)** of the emitted photoelectrons is:',
    options: {
      A: '$1 : 2$',
      B: '$3 : 5$',
      C: '$1 : 4$',
      D: '$1 : \\sqrt{2}$',
    },
    correctAnswer: 'D',
    explanation:
      'First compute maximum kinetic energies, then take the square root for speeds: $$\\begin{aligned} K_1 &= 3.0 - 1.0 = 2.0\\text{ eV}, \\qquad K_2 = 5.0 - 1.0 = 4.0\\text{ eV} \\\\[4pt] \\frac{v_{\\max,1}}{v_{\\max,2}} &= \\sqrt{\\frac{K_1}{K_2}} = \\sqrt{\\frac{2.0}{4.0}} = \\frac{1}{\\sqrt{2}} \\end{aligned}$$ **Exam trap:** Option A is the kinetic-energy ratio $K_1 : K_2$, not the speed ratio!',
  },
  {
    id: 'xii-11-mcq-15',
    questionNum: 15,
    topicTag: '11.7 Photon Emission Rate',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'A monochromatic light source of power $P = 3.3\\text{ W}$ emits radiation of frequency $\\nu = 5.0 \\times 10^{14}\\text{ Hz}$. Taking $h = 6.6 \\times 10^{-34}\\text{ J s}$, the number of **photons emitted per second ($N$)** is:',
    options: {
      A: '$1.0 \\times 10^{19}\\text{ s}^{-1}$',
      B: '$1.0 \\times 10^{18}\\text{ s}^{-1}$',
      C: '$5.0 \\times 10^{18}\\text{ s}^{-1}$',
      D: '$2.0 \\times 10^{19}\\text{ s}^{-1}$',
    },
    correctAnswer: 'A',
    explanation:
      'Computing single-photon energy $E = h\\nu$ and dividing source power by $E$: $$\\begin{aligned} E &= h\\nu = (6.6 \\times 10^{-34}\\text{ J s})(5.0 \\times 10^{14}\\text{ Hz}) = 3.3 \\times 10^{-19}\\text{ J} \\\\[4pt] N &= \\frac{P}{E} = \\frac{3.3\\text{ W}}{3.3 \\times 10^{-19}\\text{ J}} = 1.0 \\times 10^{19}\\text{ s}^{-1} \\end{aligned}$$',
  },
  {
    id: 'xii-11-mcq-16',
    questionNum: 16,
    topicTag: '11.7 Photon Linear Momentum',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'Taking $h = 6.6 \\times 10^{-34}\\text{ J s}$, what is the **linear momentum ($p$)** of a photon of wavelength $\\lambda = 330\\text{ nm}$?',
    options: {
      A: '$1.0 \\times 10^{-27}\\text{ kg m s}^{-1}$',
      B: '$3.3 \\times 10^{-27}\\text{ kg m s}^{-1}$',
      C: '$2.0 \\times 10^{-27}\\text{ kg m s}^{-1}$',
      D: '$2.0 \\times 10^{-26}\\text{ kg m s}^{-1}$',
    },
    correctAnswer: 'C',
    explanation:
      'Converting $\\lambda = 330\\text{ nm} = 3.3 \\times 10^{-7}\\text{ m}$ into $p = h / \\lambda$: $$p = \\frac{h}{\\lambda} = \\frac{6.6 \\times 10^{-34}\\text{ J s}}{3.3 \\times 10^{-7}\\text{ m}} = 2.0 \\times 10^{-27}\\text{ kg m s}^{-1}$$',
  },
  {
    id: 'xii-11-mcq-17',
    questionNum: 17,
    topicTag: '11.8 Electron de Broglie Shortcut',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'An electron is accelerated from rest through a potential difference of $V = 100\\text{ V}$. Its associated **de Broglie wavelength ($\\lambda_e$)** is approximately:',
    options: {
      A: '$1.23\\text{ nm}$',
      B: '$0.123\\text{ nm}$',
      C: '$0.0123\\text{ nm}$',
      D: '$12.3\\text{ nm}$',
    },
    correctAnswer: 'B',
    explanation:
      'Using the NCERT electron shortcut $\\lambda_e = 1.227 / \\sqrt{V}\\text{ nm}$: $$\\lambda_e = \\frac{1.227}{\\sqrt{100}}\\text{ nm} = \\frac{1.227}{10}\\text{ nm} \\approx 0.123\\text{ nm} \\quad (1.23\\text{ Å})$$',
  },
  {
    id: 'xii-11-mcq-18',
    questionNum: 18,
    topicTag: '11.8 Required Accelerating Potential',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'What **accelerating potential ($V$)** is required to give an electron a de Broglie wavelength of $\\lambda_e = 0.2454\\text{ nm}$? (Use $\\lambda_e = 1.227 / \\sqrt{V}\\text{ nm}$)',
    options: {
      A: '$5\\text{ V}$',
      B: '$10\\text{ V}$',
      C: '$50\\text{ V}$',
      D: '$25\\text{ V}$',
    },
    correctAnswer: 'D',
    explanation:
      'Solving $\\lambda_e = 1.227 / \\sqrt{V}\\text{ nm}$ for $V$: $$\\begin{aligned} \\sqrt{V} &= \\frac{1.227}{0.2454} = 5 \\\\[4pt] \\implies V &= 5^2 = 25\\text{ V} \\end{aligned}$$',
  },
  {
    id: 'xii-11-mcq-19',
    questionNum: 19,
    topicTag: '11.8 Kinetic Energy Scaling',
    category: 'numerical',
    difficulty: 'Numerical',
    stem: 'If the kinetic energy of a free electron is increased by a factor of **$16$** (from $K$ to $16K$), its de Broglie wavelength changes by a factor of:',
    options: {
      A: '$1/4$',
      B: '$1/16$',
      C: '$4$',
      D: '$1/2$',
    },
    correctAnswer: 'A',
    explanation:
      'Since $\\lambda = h / \\sqrt{2mK} \\propto 1 / \\sqrt{K}$: $$\\frac{\\lambda\'}{\\lambda} = \\sqrt{\\frac{K}{16K}} = \\frac{1}{4}$$',
  },
  {
    id: 'xii-11-mcq-20',
    questionNum: 20,
    topicTag: '11.8 Proton vs. Deuteron Same Potential',
    category: 'numerical',
    difficulty: 'HOTS',
    stem: 'A **proton** ($m_p, +e$) and a **deuteron** ($2m_p, +e$) are accelerated from rest through the **same potential difference $V$**. The ratio of their de Broglie wavelengths ($\\lambda_p : \\lambda_d$) is:',
    options: {
      A: '$1 : \\sqrt{2}$',
      B: '$2 : 1$',
      C: '$\\sqrt{2} : 1$',
      D: '$1 : 2$',
    },
    correctAnswer: 'C',
    explanation:
      'Applying $\\lambda = h / \\sqrt{2mqV}$ at equal $V$ and equal charge $q = e$: $$\\frac{\\lambda_p}{\\lambda_d} = \\sqrt{\\frac{m_d q_d}{m_p q_p}} = \\sqrt{\\frac{(2m_p)(e)}{(m_p)(e)}} = \\sqrt{2} : 1$$',
  },
];
