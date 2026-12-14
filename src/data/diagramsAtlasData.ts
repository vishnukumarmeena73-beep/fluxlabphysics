export interface DrawingStep {
  stepNumber: 1 | 2 | 3 | 4;
  shortLabel: string;
  instruction: string;
}

export interface DiagramVariant {
  variantId: string;
  buttonLabel: string;
  formula: string;
  steps: DrawingStep[];
  examinerTrap: string;
  keywords?: string[];
}

export interface DiagramPlate {
  id: string;
  classLevel: 12 | 10;
  chapterNumber: number;
  chapterLabel?: string;
  chapterTitle: string;
  chapterRoute: string;
  title: string;
  keywords: string[];
  variants: DiagramVariant[];
}

export const DIAGRAMS_ATLAS_PLATES: DiagramPlate[] = [
  {
    id: 'diag-12-equipotentials',
    classLevel: 12,
    chapterNumber: 2,
    chapterLabel: 'Ch 2',
    chapterTitle: 'Electrostatic Potential and Capacitance',
    chapterRoute: '/study/class-12/2',
    title: 'Equipotential Surfaces',
    keywords: [
      'equipotential',
      'point charge',
      'uniform field',
      'dipole',
      'two positive charges',
      'orthogonal',
      'perpendicular',
      'electric potential',
    ],
    variants: [
      {
        variantId: 'diag-eq-point-uniform',
        buttonLabel: 'Point Charge & Uniform $\\vec{E}$',
        formula: String.raw`$dV = -\vec{E}\cdot d\vec{r} = 0 \implies \vec{E} \perp \text{Equipotential Surface} \quad\big|\quad dr \propto \frac{1}{E}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Charge & Axis',
            instruction:
              'Place central point charge $+q$ on the left half and sketch a parallel horizontal boundary band for uniform $\\vec{E}$ on the right.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Field Arrows',
            instruction:
              'Draw outward radial $\\vec{E}$ arrows from $+q$ and equally spaced parallel rightward arrows with sharp arrowheads for uniform $\\vec{E}$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Increasing Gaps',
            instruction:
              'Draw dashed concentric circles around $+q$ with outward spacing visibly increasing ($r_3 - r_2 > r_2 - r_1$), and parallel vertical planes on the right.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Potentials & $90^\\circ$',
            instruction:
              'Add $V_1 > V_2 > V_3$ labels (dropping in direction of $\\vec{E}$) and small $90^\\circ$ perpendicularity squares at intersections.',
          },
        ],
        examinerTrap: String.raw`NEVER draw concentric circles around $+q$ at equal radial gaps — potential drops as $1/r$, so equal $\Delta V$ steps spread wider outward!`,
        keywords: ['point charge', 'concentric', 'uniform', 'planes', 'spacing'],
      },
      {
        variantId: 'diag-eq-dipole',
        buttonLabel: 'Electric Dipole ($+q, -q$)',
        formula: String.raw`$V = \frac{1}{4\pi\varepsilon_0}\left(\frac{q}{r_+} - \frac{q}{r_-}\right), \quad V_{\text{equatorial}} = 0$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Dipole Charges',
            instruction:
              'Mark $+q$ on the left and $-q$ symmetrically on the right along a faint horizontal dipole axis.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Curved Field Lines',
            instruction:
              'Sketch smooth symmetric electric field lines starting at $+q$ and ending on $-q$ with clear directional arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Squeezed Loops',
            instruction:
              'Draw oval dashed equipotential contours squeezed tightly in the strong inner region between charges, plus the central $V = 0$ perpendicular bisecting plane.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Signs & Normals',
            instruction:
              'Label $+V$ shells around $+q$, $V = 0$ at the midplane, $-V$ shells around $-q$, and mark orthogonal crossings.',
          },
        ],
        examinerTrap: String.raw`Equipotential loops around a dipole are NOT symmetric circles centered on $\pm q$ — their centres shift toward the outer low-field sides!`,
        keywords: ['dipole', 'zero potential plane', 'squeezed'],
      },
      {
        variantId: 'diag-eq-two-positive',
        buttonLabel: 'Two Equal $+q$ Charges',
        formula: String.raw`$\vec{E}_{\text{midpoint}} = \vec{0}, \quad V_{\text{midpoint}} = \frac{2kq}{r} \neq 0$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Identical $+q$ Pair',
            instruction:
              'Mark two identical positive charges $+q$ and $+q$ horizontally at equal separation and indicate midpoint $N$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Repelled Field Lines',
            instruction:
              'Draw radially outgoing field lines from both charges bending away from the central vertical plane with outward arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Bulged Contours',
            instruction:
              'Draw dashed equipotential shells squeezed outward and bulging toward each other, merging at the peanut-shaped outer contour.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Null Point $N$',
            instruction:
              'Label the neutral midpoint $N$ ($\\vec{E} = \\vec{0}$) and note inner spacing widens between the two like charges.',
          },
        ],
        examinerTrap: String.raw`Students confuse the two like charges plot with the dipole plot: for $+q, +q$, surfaces are **farther apart** between the charges where $\vec{E} \to 0$!`,
        keywords: ['like charges', 'repulsion', 'null point'],
      },
    ],
  },
  {
    id: 'diag-12-wheatstone',
    classLevel: 12,
    chapterNumber: 3,
    chapterLabel: 'Ch 3',
    chapterTitle: 'Current Electricity',
    chapterRoute: '/study/class-12/3',
    title: 'Balanced Wheatstone Bridge',
    keywords: [
      'wheatstone',
      'bridge',
      'galvanometer',
      'null deflection',
      'kirchhoff',
      'balanced',
      'current electricity',
    ],
    variants: [
      {
        variantId: 'diag-wheatstone-balanced',
        buttonLabel: 'Balanced Bridge ($I_g = 0$)',
        formula: String.raw`$\text{Balance Condition } (I_g = 0,\ V_B = V_D): \quad \frac{R_1}{R_2} = \frac{R_3}{R_4}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Diamond Bridge',
            instruction:
              'Sketch the symmetric diamond loop $A\\text{–}B\\text{–}C\\text{–}D$ with clean zig-zag resistors $R_1, R_2, R_3, R_4$ along the four arms.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. $G$ & Battery $\\varepsilon$',
            instruction:
              'Connect central galvanometer $G$ across vertical bridge arm $B\\text{–}D$ and external DC cell $\\varepsilon$ + key $K_1$ across $A\\text{–}C$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Branch Currents',
            instruction:
              'Mark current arrowheads $I$ splitting at junction $A$ into $I_1$ (upper $AB$) and $I_2$ (lower $AD$), continuing unchanged to $C$ when $I_g = 0$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Nodes & Ratio',
            instruction:
              'Label junctions $A, B, C, D$, note equal potential $V_B = V_D$ ($I_g = 0$), and write balance relation $\\frac{R_1}{R_2} = \\frac{R_3}{R_4}$.',
          },
        ],
        examinerTrap: String.raw`Do NOT draw $I_g$ pointing strongly through the galvanometer while claiming balance — clearly mark $I_g = 0$ ($V_B = V_D$) at null deflection!`,
        keywords: ['resistor', 'loop rule', 'null', 'current arrows'],
      },
    ],
  },
  {
    id: 'diag-12-galvanometer',
    classLevel: 12,
    chapterNumber: 4,
    chapterLabel: 'Ch 4',
    chapterTitle: 'Moving Charges and Magnetism',
    chapterRoute: '/study/class-12/4',
    title: 'Moving-Coil Galvanometer',
    keywords: [
      'galvanometer',
      'moving coil',
      'radial magnetic field',
      'soft iron core',
      'concave poles',
      'torque',
      'hairspring',
    ],
    variants: [
      {
        variantId: 'diag-galv-front',
        buttonLabel: 'Front 3D-Style Schematic',
        formula: String.raw`$\tau_{\text{def}} = NIAB\sin 90^\circ = k\phi \implies I = \left(\frac{k}{NAB}\right)\phi$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Concave Poles & Core',
            instruction:
              'Draw curved concave $N$ and $S$ magnetic pole pieces facing a concentric cylindrical soft-iron core along the central vertical axis.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Coil & Hairspring',
            instruction:
              'Wrap rectangular multi-turn coil $PQRS$ around the core, mounted on pivot bearings with a phosphor-bronze spiral hairspring $S_p$ at the base.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Field & Scale Pointer',
            instruction:
              'Add horizontal magnetic field arrows $N \\to S$ across the pole gap, a uniform circular scale at the top, and pointer needle attached to the spindle.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Terminals & Torque',
            instruction:
              'Label $N, S$, coil $PQRS$, soft-iron core, spring $S_p$, terminals $T_1, T_2$, current arrows, and torque balance $\\tau = NIAB = k\\phi$.',
          },
        ],
        examinerTrap: String.raw`Never draw flat parallel magnet faces for a moving-coil galvanometer — concave pole shoes + soft-iron core are essential to generate a radial magnetic field!`,
        keywords: ['3d', 'scale', 'pointer', 'spring', 'coil'],
      },
      {
        variantId: 'diag-galv-radial',
        buttonLabel: 'Top Cross-Section (Radial $\\vec{B}$)',
        formula: String.raw`$\text{Radial }\vec{B} \implies \text{Plane of Coil} \parallel \vec{B}\ (\theta = 90^\circ \text{ always}) \implies \phi \propto I$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Arc Poles & Core',
            instruction:
              'Draw two thick concentric circular arc pole shoes ($N$ left, $S$ right) surrounding a shaded circular soft-iron core at the centre.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Radial Field Lines',
            instruction:
              'Draw straight dashed/solid field lines pointing radially along radii from $N$ toward core centre and continuing radially outward to $S$ (with arrowheads).',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Rotated Coil Positions',
            instruction:
              'Overlay two coil orientation lines across the core diameter showing that at EVERY angular deflection $\\phi$, the coil plane stays parallel to local radial $\\vec{B}$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Cross-Section Key',
            instruction:
              'Mark cross ($\\otimes$) and dot ($\\odot$) currents on coil ends, pointer deflection $\\phi$, and write $\\sin 90^\\circ = 1$ (linear scale proof).',
          },
        ],
        examinerTrap: String.raw`Make sure every radial field arrow points **straight toward the circle centre** from $N$ and outward from the centre toward $S$, not curved off-centre!`,
        keywords: ['top view', 'radial', 'linear scale', 'angle 90'],
      },
    ],
  },
  {
    id: 'diag-12-ac-generator',
    classLevel: 12,
    chapterNumber: 7,
    chapterLabel: 'Ch 6 & 7',
    chapterTitle: 'Electromagnetic Induction & Alternating Current',
    chapterRoute: '/study/class-12/7',
    title: 'AC Generator',
    keywords: [
      'ac generator',
      'slip rings',
      'brushes',
      'armature',
      'induced emf',
      'sine wave',
      'faraday',
    ],
    variants: [
      {
        variantId: 'diag-ac-gen-main',
        buttonLabel: 'Rotating Coil & Slip Rings',
        formula: String.raw`$e = NAB\omega \sin\omega t = e_0 \sin\omega t \quad \big(\text{Full cycle } 0 \to T\big)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Poles & Axis',
            instruction:
              'Sketch $N$ and $S$ magnetic pole faces on left & right with a vertical/tilted central dashed axis of rotation.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Rotating Armature',
            instruction:
              'Draw tilted rectangular coil $ABCD$ inside the magnetic field and mark a curved angular velocity arrow $\\omega$ around the spindle.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Slip Rings & Load',
            instruction:
              'Connect coil leads individually to two **complete concentric slip rings** $R_1, R_2$ pressed by stationary carbon brushes $B_1, B_2$ wired to load $R_L$ (with current arrows).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Labels & EMF Graph',
            instruction:
              'Label $ABCD, N, S, R_1, R_2, B_1, B_2$ and draw the accompanying inset sine waveform $e = e_0\\sin\\omega t$ marking $0, T/4, T/2, 3T/4, T$.',
          },
        ],
        examinerTrap: String.raw`Top CBSE 5-mark trap: drawing ONE split ring commutator instead of TWO complete slip rings — an AC generator strictly uses two full rings!`,
        keywords: ['slip rings', 'commutator trap', 'sine curve', 'brushes'],
      },
    ],
  },
  {
    id: 'diag-12-transformer',
    classLevel: 12,
    chapterNumber: 7,
    chapterLabel: 'Ch 7',
    chapterTitle: 'Alternating Current',
    chapterRoute: '/study/class-12/7',
    title: 'Step-Up & Step-Down Transformer',
    keywords: [
      'transformer',
      'step up',
      'step down',
      'laminated core',
      'turns ratio',
      'mutual induction',
      'flux linkage',
    ],
    variants: [
      {
        variantId: 'diag-tr-step-up',
        buttonLabel: 'Step-Up ($N_s > N_p$)',
        formula: String.raw`$\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s} > 1 \implies V_s > V_p,\ I_s < I_p$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Laminated Core',
            instruction:
              'Draw the hollow rectangular soft-iron core frame with fine dashed lamination seams symbolizing insulated thin sheets (eddy-current suppression).',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Wound Coils ($N_s > N_p$)',
            instruction:
              'Wind fewer thicker primary turns $N_p$ with an AC source (~) on the left limb, and visibly MORE turns $N_s$ wired to load $R_L$ on the right limb.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Core Flux Loop',
            instruction:
              'Trace a closed dashed magnetic flux loop $\\Phi_B$ circling continuously inside the core linking primary and secondary windings, with arrowheads.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Ratios & Terminals',
            instruction:
              'Label $V_p, N_p, I_p$ (low voltage, higher current) on left, $V_s, N_s, I_s$ (high voltage, lower current) on right, and laminated soft-iron core.',
          },
        ],
        examinerTrap: String.raw`NEVER connect a DC battery to the transformer primary! Always draw the wavy AC sine source (~) symbol and draw $N_s$ visibly denser than $N_p$.`,
        keywords: ['step up', 'turns', 'eddy current', 'lamination'],
      },
      {
        variantId: 'diag-tr-step-down',
        buttonLabel: 'Step-Down ($N_s < N_p$)',
        formula: String.raw`$\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s} < 1 \implies V_s < V_p,\ I_s > I_p$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Laminated Core',
            instruction:
              'Draw the rectangular hollow laminated soft-iron core with dashed lamination boundaries.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Wound Coils ($N_s < N_p$)',
            instruction:
              'Wind many tight primary turns $N_p$ connected to the AC source (~) on the left, and visibly FEWER thicker secondary turns $N_s$ wired to $R_L$ on the right.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Core Flux Loop',
            instruction:
              'Add the closed dashed alternating magnetic flux path $\\Phi_B$ inside the soft-iron frame with arrowheads.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Step-Down Labels',
            instruction:
              'Mark high-voltage $V_p, N_p$, low-voltage $V_s, N_s$ ($V_s < V_p$), current arrows $I_s > I_p$, and lamination callout.',
          },
        ],
        examinerTrap: String.raw`Keep the soft-iron core visibly hollow (window frame) with flux arrows confined inside the iron limbs, not leaking wildly in air.`,
        keywords: ['step down', 'turns', 'high current', 'ac supply'],
      },
    ],
  },
  {
    id: 'diag-12-prism-sphere',
    classLevel: 12,
    chapterNumber: 9,
    chapterLabel: 'Ch 9',
    chapterTitle: 'Ray Optics and Optical Instruments',
    chapterRoute: '/study/class-12/9',
    title: 'Prism Refraction & Spherical Surface',
    keywords: [
      'prism',
      'angle of deviation',
      'minimum deviation',
      'spherical refracting surface',
      'snell',
      'normals',
      'ray optics',
    ],
    variants: [
      {
        variantId: 'diag-prism-refraction',
        buttonLabel: 'Glass Prism ($\\delta$ vs. $i$)',
        formula: String.raw`$A = r_1 + r_2,\quad i + e = A + \delta,\quad n = \frac{\sin\left(\frac{A+\delta_m}{2}\right)}{\sin\left(\frac{A}{2}\right)}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Prism Triangle $ABC$',
            instruction:
              'Draw an upright equilateral glass prism $ABC$ cleanly with a ruler and label top refracting angle $A$ and base $BC$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Normals & Rays',
            instruction:
              'Draw perpendicular dashed normals $N_1, N_2$ meeting inside the prism; sketch incident ray $PQ$ ($i$), refracted ray $QR$ bending toward base ($r_1, r_2$), and emergent ray $RS$ ($e$) with sharp arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Deviation Angle $\\delta$',
            instruction:
              'Extend $PQ$ straight forward (dashed) and trace $SR$ straight backward (dashed) until they intersect cleanly at the true deviation angle $\\delta$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Angles & Identities',
            instruction:
              'Label angles $i, e, r_1, r_2, \\delta, A$ cleanly clear of ray lines and write $A + \\delta = i + e$.',
          },
        ],
        examinerTrap: String.raw`Classic ray-diagram error: drawing internal ray $QR$ sloping upward instead of tilting toward the prism base, or forgetting arrowheads on all 3 ray segments!`,
        keywords: ['prism', 'deviation', 'snell', 'normals', 'emergent ray'],
      },
      {
        variantId: 'diag-spherical-surface',
        buttonLabel: 'Spherical Refracting Surface',
        formula: String.raw`$\frac{n_2}{v} - \frac{n_1}{u} = \frac{n_2 - n_1}{R} \quad (n_1 < n_2)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis & Curved Boundary',
            instruction:
              'Draw a long horizontal principal axis, sketch a convex boundary separating rarer ($n_1$) and denser ($n_2$) media, and mark pole $P$ and centre $C$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object & Normal $CMN$',
            instruction:
              'Place point object $O$ on the axis left of $P$, draw incident ray $OM$ to the curved face, and draw a **dashed** normal starting from $C$ through $M$ outward to $N$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Refracted Ray $MI$',
            instruction:
              'Bend the refracted ray **toward normal $CM$** into denser medium $n_2$ until it cuts the principal axis at real image $I$, adding arrowheads on $OM$ and $MI$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Angles $\\alpha, \\beta, \\gamma$ & Formula',
            instruction:
              'Mark small angles $\\alpha$ (at $O$), $\\beta$ (at $I$), $\\gamma$ (at $C$), $i, r$, perpendicular $MN_\\perp$ height $h$, distances $u, v, R$, and equation.',
          },
        ],
        examinerTrap: String.raw`Always align the normal through **$C$** (not vertical!) — angle of incidence $i$ lies between $OM$ and extended normal $MN$, NOT between $OM$ and the curve tangent!`,
        keywords: ['spherical surface', 'refraction', 'centre of curvature', 'alpha beta gamma'],
      },
    ],
  },
  {
    id: 'diag-12-compound-microscope',
    classLevel: 12,
    chapterNumber: 9,
    chapterLabel: 'Ch 9',
    chapterTitle: 'Ray Optics and Optical Instruments',
    chapterRoute: '/study/class-12/9',
    title: 'Compound Microscope',
    keywords: [
      'compound microscope',
      'objective',
      'eyepiece',
      'near point',
      'normal adjustment',
      'magnifying power',
      'ray diagram',
    ],
    variants: [
      {
        variantId: 'diag-micro-near',
        buttonLabel: 'Near Point (Image at $D$)',
        formula: String.raw`$M = \frac{v_o}{u_o}\left(1 + \frac{D}{f_e}\right) \approx \frac{L}{f_o}\left(1 + \frac{D}{f_e}\right)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis & Asymmetric Lenses',
            instruction:
              'Draw horizontal principal axis; sketch a **small-aperture Objective ($L_o$)** on left and a **larger-aperture Eyepiece ($L_e$)** on right, marking $F_o$ and $F_e$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Intermediate Image $A\'B\'$',
            instruction:
              'Place tiny upright object $AB$ just left of $F_o$; trace 2 rays (parallel $\\to F_o$ & undeviated via $O_o$) converging inside $F_e$ to form real inverted $A\'B\'$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Diverging Exit & Virtual $A\'\'B\'\'$',
            instruction:
              'Trace rays from $A\'$ through $L_e$ (one parallel to axis $\\to F_e\'$, one via $O_e$) diverging slightly into the eye, then extend strictly **dashed backward** to virtual $A\'\'B\'\'$ at $D$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Distances & Arrowheads',
            instruction:
              'Verify arrowheads on every incident & emergent segment, and mark $u_o, v_o, u_e$, tube length $L$, angle $\\beta$, and least distance $D = 25\\text{ cm.}$',
          },
        ],
        examinerTrap: String.raw`Top 5-mark deduction: placing $A'B'$ **outside** $F_e$ (making final rays converge instead of diverge!) OR drawing backward virtual extensions as solid lines!`,
        keywords: ['near point', 'virtual image', 'dashed lines', 'objective eyepiece'],
      },
      {
        variantId: 'diag-micro-infinity',
        buttonLabel: 'Normal Adjustment (Image at $\\infty$)',
        formula: String.raw`$M = \frac{v_o}{u_o}\cdot\frac{D}{f_e} \approx \frac{L}{f_o}\frac{D}{f_e} \quad (\text{Relaxed Eye})$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis & Lenses ($L_o < L_e$)',
            instruction:
              'Draw horizontal axis with small Objective $L_o$ on left and larger Eyepiece $L_e$ on right; mark $F_o$ and eyepiece focus $F_e$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. $A\'B\'$ Strictly at $F_e$',
            instruction:
              'Place small object $AB$ slightly beyond $F_o$ and converge two rays through $L_o$ so inverted real intermediate $A\'B\'$ lands **right on $F_e$**.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Parallel Emergent Beam',
            instruction:
              'Trace two rays from $A\'$ through $L_e$ emerging **strictly parallel to each other** into the relaxed eye (with subtle dashed backward infinity guides).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Label Parallel Rays & $L$',
            instruction:
              'Add arrowheads along all rays, label $u_o, v_o, f_e$, and note "Final Image at $\\infty$ (Relaxed Eye)" with $M = \\frac{v_o}{u_o}\\frac{D}{f_e}$.',
          },
        ],
        examinerTrap: String.raw`In Normal Adjustment, emergent rays MUST be parallel (no finite backward intersection!) — mark "To $\infty$" on dashed extensions.`,
        keywords: ['infinity', 'relaxed eye', 'parallel rays', 'microscope'],
      },
    ],
  },
  {
    id: 'diag-12-telescope',
    classLevel: 12,
    chapterNumber: 9,
    chapterLabel: 'Ch 9',
    chapterTitle: 'Ray Optics and Optical Instruments',
    chapterRoute: '/study/class-12/9',
    title: 'Astronomical Telescope',
    keywords: [
      'astronomical telescope',
      'normal adjustment',
      'near point',
      'cassegrain',
      'reflecting telescope',
      'objective',
      'eyepiece',
    ],
    variants: [
      {
        variantId: 'diag-tele-normal',
        buttonLabel: 'Normal Adjustment ($\\infty$)',
        formula: String.raw`$M = -\frac{f_o}{f_e}, \quad \text{Tube Length } L = f_o + f_e$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Large $L_o$ & Small $L_e$',
            instruction:
              'Draw horizontal axis; place a **large-aperture long-$f_o$ Objective ($L_o$)** on left and a **small-aperture short-$f_e$ Eyepiece ($L_e$)** on right.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Parallel Beam to $F_o \\equiv F_e$',
            instruction:
              'Draw parallel rays from $\\infty$ arriving at small angle $\\alpha$ above axis, focusing via $L_o$ at shared focal point $F_o \\equiv F_e$ to form real inverted $A\'B\'$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Parallel Exit at $\\beta$',
            instruction:
              'Because $A\'B\'$ lies right at $F_e$, rays leave $L_e$ **strictly parallel** at steeper visual angle $\\beta$ into the eye (dashed backward guides to $\\infty$).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Tube Length $f_o + f_e$',
            instruction:
              'Check arrowheads on every segment, bracket $f_o$ and $f_e$ showing $L = f_o + f_e$, and label $\\alpha, \\beta$ clearly.',
          },
        ],
        examinerTrap: String.raw`Do NOT mix up microscope and telescope lens sizes: Telescope has a **LARGE Objective ($L_o$) and SMALL Eyepiece ($L_e$)**!`,
        keywords: ['refracting', 'infinity', 'tube length', 'parallel rays'],
      },
      {
        variantId: 'diag-tele-near',
        buttonLabel: 'Near Point (Image at $D$)',
        formula: String.raw`$M = -\frac{f_o}{f_e}\left(1 + \frac{f_e}{D}\right), \quad L = f_o + u_e$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Lenses & Closer $L_e$',
            instruction:
              'Draw axis, large Objective $L_o$ and small Eyepiece $L_e$ pulled slightly inward so intermediate focus $F_o$ falls **inside $F_e$** ($u_e < f_e$).',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Real $A\'B\'$ Inside $F_e$',
            instruction:
              'Converge tilted parallel star rays from $L_o$ to form inverted real image $A\'B\'$ at $F_o$, cleanly to the right of $F_e$ (between $F_e$ and $O_e$).',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Divergent Exit & $A\'\'B\'\'$',
            instruction:
              'Pass two rays from $B\'$ through $L_e$ diverging slightly into the eye, and trace **dashed backward extensions** back to inverted virtual image $A\'\'B\'\'$ at $D$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Label $f_o, u_e, D$',
            instruction:
              'Check ray arrowheads throughout and clearly mark tube length $L = f_o + u_e$, least distance $D$, $\\alpha$, and $\\beta$.',
          },
        ],
        examinerTrap: String.raw`In the $D$-adjustment variant, $F_e$ sits to the **LEFT** of $A'B'$ ($u_e < f_e$) — if placed on $A'B'$, backward rays stay parallel and never form $A''B''$!`,
        keywords: ['near point', 'distinct vision', 'virtual image', 'dashed'],
      },
      {
        variantId: 'diag-tele-cassegrain',
        buttonLabel: 'Cassegrain Reflecting',
        formula: 'Key Advantages: Zero Chromatic Aberration & Reduced Spherical Aberration',
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Concave Primary + Hole',
            instruction:
              'Draw the large curved concave paraboloidal primary mirror on the right with a clear central axial aperture gap.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Convex Secondary & Eyepiece',
            instruction:
              'Place the small convex secondary mirror facing the primary along the axis on the left, and the eyepiece tube $E$ behind the central hole.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Double Reflection Rays',
            instruction:
              'Draw top & bottom horizontal incoming parallel rays hitting the primary mirror, reflecting inward onto the convex secondary mirror, then funneling straight back through the central aperture into $E$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Focus & Aberration Cue',
            instruction:
              'Verify directional arrowheads on ALL 3 segments of every ray, mark final focus $F$, and note zero chromatic aberration.',
          },
        ],
        examinerTrap: String.raw`Ensure the secondary mirror is **convex** (bulging toward incoming primary rays) and label ALL arrows through the central hole to Eyepiece $E$!`,
        keywords: ['cassegrain', 'reflecting', 'parabolic', 'chromatic aberration'],
      },
    ],
  },
  {
    id: 'diag-12-rectifiers',
    classLevel: 12,
    chapterNumber: 14,
    chapterLabel: 'Ch 14',
    chapterTitle: 'Semiconductor Electronics',
    chapterRoute: '/study/class-12/14',
    title: 'p–n Junction Rectifiers',
    keywords: [
      'rectifier',
      'full wave',
      'half wave',
      'centre tap',
      'diode',
      'pulsating dc',
      'waveform',
      'semiconductor',
    ],
    variants: [
      {
        variantId: 'diag-rect-full-pos',
        buttonLabel: 'Full-Wave (+ve Half)',
        formula: String.raw`$f_{\text{out}} = 2 f_{\text{in}}, \quad \text{Both Halves Send } I \text{ in Same Direction } (X \to Y)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Centre-Tap Transformer',
            instruction:
              'Sketch step-down transformer primary coil with AC input, double vertical core lines, and secondary coil $AB$ with centre-tap terminal $T$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Twin Diodes & Load $R_L$',
            instruction:
              'Attach diode $D_1$ to top end $A$ and diode $D_2$ to bottom end $B$, joining their cathodes cleanly at $X$ and wiring $R_L$ from $X$ to $T$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Active Path ($D_1$ ON)',
            instruction:
              'For +ve half ($A$ $+$, $B$ $-$), highlight forward-biased $D_1$ conducting along $A \\to D_1 \\to X \\to R_L \\to Y \\to T$ with arrows while $D_2$ stays reverse-biased OFF.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Synched Waveforms',
            instruction:
              'Label $D_1, D_2, T, R_L$, polarity $+/-$, and plot synchronized input AC alongside the aligned pulsating full-wave DC output pulses.',
          },
        ],
        examinerTrap: String.raw`Forgetting the **centre-tap connection** from $T$ to load $R_L$ or connecting one diode reversed turns a full-wave rectifier into a short circuit!`,
        keywords: ['full wave', 'positive half', 'centre tap', 'd1 d2'],
      },
      {
        variantId: 'diag-rect-full-neg',
        buttonLabel: 'Full-Wave ($-$ve Half)',
        formula: String.raw`$A\ (-),\ B\ (+): D_1 \text{ OFF},\ D_2 \text{ ON} \implies I \text{ Still Flows } X \to Y \text{ Through } R_L$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Centre-Tap Transformer',
            instruction:
              'Draw the transformer primary (~), laminated core lines, and centre-tapped secondary $AB$ with middle tap $T$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Diode Polarity Check',
            instruction:
              'Ensure both $D_1$ (at $A$) and $D_2$ (at $B$) point cleanly into common node $X$, with $R_L$ connected across $X$ and centre tap $T$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Lower Path ($D_2$ ON)',
            instruction:
              'During $-$ve half ($A$ $-$, $B$ $+$), shade $D_1$ reverse-biased OFF and trace active current $B \\to D_2 \\to X \\to R_L \\to Y \\to T$ — STILL $X \\to Y$ in $R_L$!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Second Half Pulse',
            instruction:
              'Annotate $D_2$ ON / $D_1$ OFF and highlight how the negative input half produces an upright **positive second output pulse**.',
          },
        ],
        examinerTrap: String.raw`Board viva/diagram check: prove why both halves give +ve output by drawing identical rightward/downward arrow sense through $R_L$ ($X \to Y$)!`,
        keywords: ['negative half', 'd2 conducting', 'unidirectional'],
      },
      {
        variantId: 'diag-rect-half-wave',
        buttonLabel: 'Half-Wave Rectifier',
        formula: String.raw`$f_{\text{out}} = f_{\text{in}} \quad \big(I = 0 \text{ during } -\text{ve half-cycles}\big)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Standard Transformer',
            instruction:
              'Draw primary winding (~), vertical iron core lines, and a simple two-terminal secondary coil $AB$ (NO centre tap needed).',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Single Diode & Load',
            instruction:
              'Connect one diode $D$ in series on upper wire $A \\to X$ followed vertically by load resistor $R_L$ returning cleanly to bottom wire $B$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Conducting Loop (+ve Half)',
            instruction:
              'Mark forward current arrowheads along $A \\to D \\to X \\to R_L \\to Y \\to B$ during +ve half-cycle (reverse-biased blocks $-$ve half completely).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Gapped Output Waveform',
            instruction:
              'Label $D, R_L$, and plot synchronized AC input above half-wave DC output clearly leaving zero-current flat gaps during every $-$ve half.',
          },
        ],
        examinerTrap: String.raw`Do NOT draw a centre tap on a half-wave rectifier, and keep output waveform pulses strictly half the duty cycle ($f_{\text{out}} = f_{\text{in}}$)!`,
        keywords: ['half wave', 'single diode', 'waveform', 'gaps'],
      },
    ],
  },

  /* ==========================================================================
     PHASE 2B: CLASS X (CODE 086 — PHYSICS) 7 MUST-DRAW CARDS (27 VARIANTS)
     ========================================================================== */
  {
    id: 'diag-10-concave-mirror',
    classLevel: 10,
    chapterNumber: 1,
    chapterLabel: 'NCERT Ch 9',
    chapterTitle: 'Light – Reflection and Refraction',
    chapterRoute: '/study/class-10/1',
    title: 'Concave Mirror Ray Diagrams',
    keywords: [
      'concave mirror',
      'at infinity',
      'beyond c',
      'at c',
      'between c and f',
      'at f',
      'between p and f',
      'shaving mirror',
      'dentist mirror',
      'virtual erect magnified',
    ],
    variants: [
      {
        variantId: 'diag-x-cm-inf',
        buttonLabel: '1. At $\\infty$',
        formula: String.raw`$\frac{1}{v} + \frac{1}{u} = \frac{1}{f},\quad m = -\frac{v}{u}\quad \big|\quad \text{At } \infty \implies \text{Real, Inverted, Point-Sized at } F$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Mirror & $P, F, C$',
            instruction:
              'Draw the horizontal principal axis, a concave mirror curved cleanly with convex back hatching, and mark $P, F, C$ equally spaced ($PF = FC$).',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Parallel Rays from $\\infty$',
            instruction:
              'Draw two incoming rays parallel to the principal axis (upper and lower halves of aperture) striking the mirror with forward arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Convergence at Focus $F$',
            instruction:
              'Trace both reflected rays cleanly through the principal focus $F$ with outward return arrowheads.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Focus Point & Nature Tag',
            instruction:
              'Mark the point-sized image spot at $F$ and write: Real, inverted, highly diminished (solar concentrator / torch reflector reversibility).',
          },
        ],
        examinerTrap: String.raw`Do NOT draw hatching on the reflecting inner face — hatch ONLY the outer convex side and maintain equal $PF = FC$ spacing!`,
        keywords: ['infinity', 'solar furnace', 'point image'],
      },
      {
        variantId: 'diag-x-cm-beyond-c',
        buttonLabel: '2. Beyond $C$',
        formula: String.raw`$\frac{1}{v} + \frac{1}{u} = \frac{1}{f},\quad m = -\frac{v}{u}$  |  Between $C$ & $F$: Real, Inverted, Diminished`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Mirror & $P, F, C$',
            instruction:
              'Draw the principal axis, hatched concave mirror, and mark equally spaced $P, F, C$ along the axis.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Beyond $C$',
            instruction:
              'Stand upright object arrow $AB$ beyond $C$; draw an incident ray parallel to axis and another ray directed straight through focus $F$ (or $C$).',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Reflected Intersecting Rays',
            instruction:
              'Reflect the parallel ray through $F$ and the focus ray back parallel to the axis with explicit arrowheads, intersecting between $C$ and $F$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Inverted $A\'B\'$ & Nature Tag',
            instruction:
              'Draw diminished inverted image $A\'B\'$ cleanly between $C$ and $F$ and note: Real, inverted, diminished ($|m| < 1$).',
          },
        ],
        examinerTrap: String.raw`Ensure the tip intersection $B'$ sits strictly between $F$ and $C$ (NOT right on $F$ or $C$)!`,
        keywords: ['beyond c', 'diminished', 'real inverted'],
      },
      {
        variantId: 'diag-x-cm-at-c',
        buttonLabel: '3. At $C$',
        formula: String.raw`$\frac{1}{v} + \frac{1}{u} = \frac{1}{f},\quad m = -1\quad \big|\quad \text{At } C:\ \text{Real, Inverted, Same Size}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Mirror & $P, F, C$',
            instruction:
              'Draw the principal axis, hatched concave mirror, and mark $P, F, C$ with $PF = FC$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Directly at $C$',
            instruction:
              'Draw object arrow $AB$ rising vertically right at $C$, with a top parallel incident ray and a focal incident ray passing through $F$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Symmetric Reflection Back to $C$',
            instruction:
              'Reflect the parallel ray through $F$ and the focal ray horizontally back parallel to the axis (with arrowheads) so they cross vertically beneath $C$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Same-Size $A\'B\'$ at $C$',
            instruction:
              'Draw inverted image $A\'B\'$ directly at $C$ matching the exact height of $AB$ ($m = -1$, Real, inverted, same size).',
          },
        ],
        examinerTrap: String.raw`Most common pencil slip: drawing $A'B'$ visibly taller or shorter than $AB$ when object is at $C$ — keep $|A'B'| = |AB|$!`,
        keywords: ['at c', 'same size', 'm = -1'],
      },
      {
        variantId: 'diag-x-cm-cf',
        buttonLabel: '4. Between $C$ & $F$',
        formula: String.raw`$\frac{1}{v} + \frac{1}{u} = \frac{1}{f},\quad |m| > 1\quad \big|\quad \text{Beyond } C:\ \text{Real, Inverted, Enlarged}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Mirror & $P, F, C$',
            instruction:
              'Draw the horizontal axis, hatched concave mirror, and mark $P, F, C$ at equal intervals.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Between $C$ & $F$',
            instruction:
              'Draw object $AB$ between $C$ and $F$, tracing a parallel incident ray and a focal ray passing through $F$ to the mirror.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Enlarged Crossing Beyond $C$',
            instruction:
              'Reflect the parallel ray through $F$ and the $F$-ray back parallel (with arrowheads) until they meet well to the left of $C$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Magnified $A\'B\'$ Beyond $C$',
            instruction:
              'Draw tall inverted image $A\'B\'$ beyond $C$ and tag: Real, inverted, enlarged ($|m| > 1$).',
          },
        ],
        examinerTrap: String.raw`Give yourself plenty of left margin along the axis so enlarged $A'B'$ fits cleanly beyond $C$ without running off the edge!`,
        keywords: ['between c and f', 'enlarged', 'projector'],
      },
      {
        variantId: 'diag-x-cm-at-f',
        buttonLabel: '5. At $F$',
        formula: String.raw`$\frac{1}{v} + \frac{1}{u} = \frac{1}{f}\quad \big|\quad u = -f \implies \text{Reflected Rays Parallel (Image at } \infty)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Mirror & $P, F, C$',
            instruction:
              'Draw axis, hatched concave mirror, and equally spaced points $P, F, C$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Strictly at $F$',
            instruction:
              'Place upright object $AB$ at $F$; trace an upper parallel incident ray and a second ray aimed along the line from centre of curvature $C$ through $B$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Strictly Parallel Reflected Rays',
            instruction:
              'Reflect the parallel ray through $F$ and bounce the normal $C$-ray straight back through $C$ — verify both reflected rays leave strictly parallel with arrowheads!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Infinity & Headlight Tag',
            instruction:
              'Label "Parallel rays meet at $\\infty$ (Real, inverted, highly enlarged)" — principle behind car headlights & torches.',
          },
        ],
        examinerTrap: String.raw`Do NOT let the two reflected rays converge or cross on the paper — keep them strictly parallel and mark "To $\infty$"!`,
        keywords: ['at focus', 'parallel beam', 'headlight', 'torch'],
      },
      {
        variantId: 'diag-x-cm-pf',
        buttonLabel: '6. Between $P$ & $F$',
        formula: String.raw`$\frac{1}{v} + \frac{1}{u} = \frac{1}{f},\quad m > +1\quad \big|\quad \text{Behind Mirror:\ Virtual, Erect, Magnified}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Mirror & $P, F, C$',
            instruction:
              'Draw the principal axis extending well behind the hatched concave mirror, marking $P, F, C$ on the reflecting side.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Inside $F$ ($PF$)',
            instruction:
              'Place small upright object $AB$ between $P$ and $F$; draw one ray to pole $P$ (at angle $i$) and a second normal ray directed along $CB$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Divergent Rays + Dashed Extensions',
            instruction:
              'Draw diverging solid reflected rays (at $r = i$ from $P$ and retraced through $C$) with arrowheads, then extend **strictly dashed** lines behind mirror.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Virtual Erect Magnified $A\'B\'$',
            instruction:
              'Draw magnified upright virtual image $A\'B\'$ behind the mirror (dashed/shaded) and label: Shaving / Dentist Mirror.',
          },
        ],
        examinerTrap: String.raw`Top Class X deduction: drawing rays behind the mirror as solid lines or showing arrowheads behind the mirror — only virtual **dashed** lines extend behind!`,
        keywords: ['between p and f', 'virtual erect', 'dentist mirror', 'shaving mirror'],
      },
    ],
  },

  {
    id: 'diag-10-convex-lens',
    classLevel: 10,
    chapterNumber: 1,
    chapterLabel: 'NCERT Ch 9',
    chapterTitle: 'Light – Reflection and Refraction',
    chapterRoute: '/study/class-10/1',
    title: 'Convex Lens Ray Diagrams',
    keywords: [
      'convex lens',
      'converging lens',
      'at 2f1',
      'between f1 and 2f1',
      'between f1 and o',
      'magnifying glass',
      'power',
      'f1 2f1 f2 2f2',
    ],
    variants: [
      {
        variantId: 'diag-x-cl-inf',
        buttonLabel: '1. At $\\infty$',
        formula: String.raw`$\frac{1}{v} - \frac{1}{u} = \frac{1}{f},\quad m = +\frac{v}{u},\quad P = \frac{1}{f\text{ (m)}}\quad \big|\quad \text{At } F_2:\ \text{Real, Inverted, Point-Sized}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Lens & $O, F_1, 2F_1, F_2, 2F_2$',
            instruction:
              'Draw horizontal principal axis, slim biconvex lens centered at $O$, and symmetric foci $2F_1, F_1$ left and $F_2, 2F_2$ right ($OF_1 = F_1 2F_1 = OF_2$).',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Parallel Rays from $\\infty$',
            instruction:
              'Draw two incoming rays parallel to the principal axis above and below $O$, reaching the lens midline with incident arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Convergence at $F_2$',
            instruction:
              'Refract both rays straight through principal focus $F_2$ on the right side with sharp exit arrowheads.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Focus Dot & Nature Tag',
            instruction:
              'Highlight point focus at $F_2$ and tag: Real, inverted, point-sized at $F_2$ ($P = +1/f$).',
          },
        ],
        examinerTrap: String.raw`Do NOT draw refraction starting at empty air outside the lens — bend rays cleanly at the vertical central plane through optical centre $O$!`,
        keywords: ['infinity', 'focus f2', 'converging'],
      },
      {
        variantId: 'diag-x-cl-beyond-2f',
        buttonLabel: '2. Beyond $2F_1$',
        formula: String.raw`$\frac{1}{v} - \frac{1}{u} = \frac{1}{f},\quad m = +\frac{v}{u}$  |  Between $F_2$ & $2F_2$: Real, Inverted, Diminished`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Lens & $2F_1, F_1, O, F_2, 2F_2$',
            instruction:
              'Draw axis, convex lens at $O$, and equal markers $2F_1, F_1$ left and $F_2, 2F_2$ right.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Left of $2F_1$',
            instruction:
              'Draw object $AB$ beyond $2F_1$; trace parallel ray to lens top and undeviated ray straight through optical centre $O$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Refracted Crossing in $F_2\\text{–}2F_2$',
            instruction:
              'Refract parallel ray cleanly through focus $F_2$ (with arrowheads) to intersect the $O$-ray strictly between $F_2$ and $2F_2$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Diminished Inverted $A\'B\'$',
            instruction:
              'Drop diminished inverted arrow $A\'B\'$ between $F_2$ and $2F_2$; tag: Camera lens case (Real, inverted, diminished).',
          },
        ],
        examinerTrap: String.raw`Verify image $A'B'$ sits visibly BETWEEN $F_2$ and $2F_2$ and looks noticeably shorter than object $AB$!`,
        keywords: ['beyond 2f1', 'camera lens', 'diminished'],
      },
      {
        variantId: 'diag-x-cl-at-2f',
        buttonLabel: '3. At $2F_1$',
        formula: String.raw`$\frac{1}{v} - \frac{1}{u} = \frac{1}{f},\quad m = -1\quad \big|\quad \text{At } 2F_2:\ \text{Real, Inverted, Same Size}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Lens & $2F_1, F_1, O, F_2, 2F_2$',
            instruction:
              'Draw horizontal axis, biconvex lens at $O$, and equal focal intervals $2F_1, F_1, O, F_2, 2F_2$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Precisely at $2F_1$',
            instruction:
              'Draw object $AB$ upright at $2F_1$, tracing a horizontal parallel incident ray and a straight ray aimed through $O$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Refracted Crossing at $2F_2$',
            instruction:
              'Bend parallel ray cleanly through $F_2$ so it intersects the $O$-ray vertically right beneath $2F_2$ (with sharp arrowheads).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Equal-Size $A\'B\'$ at $2F_2$',
            instruction:
              'Draw inverted image $A\'B\'$ at $2F_2$ matching $|AB|$ ($m = -1$, Real, inverted, same size).',
          },
        ],
        examinerTrap: String.raw`Ensure $OF_1 = F_1 2F_1 = OF_2 = F_2 2F_2$ strictly on your sketch so the two rays naturally intersect right at $2F_2$!`,
        keywords: ['at 2f1', 'at 2f2', 'same size', 'm = -1'],
      },
      {
        variantId: 'diag-x-cl-f1-2f1',
        buttonLabel: '4. Between $F_1$ & $2F_1$',
        formula: String.raw`$\frac{1}{v} - \frac{1}{u} = \frac{1}{f},\quad |m| > 1\quad \big|\quad \text{Beyond } 2F_2:\ \text{Real, Inverted, Enlarged}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Lens & Symmetric Marks',
            instruction:
              'Draw principal axis, biconvex lens, and symmetric markers $2F_1, F_1, O, F_2, 2F_2$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ in $F_1\\text{–}2F_1$',
            instruction:
              'Draw upright object $AB$ between $F_1$ and $2F_1$; sketch horizontal parallel ray and undeviated ray through $O$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Meeting Well Beyond $2F_2$',
            instruction:
              'Refract horizontal ray via $F_2$ (with arrowheads) to meet the extended $O$-ray strictly beyond $2F_2$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Magnified $A\'B\'$ Beyond $2F_2$',
            instruction:
              'Draw enlarged inverted image $A\'B\'$ beyond $2F_2$ and note: Slide Projector case (Real, inverted, enlarged).',
          },
        ],
        examinerTrap: String.raw`Leave extra right-side canvas room so magnified $A'B'$ lands cleanly beyond $2F_2$ without crowding the frame edge!`,
        keywords: ['between f1 and 2f1', 'projector', 'magnified'],
      },
      {
        variantId: 'diag-x-cl-at-f1',
        buttonLabel: '5. At $F_1$',
        formula: String.raw`$\frac{1}{v} - \frac{1}{u} = \frac{1}{f}\quad \big|\quad u = -f \implies \text{Parallel Emergent Beam (Image at } \infty)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Lens & $F_1, O, F_2$',
            instruction:
              'Draw principal axis, biconvex lens, and focal points $F_1, O, F_2$ spaced equally.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Exactly on $F_1$',
            instruction:
              'Place upright object $AB$ at $F_1$; trace parallel ray to lens and straight ray passing through optical centre $O$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Parallel Exit Toward $\\infty$',
            instruction:
              'Refract parallel ray straight through $F_2$ — verify BOTH emerging rays exit strictly parallel (same slope) with arrowheads!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Spotlight Beam Tag',
            instruction:
              'Annotate "Parallel beam forms real, inverted, infinitely large image at $\\infty$ — Spotlight / Searchlight".',
          },
        ],
        examinerTrap: String.raw`Check slopes visually: the emergent ray through $F_2$ MUST look strictly parallel to the undeviated $O$-ray!`,
        keywords: ['at f1', 'parallel rays', 'spotlight'],
      },
      {
        variantId: 'diag-x-cl-f1-o',
        buttonLabel: '6. Between $F_1$ & $O$',
        formula: String.raw`$\frac{1}{v} - \frac{1}{u} = \frac{1}{f},\; m > +1$  |  Same Side: Virtual, Erect, Magnified (Magnifier)`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Lens & $2F_1, F_1, O, F_2$',
            instruction:
              'Draw axis with extended left room, convex lens at $O$, and equal markers $2F_1, F_1$ and $F_2$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ Inside Focus ($F_1\\text{–}O$)',
            instruction:
              'Place small upright object $AB$ between $F_1$ and $O$; trace top horizontal parallel ray and undeviated $O$-ray.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Diverging Rays + Dashed Back Trace',
            instruction:
              'Refract parallel ray via $F_2$ diverging from the $O$-ray (with arrowheads), then extend **strictly dashed backward** to left-side crossing.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Virtual Erect Magnified $A\'B\'$',
            instruction:
              'Draw tall upright virtual image $A\'B\'$ on the same side behind $AB$ — tag: Simple Magnifier / Reading Glass.',
          },
        ],
        examinerTrap: String.raw`Remember backward tracing starts from the refracted rays on the right and extends **dashed** leftward — NEVER put arrowheads on dashed virtual lines!`,
        keywords: ['magnifying glass', 'virtual erect', 'between f1 and o'],
      },
    ],
  },

  {
    id: 'diag-10-diverging-slab',
    classLevel: 10,
    chapterNumber: 1,
    chapterLabel: 'NCERT Ch 9',
    chapterTitle: 'Light – Reflection and Refraction',
    chapterRoute: '/study/class-10/1',
    title: 'Diverging Optics & Glass Slab',
    keywords: [
      'convex mirror',
      'rear view mirror',
      'concave lens',
      'diverging lens',
      'rectangular glass slab',
      'lateral displacement',
      'snell',
    ],
    variants: [
      {
        variantId: 'diag-x-convex-mirror',
        buttonLabel: 'Convex Mirror (Rear-View)',
        formula: String.raw`$\frac{1}{v} + \frac{1}{u} = \frac{1}{f},\; 0 < m < +1$  |  Virtual, Erect, Diminished Between $P$ & $F$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Convex Mirror & Virtual $F, C$',
            instruction:
              'Draw axis, convex mirror bulging LEFT with inner concave side hatched, marking pole $P$ and equal virtual focus $F$ & centre $C$ behind mirror.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ & Incident Rays',
            instruction:
              'Place upright object $AB$ in front on left; draw parallel incident ray and second ray aimed straight toward virtual centre $C$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Divergent Rays & Dashed $F, C$ Guides',
            instruction:
              'Reflect parallel ray outward away from axis (as if coming from dashed $F$) and retrace the $C$-ray back along itself — **dashed** lines behind mirror!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Erect Diminished $A\'B\'$ in $PF$',
            instruction:
              'Mark virtual, erect, diminished image $A\'B\'$ between $P$ and $F$ and tag: Vehicle Rear-View Mirror (wider field of view).',
          },
        ],
        examinerTrap: String.raw`Never place focus $F$ or centre $C$ in front of a convex mirror — both lie on the dashed virtual side behind the reflecting bulge!`,
        keywords: ['rear view', 'convex mirror', 'wider field'],
      },
      {
        variantId: 'diag-x-concave-lens',
        buttonLabel: 'Concave Lens (Finite $u$)',
        formula: String.raw`$\frac{1}{v} - \frac{1}{u} = \frac{1}{f},\quad f < 0,\quad 0 < m < +1\quad \big|\quad \text{Virtual, Erect, Diminished in } O\text{–}F_1$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Axis, Concave Lens & $2F_1, F_1, O, F_2$',
            instruction:
              'Draw principal axis, biconcave diverging lens at $O$, and equal markers $2F_1, F_1$ left and $F_2$ right.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Object $AB$ & Incident Rays',
            instruction:
              'Stand upright object $AB$ on left; sketch horizontal parallel ray to lens and straight undeviated ray passing cleanly through optical centre $O$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Divergent Exit & Dashed From $F_1$',
            instruction:
              'Bend top parallel ray upward away from axis (as if originating from dashed extension at $F_1$) with sharp arrowhead intersecting the straight $O$-ray.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Diminished Virtual $A\'B\'$ in $O\\text{–}F_1$',
            instruction:
              'Draw tiny upright virtual image $A\'B\'$ between $O$ and $F_1$ on left side: Virtual, erect, diminished for all real $u$.',
          },
        ],
        examinerTrap: String.raw`Wait before bending toward $F_2$: a **concave** lens diverges the parallel ray **away from the axis** so its dashed line traces back to left-side $F_1$!`,
        keywords: ['concave lens', 'diverging', 'virtual diminished'],
      },
      {
        variantId: 'diag-x-glass-slab',
        buttonLabel: 'Rectangular Glass Slab',
        formula: String.raw`$\angle e = \angle i \implies \text{Emergent Ray } \parallel \text{ Incident Ray},\quad \text{Lateral Shift } d > 0$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Glass Block $PQRS$ & Normals',
            instruction:
              'Draw rectangular glass slab $PQRS$ and construct vertical dashed normal $NN\'$ at entry point $O$ on top face $PQ$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Oblique Incident & Refracted Ray',
            instruction:
              'Draw oblique incident ray $AO$ (angle $i$), then bend refracted ray $OO\'$ **toward normal** ($r < i$) down to exit face $RS$.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Normal $M M\'$ & Parallel Emergent Ray',
            instruction:
              'Draw second dashed normal at $O\'$, bend emergent ray $O\'B$ **away from normal** ($e = i$) parallel to the dashed forward line of $AO$ (with arrowheads!).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Lateral Shift $d$ & Angles $i, r, e$',
            instruction:
              'Mark perpendicular double-arrow **Lateral Displacement ($d$)** between emergent ray and dashed original path + angles $i, r, e$.',
          },
        ],
        examinerTrap: String.raw`Keep emergent ray **strictly parallel** to the dashed continuation of $AO$ ($e = i$); lateral shift $d$ is measured perpendicular between those two lines!`,
        keywords: ['glass slab', 'lateral displacement', 'refraction', 'parallel rays'],
      },
    ],
  },

  {
    id: 'diag-10-human-eye',
    classLevel: 10,
    chapterNumber: 2,
    chapterLabel: 'NCERT Ch 10',
    chapterTitle: 'The Human Eye and the Colourful World',
    chapterRoute: '/study/class-10/2',
    title: 'Human Eye Defects & Correction',
    keywords: [
      'myopia',
      'near sightedness',
      'hypermetropia',
      'far sightedness',
      'retina',
      'far point',
      'near point 25 cm',
      'concave lens',
      'convex lens',
    ],
    variants: [
      {
        variantId: 'diag-x-myopia-defect',
        buttonLabel: 'Myopia (Defect)',
        formula: String.raw`$\text{Distant Rays Focus } \textbf{In Front of Retina} \implies \text{Far Point } x_{\text{far}} < \infty$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Eyeball, Crystalline Lens & Retina',
            instruction:
              'Draw an elongated eyeball circle, crystalline convex lens at the front opening, and curved retina along the back wall.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Parallel Rays From $\\infty$',
            instruction:
              'Draw two parallel horizontal rays from a distant object approaching the eye lens with incident arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Early Crossing Before Retina',
            instruction:
              'Converge both refracted rays inside the vitreous humour so they intersect sharply **in front of the retina** (with arrowheads).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Focus Point & Cause Tag',
            instruction:
              'Label blurred retina zone & focus in front of retina (Causes: Excessive curvature of eye lens OR elongation of eyeball).',
          },
        ],
        examinerTrap: String.raw`Don't show rays converging ON the retina for the defect diagram — convergence MUST lie noticeably in front of the retina!`,
        keywords: ['myopia defect', 'nearsightedness', 'elongated eyeball'],
      },
      {
        variantId: 'diag-x-myopia-corrected',
        buttonLabel: 'Myopia (Corrected)',
        formula: String.raw`$\text{Concave Lens: }\ f = -x_{\text{far}},\quad P = \frac{1}{f} < 0\quad \big|\quad \text{Focus Restored on Retina}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Spectacle Concave Lens + Eyeball',
            instruction:
              'Place a biconcave spectacle lens directly in front of the myopic eyeball along the horizontal axis; mark myopic Far Point $O$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Parallel Rays Pre-Diverged',
            instruction:
              'Draw parallel rays from $\\infty$ hitting the concave lens and diverging slightly outward toward the eye lens (with arrowheads).',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Dashed Origin at $O$ & Retina Focus',
            instruction:
              'Extend the diverged rays backward with **dashed lines** meeting at Far Point $O$, while the eye lens focuses them sharply onto the retina!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Far Point $O$ & Power $P < 0$',
            instruction:
              'Label Concave (Diverging) Lens, Far Point $O$, Image on Retina, and $f = -x_{\\text{far}}$ ($P < 0$).',
          },
        ],
        examinerTrap: String.raw`Always draw the **dashed** backward extensions from the diverged rays to Far Point $O$ — that's the explicit NCERT proof step examiners check!`,
        keywords: ['myopia correction', 'concave lens', 'far point'],
      },
      {
        variantId: 'diag-x-hyper-defect',
        buttonLabel: 'Hypermetropia (Defect)',
        formula: String.raw`$\text{Near Point } N = 25\text{ cm Rays Focus } \textbf{Behind Retina}\quad \big|\quad \text{Receded } N' > 25\text{ cm}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Shortened Eyeball & Near Point $N$',
            instruction:
              'Draw eyeball with crystalline lens, retina wall, and mark normal near point $N$ ($25\\text{ cm}$) to the left.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Diverging Rays From $N$',
            instruction:
              'Trace two diverging rays starting from point $N$ ($25\\text{ cm}$) striking the eye lens with outward arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Extended Convergence Behind Retina',
            instruction:
              'Refract rays softly through the eye lens (solid inside eyeball) and continue **dashed outside** meeting at a point **behind the retina**.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Label Focus Behind Retina & Causes',
            instruction:
              'Mark "Image formed behind retina ($N = 25\\text{ cm}$)" — Causes: Too-long focal length OR shortened eyeball.',
          },
        ],
        examinerTrap: String.raw`Use rays diverging from near point $N$ ($25\text{ cm}$), NOT parallel rays from infinity — distant vision in hypermetropia stays clear!`,
        keywords: ['hypermetropia defect', 'farsightedness', 'near point'],
      },
      {
        variantId: 'diag-x-hyper-corrected',
        buttonLabel: 'Hypermetropia (Corrected)',
        formula: String.raw`$\text{Convex Lens: }\ P > 0\quad \big|\quad \text{Pre-Converges } N \text{ As If Coming From } N'$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Convex Lens, Eyeball & $N, N\'$',
            instruction:
              'Place a converging convex spectacle lens before the eye, marking normal near point $N$ ($25\\text{ cm}$) and receded near point $N\'$ farther left.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Rays From $N$ Pre-Converged',
            instruction:
              'Draw diverging rays from $N$ hitting the convex lens and refracting slightly inward toward the eye lens (with arrowheads).',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Dashed Origin at $N\'$ & Retina Focus',
            instruction:
              'Trace **dashed backward extensions** of the pre-converged rays meeting at $N\'$, while the eye lens focuses them accurately **onto the retina**!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Convex Lens & Power $P > 0$',
            instruction:
              'Label Convex Spectacle Lens ($P > 0$), Near Point $N$, Receded $N\'$, and sharp Retina focus.',
          },
        ],
        examinerTrap: String.raw`Remember $N'$ sits FARTHER from the eye than $N = 25\text{ cm}$ — the convex lens creates a virtual image of $N$ back at $N'$!`,
        keywords: ['hypermetropia correction', 'convex lens', 'near point receded'],
      },
    ],
  },

  {
    id: 'diag-10-prism-dispersion',
    classLevel: 10,
    chapterNumber: 2,
    chapterLabel: 'NCERT Ch 10',
    chapterTitle: 'The Human Eye and the Colourful World',
    chapterRoute: '/study/class-10/2',
    title: 'Prism Refraction, Dispersion & Recombination',
    keywords: [
      'glass prism',
      'angle of deviation',
      'dispersion',
      'vibgyor',
      'white light',
      'recombination',
      'newton double prism',
      'spectrum',
    ],
    variants: [
      {
        variantId: 'diag-x-prism',
        buttonLabel: 'Glass Prism Refraction',
        formula: String.raw`$\angle A + \angle D = \angle i + \angle e \quad \big(\text{Ray Bends Twice Toward Base } BC\big)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Prism Triangle $ABC$',
            instruction:
              'Draw an upright equilateral glass prism $ABC$ with refracting angle $\\angle A$ at apex and base $BC$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Normals & Rays ($PE \\to EF \\to FS$)',
            instruction:
              'Sketch perpendicular dashed normals $NN\', MM\'$; draw incident ray $PE$ ($\\angle i$), refracted ray $EF$ ($\\angle r$) bending toward base, and emergent ray $FS$ ($\\angle e$) with arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Angle of Deviation $\\angle D$',
            instruction:
              'Extend $PE$ straight forward (dashed) and trace $SF$ backward (dashed) until they intersect cleanly at deviation angle $\\angle D$.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Label $A, i, r, e, D$',
            instruction:
              'Mark all NCERT labels $PE, EF, FS, \\angle A, \\angle i, \\angle r, \\angle e, \\angle D$ clearly.',
          },
        ],
        examinerTrap: String.raw`Notice CBSE Class X denotes prism deviation as $\angle D$ (not just $\delta$) — label all three rays $PE, EF, FS$ with sharp arrows!`,
        keywords: ['prism', 'angle of deviation', 'pe ef fs'],
      },
      {
        variantId: 'diag-x-dispersion',
        buttonLabel: 'White Light Dispersion (VIBGYOR)',
        formula: String.raw`$\lambda_{\text{Red}} > \lambda_{\text{Violet}} \implies n_V > n_R \implies \angle D_{\text{Violet}} > \angle D_{\text{Red}}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Upright Prism & White Screen',
            instruction:
              'Draw upright equilateral prism $ABC$ on the left and a vertical white viewing screen on the right.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Narrow White Light Beam',
            instruction:
              'Draw a single narrow beam of sunlight / white light hitting face $AB$ obliquely with an incoming arrowhead.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Diverging Spectrum Fan (R Top / V Bottom)',
            instruction:
              'Split the ray inside prism and fan out emerging spectrum rays onto the screen with arrowheads: **Red on TOP** (least bent) down to **Violet at BOTTOM** (most bent)!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. VIBGYOR Order & Cause',
            instruction:
              'Label $R, O, Y, G, B, I, V$ vertically down the screen and note Violet slows most ($n_V > n_R$).',
          },
        ],
        examinerTrap: String.raw`#1 Dispersion flip blunder: NEVER put Violet on top! Light bends toward the base — **Red deviates least (TOP)** and **Violet deviates most (BOTTOM)**!`,
        keywords: ['dispersion', 'vibgyor', 'rainbow', 'spectrum'],
      },
      {
        variantId: 'diag-x-recombination',
        buttonLabel: "Newton's Recombination",
        formula: String.raw`$\delta_{\text{net}} = \delta_{P_1} - \delta_{P_2} = 0 \implies \text{Emergent White Light Restored}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Upright $P_1$ + Inverted $P_2$',
            instruction:
              'Draw first upright glass prism $P_1$ (base down) and an identical **inverted prism $P_2$** (base up) cleanly behind it.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Incoming White & Dispersed Split',
            instruction:
              'Send a narrow white beam into $P_1$, dispersing into Red (top) to Violet (bottom) rays travelling into $P_2$ with arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Re-Convergence Inside $P_2$ to White',
            instruction:
              'Bend all spectrum rays upward inside inverted $P_2$ to recombine at face $AC$ of $P_2$, emerging as a single **parallel white light beam**!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Screen & Newton Proof Tag',
            instruction:
              'Draw white spot on final screen and tag: White light = 7-colour mix (equal & opposite dispersion cancels).',
          },
        ],
        examinerTrap: String.raw`Keep the two adjacent faces of $P_1$ and inverted $P_2$ parallel — together they act optically like a parallel-sided slab!`,
        keywords: ['recombination', 'newton double prism', 'inverted prism'],
      },
    ],
  },

  {
    id: 'diag-10-magnetic-fields',
    classLevel: 10,
    chapterNumber: 4,
    chapterLabel: 'NCERT Ch 12',
    chapterTitle: 'Magnetic Effects of Electric Current',
    chapterRoute: '/study/class-10/4',
    title: 'Magnetic Field Lines Around Conductors',
    keywords: [
      'right hand thumb rule',
      'concentric circles',
      'straight conductor',
      'circular loop',
      'solenoid',
      'clock face rule',
      'uniform magnetic field',
    ],
    variants: [
      {
        variantId: 'diag-x-straight-wire',
        buttonLabel: 'Straight Wire (Concentric)',
        formula: String.raw`$B \propto \frac{I}{r}\quad \big(\text{Maxwell Right-Hand Thumb Rule: Outward Gap Increases}\big)$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Horizontal Cardboard & Vertical Wire',
            instruction:
              'Sketch a tilted perspective horizontal cardboard sheet pierced vertically at its centre by a thick copper wire connected to cell + switch.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Current Arrow $I$ (Up / Down)',
            instruction:
              'Draw bold current arrowheads flowing **upward** along the vertical wire from the DC battery & rheostat loop.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Concentric Field Circles ($\\Delta r$ Grows)',
            instruction:
              'Trace concentric circular magnetic field lines centered on the wire with **outward gap visibly increasing**, marking **anticlockwise** arrows (Right-Hand Thumb Rule).',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Rule Tag & Compass Cue',
            instruction:
              'Label $I$ (upward thumb) $\\to$ anticlockwise $B$ circles, battery polarity $+ / -$, and $B \\propto I/r$.',
          },
        ],
        examinerTrap: String.raw`Check arrow consistency carefully: if current $I$ points UP in the wire, looking from above ALL circles MUST carry **anticlockwise** arrowheads!`,
        keywords: ['straight conductor', 'concentric circles', 'right hand thumb rule'],
      },
      {
        variantId: 'diag-x-circular-loop',
        buttonLabel: 'Circular Current Loop',
        formula: String.raw`$B_{\text{centre}} \propto \frac{n I}{r}$  |  Nearly Straight & Parallel Field at Loop Centre`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Cardboard & Circular Copper Loop',
            instruction:
              'Draw horizontal cardboard pierced at two opposite points by an upright circular loop wired cleanly below to a battery.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Loop Current Direction Arrows',
            instruction:
              'Mark upward current on the left arm and downward return current on the right arm with bold arrowheads.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Concentric Arcs $\\to$ Straight Midline',
            instruction:
              'Draw tight concentric circles around both piercing holes that widen into parallel **straight line** field arrows right at the loop centre!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Additive Arrows & Factor Tag',
            instruction:
              'Verify every field loop points in the SAME direction through the centre and note $B$ increases with $n$ turns & current $I$.',
          },
        ],
        examinerTrap: String.raw`Both sides of the loop MUST push magnetic field in the **same** direction through the centre — never draw opposing arrows in the middle!`,
        keywords: ['circular coil', 'straight centre field', 'n turns'],
      },
      {
        variantId: 'diag-x-solenoid',
        buttonLabel: 'Current-Carrying Solenoid',
        formula: String.raw`$\text{Inside Solenoid: Uniform Straight Lines } (S \to N)\quad \big|\quad \text{Outside: } N \to S \text{ Loops}$`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Insulated Helical Coil & Battery',
            instruction:
              'Sketch multiple tightly wound circular turns of insulated copper wire connected in series with a DC battery and switch $K$.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Parallel Equidistant Internal Lines',
            instruction:
              'Draw parallel equidistant straight magnetic field lines along the inner core axis ($S \\to N$) signifying a uniform magnetic field.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Closed Bar-Magnet External Loops',
            instruction:
              'Complete smooth closed external magnetic field loops above and below arching from **$N$ pole to $S$ pole** with explicit arrowheads.',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Label $N$, $S$ & Clock Face Rule',
            instruction:
              'Mark $N$ (anticlockwise current face) and $S$ (clockwise face) ends cleanly + Clock Face Rule & Soft-Iron Electromagnet note.',
          },
        ],
        examinerTrap: String.raw`CRITICAL arrow check: magnetic field lines run **$N \to S$ OUTSIDE** and **$S \to N$ INSIDE** to form closed unbroken loops!`,
        keywords: ['solenoid', 'clock face rule', 'uniform field', 'electromagnet'],
      },
    ],
  },

  {
    id: 'diag-10-domestic-circuit',
    classLevel: 10,
    chapterNumber: 4,
    chapterLabel: 'NCERT Ch 12',
    chapterTitle: 'Magnetic Effects of Electric Current',
    chapterRoute: '/study/class-10/4',
    title: 'Domestic Electric Circuit',
    keywords: [
      'domestic electric circuit',
      'live wire',
      'neutral wire',
      'earth wire',
      'electricity meter',
      'distribution box',
      'main fuse',
      'parallel appliances',
      '220 v',
    ],
    variants: [
      {
        variantId: 'diag-x-domestic-parallel',
        buttonLabel: 'Standard Parallel Home Circuit',
        formula: String.raw`$V_{\text{Live}} - V_{\text{Neutral}} = 220\text{ V},\; f = 50\text{ Hz}$  |  Switches & Fuses Strictly on LIVE Wire`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Main Entry: Fuse & kWh Meter',
            instruction:
              'Draw incoming Red **Live wire ($220\\text{ V}$)** through **Electricity Board Fuse**, incoming Blue/Dark **Neutral ($0\\text{ V}$)**, and feed both into **Electricity Meter**.',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Distribution Box & Earth Bus',
            instruction:
              'Route Meter output into **Distribution Box** (Main Switch + circuit fuses) and add the Green **Earth wire** rising from a grounded Earth Plate below.',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Parallel 3-Pin Sockets & Live Switches',
            instruction:
              'Run horizontal Live, Neutral, and Earth bus lines rightward across 3 **parallel appliances / sockets** with each branch switch placed strictly on the **Live wire**!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Wire Colours, Ratings & Labels',
            instruction:
              'Label Live ($220\\text{ V}$ Red), Neutral ($0\\text{ V}$ Black/Blue), Earth (Green), $5\\text{ A}$ Lighting / $15\\text{ A}$ Power circuits.',
          },
        ],
        examinerTrap: String.raw`NEVER place fuses or individual switches on the Neutral wire — if switched off there, the appliance stays dangerously live at $220\text{ V}$!`,
        keywords: ['ncert fig 12.15', 'meter', 'distribution box', 'live neutral earth'],
      },
      {
        variantId: 'diag-x-earthing-fuse',
        buttonLabel: 'Earthing & Fuse Safety Path',
        formula: String.raw`$I_{\text{fault}} = \frac{220\text{ V}}{R_{\text{low}} \approx 0} \uparrow\uparrow$  |  Earth Diverts Fault & Blows Live Fuse`,
        steps: [
          {
            stepNumber: 1,
            shortLabel: '1. Metallic Appliance & Live Rail',
            instruction:
              'Draw an appliance (e.g. iron/toaster) inside a metallic casing fed by Red Live wire ($220\\text{ V}$) with series **Fuse ($F$)** and Blue Neutral return ($0\\text{ V}$).',
          },
          {
            stepNumber: 2,
            shortLabel: '2. Fault Contact & Green Earth Wire',
            instruction:
              'Mark an accidental frayed Live-wire fault touching the metal body, then attach a thick **Green Earth wire** directly from the metal body to Earth Plate ($0\\text{ V}$).',
          },
          {
            stepNumber: 3,
            shortLabel: '3. Surge Path to Earth Blows Fuse',
            instruction:
              'Draw heavy directional surge arrows flowing safely via **Live $\\to$ Fault $\\to$ Metal Body $\\to$ Green Earth Wire** ($R \\approx 0$), melting the **Live Fuse** instantly!',
          },
          {
            stepNumber: 4,
            shortLabel: '4. Shock Prevention Tag ($0\\text{ V}$)',
            instruction:
              'Label Body Fixed at $0\\text{ V}$ (Earth Potential), Melted Sn-Pb Fuse Alloy Wire, and Safe User Protection.',
          },
        ],
        examinerTrap: String.raw`Earthing works WITH the Live fuse: the low-resistance earth loop creates the massive current spike required to melt the fuse in milliseconds!`,
        keywords: ['earthing', 'metal body', 'short circuit', 'fuse safety'],
      },
    ],
  },
];
