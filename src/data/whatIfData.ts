export type QuantityChangeType =
  | 'increase'
  | 'decrease'
  | 'unchanged'
  | 'zero'
  | 'impossible'
  | 'special';

export interface QuantityImpact {
  label: string;
  change: QuantityChangeType;
  detail: string;
}

export interface WhatIfCase {
  caseId: string;
  buttonLabel: string;
  question: string;
  verdict: string;
  impacts: QuantityImpact[];
  boardExplanation: string;
  examinerTrap: string;
}

export interface WhatIfCard {
  id: string;
  classLevel: 12 | 10;
  chapterNumber: number;
  chapterLabel?: string;
  chapterTitle: string;
  chapterRoute: string;
  title: string;
  keywords: string[];
  cases: WhatIfCase[];
}

export const WHAT_IF_CARDS: WhatIfCard[] = [
  /* ==========================================================================
     CARD 1 — CLASS XII CH 1: ELECTRIC FIELD LINES & GAUSS'S LAW
     ========================================================================== */
  {
    id: 'wi-12-elec-gauss',
    classLevel: 12,
    chapterNumber: 1,
    chapterTitle: 'Electric Charges and Fields',
    chapterRoute: '/study/class-12/1',
    title: "Electric Field Lines & Gauss's Law",
    keywords: [
      'electric field lines intersect',
      'gauss law',
      'gaussian sphere',
      'radius doubled',
      'cube flux',
      'dipole flux',
      'enclosed charge',
    ],
    cases: [
      {
        caseId: 'wi-field-intersect',
        buttonLabel: 'Field Lines Intersect',
        question:
          'What happens if two electrostatic field lines appear to cross or intersect each other at a point $P$?',
        verdict: 'Physically Impossible — Field Lines Never Intersect',
        impacts: [
          {
            label: String.raw`Direction of $\vec{E}$`,
            change: 'impossible',
            detail: '2 tangents at 1 point',
          },
          {
            label: 'Line Crossing',
            change: 'impossible',
            detail: 'Cannot occur',
          },
          {
            label: String.raw`Net Field $\vec{E}$`,
            change: 'special',
            detail: 'Must be single-valued',
          },
        ],
        boardExplanation: String.raw`At an intersection point $P$, two tangents could be drawn along the two curves, implying **two simultaneous directions** of the resultant electric field $\vec{E}$ at the same spatial point — which is physically impossible.`,
        examinerTrap: String.raw`Do not write "because like charges repel" — CBSE 1-mark marking schemes strictly look for **"two tangents $\implies$ two directions of $\vec{E}$ at a single point"**!`,
      },
      {
        caseId: 'wi-gauss-double-r',
        buttonLabel: 'Radius Doubled (2R)',
        question: String.raw`What happens to total electric flux $\Phi$ and surface field $E$ if the radius of a Gaussian sphere enclosing $+q$ is doubled ($R \to 2R$)?`,
        verdict: 'Total Flux Stays Identical; Surface Field Drops to E / 4',
        impacts: [
          {
            label: String.raw`Enclosed $q_{\text{in}}$`,
            change: 'unchanged',
            detail: '$+q$ constant',
          },
          {
            label: String.raw`Total Flux $\Phi$`,
            change: 'unchanged',
            detail: String.raw`$q_{\text{in}} / \varepsilon_0$ constant`,
          },
          {
            label: 'Surface Field $E$',
            change: 'decrease',
            detail: String.raw`$E \to E / 4$`,
          },
        ],
        boardExplanation: String.raw`By Gauss’s law, total flux $\Phi = \frac{q_{\text{in}}}{\varepsilon_0}$ depends strictly on enclosed charge, so doubling radius leaves $\Phi$ **unchanged**. Because spherical surface area becomes $4\times$ ($4\pi(2R)^2$), surface field $E = \frac{kq}{R^2}$ falls to $\frac{E}{4}$.`,
        examinerTrap: String.raw`Do NOT scale flux with area: larger surface ($4A$) cancels weaker field ($E/4$), leaving $\Phi = E A$ strictly invariant!`,
      },
      {
        caseId: 'wi-gauss-sphere-cube',
        buttonLabel: 'Sphere → Cube',
        question: String.raw`What happens to net electric flux $\Phi$ and field distribution if a charge $+q$ enclosed inside a sphere is re-enclosed inside a cube?`,
        verdict: 'Total Flux Unchanged; Surface Field Magnitude Loses Uniformity',
        impacts: [
          {
            label: String.raw`Net Flux $\Phi$`,
            change: 'unchanged',
            detail: String.raw`$q_{\text{in}} / \varepsilon_0$ invariant`,
          },
          {
            label: String.raw`Field $|\vec{E}|$ on Face`,
            change: 'special',
            detail: 'No longer uniform',
          },
          {
            label: 'Shape Dependence',
            change: 'zero',
            detail: 'Independent of geometry',
          },
        ],
        boardExplanation: String.raw`Gauss’s theorem $\Phi = \frac{q_{\text{in}}}{\varepsilon_0}$ is independent of the size, shape, or symmetry of the closed surface. Total flux $\Phi$ remains **unchanged**, although $|\vec{E}|$ varies across the cube’s corners and face centres.`,
        examinerTrap: String.raw`Even though total flux $\Phi$ through the cube stays identical, writing $\Phi = E \cdot 6a^2$ is wrong because $\vec{E}$ is neither constant nor normal across square faces!`,
      },
      {
        caseId: 'wi-gauss-dipole',
        buttonLabel: 'Dipole Enclosed',
        question: String.raw`What happens to net electric flux $\Phi$ and surface field $\vec{E}$ when an electric dipole ($\pm q$) is enclosed inside a Gaussian surface?`,
        verdict: 'Net Flux Drops to Zero, Yet Surface Field E Remains Non-Zero',
        impacts: [
          {
            label: String.raw`Net Charge $q_{\text{in}}$`,
            change: 'zero',
            detail: '$+q + (-q) = 0$',
          },
          {
            label: String.raw`Total Flux $\Phi$`,
            change: 'zero',
            detail: String.raw`$\Phi = 0$`,
          },
          {
            label: String.raw`Local Field $\vec{E}$`,
            change: 'special',
            detail: String.raw`$\vec{E} \neq \vec{0}$ on surface`,
          },
        ],
        boardExplanation: String.raw`Net enclosed charge is $q_{\text{in}} = +q - q = 0$, so by Gauss’s law total flux $\Phi = \frac{0}{\varepsilon_0} = 0$ (flux exiting near $+q$ equals flux entering near $-q$). However, $\vec{E}$ stays **non-zero** at points on the surface.`,
        examinerTrap: String.raw`Zero total flux ($\Phi = 0$) through a closed surface NEVER guarantees $\vec{E} = \vec{0}$ everywhere on that surface!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 2 — CLASS XII CH 1 & 2: EQUIPOTENTIAL SURFACES & ELECTRIC DIPOLE
     ========================================================================== */
  {
    id: 'wi-12-equipotential-dipole',
    classLevel: 12,
    chapterNumber: 2,
    chapterLabel: 'Ch 1 & 2',
    chapterTitle: 'Electrostatic Potential and Capacitance',
    chapterRoute: '/study/class-12/2',
    title: 'Equipotential Surfaces & Electric Dipole',
    keywords: [
      'equipotential surfaces intersect',
      'work done equipotential',
      'dipole uniform field',
      'dipole non uniform field',
      'torque',
      'potential',
    ],
    cases: [
      {
        caseId: 'wi-eq-intersect',
        buttonLabel: 'Equipotentials Intersect',
        question:
          String.raw`What happens if two distinct equipotential surfaces ($V_1 \neq V_2$) appear to intersect at a point?`,
        verdict: 'Impossible — Two Potentials Cannot Coexist at One Spatial Point',
        impacts: [
          {
            label: 'Potential $V$ at Point',
            change: 'impossible',
            detail: '$V_1$ & $V_2$ simultaneously',
          },
          {
            label: String.raw`Normal $\vec{E}$`,
            change: 'impossible',
            detail: '2 directions at 1 point',
          },
        ],
        boardExplanation: String.raw`At the point of intersection, the same location would simultaneously hold **two different electric potentials** ($V_1$ and $V_2$), which is absurd for single-valued scalar potential $V(x,y,z)$. Two normals would also give two $\vec{E}$ directions.`,
        examinerTrap: String.raw`In regions where $\vec{E}$ is stronger, equipotential surfaces crowd **closer together** ($dr \propto 1/E$) — they bunch tightly without ever touching or crossing!`,
      },
      {
        caseId: 'wi-eq-move-charge',
        buttonLabel: 'Charge Moved Along Surface',
        question: String.raw`What happens to net electrostatic work when a charge $q_0$ is moved from point $A$ to point $B$ along an equipotential surface?`,
        verdict: 'Zero Work Done (W = 0) — Field Always Acts Perpendicular',
        impacts: [
          {
            label: String.raw`Potential Diff $\Delta V$`,
            change: 'zero',
            detail: '$V_B - V_A = 0$',
          },
          {
            label: 'Work Done $W$',
            change: 'zero',
            detail: '$W = 0$',
          },
          {
            label: String.raw`Angle ($\vec{E}, d\vec{l}$)`,
            change: 'special',
            detail: String.raw`Strictly $90^\circ$`,
          },
        ],
        boardExplanation: String.raw`Every point on an equipotential surface shares the same potential ($\Delta V = 0$). Hence $W_{AB} = q_0\Delta V = 0$; equivalently, electric field $\vec{E}$ is always perpendicular to surface displacement $d\vec{l}$ ($W = \int q_0 E\cos 90^\circ\,dl = 0$).`,
        examinerTrap: String.raw`Moving slowly along a curved path or around a sphere still yields $W = 0$, though jumping from one equipotential shell ($V_1$) to another ($V_2$) does require $W = q_0(V_2 - V_1)$!`,
      },
      {
        caseId: 'wi-dipole-uniform-e',
        buttonLabel: 'Dipole in Uniform E',
        question: String.raw`What happens when an electric dipole $\vec{p}$ is placed at an angle $\theta$ inside a uniform electric field $\vec{E}$?`,
        verdict: 'Zero Net Force; Pure Rotational Torque Aligns Dipole With Field',
        impacts: [
          {
            label: String.raw`Net Force $\vec{F}_{\text{net}}$`,
            change: 'zero',
            detail: String.raw`$+q\vec{E} - q\vec{E} = 0$`,
          },
          {
            label: String.raw`Torque $\tau$`,
            change: 'special',
            detail: String.raw`$pE\sin\theta$`,
          },
          {
            label: 'Linear Motion',
            change: 'zero',
            detail: 'No translation',
          },
        ],
        boardExplanation: String.raw`Equal and opposite forces act on $+q$ and $-q$, so net translational force is **zero** ($\vec{F}_{\text{net}} = 0$). Because their lines of action differ, they form a couple exerting torque $\tau = pE\sin\theta$ rotating $\vec{p}$ toward $\vec{E}$.`,
        examinerTrap: String.raw`Torque $\tau$ is **maximum** at $\theta = 90^\circ$ and zero at $\theta = 0^\circ$ (stable equilibrium) and $\theta = 180^\circ$ (unstable equilibrium), while $\vec{F}_{\text{net}} = 0$ at ALL angles!`,
      },
      {
        caseId: 'wi-dipole-nonuniform-e',
        buttonLabel: 'Dipole in Non-Uniform E',
        question: String.raw`What happens when an electric dipole $\vec{p}$ is placed inside a non-uniform electric field $\vec{E}(x)$?`,
        verdict: 'Both Net Translational Force AND Torque Act Simultaneously',
        impacts: [
          {
            label: String.raw`Net Force $F_{\text{net}}$`,
            change: 'special',
            detail: String.raw`$F_{\text{net}} \neq 0$ (pulls dipole)`,
          },
          {
            label: String.raw`Torque $\tau$`,
            change: 'special',
            detail: String.raw`$\tau \neq 0$ ($\theta \neq 0, \pi$)`,
          },
          {
            label: 'Resultant Motion',
            change: 'special',
            detail: 'Translation + Rotation',
          },
        ],
        boardExplanation: String.raw`Because $+q$ and $-q$ sit at locations with different field strengths ($E_1 \neq E_2$), the two forces are unequal in magnitude $\implies$ **net force $\vec{F}_{\text{net}} \neq \vec{0}$** produces translation along with rotational torque $\tau$.`,
        examinerTrap: String.raw`If $\vec{p}$ lies parallel ($\theta = 0^\circ$) to an increasing field $\vec{E}$, torque $\tau = 0$ **ONLY**, yet net force STILL accelerates the dipole toward stronger $\vec{E}$!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 3 — CLASS XII CH 2: PARALLEL-PLATE CAPACITOR PERTURBATIONS
     ========================================================================== */
  {
    id: 'wi-12-capacitor',
    classLevel: 12,
    chapterNumber: 2,
    chapterTitle: 'Electrostatic Potential and Capacitance',
    chapterRoute: '/study/class-12/2',
    title: 'Parallel-Plate Capacitor Perturbations',
    keywords: [
      'capacitor dielectric',
      'battery connected',
      'battery disconnected',
      'plate separation doubled',
      'stored energy',
      'capacitance',
    ],
    cases: [
      {
        caseId: 'wi-cap-dielectric-conn',
        buttonLabel: 'Dielectric K (Connected)',
        question:
          'What happens to $C$, $q$, $V$, $E$, and stored energy $U$ when a dielectric slab ($K$) fills a capacitor with the battery CONNECTED?',
        verdict: 'Voltage Fixed; Capacitance, Charge & Energy All Multiply by K',
        impacts: [
          {
            label: 'Potential $V$',
            change: 'unchanged',
            detail: 'Battery holds $V$',
          },
          {
            label: 'Capacitance $C$',
            change: 'increase',
            detail: '$K C$',
          },
          {
            label: 'Charge $q$',
            change: 'increase',
            detail: '$K q$',
          },
          {
            label: 'Field $E$',
            change: 'unchanged',
            detail: '$V/d$ constant',
          },
          {
            label: 'Energy $U$',
            change: 'increase',
            detail: '$K U$',
          },
        ],
        boardExplanation: String.raw`With battery attached, $V$ stays constant. Dielectric boosts $C \to KC$, drawing extra charge $q = CV \to Kq$, keeping $E = V/d$ **unchanged**, and raising stored energy $U = \frac{1}{2}CV^2 \to KU$.`,
        examinerTrap: String.raw`Students assume $E$ always divides by $K$ — here the connected battery feeds extra free charge $Kq$ to cancel the polarization drop so $E = V/d$ stays constant!`,
      },
      {
        caseId: 'wi-cap-dielectric-disc',
        buttonLabel: 'Dielectric K (Disconnected)',
        question:
          'What happens to $C$, $q$, $V$, $E$, and $U$ if the battery is DISCONNECTED first and a dielectric slab ($K$) is then inserted?',
        verdict: 'Charge Conserved; Capacitance Rises to KC while V, E & U Fall to 1/K',
        impacts: [
          {
            label: 'Charge $q$',
            change: 'unchanged',
            detail: 'Plates isolated',
          },
          {
            label: 'Capacitance $C$',
            change: 'increase',
            detail: '$K C$',
          },
          {
            label: 'Potential $V$',
            change: 'decrease',
            detail: '$V / K$',
          },
          {
            label: 'Field $E$',
            change: 'decrease',
            detail: '$E / K$',
          },
          {
            label: 'Energy $U$',
            change: 'decrease',
            detail: '$U / K$',
          },
        ],
        boardExplanation: String.raw`Isolated plates conserve charge $q$. Dielectric increases $C \to KC$, lowering potential $V = \frac{q}{C} \to \frac{V}{K}$, reducing internal field $E = \frac{V}{d} \to \frac{E}{K}$, and decreasing stored energy $U = \frac{q^2}{2C} \to \frac{U}{K}$.`,
        examinerTrap: String.raw`Where does missing energy $U(1 - 1/K)$ go? The capacitor's electric field **pulls the dielectric slab inward**, converting electrical energy into mechanical work!`,
      },
      {
        caseId: 'wi-cap-double-d-conn',
        buttonLabel: 'Double d (Connected)',
        question:
          String.raw`What happens to $C$, $q$, $V$, $E$, and $U$ when plate separation is doubled ($d \to 2d$) with the battery CONNECTED?`,
        verdict: 'Voltage Constant; C, q, E, and Stored Energy U All Halve',
        impacts: [
          {
            label: 'Potential $V$',
            change: 'unchanged',
            detail: 'Battery holds $V$',
          },
          {
            label: 'Capacitance $C$',
            change: 'decrease',
            detail: '$C / 2$',
          },
          {
            label: 'Charge $q$',
            change: 'decrease',
            detail: '$q / 2$',
          },
          {
            label: 'Field $E$',
            change: 'decrease',
            detail: '$E / 2$',
          },
          {
            label: 'Energy $U$',
            change: 'decrease',
            detail: '$U / 2$',
          },
        ],
        boardExplanation: String.raw`Keeping $V$ constant while $d \to 2d$ halves capacitance $C = \frac{\varepsilon_0 A}{d} \to \frac{C}{2}$, returning charge to the battery ($q \to \frac{q}{2}$). Consequently $E = \frac{V}{d} \to \frac{E}{2}$ and $U = \frac{1}{2}CV^2 \to \frac{U}{2}$.`,
        examinerTrap: String.raw`Compare both ` + String.raw`Double $d$` + String.raw` cases closely: with battery **connected**, $E$ drops to $E/2$; when **disconnected**, $E$ stays invariant!`,
      },
      {
        caseId: 'wi-cap-double-d-disc',
        buttonLabel: 'Double d (Disconnected)',
        question:
          String.raw`What happens to $C$, $q$, $V$, $E$, and $U$ when plate separation is doubled ($d \to 2d$) after DISCONNECTING the battery?`,
        verdict: 'q & E Stay Constant; C Halves while Voltage V & Energy U Double',
        impacts: [
          {
            label: 'Charge $q$',
            change: 'unchanged',
            detail: 'Isolated plates',
          },
          {
            label: 'Capacitance $C$',
            change: 'decrease',
            detail: '$C / 2$',
          },
          {
            label: 'Potential $V$',
            change: 'increase',
            detail: '$2V$',
          },
          {
            label: 'Field $E$',
            change: 'unchanged',
            detail: String.raw`$\sigma/\varepsilon_0$ independent of $d$`,
          },
          {
            label: 'Energy $U$',
            change: 'increase',
            detail: '$2U$ (work pulling apart)',
          },
        ],
        boardExplanation: String.raw`Isolated charge $q$ keeps surface charge density $\sigma = q/A$ constant, so field $E = \frac{\sigma}{\varepsilon_0}$ stays **UNCHANGED**! Meanwhile $C \to C/2$ doubles voltage $V = Ed \to 2V$ and doubles energy $U = \frac{q^2}{2C} \to 2U$.`,
        examinerTrap: String.raw`Extra energy $+\Delta U$ comes directly from the **external mechanical work done pulling the oppositely charged plates apart** against mutual attraction!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 4 — CLASS XII CH 3: WIRE RESHAPING, TEMPERATURE & CIRCUITS
     ========================================================================== */
  {
    id: 'wi-12-circuits',
    classLevel: 12,
    chapterNumber: 3,
    chapterTitle: 'Current Electricity',
    chapterRoute: '/study/class-12/3',
    title: 'Wire Reshaping, Temperature & Circuits',
    keywords: [
      'wire stretched doubled',
      'resistivity resistance',
      'temperature copper silicon',
      'wheatstone bridge swap',
      'open circuit short circuit cell',
    ],
    cases: [
      {
        caseId: 'wi-wire-stretch-2l',
        buttonLabel: 'Wire Stretched to 2L',
        question: String.raw`What happens to resistance $R$ and resistivity $\rho$ if a uniform wire is stretched to double its original length ($L \to 2L$)?`,
        verdict: 'Resistance Quadruples (R → 4R); Resistivity ρ Remains Unchanged',
        impacts: [
          {
            label: 'Area $A$',
            change: 'decrease',
            detail: '$A / 2$ (Volume const)',
          },
          {
            label: 'Resistance $R$',
            change: 'increase',
            detail: '$4R$ ($n^2 R$)',
          },
          {
            label: String.raw`Resistivity $\rho$`,
            change: 'unchanged',
            detail: 'Material property',
          },
        ],
        boardExplanation: String.raw`Volume $V = AL$ stays constant while $L \to 2L$, so cross-sectional area halves ($A' = A/2$). Hence $R' = \rho\frac{2L}{A/2} = 4R$, whereas resistivity $\rho$ depends solely on material & temperature.`,
        examinerTrap: String.raw`NEVER answer $2R$ for stretching — doubling length by attaching an **extra piece** gives $2R$, whereas **stretching** ($AL = \text{const}$) scales resistance as $n^2 R = 4R$!`,
      },
      {
        caseId: 'wi-temp-metal-semi',
        buttonLabel: 'Temperature Raised',
        question: String.raw`What happens to resistivity $\rho$ when temperature is raised in (a) a metal like Copper vs. (b) a semiconductor like Silicon?`,
        verdict: 'Metals Increase ρ (τ ↓); Semiconductors Drop Steeply (n ↑↑)',
        impacts: [
          {
            label: String.raw`Metal $\tau$`,
            change: 'decrease',
            detail: 'Thermal collisions ↑',
          },
          {
            label: String.raw`Cu Resistivity $\rho$`,
            change: 'increase',
            detail: String.raw`$\alpha > 0$ ($\rho\uparrow$)`,
          },
          {
            label: String.raw`Si Carriers $n$`,
            change: 'increase',
            detail: 'Exponential rise',
          },
          {
            label: String.raw`Si Resistivity $\rho$`,
            change: 'decrease',
            detail: String.raw`$\alpha < 0$ ($\rho\downarrow$)`,
          },
        ],
        boardExplanation: String.raw`In $\rho = \frac{m}{ne^2\tau}$: heating metals drops relaxation time $\tau$ (with fixed $n$), raising $\rho$; in semiconductors, broken covalent bonds boost free-carrier concentration $n$ exponentially, overwhelming smaller $\tau$ drop so $\rho$ falls.`,
        examinerTrap: String.raw`Do NOT mention electron concentration changing in Copper — CBSE expects $\tau \downarrow \implies \rho \uparrow$ for metals and $n \uparrow\uparrow \implies \rho \downarrow$ for semiconductors!`,
      },
      {
        caseId: 'wi-wheatstone-swap',
        buttonLabel: 'Wheatstone Swapped',
        question: String.raw`What happens in a balanced Wheatstone bridge ($R_1/R_2 = R_3/R_4$) if the battery and galvanometer are interchanged?`,
        verdict: 'Bridge Remains Perfectly Balanced with Zero Null Deflection (Ig = 0)',
        impacts: [
          {
            label: 'Cross-Product',
            change: 'unchanged',
            detail: '$R_1 R_4 = R_2 R_3$',
          },
          {
            label: 'Current $I_g$',
            change: 'zero',
            detail: '$I_g = 0$ maintained',
          },
          {
            label: 'Balance Point',
            change: 'unchanged',
            detail: 'Still balanced',
          },
        ],
        boardExplanation: String.raw`Interchanging the battery and galvanometer alters the branch ratio form from $\frac{R_1}{R_2} = \frac{R_3}{R_4}$ to $\frac{R_1}{R_3} = \frac{R_2}{R_4}$, which expresses the **identical algebraic condition ($R_1 R_4 = R_2 R_3$)**, keeping $I_g = 0$.`,
        examinerTrap: String.raw`Note why sensitivity can still differ: even though null balance ($I_g = 0$) stays preserved, total battery current and off-null deflection sensitivity change unless bridge arms match!`,
      },
      {
        caseId: 'wi-cell-open-short',
        buttonLabel: 'Cell Open vs. Short',
        question: String.raw`What happens to terminal potential $V$ and current $I$ of a cell ($\varepsilon, r$) in an open circuit vs. across a zero-resistance short circuit?`,
        verdict: 'Open: V = ε, I = 0 | Dead Short: V = 0, Max Current I = ε / r',
        impacts: [
          {
            label: 'Open Voltage $V$',
            change: 'special',
            detail: String.raw`$V = \varepsilon$ (EMF)`,
          },
          {
            label: 'Open Current $I$',
            change: 'zero',
            detail: '$I = 0$',
          },
          {
            label: 'Short Voltage $V$',
            change: 'zero',
            detail: '$V = 0$',
          },
          {
            label: 'Short Current $I$',
            change: 'increase',
            detail: String.raw`$I_{\max} = \varepsilon / r$`,
          },
        ],
        boardExplanation: String.raw`From $V = \varepsilon - Ir$: in an open circuit ($R \to \infty$), $I = 0$ makes $V = \varepsilon$. In a dead short ($R = 0$), current peaks at $I_{\max} = \frac{\varepsilon}{r}$ so internal drop $Ir = \varepsilon$ leaves terminal voltage $V = 0$.`,
        examinerTrap: String.raw`While **discharging** $V < \varepsilon$, when **charging** a cell with an external charger current reverses direction and $V = \varepsilon + Ir > \varepsilon$!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 5 — CLASS XII CH 4 & 5: MOVING CHARGES, PARALLEL WIRES & MAGNETS
     ========================================================================== */
  {
    id: 'wi-12-magnetism',
    classLevel: 12,
    chapterNumber: 4,
    chapterLabel: 'Ch 4 & 5',
    chapterTitle: 'Moving Charges and Magnetism',
    chapterRoute: '/study/class-12/4',
    title: 'Moving Charges, Parallel Wires & Magnets',
    keywords: [
      'charge enters magnetic field',
      'helix circle path',
      'kinetic energy magnetic force',
      'parallel current wires attract repel',
      'bar magnet cut lengthwise transverse',
      'diamagnetic paramagnetic non uniform field',
    ],
    cases: [
      {
        caseId: 'wi-charge-enters-b',
        buttonLabel: 'Charge Enters B (0°/90°/θ)',
        question: String.raw`What happens to the trajectory, speed, and kinetic energy $K$ of charge $q$ entering uniform magnetic field $\vec{B}$ at $0^\circ$, $90^\circ$, or $\theta$?`,
        verdict: '0°: Line | 90°: Circle | θ: Helix — Speed & KE Stay Constant!',
        impacts: [
          {
            label: String.raw`At $\theta = 0^\circ$`,
            change: 'special',
            detail: 'Straight line ($F=0$)',
          },
          {
            label: String.raw`At $\theta = 90^\circ$`,
            change: 'special',
            detail: 'Circle ($r = mv/qB$)',
          },
          {
            label: String.raw`At oblique $\theta$`,
            change: 'special',
            detail: 'Uniform helix',
          },
          {
            label: 'Speed $v$ & KE',
            change: 'unchanged',
            detail: 'Always invariant ($W=0$)',
          },
        ],
        boardExplanation: String.raw`Lorentz force $\vec{F}_m = q(\vec{v}\times\vec{B})$ always acts **perpendicular to $\vec{v}$**, doing zero work ($\Delta K = 0$, speed constant). Thus $0^\circ$ goes undeviated, $90^\circ$ traces a circle, and oblique $\theta$ follows a helix ($r = \frac{mv\sin\theta}{qB}$, pitch $v\cos\theta \cdot T$).`,
        examinerTrap: String.raw`Time period $T = \frac{2\pi m}{qB}$ and frequency $\nu$ of circular/helical orbits are **completely independent of speed $v$ and radius $r$** (non-relativistic)!`,
      },
      {
        caseId: 'wi-parallel-wires',
        buttonLabel: 'Parallel Wires (I₁, I₂)',
        question:
          'What happens when two long straight parallel wires carry currents $I_1$ and $I_2$ in the (a) same direction vs. (b) opposite directions?',
        verdict: 'Same-Direction Currents ATTRACT; Opposite Currents REPEL',
        impacts: [
          {
            label: 'Same Direction $I$',
            change: 'special',
            detail: 'Mutually ATTRACT',
          },
          {
            label: 'Opposite $I$',
            change: 'special',
            detail: 'Mutually REPEL',
          },
          {
            label: 'Force $F_{12}$ vs. $F_{21}$',
            change: 'unchanged',
            detail: 'Equal ($1:1$ always)',
          },
        ],
        boardExplanation: String.raw`Wire 1 generates field $B_1 = \frac{\mu_0 I_1}{2\pi d}$ at Wire 2; by $\vec{F} = I_2(\vec{l}\times\vec{B}_1)$, parallel currents attract and anti-parallel currents repel with force per unit length $f = \frac{\mu_0 I_1 I_2}{2\pi d}$.`,
        examinerTrap: String.raw`Contrast with electrostatics: like charges repel, whereas **like (parallel) currents ATTRACT**! And even if $I_1 \neq I_2$, mutual forces stay equal ($F_{12} = F_{21}$)!`,
      },
      {
        caseId: 'wi-magnet-cut',
        buttonLabel: 'Bar Magnet Cut (∥ vs ⊥)',
        question:
          'What happens to pole strength $m$ and magnetic moment $M$ if a bar magnet is cut into two equal halves (a) along its length or (b) across its midpoint?',
        verdict: 'Moment Halves (M / 2) Either Way — No Monopole Ever Forms!',
        impacts: [
          {
            label: 'Along Length (∥)',
            change: 'decrease',
            detail: String.raw`$m \to m/2,\; M \to M/2$`,
          },
          {
            label: 'Across Midpoint (⊥)',
            change: 'decrease',
            detail: String.raw`$l \to l/2,\; M \to M/2$`,
          },
          {
            label: 'Isolated Monopole',
            change: 'impossible',
            detail: 'New N–S pair appears',
          },
        ],
        boardExplanation: String.raw`Since $M = m \cdot l$: slicing lengthwise halves pole strength $m \to m/2$ at fixed length $l$ ($\implies M' = M/2$); cutting transversely halves magnetic length $l \to l/2$ at fixed $m$ ($\implies M' = M/2$). Isolated poles never exist.`,
        examinerTrap: String.raw`Read carefully whether the cut is **longitudinal** or **transverse** when asked separately for **pole strength $m$** (halves only in longitudinal cuts, unchanged in transverse cuts)!`,
      },
      {
        caseId: 'wi-dia-para-b',
        buttonLabel: 'Dia vs. Para in B(x)',
        question:
          String.raw`What happens when a diamagnetic specimen vs. a paramagnetic specimen is placed in a non-uniform magnetic field $\vec{B}$?`,
        verdict: 'Diamagnetic Moves to Weak B; Paramagnetic Moves to Strong B',
        impacts: [
          {
            label: String.raw`Diamagnetic ($\chi < 0$)`,
            change: 'special',
            detail: 'Drifts Strong → Weak $B$',
          },
          {
            label: String.raw`Paramagnetic ($\chi > 0$)`,
            change: 'special',
            detail: 'Pulled Weak → Strong $B$',
          },
          {
            label: String.raw`Relative Perm. $\mu_r$`,
            change: 'special',
            detail: String.raw`Dia $< 1$ | Para $> 1$`,
          },
        ],
        boardExplanation: String.raw`Diamagnetic materials ($\chi < 0$) have slightly negative susceptibility and move from **stronger to weaker** field regions (weakly repelled); paramagnetic substances ($\chi > 0$) align feebly with the field and move from **weaker to stronger** field.`,
        examinerTrap: String.raw`Unlike paramagnetic susceptibility ($\chi \propto 1/T$, Curie’s law), diamagnetic $\chi$ is **completely independent of temperature**!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 6 — CLASS XII CH 6 & 7: EMI, AC FREQUENCY & TRANSFORMER TRAPS
     ========================================================================== */
  {
    id: 'wi-12-emi-ac',
    classLevel: 12,
    chapterNumber: 6,
    chapterLabel: 'Ch 6 & 7',
    chapterTitle: 'Electromagnetic Induction & Alternating Current',
    chapterRoute: '/study/class-12/6',
    title: 'EMI, AC Frequency & Transformer Traps',
    keywords: [
      'magnet falling closed slit ring lenz law',
      'iron core ac solenoid bulb dimmer',
      'ac frequency doubled resistor inductor capacitor',
      'dc connected transformer overheat',
    ],
    cases: [
      {
        caseId: 'wi-magnet-closed-slit',
        buttonLabel: 'Closed vs. Slit Ring',
        question:
          'What happens to induced EMF, current, and acceleration if a magnet drops through (a) a closed metal ring vs. (b) a ring with a narrow air slit?',
        verdict: 'Closed Ring Brakes Magnet (a < g); Slit Ring Lets It Fall at a = g',
        impacts: [
          {
            label: 'Closed Ring $a$',
            change: 'decrease',
            detail: '$a < g$ (Lenz opposition)',
          },
          {
            label: 'Slit Ring EMF $e$',
            change: 'special',
            detail: String.raw`STILL induced ($e \neq 0$)`,
          },
          {
            label: 'Slit Ring Current',
            change: 'zero',
            detail: '$I = 0$ (Open loop)',
          },
          {
            label: 'Slit Ring Accel $a$',
            change: 'unchanged',
            detail: 'Free fall ($a = g$)',
          },
        ],
        boardExplanation: String.raw`Closed ring develops induced current whose magnetic pole opposes the falling magnet (Lenz’s law $\implies a < g$). In the cut ring, **induced EMF still appears across the gap**, yet $I = 0$ eliminates any magnetic retarding force, giving free fall $a = g$.`,
        examinerTrap: String.raw`Classic 2-mark trap: **Induced EMF STILL develops** in the slit ring ($e = -d\Phi/dt \neq 0$); only **current $I = 0$** vanishes because the loop is broken!`,
      },
      {
        caseId: 'wi-ac-iron-core-bulb',
        buttonLabel: 'Iron Core in AC Coil',
        question:
          'What happens to the glow of a bulb in series with an AC solenoid when a soft iron rod is inserted inside the coil?',
        verdict: 'Inductance & Impedance Surge → Bulb Glows Noticeably DIMMER',
        impacts: [
          {
            label: 'Inductance $L$',
            change: 'increase',
            detail: String.raw`$L = \mu_r L_0 \uparrow$`,
          },
          {
            label: 'Reactance $X_L$',
            change: 'increase',
            detail: String.raw`$X_L = 2\pi\nu L \uparrow$`,
          },
          {
            label: 'Impedance $Z$',
            change: 'increase',
            detail: String.raw`$\sqrt{R^2 + X_L^2}\uparrow$`,
          },
          {
            label: 'Bulb Brightness',
            change: 'decrease',
            detail: String.raw`$I \downarrow$ (Dims)`,
          },
        ],
        boardExplanation: String.raw`High-permeability soft iron core boosts coil inductance $L$ ($\mu_r \gg 1$), increasing inductive reactance $X_L = \omega L$ and total impedance $Z = \sqrt{R^2 + X_L^2}$. Consequently RMS current $I = V/Z$ falls and the **bulb dims**.`,
        examinerTrap: String.raw`If the exact same solenoid + bulb were connected to a **steady DC battery** instead of AC, $X_L = 0$ ($\nu = 0$) leaves current and brightness **completely unaffected** by the iron rod!`,
      },
      {
        caseId: 'wi-ac-freq-doubled',
        buttonLabel: 'AC Frequency ν Doubled',
        question: String.raw`What happens to RMS current $I$ when AC frequency doubles ($\nu \to 2\nu$) at fixed $V_{\text{rms}}$ across pure $R$, pure $L$, or pure $C$?`,
        verdict: 'Pure R: Same | Pure L: Current Halves | Pure C: Current Doubles',
        impacts: [
          {
            label: 'Pure Resistor $R$',
            change: 'unchanged',
            detail: '$I$ unaffected',
          },
          {
            label: 'Pure Inductor $L$',
            change: 'decrease',
            detail: String.raw`$X_L \to 2X_L \implies I/2$`,
          },
          {
            label: 'Pure Capacitor $C$',
            change: 'increase',
            detail: String.raw`$X_C \to X_C/2 \implies 2I$`,
          },
        ],
        boardExplanation: String.raw`Resistor $R$ does not depend on frequency ($I = V/R$ constant). Doubling $\nu$ doubles $X_L = 2\pi\nu L$ ($\implies I = V/X_L$ **halves**) while halving $X_C = \frac{1}{2\pi\nu C}$ ($\implies I = V/X_C$ **doubles**).`,
        examinerTrap: String.raw`In an LCR series circuit, doubling $\nu$ pushes an inductive circuit ($\nu > \nu_0$) further from resonance ($I \downarrow$), whereas a capacitive circuit ($\nu < \nu_0$) moves closer toward resonance!`,
      },
      {
        caseId: 'wi-dc-transformer',
        buttonLabel: 'DC on Transformer',
        question:
          'What happens if a transformer primary winding is connected across a steady DC battery instead of an AC supply?',
        verdict: 'Zero Secondary Output (Vₛ = 0) & Primary Coil May Overheat/Burn',
        impacts: [
          {
            label: String.raw`Flux Rate $d\Phi/dt$`,
            change: 'zero',
            detail: 'Steady DC flux',
          },
          {
            label: 'Secondary $V_s$',
            change: 'zero',
            detail: '$V_s = 0$ (No induction)',
          },
          {
            label: 'Primary Current $I_p$',
            change: 'increase',
            detail: String.raw`$X_L = 0 \implies I = V/R$`,
          },
          {
            label: 'Primary Safety',
            change: 'special',
            detail: 'Overheats / Burns',
          },
        ],
        boardExplanation: String.raw`Steady DC generates constant magnetic flux ($\frac{d\Phi}{dt} = 0$), so mutual induction stops ($V_s = 0$). Furthermore, at $\nu = 0$ inductive reactance vanishes ($X_L = 0$); heavy DC current limited only by tiny wire resistance $R$ overheats/burns the primary.`,
        examinerTrap: String.raw`A momentary secondary kick appears **ONLY during the instant the DC switch closes or opens** (when $\Phi$ changes rapidly) — steady DC produces zero output!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 7 — CLASS XII CH 9: RAY OPTICS — LENS CUTS & COVERINGS
     ========================================================================== */
  {
    id: 'wi-12-lens-cuts',
    classLevel: 12,
    chapterNumber: 9,
    chapterTitle: 'Ray Optics and Optical Instruments',
    chapterRoute: '/study/class-12/9',
    title: 'Convex Lens Cuts, Coverings & Contact',
    keywords: [
      'convex lens half covered black paper',
      'lens cut vertically symmetric halves',
      'lens cut horizontally optic axis',
      'convex concave contact slab',
      'focal length power',
    ],
    cases: [
      {
        caseId: 'wi-lens-half-covered',
        buttonLabel: 'Half Covered (Black Paper)',
        question:
          'What happens to the image formed by a symmetric convex lens if its upper half is completely covered with opaque black paper?',
        verdict: 'Full Image Forms at Same Position; Only Brightness Drops to Half',
        impacts: [
          {
            label: 'Image Completeness',
            change: 'unchanged',
            detail: 'Full image still forms',
          },
          {
            label: 'Focal Length $f$',
            change: 'unchanged',
            detail: 'Both $R_1, R_2$ intact',
          },
          {
            label: 'Brightness / Intensity',
            change: 'decrease',
            detail: String.raw`Halves ($I / 2$)`,
          },
        ],
        boardExplanation: String.raw`Light rays from every point of the object still pass through the uncovered lower half of the lens to converge at the exact same location. Thus the **complete image forms** with unchanged size and focal length $f$, though intensity drops to half.`,
        examinerTrap: String.raw`Students wrongly think half the object disappears! Only **aperture area ($A \to A/2$)** shrinks, cutting brightness without cropping any part of the image!`,
      },
      {
        caseId: 'wi-lens-cut-vertical',
        buttonLabel: 'Cut Vertically (2 Halves)',
        question:
          'What happens to focal length $f$ and power $P$ if an equiconvex lens is sliced vertically into two equal plano-convex halves?',
        verdict: 'Focal Length Doubles (2f); Optical Power Halves (P / 2)',
        impacts: [
          {
            label: 'Second Surface',
            change: 'special',
            detail: String.raw`Plane ($R_2 = \infty$)`,
          },
          {
            label: 'Focal Length $f$',
            change: 'increase',
            detail: String.raw`$f' = 2f$`,
          },
          {
            label: 'Optical Power $P$',
            change: 'decrease',
            detail: String.raw`$P' = P / 2$`,
          },
        ],
        boardExplanation: String.raw`Before cutting, $\frac{1}{f} = (n - 1)\left(\frac{2}{R}\right)$. Each sliced plano-convex half has $R_2 = \infty$, leaving $\frac{1}{f'} = (n - 1)\left(\frac{1}{R}\right) = \frac{1}{2f}$, so focal length **doubles ($2f$)** and power **halves ($P/2$)**.`,
        examinerTrap: String.raw`If those two plano-convex halves are placed back together touching flat-to-flat, original power adds ($P/2 + P/2 = P$) and original focal length $f$ restores!`,
      },
      {
        caseId: 'wi-lens-cut-horizontal',
        buttonLabel: 'Cut Horizontally (Along Axis)',
        question:
          'What happens to focal length $f$, power $P$, and image brightness if an equiconvex lens is sliced horizontally along its principal axis?',
        verdict: 'Focal Length & Power Stay Identical; Only Brightness Halves',
        impacts: [
          {
            label: 'Curvatures $R_1, R_2$',
            change: 'unchanged',
            detail: 'Both radii preserved',
          },
          {
            label: 'Focal Length $f$ & $P$',
            change: 'unchanged',
            detail: 'Both unchanged',
          },
          {
            label: 'Image Intensity',
            change: 'decrease',
            detail: String.raw`Halves ($I / 2$)`,
          },
        ],
        boardExplanation: String.raw`Cutting along the horizontal principal axis preserves both spherical radii of curvature $R_1$ and $R_2$ as well as refractive index $n$. By the Lens Maker’s formula, **$f$ and $P$ remain unchanged**, while aperture drops to half so brightness halves.`,
        examinerTrap: String.raw`Always distinguish cut orientation: a **vertical transverse cut doubles $f$** ($2f$), whereas a **horizontal axial cut leaves $f$ untouched**!`,
      },
      {
        caseId: 'wi-lens-convex-concave',
        buttonLabel: 'Convex + Concave Contact',
        question:
          'What happens when a convex lens and a concave lens of equal focal length magnitude ($|f_1| = |f_2|$) are placed coaxially in thin contact?',
        verdict: 'Net Power Becomes Zero (P = 0, F = ∞) — Acts Like Plane Glass Slab',
        impacts: [
          {
            label: 'Equivalent Power',
            change: 'zero',
            detail: '$P = P_1 + P_2 = 0$',
          },
          {
            label: 'Combined $F$',
            change: 'special',
            detail: String.raw`$F \to \infty$`,
          },
          {
            label: 'Ray Behaviour',
            change: 'special',
            detail: 'Plane glass slab',
          },
        ],
        boardExplanation: String.raw`Thin-lens combination obeys $P = P_1 + P_2 = \frac{1}{f} + \frac{1}{-f} = 0$, yielding $F = \infty$. Incoming parallel rays emerge parallel without net convergence or divergence, mimicking a **plane glass plate**.`,
        examinerTrap: String.raw`If $|f_1| \neq |f_2|$, the lens with **SMALLER focal length** has **LARGER magnitude of power** and dictates whether the combination converges or diverges!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 8 — CLASS XII CH 9: LENS IMMERSION, MEDIA & WAVELENGTH
     ========================================================================== */
  {
    id: 'wi-12-lens-immersion',
    classLevel: 12,
    chapterNumber: 9,
    chapterTitle: 'Ray Optics and Optical Instruments',
    chapterRoute: '/study/class-12/9',
    title: 'Lens Immersion, Media & Wavelength',
    keywords: [
      'convex lens immersed water 4f',
      'same refractive index invisible lens',
      'denser liquid cs2 nature reverses',
      'red blue wavelength lens focal length prism deviation',
    ],
    cases: [
      {
        caseId: 'wi-lens-water',
        buttonLabel: 'Immersed in Water ($n_l < n_g$)',
        question: String.raw`What happens to focal length $f$, power $P$, and nature when a glass convex lens ($n_g = 1.5$) is immersed completely in water ($n_l = 1.33$)?`,
        verdict: 'Focal Length Increases (~4×), Power Drops, Converging Nature Remains',
        impacts: [
          {
            label: 'Relative Index',
            change: 'decrease',
            detail: '$n_g/n_l = 1.125 < 1.5$',
          },
          {
            label: 'Focal Length $f$',
            change: 'increase',
            detail: String.raw`Increases ($\approx 4f_{\text{air}}$)`,
          },
          {
            label: 'Power $P$',
            change: 'decrease',
            detail: String.raw`Drops ($\approx P / 4$)`,
          },
          {
            label: 'Lens Nature',
            change: 'unchanged',
            detail: 'Stays converging',
          },
        ],
        boardExplanation: String.raw`From Lens Maker’s formula, $\frac{f_w}{f_a} = \frac{n_g - 1}{(n_g/n_w) - 1} = \frac{0.5}{1.5/1.33 - 1} \approx 4$. Because $n_g > n_w$, rays still bend toward axis (stays converging), though weaker bending stretches $f$ fourfold!`,
        examinerTrap: String.raw`What if a **spherical concave mirror** was immersed in water instead? Reflection obeys $\angle i = \angle r$ regardless of medium, so a mirror's focal length stays **$100\%$ UNCHANGED**!`,
      },
      {
        caseId: 'wi-lens-same-index',
        buttonLabel: 'Same-Index Liquid ($n_l = n_g$)',
        question: String.raw`What happens when a glass lens ($n_g = 1.5$) is submerged inside a liquid matching its exact refractive index ($n_l = 1.5$)?`,
        verdict: 'Rays Pass Straight (f → ∞, P = 0); Lens Disappears Invisibly',
        impacts: [
          {
            label: 'Factor $(n_g/n_l - 1)$',
            change: 'zero',
            detail: '$(1.5/1.5 - 1) = 0$',
          },
          {
            label: 'Focal Length $f$',
            change: 'special',
            detail: String.raw`$f \to \infty$ ($P = 0$)`,
          },
          {
            label: 'Visibility',
            change: 'special',
            detail: 'Virtually invisible',
          },
        ],
        boardExplanation: String.raw`With $n_l = n_g$, light crosses the glass-liquid interface with zero change in speed or angle ($\frac{1}{f} = (1 - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right) = 0$). Focal length shoots to infinity ($P = 0$) and reflection/refraction vanish.`,
        examinerTrap: String.raw`Notice why invisible glass works only for **one specific wavelength** in real liquids due to dispersion curves crossing cleanly at one $\lambda$!`,
      },
      {
        caseId: 'wi-lens-denser-liquid',
        buttonLabel: 'Denser Liquid ($n_l > n_g$)',
        question: String.raw`What happens to a glass convex lens ($n_g = 1.5$) immersed inside carbon disulphide ($\text{CS}_2$, $n_l = 1.63$)?`,
        verdict: 'Optical Nature REVERSES — Convex Lens Acts as Diverging (Concave)',
        impacts: [
          {
            label: 'Factor $(n_g/n_l - 1)$',
            change: 'special',
            detail: String.raw`Negative ($< 0$)`,
          },
          {
            label: 'Focal Length Sign',
            change: 'special',
            detail: String.raw`Flips $+ \to -$ (Concave)`,
          },
          {
            label: 'Nature',
            change: 'special',
            detail: 'Rays diverge outward',
          },
        ],
        boardExplanation: String.raw`Because surrounding liquid is optically **denser** ($n_l > n_g$), $(n_g/n_l - 1)$ turns negative, flipping $f$ from positive to negative. Rays refract **away** from the principal axis, making a biconvex lens diverge rays (like an air bubble in water)!`,
        examinerTrap: String.raw`The exact same inversion occurs for a **spherical air bubble inside water** ($n_{\text{air}} = 1 < n_{\text{water}} = 1.33$): shaped convex, yet it behaves **DIVERGING**!`,
      },
      {
        caseId: 'wi-red-vs-blue-light',
        buttonLabel: 'Blue → Red Wavelength',
        question: String.raw`What happens to glass lens focal length $f$ and prism deviation $\delta$ when incident violet/blue light is replaced by red light?`,
        verdict: String.raw`Lens Focal Length Increases ($f_R > f_V$); Prism Deviation Decreases`,
        impacts: [
          {
            label: String.raw`Glass Index $n(\lambda)$`,
            change: 'decrease',
            detail: '$n_R < n_V$ (Cauchy)',
          },
          {
            label: 'Lens Focal Length $f$',
            change: 'increase',
            detail: '$f_R > f_V$',
          },
          {
            label: String.raw`Prism Deviation $\delta$`,
            change: 'decrease',
            detail: String.raw`$\delta_R < \delta_V$`,
          },
        ],
        boardExplanation: String.raw`Red light has longer wavelength ($\lambda_R > \lambda_B$), giving lower refractive index ($n_R < n_B$). Weaker refraction in glass **reduces prism bending** ($\delta \approx (n-1)A$ drops) and pushes the lens focus farther back ($f_R > f_V$).`,
        examinerTrap: String.raw`Do NOT confuse lens and mirror chromatic errors: mirrors obey law of reflection independent of $\lambda$, so $f_R = f_V$ for a concave mirror!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 9 — CLASS XII CH 10: WAVE OPTICS — YDSE PERTURBATIONS
     ========================================================================== */
  {
    id: 'wi-12-ydse-twists',
    classLevel: 12,
    chapterNumber: 10,
    chapterTitle: 'Wave Optics',
    chapterRoute: '/study/class-12/10',
    title: "Young's Double-Slit (YDSE) Perturbations",
    keywords: [
      'ydse immersed water fringe width',
      'slit separation doubled screen distance',
      'angular width ydse',
      'white light interference fringes',
      'incoherent bulbs one slit closed',
    ],
    cases: [
      {
        caseId: 'wi-ydse-water',
        buttonLabel: 'YDSE Immersed in Water',
        question:
          String.raw`What happens to fringe width $\beta$ and angular fringe width $\theta$ if an entire YDSE setup is immersed in water ($n$)?`,
        verdict: 'Fringe Width Shrinks to β / n & Angular Width Drops to θ / n',
        impacts: [
          {
            label: String.raw`Wavelength $\lambda$`,
            change: 'decrease',
            detail: String.raw`$\lambda' = \lambda / n$`,
          },
          {
            label: String.raw`Fringe Width $\beta$`,
            change: 'decrease',
            detail: String.raw`$\beta' = \beta / n$`,
          },
          {
            label: String.raw`Angular Width $\theta$`,
            change: 'decrease',
            detail: String.raw`$\theta' = \theta / n$`,
          },
        ],
        boardExplanation: String.raw`Frequency stays unchanged in water while light speed falls to $c/n$, shrinking wavelength $\lambda' = \lambda/n$. Since $\beta = \frac{\lambda D}{d}$ and $\theta = \frac{\lambda}{d}$, **both linear and angular fringe widths compress by factor $1/n$**.`,
        examinerTrap: String.raw`Contrast immersing the **entire** setup ($\beta \to \beta/n$) with inserting a thin glass sheet over **ONLY ONE slit** (shifts entire pattern by $(n-1)tD/d$ with $\beta$ unchanged)!`,
      },
      {
        caseId: 'wi-ydse-d-vs-D',
        buttonLabel: 'd Doubled vs. Screen D Doubled',
        question: String.raw`What happens to linear fringe width $\beta$ and angular width $\theta$ when (a) slit separation $d \to 2d$ vs. (b) screen distance $D \to 2D$?`,
        verdict: 'Doubling d Halves Both β & θ | Doubling D Doubles β Only (θ Same!)',
        impacts: [
          {
            label: String.raw`When $d \to 2d$`,
            change: 'decrease',
            detail: String.raw`$\beta \to \beta/2,\; \theta \to \theta/2$`,
          },
          {
            label: String.raw`When $D \to 2D$ ($\beta$)`,
            change: 'increase',
            detail: String.raw`$\beta \to 2\beta$ (spreads out)`,
          },
          {
            label: String.raw`When $D \to 2D$ ($\theta$)`,
            change: 'unchanged',
            detail: String.raw`$\theta = \lambda/d$ invariant`,
          },
        ],
        boardExplanation: String.raw`Because linear fringe width is $\beta = \frac{\lambda D}{d}$: doubling $d$ crowds fringes ($\beta/2$, $\theta/2$). Doubling screen distance $D$ stretches linear spacing ($2\beta$), whereas **angular separation $\theta = \lambda/d$ does NOT depend on $D$**!`,
        examinerTrap: String.raw`Classic CBSE 1-mark distinction: moving the screen farther away ($D\uparrow$) widens $\beta$ on the wall, leaving **angular fringe width $\theta$ strictly unchanged**!`,
      },
      {
        caseId: 'wi-ydse-white-light',
        buttonLabel: 'White Light Used',
        question:
          'What happens to the interference pattern on the screen when monochromatic light in YDSE is replaced by white light?',
        verdict: 'Bright White Centre (x=0), Few Coloured Fringes Near Centre, Uniform White Away',
        impacts: [
          {
            label: 'Central Fringe ($x=0$)',
            change: 'special',
            detail: String.raw`Bright WHITE ($\Delta x=0$)`,
          },
          {
            label: 'Adjacent Fringes',
            change: 'special',
            detail: 'Violet inner, Red outer',
          },
          {
            label: 'Far Off-Axis Region',
            change: 'special',
            detail: 'Overlapping uniform white',
          },
        ],
        boardExplanation: String.raw`At central point $O$ ($x=0$), path difference is zero for all wavelengths, yielding constructive superposition and a **pure WHITE central fringe**. Next, smallest $\lambda_V$ peaks first (violet fringe closest), red peaks farther, before bands overlap into uniform white.`,
        examinerTrap: String.raw`Remember colour order: immediately flanking the central white bright band, the **dark-looking inner edge is violet/blue missing red**, wait — first bright colour nearest to center is **VIOLET** ($\beta_V < \beta_R$)!`,
      },
      {
        caseId: 'wi-ydse-incoherent',
        buttonLabel: '1 Slit Closed / 2 Bulbs',
        question:
          'What happens to the YDSE fringes if (a) one slit is blocked or (b) the double slits are illuminated by two independent sodium bulbs?',
        verdict: '1 Slit Closed → Diffraction Bands | 2 Independent Bulbs → Uniform Illumination',
        impacts: [
          {
            label: 'One Slit Closed',
            change: 'special',
            detail: 'Single-slit diffraction',
          },
          {
            label: 'Two Independent Bulbs',
            change: 'special',
            detail: 'Incoherent (phase varies)',
          },
          {
            label: 'Sustained Interference',
            change: 'zero',
            detail: String.raw`Uniform $I = I_1 + I_2$`,
          },
        ],
        boardExplanation: String.raw`Covering one slit removes double-wave superposition, revealing a **single-slit diffraction pattern** (wider dim central band). Two independent lamps emit photons with rapidly fluctuating random phases ($10^{-8}\text{ s}$), washing fringes out to steady sum $I_1 + I_2$.`,
        examinerTrap: String.raw`Why can't two identical bulbs produce visible fringes? Their time-averaged interference term $\langle \cos\phi(t)\rangle = 0$ vanishes completely!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 10 — CLASS XII CH 11: DUAL NATURE — PHOTOELECTRIC & DE BROGLIE
     ========================================================================== */
  {
    id: 'wi-12-dual-nature',
    classLevel: 12,
    chapterNumber: 11,
    chapterTitle: 'Dual Nature of Radiation and Matter',
    chapterRoute: '/study/class-12/11',
    title: 'Photoelectric Effect & de Broglie Twists',
    keywords: [
      'photoelectric intensity doubled saturation current',
      'frequency raised stopping potential kmax',
      'below threshold frequency no emission',
      'accelerating potential quadrupled de broglie wavelength',
    ],
    cases: [
      {
        caseId: 'wi-pe-intensity-2x',
        buttonLabel: 'Intensity Doubled (ν > ν₀)',
        question: String.raw`What happens to saturation photocurrent $I_{\text{sat}}$, $K_{\max}$, and stopping potential $V_0$ if light intensity doubles at fixed frequency ($\nu > \nu_0$)?`,
        verdict: String.raw`Saturation Current Doubles ($2I$); $K_{\max}$ & Stopping Potential Stay Same`,
        impacts: [
          {
            label: String.raw`Saturation Current`,
            change: 'increase',
            detail: String.raw`Doubles ($2 I_{\text{sat}}$)`,
          },
          {
            label: String.raw`Max KE ($K_{\max}$)`,
            change: 'unchanged',
            detail: String.raw`Fixed photon $h\nu$`,
          },
          {
            label: 'Stopping Potential $V_0$',
            change: 'unchanged',
            detail: 'No shift along $-V$',
          },
        ],
        boardExplanation: String.raw`Doubling intensity doubles the **number of photons arriving per second** ($\implies$ twice as many photoelectrons emitted $\implies$ $I_{\text{sat}}$ doubles). Because energy of each single photon ($h\nu$) stays unchanged, $K_{\max} = h\nu - \phi_0$ and $V_0$ remain identical.`,
        examinerTrap: String.raw`Wave theory falsely predicted $K_{\max}$ increases with brightness! Quantum photons explain why brightness controls **COUNT ($I_{\text{sat}}$)**, NOT individual electron energy!`,
      },
      {
        caseId: 'wi-pe-freq-up',
        buttonLabel: 'Frequency Raised (ν₂ > ν₁)',
        question: String.raw`What happens to $K_{\max}$, stopping potential $|V_0|$, and saturation current if incident frequency increases ($\nu_2 > \nu_1$) at equal photon flux?`,
        verdict: String.raw`$K_{\max}$ & Stopping Potential $|V_0|$ Increase; Saturation Current Stays Same`,
        impacts: [
          {
            label: String.raw`Max KE ($K_{\max}$)`,
            change: 'increase',
            detail: String.raw`$h\nu - \phi_0$ rises`,
          },
          {
            label: String.raw`Stopping Potential $|V_0|$`,
            change: 'increase',
            detail: String.raw`Shifts farther left ($|V_{02}| > |V_{01}|$)`,
          },
          {
            label: 'Saturation Current',
            change: 'unchanged',
            detail: 'Equal electron flux',
          },
        ],
        boardExplanation: String.raw`From Einstein’s equation $eV_0 = K_{\max} = h\nu - \phi_0$: higher frequency gives each photon greater energy $h\nu$, increasing **$K_{\max}$ and required retarding potential $|V_0|$**, while fixed photon count preserves saturation current (NCERT Fig. 11.4).`,
        examinerTrap: String.raw`Students regularly flip intensity vs. frequency curves: changing **frequency shifts the $-V_0$ x-intercept**, whereas changing **intensity lifts the positive $I_{\text{sat}}$ ceiling**!`,
      },
      {
        caseId: 'wi-pe-below-thresh',
        buttonLabel: 'Below Threshold (ν < ν₀)',
        question:
          String.raw`What happens if ultra-intense red light below threshold frequency ($\nu < \nu_0$) shines onto a photosensitive metal plate for hours?`,
        verdict: 'Zero Photoelectric Emission — Intensity & Time Cannot Compensate!',
        impacts: [
          {
            label: 'Photoelectron Count',
            change: 'zero',
            detail: 'Strictly ZERO electrons',
          },
          {
            label: 'Photocurrent $I$',
            change: 'zero',
            detail: '$I = 0$ regardless of brightness',
          },
          {
            label: String.raw`Photon Energy $h\nu$`,
            change: 'special',
            detail: String.raw`$h\nu < \phi_0$ insufficient`,
          },
        ],
        boardExplanation: String.raw`Emission is a **one-photon to one-electron collision**: each photon delivers $h\nu < \phi_0$, lacking minimum work function energy to eject an electron. High intensity merely sends many weak photons, never accumulating energy over time.`,
        examinerTrap: String.raw`Even raising laser intensity $1000\times$ produces ZERO photoelectrons if $\nu < \nu_0$ — this crisp observation directly disproved classical wave theory!`,
      },
      {
        caseId: 'wi-debroglie-4v',
        buttonLabel: 'Potential Quadrupled (4V)',
        question: String.raw`What happens to de Broglie wavelength $\lambda$ and momentum $p$ if the accelerating potential of an electron beam is quadrupled ($V \to 4V$)?`,
        verdict: 'Wavelength Halves (λ → λ / 2) & Momentum Doubles (p → 2p)',
        impacts: [
          {
            label: String.raw`Momentum $p$`,
            change: 'increase',
            detail: String.raw`Doubles ($p = \sqrt{2mqV} \to 2p$)`,
          },
          {
            label: String.raw`Wavelength $\lambda$`,
            change: 'decrease',
            detail: String.raw`Halves ($\lambda \propto 1/\sqrt{V} \to \lambda/2$)`,
          },
          {
            label: 'Kinetic Energy $K$',
            change: 'increase',
            detail: String.raw`$K = qV \to 4K$`,
          },
        ],
        boardExplanation: String.raw`Using $\lambda = \frac{h}{p} = \frac{h}{\sqrt{2meV}}$: quadrupling $V \to 4V$ quadruples kinetic energy ($4K$), doubles momentum ($p' = \sqrt{4}\,p = 2p$), and consequently **halves de Broglie wavelength ($\lambda' = \lambda/2$)**.`,
        examinerTrap: String.raw`Watch the square-root! Doubling $V$ does NOT halve $\lambda$ — it scales $\lambda \to \lambda/\sqrt{2}$; you must **quadruple** $V$ to halve $\lambda$!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 11 — CLASS XII CH 12 & 13: ATOMS & NUCLEI TWISTS
     ========================================================================== */
  {
    id: 'wi-12-atoms-nuclei',
    classLevel: 12,
    chapterNumber: 13,
    chapterLabel: 'Ch 12 & 13',
    chapterTitle: 'Atoms & Nuclei',
    chapterRoute: '/study/class-12/13',
    title: 'Bohr Orbits, Scattering & Nuclear Scaling',
    keywords: [
      'bohr jump n 2 to 1 lyman 10.2 ev',
      'alpha scattering impact parameter b 0 180',
      'mass number multiplied 8 nuclear density constant',
      'fusion fission fe56 mass defect',
    ],
    cases: [
      {
        caseId: 'wi-bohr-2-to-1',
        buttonLabel: 'Bohr Jump n = 2 → n = 1',
        question:
          'What happens to radius $r$, speed $v$, kinetic energy $K$, and potential energy $U$ when a Hydrogen electron jumps from $n = 2$ to $n = 1$?',
        verdict: 'Radius r / 4, Speed 2×, KE 4× Increases | U & Total E Decrease (Emits 10.2 eV)',
        impacts: [
          {
            label: String.raw`Radius $r \propto n^2$`,
            change: 'decrease',
            detail: '$r_1 = r_2 / 4$',
          },
          {
            label: String.raw`Speed $v \propto 1/n$`,
            change: 'increase',
            detail: 'Doubles ($v_1 = 2v_2$)',
          },
          {
            label: String.raw`Kinetic $K \propto 1/n^2$`,
            change: 'increase',
            detail: String.raw`$+3.4\text{ eV} \to +13.6\text{ eV}$ ($4\times$)`,
          },
          {
            label: 'Total Energy $E$',
            change: 'decrease',
            detail: String.raw`$-3.4 \to -13.6\text{ eV}$ ($10.2\text{ eV}$ UV)`,
          },
        ],
        boardExplanation: String.raw`Dropping from $n=2$ ($r_2 = 4a_0$) to ground state $n=1$ ($a_0$) shrinks radius $4\times$, doubles speed, **increases kinetic energy $4\times$**, and drops potential energy $U = -2K$ (more negative). Excess $10.2\text{ eV}$ escapes as a Lyman-series UV photon.`,
        examinerTrap: String.raw`#1 Sign Trap: When moving to a **lower** orbit ($n=2 \to 1$), Total Energy $E$ and Potential Energy $U$ **DECREASE**, whereas **Kinetic Energy $K = |E|$ INCREASES**!`,
      },
      {
        caseId: 'wi-rutherford-b0',
        buttonLabel: 'Head-On α (b = 0)',
        question: String.raw`What happens to an $\alpha$-particle directed head-on toward a heavy nucleus with zero impact parameter ($b = 0$)?`,
        verdict: 'Bounces Straight Back (θ = 180°) From Closest Approach r₀',
        impacts: [
          {
            label: 'Impact Param $b$',
            change: 'zero',
            detail: '$b = 0$ (Head-on)',
          },
          {
            label: String.raw`Scattering $\theta$`,
            change: 'special',
            detail: String.raw`$\theta = 180^\circ$ (Rebounds)`,
          },
          {
            label: 'At Turning Point $r_0$',
            change: 'zero',
            detail: String.raw`$v = 0,\; K = 0 \implies U = K_i$`,
          },
        ],
        boardExplanation: String.raw`With $b = 0$, the $\alpha$-particle climbs straight up the Coulomb repulsion barrier until all initial kinetic energy converts to electrostatic potential energy ($K_i = \frac{1}{4\pi\varepsilon_0}\frac{(Ze)(2e)}{r_0}$), pausing momentarily and rebounding directly back ($\theta = 180^\circ$).`,
        examinerTrap: String.raw`Notice that $r_0$ sets an **upper bound** on nuclear radius ($R_{\text{nuc}} < r_0$), NOT its exact size unless energy reaches the nuclear force surface!`,
      },
      {
        caseId: 'wi-nucleus-8a',
        buttonLabel: 'Mass Number × 8 (8A)',
        question:
          String.raw`What happens to nuclear radius $R$, nuclear volume $V$, and nuclear density $\rho$ if mass number increases $8$-fold ($A \to 8A$)?`,
        verdict: 'Radius Doubles (2R) & Volume Scales 8× — Yet Density ρ Stays Identical!',
        impacts: [
          {
            label: 'Radius $R = R_0 A^{1/3}$',
            change: 'increase',
            detail: '$8^{1/3} = 2R$ (Doubles)',
          },
          {
            label: String.raw`Volume $V \propto R^3$`,
            change: 'increase',
            detail: '$8V$ (Proportional to $A$)',
          },
          {
            label: String.raw`Nuclear Density $\rho$`,
            change: 'unchanged',
            detail: String.raw`Constant $\approx 2.3\times 10^{17}\text{ kg/m}^3$`,
          },
        ],
        boardExplanation: String.raw`Since $R = R_0 A^{1/3}$, multiplying mass number by $8$ scales radius by $8^{1/3} = 2$ ($2R$) and volume $\frac{4}{3}\pi R^3$ by $8$. Because both mass and volume scale by $A$, density $\rho = \frac{3m}{4\pi R_0^3}$ remains **constant for all nuclei**.`,
        examinerTrap: String.raw`Compare ratio questions carefully: if radius ratio $R_1:R_2 = 1:2$, mass number ratio is $1:8$ while **density ratio $\rho_1:\rho_2$ is strictly $1:1$**!`,
      },
      {
        caseId: 'wi-fusion-vs-fission',
        buttonLabel: 'Light Fusion vs. Heavy Fission',
        question:
          'What happens to binding energy per nucleon ($BE/A$) and total rest mass when light nuclei fuse vs. when a heavy nucleus fissions?',
        verdict: 'Both Climb Toward Fe⁵⁶ Peak (BE/A ↑) While Total Mass Drops (Q = Δmc²)',
        impacts: [
          {
            label: 'Binding Energy $BE/A$',
            change: 'increase',
            detail: String.raw`Both shift toward $^{56}\text{Fe}$`,
          },
          {
            label: 'Total Rest Mass',
            change: 'decrease',
            detail: String.raw`$\sum m_{\text{prod}} < \sum m_{\text{react}}$`,
          },
          {
            label: 'Energy Released $Q$',
            change: 'increase',
            detail: String.raw`$Q = \Delta m c^2 > 0$`,
          },
        ],
        boardExplanation: String.raw`In both fusing light nuclei ($A < 20$) and splitting heavy nuclei ($A > 200$), product nuclei become **more tightly bound** ($BE/A$ rises toward $8.75\text{ MeV}$ at $^{56}\text{Fe}$). Higher binding energy reduces total product rest mass, releasing $\Delta m c^2$.`,
        examinerTrap: String.raw`Wait: total **nucleon count $A$** is strictly conserved ($0$ nucleons disappear!); what shrinks is the **rest mass of the bound system** due to $\Delta BE$!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 12 — CLASS XII CH 14: SEMICONDUCTORS & P-N DIODES
     ========================================================================== */
  {
    id: 'wi-12-semiconductors',
    classLevel: 12,
    chapterNumber: 14,
    chapterTitle: 'Semiconductor Electronics: Materials, Devices and Simple Circuits',
    chapterRoute: '/study/class-12/14',
    title: 'Semiconductors & p–n Junction Diodes',
    keywords: [
      'pn diode forward bias depletion layer',
      'reverse bias barrier potential microampere',
      'doping concentration conductivity depletion width',
      'pure silicon cooled 0 k insulator',
    ],
    cases: [
      {
        caseId: 'wi-diode-forward',
        buttonLabel: 'Diode Forward Biased',
        question:
          'What happens to depletion layer width, potential barrier $V_B$, and current when positive voltage is applied to p-side (Forward Bias)?',
        verdict: 'Depletion Layer Shrinks & Barrier Falls → Strong mA Majority Current Flows',
        impacts: [
          {
            label: 'Depletion Width $W$',
            change: 'decrease',
            detail: 'Narrows significantly',
          },
          {
            label: 'Effective Barrier',
            change: 'decrease',
            detail: String.raw`$V_B - V_{\text{ext}}$ lowers`,
          },
          {
            label: 'Majority Current',
            change: 'increase',
            detail: String.raw`Large $\text{mA}$ above knee`,
          },
        ],
        boardExplanation: String.raw`External forward voltage opposes the built-in barrier field, shrinking the depletion region and reducing effective potential barrier to $V_B - V$. Above knee voltage ($\approx 0.7\text{ V}$ Si), majority diffusion drops junction resistance and large **$\text{mA}$ current** flows.`,
        examinerTrap: String.raw`Note why ideal diode drops $0.7\text{ V}$ across Si once lit: below the knee, majority carriers lack energy to overcome $V_B$, keeping current tiny!`,
      },
      {
        caseId: 'wi-diode-reverse',
        buttonLabel: 'Diode Reverse Biased',
        question:
          'What happens to depletion layer width, potential barrier $V_B$, and current when p-side connects to negative terminal (Reverse Bias)?',
        verdict: 'Depletion Width Widens & Barrier Rises → Majority Stops (Tiny μA Drift Only)',
        impacts: [
          {
            label: 'Depletion Width $W$',
            change: 'increase',
            detail: 'Widens substantially',
          },
          {
            label: 'Effective Barrier',
            change: 'increase',
            detail: String.raw`$V_B + V_{\text{ext}}$ reinforces`,
          },
          {
            label: 'Reverse Current',
            change: 'special',
            detail: String.raw`Tiny $\mu\text{A}$ (minority drift)`,
          },
        ],
        boardExplanation: String.raw`Reverse voltage aids the built-in barrier field, pulling majority holes and electrons **away** from the junction so depletion layer widens and effective barrier rises ($V_B + V$). Majority diffusion stops; only temperature-dependent **$\mu\text{A}$ minority drift** survives.`,
        examinerTrap: String.raw`Reverse saturation current is insensitive to reverse voltage (below breakdown), yet **doubles roughly every $10^\circ\text{C}$** rise in temperature because minority pairs multiply!`,
      },
      {
        caseId: 'wi-doping-increased',
        buttonLabel: 'Doping Increased',
        question:
          'What happens to electrical conductivity and junction depletion width if doping impurity concentration in a p–n semiconductor is raised?',
        verdict: 'Conductivity Surges Sharply While Junction Depletion Layer Becomes Narrower',
        impacts: [
          {
            label: 'Majority Carriers',
            change: 'increase',
            detail: '$n$ or $p$ jumps steeply',
          },
          {
            label: String.raw`Conductivity $\sigma$`,
            change: 'increase',
            detail: 'Rises orders of magnitude',
          },
          {
            label: 'Depletion Width $W$',
            change: 'decrease',
            detail: String.raw`Narrows ($W \propto 1/\sqrt{N_d}$)`,
          },
        ],
        boardExplanation: String.raw`Adding pentavalent/trivalent impurities supplies abundant free majority electrons or holes, boosting conductivity $\sigma = e(n\mu_e + p\mu_h)$. Across a p–n junction, higher ion density needs a **thinner depletion strip** to hold the same built-in voltage.`,
        examinerTrap: String.raw`Heavily doped semiconductors stay **electrically neutral overall** ($q_{\text{net}} = 0$) because each added donor ion neutralizes its own donated electron!`,
      },
      {
        caseId: 'wi-semi-0k',
        buttonLabel: 'Pure Semi Cooled to 0 K',
        question:
          String.raw`What happens to the electrical conductivity of a pure (intrinsic) silicon crystal when cooled down to absolute zero ($0\text{ K}$)?`,
        verdict: 'Conduction Band Empties Completely — Behaves as a Perfect INSULATOR',
        impacts: [
          {
            label: 'Thermal Energy $k_B T$',
            change: 'zero',
            detail: String.raw`$T = 0\text{ K}$ (Zero bond breaks)`,
          },
          {
            label: 'Free Carriers ($n_i$)',
            change: 'zero',
            detail: '$n_e = n_h = 0$',
          },
          {
            label: 'Electrical Behaviour',
            change: 'special',
            detail: 'Perfect INSULATOR',
          },
        ],
        boardExplanation: String.raw`At $T = 0\text{ K}$, zero thermal energy exists to lift valence electrons across the forbidden energy gap ($E_g \approx 1.1\text{ eV}$). Every covalent bond stays intact, leaving the valence band full, conduction band **100% empty**, and resistivity infinite.`,
        examinerTrap: String.raw`Contrast with a pure **metal (Cu)** near $0\text{ K}$: free electrons already exist in copper's conduction band, so cooling metals increases conductivity instead!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 13 — CLASS X CH 9 (NCERT): LIGHT — MIRRORS, LENSES & REFRACTION
     ========================================================================== */
  {
    id: 'wi-10-light',
    classLevel: 10,
    chapterNumber: 1,
    chapterLabel: 'NCERT Ch 9',
    chapterTitle: 'Light – Reflection and Refraction',
    chapterRoute: '/study/class-10/1',
    title: 'Mirrors, Lenses & Refraction Twists',
    keywords: [
      'normal incidence glass slab speed wavelength',
      'concave mirror half covered brightness',
      'object inside focus virtual erect magnified',
      'air to glass frequency unchanged bends toward normal',
    ],
    cases: [
      {
        caseId: 'wi-x-normal-incidence',
        buttonLabel: 'Normal Incidence (i = 0°)',
        question:
          String.raw`What happens to ray direction, speed $v$, and wavelength $\lambda$ when light strikes a plane mirror or glass slab perpendicularly ($\angle i = 0^\circ$)?`,
        verdict: 'No Deviation (r = 0°), Yet Speed & Wavelength Still Drop Inside Glass!',
        impacts: [
          {
            label: String.raw`Mirror ($\angle i = 0^\circ$)`,
            change: 'special',
            detail: 'Retraces straight back',
          },
          {
            label: 'Glass Slab Path',
            change: 'unchanged',
            detail: String.raw`Passes straight ($\angle r = 0^\circ$)`,
          },
          {
            label: String.raw`Speed $v$ & $\lambda$`,
            change: 'decrease',
            detail: String.raw`$v = c/n,\; \lambda = \lambda_0/n$ inside`,
          },
        ],
        boardExplanation: String.raw`By Snell’s law ($n_1\sin 0^\circ = n_2\sin r \implies r = 0^\circ$), the ray enters glass **undeviated** (while a mirror reflects it straight back). Even with zero bending, speed drops to $c/n$ and wavelength drops to $\lambda/n$ inside glass.`,
        examinerTrap: String.raw`Board Trick MCQ: "Does refraction occur at $\angle i = 0^\circ$?" Direction stays straight, **yet speed $v$ and $\lambda$ still drop** — never say speed stays $c$ inside glass!`,
      },
      {
        caseId: 'wi-x-mirror-half',
        buttonLabel: 'Mirror Half-Covered',
        question:
          'What happens to the image formed by a concave mirror if the lower half of its reflecting surface is painted dull black?',
        verdict: 'Complete Image Forms at Same Location; Only Brightness Halves',
        impacts: [
          {
            label: 'Image Size & Shape',
            change: 'unchanged',
            detail: 'Full image still forms',
          },
          {
            label: 'Focal Length $f$',
            change: 'unchanged',
            detail: '$f = R/2$ unaffected',
          },
          {
            label: 'Brightness / Intensity',
            change: 'decrease',
            detail: String.raw`Halves ($50\%$ fewer rays)`,
          },
        ],
        boardExplanation: String.raw`Every point on the object still sends rays to the exposed upper half of the mirror, obeying reflection laws to reunite at the exact same image point. Therefore the **full complete image forms**, only dimmer ($50\%$ brightness).`,
        examinerTrap: String.raw`Zero missing limbs or cropped heads! Covering part of a curved mirror or lens NEVER crops the image — it solely reduces light **intensity**!`,
      },
      {
        caseId: 'wi-x-inside-focus',
        buttonLabel: 'Object Inside Focus (u < f)',
        question:
          'What happens to the image nature and orientation when an object is moved inside the focal length ($u < f$) of a concave mirror or convex lens?',
        verdict: 'Image Flips From Real & Inverted to Virtual, Erect & Magnified!',
        impacts: [
          {
            label: 'Image Nature',
            change: 'special',
            detail: 'Real → Virtual (Cannot catch on screen)',
          },
          {
            label: 'Orientation',
            change: 'special',
            detail: 'Inverted → Erect (Upright)',
          },
          {
            label: 'Size ($|m| > 1$)',
            change: 'increase',
            detail: 'Magnified (Dentist / Glass)',
          },
        ],
        boardExplanation: String.raw`When $u < f$, reflected rays (concave mirror) or refracted rays (convex lens) diverge rather than meeting. Appearing to trace backward, they create a **virtual, upright, and enlarged image** (used by dentists and as magnifying glasses).`,
        examinerTrap: String.raw`Verify mirror vs. lens side: for a concave mirror the virtual magnified image forms **behind the mirror**; for a convex lens it forms **on the same side as the object**!`,
      },
      {
        caseId: 'wi-x-air-to-glass',
        buttonLabel: 'Air → Glass Refraction',
        question: String.raw`What happens to direction, speed $v$, wavelength $\lambda$, and frequency $\nu$ when light enters glass ($n = 1.5$) obliquely from air?`,
        verdict: 'Bends Toward Normal; Speed & λ Drop, While Frequency ν Stays Constant!',
        impacts: [
          {
            label: 'Ray Direction',
            change: 'special',
            detail: 'Bends TOWARD normal ($r < i$)',
          },
          {
            label: String.raw`Speed $v$ & $\lambda$`,
            change: 'decrease',
            detail: String.raw`$v = c/n,\; \lambda = \lambda_0/n$`,
          },
          {
            label: String.raw`Frequency $\nu$`,
            change: 'unchanged',
            detail: 'Source-locked (Constant!)',
          },
        ],
        boardExplanation: String.raw`Entering an optically denser medium ($n > 1$) slows light down ($v = c/n$), bending the ray **toward the normal** ($r < i$) and compressing $\lambda$. **Frequency $\nu$ depends strictly on the light source** and stays constant across all media.`,
        examinerTrap: String.raw`#1 Class X Refraction MCQ: Across air $\to$ water $\to$ glass, the ONLY wave property that **NEVER changes is FREQUENCY ($\nu$)**!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 14 — CLASS X CH 10 (NCERT): HUMAN EYE & ATMOSPHERIC SCATTERING
     ========================================================================== */
  {
    id: 'wi-10-eye-optics',
    classLevel: 10,
    chapterNumber: 2,
    chapterLabel: 'NCERT Ch 10',
    chapterTitle: 'The Human Eye and the Colourful World',
    chapterRoute: '/study/class-10/2',
    title: 'Human Eye, Scattering & Prism Recombination',
    keywords: [
      'no atmosphere black sky astronauts scattering',
      'eyeball elongated myopia concave lens',
      'eyeball too short hypermetropia convex lens',
      'inverted second prism newton white light recombination',
    ],
    cases: [
      {
        caseId: 'wi-x-no-atmosphere',
        buttonLabel: 'Earth Had No Atmosphere',
        question:
          'What happens to the colour of the sky during daytime if Earth suddenly lost its surrounding atmosphere?',
        verdict: 'Sky Turns Completely BLACK Even at Noon (No Scattering!)',
        impacts: [
          {
            label: 'Air Scattering',
            change: 'zero',
            detail: 'Zero air/dust particles',
          },
          {
            label: 'Daytime Sky Colour',
            change: 'special',
            detail: 'Jet BLACK (Only sun disc bright)',
          },
          {
            label: 'Star Visibility',
            change: 'special',
            detail: 'Visible beside bright Sun',
          },
        ],
        boardExplanation: String.raw`Our daytime sky appears blue only because fine atmospheric molecules scatter shorter blue wavelengths toward our eyes. With no atmosphere, sunlight passes straight to Earth without sideways scattering — leaving the sky **pitch black**, as astronauts observe in space.`,
        examinerTrap: String.raw`Notice why **danger signals are RED**: red undergoes minimal atmospheric scattering ($\propto 1/\lambda^4$) and penetrates fog/smoke farthest without dispersing!`,
      },
      {
        caseId: 'wi-x-myopia',
        buttonLabel: 'Eyeball Elongated (Myopia)',
        question:
          'What happens to distant vision if the eyeball becomes elongated (or eye lens curvature overly strong), and how is it corrected?',
        verdict: 'Rays Focus IN FRONT of Retina (Myopia) → Corrected With Concave Lens',
        impacts: [
          {
            label: 'Focus Position',
            change: 'special',
            detail: 'IN FRONT of retina',
          },
          {
            label: String.raw`Far Point ($<\infty$)`,
            change: 'decrease',
            detail: 'Moves closer to eye',
          },
          {
            label: 'Correction Lens',
            change: 'special',
            detail: 'CONCAVE ($P < 0$)',
          },
        ],
        boardExplanation: String.raw`In an elongated eyeball (or excessive converging power), parallel rays from distant objects converge **before reaching the retina**, causing blurry distance vision (Myopia). Placing a **concave (diverging) lens** of matching negative power shifts the focus back onto the retina.`,
        examinerTrap: String.raw`Check sign in power prescriptions cleanly: a student wearing **$-2.0\text{ D}$** spectacles is **Myopic** (diverging lens, $f = -50\text{ cm}$)!`,
      },
      {
        caseId: 'wi-x-hypermetropia',
        buttonLabel: 'Eyeball Too Short (Hypermetropia)',
        question:
          'What happens to near reading vision if the eyeball is too short (or lens focal length too long), and how is it corrected?',
        verdict: 'Rays Focus BEHIND Retina (Hypermetropia) → Corrected With Convex Lens',
        impacts: [
          {
            label: 'Focus Position',
            change: 'special',
            detail: 'BEHIND the retina',
          },
          {
            label: String.raw`Near Point ($>25\text{ cm}$)`,
            change: 'increase',
            detail: String.raw`Recedes past $25\text{ cm}$`,
          },
          {
            label: 'Correction Lens',
            change: 'special',
            detail: 'CONVEX ($P > 0$)',
          },
        ],
        boardExplanation: String.raw`A shortened eyeball (or low converging power) forces rays from a book at $25\text{ cm}$ to focus **behind the retina**, blurring near reading. Wearing a **convex (converging) lens** of positive power pre-converges rays onto the retina.`,
        examinerTrap: String.raw`Note aging eyes (**Presbyopia**): weakening ciliary muscles can require **bifocal lenses** (upper concave for far + lower convex for near)!`,
      },
      {
        caseId: 'wi-x-double-prism',
        buttonLabel: 'Inverted Second Prism',
        question:
          'What happens when an identical glass prism is placed in an inverted orientation right behind the first prism splitting white light?',
        verdict: 'Newton’s Recombination — 7 Spectrum Colours Recombine Into White Light!',
        impacts: [
          {
            label: 'Second Prism Deviation',
            change: 'special',
            detail: 'Equal & opposite bending',
          },
          {
            label: 'Emergent Beam',
            change: 'special',
            detail: 'Pure WHITE beam returns',
          },
          {
            label: 'Proof Conclusion',
            change: 'special',
            detail: 'White = 7-colour mix',
          },
        ],
        boardExplanation: String.raw`The first upright prism disperses white light into VIBGYOR (violet bent most, red least). The identical **inverted prism bends the rays back in equal and opposite amounts**, cleanly recombining all 7 colours back into a single beam of white light.`,
        examinerTrap: String.raw`Notice why prisms don't **create** new colours: placing a slit after Prism 1 to pass **ONLY green** into Prism 2 yields green alone!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 15 — CLASS X CH 11 (NCERT): ELECTRICITY & DOMESTIC CIRCUITS
     ========================================================================== */
  {
    id: 'wi-10-electricity',
    classLevel: 10,
    chapterNumber: 3,
    chapterLabel: 'NCERT Ch 11',
    chapterTitle: 'Electricity',
    chapterRoute: '/study/class-10/3',
    title: 'Domestic Wiring, Fuse & Wire Reshaping',
    keywords: [
      'home appliances series vs parallel 220 v',
      'thick copper wire replaces fuse',
      'wire cut 3 equal parts parallel r/9 9x current',
      'length diameter doubled resistance halved',
    ],
    cases: [
      {
        caseId: 'wi-x-series-parallel-home',
        buttonLabel: 'Home Bulbs: Series vs. Parallel',
        question:
          String.raw`What happens if domestic appliances ($220\text{ V}$) are wired in SERIES instead of PARALLEL, and one bulb fuses?`,
        verdict: String.raw`Series: ALL Go Off & Dim ($V$ Splits) | Parallel: Full $220\text{ V}$, Stay Lit!`,
        impacts: [
          {
            label: 'Series: Voltage/Bulb',
            change: 'decrease',
            detail: String.raw`$V$ divides ($< 220\text{ V}$, dim)`,
          },
          {
            label: 'Series: 1 Bulb Fuses',
            change: 'zero',
            detail: 'Entire circuit goes DEAD',
          },
          {
            label: 'Parallel: Full Voltage',
            change: 'unchanged',
            detail: String.raw`Each gets $220\text{ V}$ + own switch`,
          },
        ],
        boardExplanation: String.raw`In series, all devices share one current loop (so 1 break turns **everything off**) and divide supply voltage ($V = V_1 + V_2$), making bulbs dim. Parallel wiring gives each appliance full **$220\text{ V}$**, independent switching, and uninterrupted siblings.`,
        examinerTrap: String.raw`Also recall resistance addition: total circuit resistance $R_{\text{eq}}$ drops in parallel, allowing high-power heaters and low-power LEDs to draw their own rated currents!`,
      },
      {
        caseId: 'wi-x-copper-fuse',
        buttonLabel: 'Copper Wire Replaces Fuse',
        question:
          'What happens if an electrician mistakenly replaces a blown tin-lead alloy fuse wire with a thick copper wire?',
        verdict: 'Refuses to Melt During Short Circuit → Appliances Burn & Fire Hazard!',
        impacts: [
          {
            label: 'Fuse Melting Point',
            change: 'increase',
            detail: String.raw`Copper ($1085^\circ\text{C}$) won’t melt`,
          },
          {
            label: 'Fuse Resistance',
            change: 'decrease',
            detail: 'Too low ($I^2 R t$ weak)',
          },
          {
            label: 'Overload Outcome',
            change: 'special',
            detail: 'Wiring overheats / Burns!',
          },
        ],
        boardExplanation: String.raw`A safety fuse must have a **low melting point** and suitable high resistivity so Joule heat ($I^2Rt$) melts it promptly above rated current. Thick copper has very high melting point and low resistance, allowing dangerous fault surges to burn appliances.`,
        examinerTrap: String.raw`Remember TWO fuse essentials in exams: fuse wire ALWAYS sits in series on the **LIVE (phase) wire** and is graded by **current rating ($5\text{ A} / 15\text{ A}$)**, not length!`,
      },
      {
        caseId: 'wi-x-wire-cut-3-parallel',
        buttonLabel: 'Cut in 3 Parts (Parallel)',
        question:
          'What happens to equivalent resistance and current if a wire of resistance $R$ is cut into $3$ equal pieces and joined in parallel?',
        verdict: String.raw`Resistance Drops 9× ($R_{\text{eq}} = R / 9$); Current Scales 9× at Same Voltage!`,
        impacts: [
          {
            label: 'Each Piece $R_i$',
            change: 'decrease',
            detail: '$R / 3$',
          },
          {
            label: String.raw`Parallel $R_{\text{eq}}$`,
            change: 'decrease',
            detail: String.raw`$R_{\text{eq}} = \frac{R/3}{3} = \frac{R}{9}$`,
          },
          {
            label: 'Circuit Current $I$',
            change: 'increase',
            detail: String.raw`$9\times$ larger at fixed $V$`,
          },
        ],
        boardExplanation: String.raw`Cutting a uniform wire into $n = 3$ equal segments reduces each piece's resistance to $\frac{R}{3}$. Connecting those $3$ identical segments in parallel gives $R_{\text{eq}} = \frac{R/3}{3} = \frac{R}{9}$ (general rule $R/n^2$), drawing $9\times$ current.`,
        examinerTrap: String.raw`Double-check the step! Students stop at $R/3$ (forgetting parallel division by $3$) or multiply by $3$: cutting + parallel ALWAYS divides original $R$ by **$n^2$**!`,
      },
      {
        caseId: 'wi-x-length-diam-2x',
        buttonLabel: 'Length & Diameter Doubled',
        question: String.raw`What happens to resistance $R$ and resistivity $\rho$ of a cylindrical resistor if BOTH its length and diameter are doubled ($L \to 2L, d \to 2d$)?`,
        verdict: 'Resistance Halves (R → R / 2); Resistivity ρ Stays Unchanged',
        impacts: [
          {
            label: String.raw`Area $A \propto d^2$`,
            change: 'increase',
            detail: '$4A$ (Quadruples!)',
          },
          {
            label: 'Resistance $R$',
            change: 'decrease',
            detail: String.raw`$R' = \rho\frac{2L}{4A} = \frac{R}{2}$`,
          },
          {
            label: String.raw`Resistivity $\rho$`,
            change: 'unchanged',
            detail: 'Material property',
          },
        ],
        boardExplanation: String.raw`Doubling diameter doubles radius ($r \to 2r$), multiplying area $A = \pi r^2$ by **$4$**. Substituting $L' = 2L$ and $A' = 4A$ into $R = \rho\frac{L}{A}$ yields $R' = \frac{2}{4}R = \frac{R}{2}$, while resistivity $\rho$ remains unaffected.`,
        examinerTrap: String.raw`Here $L$ and $d$ change **independently** (NOT stretching with constant volume!) — doubling area factor ($4A$) outweighs doubling $L$ ($2L$), halving $R$!`,
      },
    ],
  },

  /* ==========================================================================
     CARD 16 — CLASS X CH 12 (NCERT): MAGNETIC EFFECTS & DOMESTIC SAFETY
     ========================================================================== */
  {
    id: 'wi-10-magnetism-safety',
    classLevel: 10,
    chapterNumber: 4,
    chapterLabel: 'NCERT Ch 12',
    chapterTitle: 'Magnetic Effects of Electric Current',
    chapterRoute: '/study/class-10/4',
    title: 'Magnetic Fields & Domestic Safety Twists',
    keywords: [
      'two magnetic field lines intersect compass two directions',
      'current reversed doubled distance wire right hand thumb rule',
      'live wire touches neutral short circuit fuse mcb',
      'metal appliance not earthed electric shock green earth wire',
    ],
    cases: [
      {
        caseId: 'wi-x-mag-intersect',
        buttonLabel: 'Field Lines Intersect',
        question:
          'What happens if two magnetic field lines around a bar magnet or current wire appear to cross each other?',
        verdict: 'Impossible — A Compass Needle Cannot Point in Two Directions at Once!',
        impacts: [
          {
            label: 'Compass Needle Direction',
            change: 'impossible',
            detail: 'Must point 2 ways at 1 point',
          },
          {
            label: 'Field Crossing',
            change: 'impossible',
            detail: 'Never intersect anywhere',
          },
        ],
        boardExplanation: String.raw`Magnetic field lines show the direction a small compass north pole points. If two lines crossed at a point, a compass placed there would have to point along **two different tangents simultaneously**, which is impossible.`,
        examinerTrap: String.raw`Keep the Class X vs. Class XII nuance ready: in Class X, directly cite **"a compass needle would point in two directions at one point, which is impossible"**!`,
      },
      {
        caseId: 'wi-x-wire-i-reversed-2x',
        buttonLabel: 'I Reversed / Doubled in Wire',
        question:
          'What happens to the magnetic field around a straight wire if (a) current direction reverses, (b) current $I$ doubles, or (c) distance $r$ doubles?',
        verdict: 'Reversing I Flips B Circle Direction | 2I → 2B (↑) | 2r → B / 2 (↓)',
        impacts: [
          {
            label: 'Current Reversed',
            change: 'special',
            detail: 'CW ↔ CCW circle flips',
          },
          {
            label: 'Current Doubled ($2I$)',
            change: 'increase',
            detail: String.raw`Field doubles ($B \propto I$)`,
          },
          {
            label: 'Distance Doubled ($2r$)',
            change: 'decrease',
            detail: String.raw`Field halves ($B \propto 1/r$)`,
          },
        ],
        boardExplanation: String.raw`By Maxwell’s Right-Hand Thumb Rule, reversing current swaps concentric circle sense (clockwise $\leftrightarrow$ anticlockwise). Magnitude satisfies $B \propto \frac{I}{r}$: doubling $I$ doubles compass deflection, while moving twice as far away ($2r$) halves $B$.`,
        examinerTrap: String.raw`Do NOT drop distance with $1/r^2$! For a long straight wire, concentric field lines weaken linearly with inverse radius ($B \propto 1/r$)!`,
      },
      {
        caseId: 'wi-x-short-circuit',
        buttonLabel: 'Live Touches Neutral (Short)',
        question:
          'What happens to circuit resistance and current when damaged insulation causes the live wire to touch the neutral wire directly?',
        verdict: 'Resistance Plunges Near Zero → Massive Current Surge Trips Fuse/MCB!',
        impacts: [
          {
            label: 'Circuit Resistance $R$',
            change: 'decrease',
            detail: String.raw`Drops abruptly ($\approx 0\,\Omega$)`,
          },
          {
            label: 'Fault Current $I = V/R$',
            change: 'increase',
            detail: String.raw`Surges violently ($\uparrow\uparrow$)`,
          },
          {
            label: 'Protection Action',
            change: 'special',
            detail: 'Fuse melts / MCB trips',
          },
        ],
        boardExplanation: String.raw`Direct contact between live ($220\text{ V}$) and neutral ($0\text{ V}$) bypasses all appliances (**Short Circuit**), plummeting resistance nearly to zero. Ohm’s law ($I = V/R$) triggers an enormous current spike; Joule heat instantly melts the fuse / trips MCB.`,
        examinerTrap: String.raw`**Short Circuit vs. Overloading:** Short circuit occurs from direct live–neutral contact, whereas **overloading** draws excess current by plugging too many high-power appliances into one socket!`,
      },
      {
        caseId: 'wi-x-no-earth-wire',
        buttonLabel: 'Metal Body Not Earthed',
        question:
          'What happens if a metallic-body electric iron/toaster operates without a green earth connection and its internal live wire touches the casing?',
        verdict: 'Metal Body Hits 220 V — User Suffers Severe Electric Shock!',
        impacts: [
          {
            label: 'Casing Potential',
            change: 'increase',
            detail: String.raw`Rises to $220\text{ V}$ live`,
          },
          {
            label: 'Earth Escape Path',
            change: 'zero',
            detail: 'No ground path → human shock',
          },
          {
            label: 'With Earth Wire',
            change: 'special',
            detail: 'Low-$R$ ground trips fuse safely',
          },
        ],
        boardExplanation: String.raw`Without an earth wire, a fault puts the entire metallic body at **$220\text{ V}$**, shocking anyone who touches it. A proper **green earth wire** holds the casing at earth potential ($0\text{ V}$) and channels heavy fault current to blow the fuse safely.`,
        examinerTrap: String.raw`Note why plastic-body fans have only 2 pins while metal irons use **3-pin plugs** (thick top pin = Earth): only exposed conductive metal casings need earthing!`,
      },
    ],
  },
];
