export interface Class11DerivationEntry {
  id: string;           // Exact matching DOM id, e.g. 'deriv-ch9-bernoulli'
  chapter: number;      // 1 to 14
  chapterTitle: string; // e.g. 'Mechanical Properties of Fluids'
  title: string;        // Clean proof title matching the <summary>
  keywords: string[];   // 3-5 search terms (e.g. ['efflux', 'fluid', 'energy', 'pressure'])
}

export const CLASS11_CHAPTER_TITLES: Record<number, string> = {
  1: 'Units and Measurements',
  2: 'Motion in a Straight Line',
  3: 'Motion in a Plane',
  4: 'Laws of Motion',
  5: 'Work, Energy and Power',
  6: 'System of Particles and Rotational Motion',
  7: 'Gravitation',
  8: 'Mechanical Properties of Solids',
  9: 'Mechanical Properties of Fluids',
  10: 'Thermal Properties of Matter',
  11: 'Thermodynamics',
  12: 'Kinetic Theory',
  13: 'Oscillations',
  14: 'Waves',
};

export const CLASS11_DERIVATIONS_INDEX: Class11DerivationEntry[] = [
  // Chapter 1: Units and Measurements (1)
  {
    id: 'deriv-ch1-dimensional-deduction',
    chapter: 1,
    chapterTitle: CLASS11_CHAPTER_TITLES[1],
    title: 'Dimensional Analysis Formula Deduction (Mᵃ Lᵇ Tᶜ)',
    keywords: ['dimensions', 'homogeneity', 'pendulum', 'exponents', 'scaling'],
  },

  // Chapter 2: Motion in a Straight Line (3)
  {
    id: 'deriv-ch2-kinematics-graph',
    chapter: 2,
    chapterTitle: CLASS11_CHAPTER_TITLES[2],
    title: 'Kinematic Equations of Motion (v–t Graphical Method)',
    keywords: ['velocity-time graph', 'area under curve', 'acceleration', 'kinematics', 'slope'],
  },
  {
    id: 'deriv-ch2-kinematics-calculus',
    chapter: 2,
    chapterTitle: CLASS11_CHAPTER_TITLES[2],
    title: 'Kinematic Equations of Motion (Calculus Integration Method)',
    keywords: ['integration', 'differential', 'dv/dt', 'uniform acceleration', 'calculus'],
  },
  {
    id: 'deriv-ch2-nth-second',
    chapter: 2,
    chapterTitle: CLASS11_CHAPTER_TITLES[2],
    title: 'Displacement in the n-th Second (Sₙ = u + a(n − ½))',
    keywords: ['nth second', 'free fall', 'discrete displacement', 'galileo odd ratio'],
  },

  // Chapter 3: Motion in a Plane (3)
  {
    id: 'deriv-ch3-parallelogram-law',
    chapter: 3,
    chapterTitle: CLASS11_CHAPTER_TITLES[3],
    title: 'Parallelogram Law of Vector Addition (R & tan α)',
    keywords: ['resultant vector', 'vector addition', 'angle', 'cosine law', 'triangle law'],
  },
  {
    id: 'deriv-ch3-oblique-projectile',
    chapter: 3,
    chapterTitle: CLASS11_CHAPTER_TITLES[3],
    title: 'Oblique Projectile Motion (Parabolic Path, Time T, Height H & Range R)',
    keywords: ['trajectory', 'parabola', 'time of flight', 'horizontal range', 'max height'],
  },
  {
    id: 'deriv-ch3-centripetal-accel',
    chapter: 3,
    chapterTitle: CLASS11_CHAPTER_TITLES[3],
    title: 'Centripetal Acceleration in Uniform Circular Motion (a = v²/r = ω²r)',
    keywords: ['circular motion', 'radial acceleration', 'angular speed', 'similar triangles'],
  },

  // Chapter 4: Laws of Motion (3)
  {
    id: 'deriv-ch4-momentum-conservation',
    chapter: 4,
    chapterTitle: CLASS11_CHAPTER_TITLES[4],
    title: 'Conservation of Linear Momentum via Newton’s 2nd & 3rd Laws',
    keywords: ['impulse', 'collision', 'recoil velocity', 'isolated system', 'action reaction'],
  },
  {
    id: 'deriv-ch4-angle-of-repose',
    chapter: 4,
    chapterTitle: CLASS11_CHAPTER_TITLES[4],
    title: 'Angle of Repose & Angle of Friction Equivalence (α = λ, μ = tan α)',
    keywords: ['inclined plane', 'limiting friction', 'static friction', 'coefficient mu'],
  },
  {
    id: 'deriv-ch4-banked-road',
    chapter: 4,
    chapterTitle: CLASS11_CHAPTER_TITLES[4],
    title: 'Maximum Safe Speed on a Banked Circular Road',
    keywords: ['banking angle', 'skidding limit', 'normal reaction', 'optimum speed', 'friction'],
  },

  // Chapter 5: Work, Energy and Power (4)
  {
    id: 'deriv-ch5-work-energy-variable',
    chapter: 5,
    chapterTitle: CLASS11_CHAPTER_TITLES[5],
    title: 'Work–Energy Theorem for a Variable Force (W = ∫ F dx = ΔK)',
    keywords: ['kinetic energy', 'variable force', 'integral', 'work done', 'area under F-x'],
  },
  {
    id: 'deriv-ch5-vertical-circle',
    chapter: 5,
    chapterTitle: CLASS11_CHAPTER_TITLES[5],
    title: 'Vertical Circular Motion (Critical Speeds √5gL, √gL & Tension Diff 6mg)',
    keywords: ['loop the loop', 'critical velocity', 'string tension', 'lowest highest point'],
  },
  {
    id: 'deriv-ch5-spring-pe',
    chapter: 5,
    chapterTitle: CLASS11_CHAPTER_TITLES[5],
    title: 'Elastic Potential Energy of a Spring (U = ½kx²)',
    keywords: ['hooke law', 'restoring force', 'spring constant', 'parabolic energy'],
  },
  {
    id: 'deriv-ch5-elastic-collision-1d',
    chapter: 5,
    chapterTitle: CLASS11_CHAPTER_TITLES[5],
    title: '1D Elastic Collision Velocities & Perfectly Inelastic KE Loss',
    keywords: ['head-on collision', 'restitution', 'velocity swap', 'energy loss'],
  },

  // Chapter 6: System of Particles and Rotational Motion (3)
  {
    id: 'deriv-ch6-com-rod',
    chapter: 6,
    chapterTitle: CLASS11_CHAPTER_TITLES[6],
    title: 'Centre of Mass of a Uniform Thin Rod (L/2)',
    keywords: ['center of mass', 'linear mass density', 'rigid body', 'integration'],
  },
  {
    id: 'deriv-ch6-torque-angular-momentum',
    chapter: 6,
    chapterTitle: CLASS11_CHAPTER_TITLES[6],
    title: 'Torque as Time Rate of Angular Momentum (τ = dL/dt)',
    keywords: ['angular momentum', 'moment of force', 'cross product', 'conservation of L'],
  },
  {
    id: 'deriv-ch6-rotational-ke-torque',
    chapter: 6,
    chapterTitle: CLASS11_CHAPTER_TITLES[6],
    title: 'Rotational Kinetic Energy (K = ½Iω²) & Torque Equation (τ = Iα)',
    keywords: ['moment of inertia', 'angular acceleration', 'rotational work', 'rolling'],
  },

  // Chapter 7: Gravitation (4)
  {
    id: 'deriv-ch7-kepler-second-law',
    chapter: 7,
    chapterTitle: CLASS11_CHAPTER_TITLES[7],
    title: 'Kepler’s 2nd Law of Equal Areas (dA/dt = L / 2m)',
    keywords: ['areal velocity', 'central force', 'planetary orbit', 'angular momentum'],
  },
  {
    id: 'deriv-ch7-g-altitude-depth',
    chapter: 7,
    chapterTitle: CLASS11_CHAPTER_TITLES[7],
    title: 'Variation of Acceleration Due to Gravity g with Altitude h & Depth d',
    keywords: ['altitude', 'earth depth', 'binomial approximation', 'gravity profile'],
  },
  {
    id: 'deriv-ch7-gravitational-pe',
    chapter: 7,
    chapterTitle: CLASS11_CHAPTER_TITLES[7],
    title: 'Gravitational Potential Energy (U = −GMm/r & ΔU ≈ mgh)',
    keywords: ['potential energy', 'infinity reference', 'conservative field', 'binding'],
  },
  {
    id: 'deriv-ch7-escape-orbital-energy',
    chapter: 7,
    chapterTitle: CLASS11_CHAPTER_TITLES[7],
    title: 'Escape Speed, Orbital Speed & Total Satellite Energy (E = −GMm/2r)',
    keywords: ['escape velocity', 'satellite orbit', 'geostationary', 'total energy'],
  },

  // Chapter 8: Mechanical Properties of Solids (2)
  {
    id: 'deriv-ch8-elastic-pe',
    chapter: 8,
    chapterTitle: CLASS11_CHAPTER_TITLES[8],
    title: 'Elastic Potential Energy & Energy Density (U = ½FΔL, u = ½σε)',
    keywords: ['young modulus', 'strain energy', 'stress strain curve', 'wire stretching'],
  },
  {
    id: 'deriv-ch8-self-weight',
    chapter: 8,
    chapterTitle: CLASS11_CHAPTER_TITLES[8],
    title: 'Elongation of a Heavy Wire Under Self-Weight (ΔL = MgL/2YA = ρgL²/2Y)',
    keywords: ['self weight', 'hanging rod', 'linear tension', 'max breaking length'],
  },

  // Chapter 9: Mechanical Properties of Fluids (10)
  {
    id: 'deriv-pascals-law',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Pascal’s Law — Isotropic Pressure Proof via Prismatic Fluid Element (Pa = Pb = Pc)',
    keywords: ['pascal law', 'fluid statics', 'isotropic pressure', 'prismatic element'],
  },
  {
    id: 'deriv-pressure-depth',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Variation of Fluid Pressure with Depth (P = Pa + ρgh) & Gauge Pressure',
    keywords: ['hydrostatic pressure', 'depth', 'gauge pressure', 'barometer'],
  },
  {
    id: 'deriv-hydraulic-lift',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Hydraulic Lift Force Multiplication (F₂ = (A₂/A₁)F₁) & Energy Check',
    keywords: ['hydraulic lift', 'pascal transmission', 'mechanical advantage', 'brakes'],
  },
  {
    id: 'deriv-equation-of-continuity',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Equation of Continuity (A₁v₁ = A₂v₂) via Mass Conservation',
    keywords: ['streamline flow', 'continuity', 'volume flux', 'incompressible flow'],
  },
  {
    id: 'deriv-bernoullis-principle',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Bernoulli’s Equation from Work–Energy Theorem (P + ½ρv² + ρgh = const.)',
    keywords: ['bernoulli', 'streamline flow', 'fluid pressure', 'energy conservation'],
  },
  {
    id: 'deriv-torricelli-law',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Torricelli’s Law — Speed of Efflux from Open Tank (v₁ = √2gh)',
    keywords: ['efflux', 'torricelli', 'orifice jet', 'free fall speed'],
  },
  {
    id: 'deriv-terminal-velocity',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Stokes’ Law & Terminal Velocity (v_t = 2a²(ρ − σ)g / 9η)',
    keywords: ['viscosity', 'viscous drag', 'buoyancy', 'falling sphere', 'terminal speed'],
  },
  {
    id: 'deriv-surface-energy',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Surface Energy & Surface Tension Relation (S = F/2l = ΔU/ΔA)',
    keywords: ['surface energy', 'wire frame', 'slider', 'surface tension', 'two surfaces'],
  },
  {
    id: 'deriv-excess-pressure',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Excess Pressure Inside a Liquid Drop (2S/R) & Soap Bubble (4S/R)',
    keywords: ['surface tension', 'drop', 'soap bubble', 'excess pressure', 'virtual work'],
  },
  {
    id: 'deriv-capillary-rise',
    chapter: 9,
    chapterTitle: CLASS11_CHAPTER_TITLES[9],
    title: 'Capillary Rise Formula (h = 2S cos θ / rρg) via Meniscus Pressure Balance',
    keywords: ['meniscus', 'contact angle', 'capillarity', 'ascent formula', 'jurin law'],
  },

  // Chapter 10: Thermal Properties of Matter (3)
  {
    id: 'deriv-ch10-expansion-ratio',
    chapter: 10,
    chapterTitle: CLASS11_CHAPTER_TITLES[10],
    title: 'Thermal Expansion Coefficient Ratio (α : β : γ = 1 : 2 : 3)',
    keywords: ['linear expansion', 'area expansion', 'volume expansion', 'isotropic solid'],
  },
  {
    id: 'deriv-ch10-ideal-gas-gamma',
    chapter: 10,
    chapterTitle: CLASS11_CHAPTER_TITLES[10],
    title: 'Isobaric Volume Expansion Coefficient of an Ideal Gas (γ = 1/T)',
    keywords: ['ideal gas', 'charles law', 'isobaric', 'volume expansivity'],
  },
  {
    id: 'deriv-ch10-composite-slabs',
    chapter: 10,
    chapterTitle: CLASS11_CHAPTER_TITLES[10],
    title: 'Composite Slabs in Series & Parallel (Thermal Resistance & Junction Temp)',
    keywords: ['heat conduction', 'thermal resistance', 'junction temperature', 'fourier law'],
  },

  // Chapter 11: Thermodynamics (4)
  {
    id: 'deriv-ch11-mayers-relation',
    chapter: 11,
    chapterTitle: CLASS11_CHAPTER_TITLES[11],
    title: 'Mayer’s Relation (Cₚ − Cᵥ = R) via First Law & Dual-Cylinder Model',
    keywords: ['specific heat', 'first law', 'isobaric isochoric', 'gas constant R'],
  },
  {
    id: 'deriv-ch11-isothermal-work',
    chapter: 11,
    chapterTitle: CLASS11_CHAPTER_TITLES[11],
    title: 'Work Done in an Isothermal Process (W = μRT ln(V₂/V₁))',
    keywords: ['isothermal', 'constant temperature', 'logarithm', 'boyle law', 'p-v curve'],
  },
  {
    id: 'deriv-ch11-adiabatic-work',
    chapter: 11,
    chapterTitle: CLASS11_CHAPTER_TITLES[11],
    title: 'Work Done in an Adiabatic Process (W = μR(T₁ − T₂)/(γ − 1))',
    keywords: ['adiabatic', 'poisson equation', 'insulated wall', 'internal energy'],
  },
  {
    id: 'deriv-ch11-adiabatic-slope',
    chapter: 11,
    chapterTitle: CLASS11_CHAPTER_TITLES[11],
    title: 'Adiabatic vs. Isothermal P–V Slope Ratio (Steeper by Factor γ)',
    keywords: ['p-v slope', 'steepness', 'gamma factor', 'adiabatic ratio'],
  },

  // Chapter 12: Kinetic Theory (4)
  {
    id: 'deriv-ch12-ideal-gas-pressure',
    chapter: 12,
    chapterTitle: CLASS11_CHAPTER_TITLES[12],
    title: 'Kinetic Pressure Formula (P = ⅓ρ v²rms) via 3D Cubical Vessel',
    keywords: ['kinetic pressure', 'elastic impact', 'momentum rate', 'rms speed'],
  },
  {
    id: 'deriv-ch12-kinetic-temp-rms',
    chapter: 12,
    chapterTitle: CLASS11_CHAPTER_TITLES[12],
    title: 'Micro-to-Macro Temperature Bridge (Ē = 3/2 kT) & Three RMS Speed Forms',
    keywords: ['boltzmann constant', 'kinetic temperature', 'molecular speed', 'average KE'],
  },
  {
    id: 'deriv-ch12-equipartition-specific-heats',
    chapter: 12,
    chapterTitle: CLASS11_CHAPTER_TITLES[12],
    title: 'Equipartition Degrees of Freedom, Specific Heats (γ = 1 + 2/f) & Gas Mixture',
    keywords: ['degrees of freedom', 'equipartition', 'monoatomic diatomic', 'adiabatic index'],
  },
  {
    id: 'deriv-ch12-mean-free-path',
    chapter: 12,
    chapterTitle: CLASS11_CHAPTER_TITLES[12],
    title: 'Mean Free Path (ℓ = 1 / √2 n π d²) via Collision Cylinder',
    keywords: ['collision frequency', 'exclusion cylinder', 'molecular diameter', 'relative speed'],
  },

  // Chapter 13: Oscillations (4)
  {
    id: 'deriv-ch13-velocity-accel',
    chapter: 13,
    chapterTitle: CLASS11_CHAPTER_TITLES[13],
    title: 'Reference-Circle Kinematics Proof of SHM Velocity & Acceleration',
    keywords: ['simple harmonic motion', 'phasor', 'v = ω√(A²−x²)', 'a = −ω²x'],
  },
  {
    id: 'deriv-ch13-shm-energy',
    chapter: 13,
    chapterTitle: CLASS11_CHAPTER_TITLES[13],
    title: 'SHM Energy Parabolic Well (K + U = ½kA²), x = ±A/√2 & Double Frequency (2ν)',
    keywords: ['kinetic potential energy', 'total mechanical energy', 'double frequency', 'equipartition'],
  },
  {
    id: 'deriv-ch13-vertical-spring',
    chapter: 13,
    chapterTitle: CLASS11_CHAPTER_TITLES[13],
    title: 'Vertical Spring Gravity Cancellation (F = −ky) & Series/Parallel Spring Combinations',
    keywords: ['spring block', 'effective stiffness', 'series parallel springs', 'time period'],
  },
  {
    id: 'deriv-ch13-simple-pendulum',
    chapter: 13,
    chapterTitle: CLASS11_CHAPTER_TITLES[13],
    title: 'Simple Pendulum 5-Mark Torque Proof (α = −(g/L)θ ⇒ T = 2π√(L/g))',
    keywords: ['pendulum', 'restoring torque', 'small angle', 'seconds pendulum'],
  },

  // Chapter 14: Waves (4)
  {
    id: 'deriv-ch14-laplace-sound',
    chapter: 14,
    chapterTitle: CLASS11_CHAPTER_TITLES[14],
    title: 'Laplace Adiabatic Bulk Modulus Correction (v = √(γP/ρ))',
    keywords: ['speed of sound', 'newton formula', 'laplace correction', 'adiabatic compression'],
  },
  {
    id: 'deriv-ch14-standing-wave',
    chapter: 14,
    chapterTitle: CLASS11_CHAPTER_TITLES[14],
    title: 'Standing Wave Superposition (y = [2a sin kx] cos ωt) & Node/Antinode Positions',
    keywords: ['stationary wave', 'superposition', 'nodes antinodes', 'λ/2 spacing'],
  },
  {
    id: 'deriv-ch14-organ-pipes',
    chapter: 14,
    chapterTitle: CLASS11_CHAPTER_TITLES[14],
    title: 'Normal Modes Boundary Conditions Proof (String, Open Pipe & Closed Pipe)',
    keywords: ['harmonics', 'overtones', 'open closed pipe', 'stretched string', 'resonance'],
  },
  {
    id: 'deriv-ch14-beats',
    chapter: 14,
    chapterTitle: CLASS11_CHAPTER_TITLES[14],
    title: 'Acoustic Beats Envelope Proof (Beat Frequency = |ν₁ − ν₂|)',
    keywords: ['beat frequency', 'interference in time', 'waxing waning', 'tuning fork'],
  },
];
