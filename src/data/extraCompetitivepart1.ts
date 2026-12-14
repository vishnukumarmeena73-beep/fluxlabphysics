import { PhysicsEntry } from './types';

/* ==========================================================================
   EXTRA COMPETITIVE & REFERENCE PROBLEMS — PART 1 (CLASS XII CHAPTERS 1 TO 7)
   2 Additional CBSE-Competency & University Reference Problems per Chapter
   ========================================================================== */

export const EXTRA_COMPETITIVE_PART1_ENTRIES: PhysicsEntry[] = [
  /* ------------------------------------------------------------------------
     CHAPTER 1: ELECTRIC CHARGES AND FIELDS (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-1-comp-3',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'Reference & Competitive Edge',
    title:
      'Electric Flux Through a Sphere Enclosing a Partial Arc of a Uniformly Charged Ring & Dipole–Point Charge System',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
**(A) Sphere Enclosing an Electric Dipole and a Point Charge:** A closed Gaussian spherical surface $S$ of radius $R$ encloses an electric dipole of dipole moment $\\vec{p}$ (charges $+q$ and $-q$ separated by $2a < R$) along with an isolated point charge $+Q$ placed at an off-center point inside $S$, while an external point charge $+2Q$ lies outside $S$ at distance $2R$ from the center. Find the net electric flux $\\Phi_E$ through $S$.

**(B) Uniformly Charged Ring Intersecting a Gaussian Sphere:** A thin non-conducting circular ring of radius $R$ carries a uniform total positive charge $+Q$. An imaginary Gaussian sphere of the same radius $R$ is constructed with its center $O'$ lying directly on the circumference (rim) of the charged ring. Using geometric symmetry and Gauss’s Law, determine the fraction of the ring’s charge enclosed inside the sphere and the total electric flux $\\Phi_E$ threading the sphere.
[/STATEMENT]

[DERIVATION]
**Part (A): Flux Due to Enclosed Dipole ($\\pm q$), Internal Charge ($+Q$), and External Charge ($+2Q$):**
1. **Total Charge Enclosed Within the Gaussian Surface $S$:**
   By the additive property of electric charge, the net charge inside the spherical surface $S$ is:
   $$Q_{\\text{enc}} = (+q - q)_{\\text{dipole}} + Q_{\\text{internal}} = 0 + Q = +Q$$
   The external charge $+2Q$ lies outside $S$; every electric field line from $+2Q$ that enters $S$ also exits $S$, contributing **zero net flux**.

2. **Net Electric Flux by Gauss’s Law:**
   $$\\Phi_E = \\oint_S \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0}$$

---

**Part (B): Uniformly Charged Ring of Radius $R$ Intersecting a Sphere of Radius $R$:**
1. **Chord Geometry of Two Equal Circles of Radius $R$:**
   Let the circular ring have center $C$ and radius $R$, and let the Gaussian sphere have center $O'$ on the rim of the ring (so the distance between centers is $CO' = R$) and radius $R$.
   Let $A$ and $B$ be the two intersection points where the ring pierces the surface of the Gaussian sphere.
   - In $\\triangle CO'A$:
     $$CA = R \\text{ (radius of ring)}, \\qquad O'A = R \\text{ (radius of sphere)}, \\qquad CO' = R$$
     Hence $\\triangle CO'A$ is an **equilateral triangle**, which gives:
     $$\\angle ACO' = 60^{\\circ} = \\frac{\\pi}{3}\\text{ rad}$$
   - By symmetry across the line of centers $CO'$, $\\triangle CO'B$ is also an equilateral triangle with $\\angle BCO' = 60^{\\circ} = \\frac{\\pi}{3}\\text{ rad}$.

2. **Central Angle Subtended by the Enclosed Arc $AO'B$ at the Ring Center $C$:**
   $$\\theta_{\\text{enc}} = \\angle ACB = \\angle ACO' + \\angle BCO' = 60^{\\circ} + 60^{\\circ} = 120^{\\circ} = \\frac{2\\pi}{3}\\text{ rad}$$
   Since the full circumference of the ring corresponds to an angle of $360^{\\circ} = 2\\pi\\text{ rad}$ and carries uniform linear charge density $\\lambda = \\frac{Q}{2\\pi R}$, the fraction of the ring lying inside the sphere is:
   $$f = \\frac{\\theta_{\\text{enc}}}{2\\pi} = \\frac{120^{\\circ}}{360^{\\circ}} = \\frac{1}{3}$$

3. **Enclosed Charge ($Q_{\\text{enc}}$) and Electric Flux ($\\Phi_E$):**
   $$Q_{\\text{enc}} = \\frac{1}{3}Q \\implies \\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} = \\frac{Q}{3\\varepsilon_0}$$
[/DERIVATION]

[RESULT]
$$\\text{(A) } \\Phi_E = \\frac{Q}{\\varepsilon_0}; \\qquad \\text{(B) } \\theta_{\\text{enc}} = 120^{\\circ}, \\quad Q_{\\text{enc}} = \\frac{Q}{3}, \\quad \\Phi_E = \\frac{Q}{3\\varepsilon_0}$$
[/RESULT]

[TIP]
**CBSE Competency Distinction:** While the **net flux** $\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A}$ depends only on the enclosed charge $Q_{\\text{enc}}$, the **electric field vector $\\vec{E}$** at any individual point on the Gaussian surface is the resultant field due to **all charges** (both inside and outside the Gaussian surface).
[/TIP]`,
  },

  {
    id: 'xii-1-comp-4',
    classLevel: 'XII',
    chapterNum: 1,
    category: 'Reference & Competitive Edge',
    title:
      'Electrostatic Equilibrium of Suspended Charged Pith Balls & Immersion in a Dielectric Liquid',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
Two identical small conducting spheres (pith balls), each of mass $m$, density $\\rho_b$, and charge $q$, are suspended from a common point $O$ by two insulating silk threads each of length $l$. In air, the threads make a steady equilibrium angle $\\theta$ with the vertical ($2\\theta$ between the strings).
(a) Derive the equilibrium relation for $\\tan\\theta$, the charge $q$, and the tension $T$ in each thread.
(b) When the entire system is completely immersed in an insulating dielectric liquid of mass density $\\rho_l$ ($\\rho_l < \\rho_b$) and dielectric constant (relative permittivity) $K$, the angle $\\theta$ of divergence between the threads remains **unchanged**. Prove that the dielectric constant of the liquid is:
$$K = \\frac{\\varepsilon}{\\varepsilon_0} = \\frac{\\rho_b}{\\rho_b - \\rho_l}$$
[/STATEMENT]

[DERIVATION]
**Part (a): Equilibrium of the Charged Pith Balls in Air (or Vacuum):**
Let each thread of length $l$ make an angle $\\theta$ with the vertical. The horizontal separation between the two pith balls in equilibrium is:
$$r = 2 l \\sin\\theta$$
Three forces act on each ball in equilibrium:
1. Downward gravitational weight $W = m g$,
2. Horizontal outward Coulomb repulsion $F_e = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q^2}{r^2} = \\frac{q^2}{16\\pi\\varepsilon_0 l^2 \\sin^2\\theta}$,
3. Thread tension $T$ acting along the string at angle $\\theta$ to the vertical.

Resolving tension $T$ into vertical and horizontal components:
$$T\\cos\\theta = m g \\quad \\text{--- (1)}$$
$$T\\sin\\theta = F_e = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q^2}{(2 l \\sin\\theta)^2} \\quad \\text{--- (2)}$$
Dividing equation (2) by equation (1):
$$\\tan\\theta = \\frac{F_e}{m g} = \\frac{q^2}{16\\pi\\varepsilon_0 m g l^2 \\sin^2\\theta} \\implies q = 4 l \\sin\\theta \\sqrt{\\pi\\varepsilon_0 m g \\tan\\theta}$$
And the tension in the thread is $T = \\frac{m g}{\\cos\\theta} = \\sqrt{(mg)^2 + F_e^2}$.

---

**Part (b): Equilibrium After Immersion in Dielectric Liquid ($\\rho_l, K$):**
When the pith balls of volume $V = \\frac{m}{\\rho_b}$ are submerged in the dielectric liquid of density $\\rho_l$ and relative permittivity $K$:
1. **Reduction in Electrostatic Force due to Dielectric Screening:**
   Since the separation $r = 2 l \\sin\\theta$ is unchanged (angle $\\theta$ remains the same), the electrostatic repulsion in the medium becomes:
   $$F_e' = \\frac{F_e}{K} = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{q^2}{r^2}$$

2. **Reduction in Apparent Weight due to Upward Buoyancy (Archimedes’ Principle):**
   The liquid exerts an upward buoyant upthrust $F_B = V \\rho_l g$, so the effective downward weight $W_{\\text{eff}}$ is:
   $$W_{\\text{eff}} = m g - F_B = V \\rho_b g - V \\rho_l g = V g(\\rho_b - \\rho_l) = m g\\left(1 - \\frac{\\rho_l}{\\rho_b}\\right)$$

3. **Unchanged Divergence Angle Condition ($\\tan\\theta' = \\tan\\theta$):**
   In the liquid, the new equilibrium condition is:
   $$\\tan\\theta' = \\frac{F_e'}{W_{\\text{eff}}} = \\frac{F_e / K}{m g\\left(1 - \\frac{\\rho_l}{\\rho_b}\\right)}$$
   Since $\\theta' = \\theta \\implies \\tan\\theta' = \\tan\\theta = \\frac{F_e}{m g}$, we equate the two expressions:
   $$\\frac{F_e}{m g} = \\frac{F_e}{K m g\\left(1 - \\frac{\\rho_l}{\\rho_b}\\right)} \\implies K\\left(1 - \\frac{\\rho_l}{\\rho_b}\\right) = 1$$
   Solving for $K$:
   $$K = \\frac{1}{1 - \\frac{\\rho_l}{\\rho_b}} = \\frac{\\rho_b}{\\rho_b - \\rho_l}$$
[/DERIVATION]

[RESULT]
$$\\tan\\theta = \\frac{F_e}{m g}, \\qquad K = \\frac{\\varepsilon}{\\varepsilon_0} = \\frac{\\rho_b}{\\rho_b - \\rho_l}$$
[/RESULT]

[TIP]
**Free-Fall / Satellite Variant (Zero Gravity $g_{\\text{eff}} = 0$):** If this pendulum apparatus is taken into an orbiting artificial satellite (weightlessness, $g_{\\text{eff}} = 0$), the balls experience only mutual electrostatic repulsion and pull the strings completely taut in opposite directions, so the angle between the two threads becomes $2\\theta = 180^{\\circ}$ ($r = 2l$) and the tension in each string is $T = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q^2}{(2l)^2}$.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 2: ELECTROSTATIC POTENTIAL AND CAPACITANCE (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-2-comp-3',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'Reference & Competitive Edge',
    title:
      'Charge Redistribution, Common Potential & Energy Loss When Charged Capacitors Are Connected with Same vs. Opposite Polarity',
    sourceBadge: 'Young & Freedman — University Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
Two capacitors of capacitances $C_1$ and $C_2$ are separately charged to potentials $V_1$ and $V_2$ respectively, disconnected from their charging batteries, and then connected in parallel with each other.
(a) Derive the **common potential ($V_c$)**, final charges ($Q_1', Q_2'$), and **loss of electrostatic energy ($\\Delta U$)** when plates of **like polarity** (positive to positive) are connected together.
(b) Derive the corresponding expressions when plates of **opposite polarity** (positive plate of $C_1$ to negative plate of $C_2$) are connected together, and compare the energy lost in both configurations.
[/STATEMENT]

[DERIVATION]
**Initial State Before Connection:**
- Initial charges: $Q_1 = C_1 V_1$ and $Q_2 = C_2 V_2$.
- Total initial electrostatic energy stored in the two isolated capacitors:
  $$U_i = \\frac{1}{2}C_1 V_1^2 + \\frac{1}{2}C_2 V_2^2$$

---

**Case (a): Connection of Like Polarity Plates (Positive to Positive, Negative to Negative):**
1. **Conservation of Total Charge:**
   Charge redistributes until both capacitors reach a common potential $V_c$:
   $$Q_{\\text{total}} = Q_1 + Q_2 = C_1 V_1 + C_2 V_2 = (C_1 + C_2)V_c$$
   $$V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$$
   The final charges on the two capacitors are $Q_1' = C_1 V_c$ and $Q_2' = C_2 V_c$ (so $\\frac{Q_1'}{Q_2'} = \\frac{C_1}{C_2}$).

2. **Final Electrostatic Energy ($U_f$) & Energy Loss ($\\Delta U_{\\text{like}}$):**
   $$U_f = \\frac{1}{2}(C_1 + C_2)V_c^2 = \\frac{(C_1 V_1 + C_2 V_2)^2}{2(C_1 + C_2)}$$
   Subtracting $U_f$ from $U_i$:
   $$\\Delta U_{\\text{like}} = U_i - U_f = \\left(\\frac{1}{2}C_1 V_1^2 + \\frac{1}{2}C_2 V_2^2\\right) - \\frac{(C_1 V_1 + C_2 V_2)^2}{2(C_1 + C_2)}$$
   $$\\Delta U_{\\text{like}} = \\frac{C_1^2 V_1^2 + C_1 C_2 V_1^2 + C_1 C_2 V_2^2 + C_2^2 V_2^2 - (C_1^2 V_1^2 + 2 C_1 C_2 V_1 V_2 + C_2^2 V_2^2)}{2(C_1 + C_2)}$$
   $$\\Delta U_{\\text{like}} = \\frac{C_1 C_2}{2(C_1 + C_2)}(V_1 - V_2)^2 \\ge 0$$

---

**Case (b): Connection of Opposite Polarity Plates (Positive of $C_1$ to Negative of $C_2$):**
1. **Conservation of Net Charge (Algebraic Sum):**
   When opposite plates are joined, positive charge $+Q_1$ partially neutralizes negative charge $-Q_2$, leaving net charge:
   $$Q_{\\text{net}} = |Q_1 - Q_2| = |C_1 V_1 - C_2 V_2|$$
   Hence the common potential $V_c'$ is:
   $$V_c' = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2}$$
   *(Note: If $C_1 V_1 = C_2 V_2$, the two charges completely neutralize each other and $V_c' = 0$!)*

2. **Final Electrostatic Energy ($U_f'$) & Energy Loss ($\\Delta U_{\\text{opp}}$):**
   Replacing $V_2$ by $-V_2$ in the energy difference formula:
   $$U_f' = \\frac{(C_1 V_1 - C_2 V_2)^2}{2(C_1 + C_2)}$$
   $$\\Delta U_{\\text{opp}} = U_i - U_f' = \\frac{C_1 C_2}{2(C_1 + C_2)}(V_1 + V_2)^2$$
[/DERIVATION]

[RESULT]
$$\\text{Like Polarity: } V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}, \\quad \\Delta U = \\frac{C_1 C_2}{2(C_1 + C_2)}(V_1 - V_2)^2$$
$$\\text{Opposite Polarity: } V_c' = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2}, \\quad \\Delta U' = \\frac{C_1 C_2}{2(C_1 + C_2)}(V_1 + V_2)^2$$
[/RESULT]

[TIP]
**Where Does the Lost Energy $\\Delta U$ Go?** Even if the connecting wires have negligible resistance, the energy $\\Delta U$ is dissipated as **Joule heat** ($\\int I^2 R\\,dt$) in the connecting wires, sparking at the switch contacts, and **electromagnetic radiation** emitted by the transient surge current during redistribution.
[/TIP]`,
  },

  {
    id: 'xii-2-comp-4',
    classLevel: 'XII',
    chapterNum: 2,
    category: 'Reference & Competitive Edge',
    title:
      'Parallel-Plate Capacitor Partitioned by Two Dielectric Slabs ($K_1, K_2$): Distance-Split (Series) vs. Area-Split (Parallel)',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A parallel-plate capacitor has plate area $A$, plate separation $d$, and air capacitance $C_0 = \\frac{\\varepsilon_0 A}{d}$. Derive the equivalent capacitance of the system in the following two dielectric filling configurations:
(a) **Configuration I (Thickness / Distance Split):** Two dielectric slabs of dielectric constants $K_1$ and $K_2$, each of plate area $A$ and thickness $d/2$, are stacked one on top of the other to fill the space between the plates.
(b) **Configuration II (Area Split):** Two dielectric slabs of dielectric constants $K_1$ and $K_2$, each of thickness $d$ and cross-sectional area $A/2$, are inserted side-by-side between the plates.
Also prove that for any $K_1 \\neq K_2$, $C_{\\text{parallel}} > C_{\\text{series}}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Configuration I — Thickness Split ($d_1 = d_2 = d/2$, Area $= A$) $\\implies$ Series Combination:**
1. **Why It Behaves as Two Capacitors in Series:**
   The interface plane at distance $d/2$ parallel to the conducting plates is an **equipotential surface**, and the same electric displacement flux (induced charge $Q$) threads sequentially through slab $1$ ($K_1$) and slab $2$ ($K_2$). The total potential difference between the plates is $V = V_1 + V_2 = E_1(d/2) + E_2(d/2)$.
2. **Individual Capacitances ($C_1$ and $C_2$):**
   Each slab has area $A$ and thickness $d/2$:
   $$C_1 = \\frac{K_1 \\varepsilon_0 A}{d/2} = \\frac{2 K_1 \\varepsilon_0 A}{d} = 2 K_1 C_0, \\qquad C_2 = \\frac{K_2 \\varepsilon_0 A}{d/2} = \\frac{2 K_2 \\varepsilon_0 A}{d} = 2 K_2 C_0$$
3. **Equivalent Capacitance ($C_{\\text{series}}$):**
   $$\\frac{1}{C_{\\text{series}}} = \\frac{1}{C_1} + \\frac{1}{C_2} = \\frac{d}{2\\varepsilon_0 A}\\left(\\frac{1}{K_1} + \\frac{1}{K_2}\\right) = \\frac{d}{2\\varepsilon_0 A}\\left(\\frac{K_1 + K_2}{K_1 K_2}\\right)$$
   $$C_{\\text{series}} = \\frac{2\\varepsilon_0 A}{d}\\left(\\frac{K_1 K_2}{K_1 + K_2}\\right) = C_0 \\left(\\frac{2 K_1 K_2}{K_1 + K_2}\\right)$$
   Thus, the effective dielectric constant $K_{\\text{eff, series}} = \\frac{2 K_1 K_2}{K_1 + K_2}$ is the **harmonic mean** of $K_1$ and $K_2$.

---

**Part (b): Configuration II — Area Split ($A_1 = A_2 = A/2$, Thickness $= d$) $\\implies$ Parallel Combination:**
1. **Why It Behaves as Two Capacitors in Parallel:**
   Both dielectric slabs are connected directly between the **same two conducting plates**, so both experience the exact same potential difference $V$ across thickness $d$, while the total charge splits as $Q = Q_1 + Q_2$.
2. **Individual Capacitances ($C_1'$ and $C_2'$):**
   Each slab has area $A/2$ and thickness $d$:
   $$C_1' = \\frac{K_1 \\varepsilon_0 (A/2)}{d} = \\frac{K_1}{2}C_0, \\qquad C_2' = \\frac{K_2 \\varepsilon_0 (A/2)}{d} = \\frac{K_2}{2}C_0$$
3. **Equivalent Capacitance ($C_{\\text{parallel}}$):**
   $$C_{\\text{parallel}} = C_1' + C_2' = \\frac{\\varepsilon_0 A}{2d}(K_1 + K_2) = C_0\\left(\\frac{K_1 + K_2}{2}\\right)$$
   Thus, the effective dielectric constant $K_{\\text{eff, parallel}} = \\frac{K_1 + K_2}{2}$ is the **arithmetic mean** of $K_1$ and $K_2$.

---

**Part (c): Proof That $C_{\\text{parallel}} > C_{\\text{series}}$ for $K_1 \\neq K_2$:**
Taking the difference between the arithmetic mean and harmonic mean:
$$K_{\\text{eff, parallel}} - K_{\\text{eff, series}} = \\frac{K_1 + K_2}{2} - \\frac{2 K_1 K_2}{K_1 + K_2} = \\frac{(K_1 + K_2)^2 - 4 K_1 K_2}{2(K_1 + K_2)} = \\frac{(K_1 - K_2)^2}{2(K_1 + K_2)} > 0$$
Hence $C_{\\text{parallel}} > C_{\\text{series}}$ whenever $K_1 \\neq K_2$.
[/DERIVATION]

[RESULT]
$$C_{\\text{series}} = \\frac{2\\varepsilon_0 A}{d}\\left(\\frac{K_1 K_2}{K_1 + K_2}\\right), \\qquad C_{\\text{parallel}} = \\frac{\\varepsilon_0 A}{2d}(K_1 + K_2), \\qquad \\frac{C_{\\text{parallel}}}{C_{\\text{series}}} = \\frac{(K_1 + K_2)^2}{4 K_1 K_2} > 1$$
[/RESULT]

[TIP]
**Quick Board Shortcut (AM–HM Rule):**
- **Slabs split along distance $d$ ($d/2, d/2$):** $K_{\\text{eff}} = \\frac{2 K_1 K_2}{K_1 + K_2}$ (Harmonic Mean).
- **Slabs split along area $A$ ($A/2, A/2$):** $K_{\\text{eff}} = \\frac{K_1 + K_2}{2}$ (Arithmetic Mean).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 3: CURRENT ELECTRICITY (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-3-comp-3',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'Reference & Competitive Edge',
    title:
      'Maximum Power Transfer Theorem for a Practical Cell ($E, r$): Proof, $P_{\\max} = E^2/(4r)$ & Efficiency at Maximum Power',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A practical cell of EMF $E$ and internal resistance $r$ is connected across a variable external load resistor $R$.
(a) Derive an expression for the electrical power $P(R)$ delivered to the external load resistor $R$, and prove (both by calculus and by algebraic completing-the-square) that the power transferred to the load is **maximum** when the external load resistance equals the internal resistance of the cell ($R = r$).
(b) Find the maximum power $P_{\\max}$ and calculate the electrical efficiency $\\eta$ of the cell under maximum power transfer conditions.
[/STATEMENT]

[DERIVATION]
**Part (a): Derivation of Load Power $P(R)$ and Condition for Maximum Power ($R = r$):**
1. **Circuit Current and Load Power:**
   By Ohm's law for the complete circuit of total resistance $R + r$, the steady current is:
   $$I = \\frac{E}{R + r}$$
   The electrical power delivered to (and dissipated as heat in) the external load resistor $R$ is:
   $$P(R) = I^2 R = \\frac{E^2 R}{(R + r)^2}$$
   Notice that at both extremes $R \\to 0$ (short circuit) and $R \\to \\infty$ (open circuit), the load power vanishes ($P = 0$).

2. **Method 1 — Algebraic Proof (Without Calculus):**
   Rewrite the denominator $(R + r)^2$ using the identity $(R + r)^2 = (R - r)^2 + 4 R r$:
   $$P(R) = \\frac{E^2 R}{(R - r)^2 + 4 R r} = \\frac{E^2}{\\frac{(R - r)^2}{R} + 4r}$$
   Since $\\frac{(R - r)^2}{R} \\ge 0$ for all $R > 0$, the denominator is **minimum** (and hence $P(R)$ is **maximum**) when $(R - r)^2 = 0$, i.e.:
   $$R = r$$

3. **Method 2 — Calculus Proof ($\\frac{dP}{dR} = 0$):**
   Differentiating $P(R) = E^2 R (R + r)^{-2}$ with respect to $R$:
   $$\\frac{dP}{dR} = E^2 \\left[ \\frac{(R + r)^2(1) - R \\cdot 2(R + r)}{(R + r)^4} \\right] = E^2 \\left[ \\frac{r - R}{(R + r)^3} \\right]$$
   Setting $\\frac{dP}{dR} = 0$ gives $r - R = 0 \\implies R = r$ (and at $R = r$, $\\frac{d^2 P}{dR^2} = -\\frac{E^2}{8r^3} < 0$, confirming a strict maximum).

---

**Part (b): Maximum Power ($P_{\\max}$) & Efficiency ($\\eta$) at $R = r$:**
1. **Maximum Power Delivered to Load ($P_{\\max}$):**
   Substituting $R = r$ into $P(R)$:
   $$P_{\\max} = \\frac{E^2 r}{(r + r)^2} = \\frac{E^2}{4r}$$
   At $R = r$, the terminal voltage across the cell is $V = I R = \\frac{E}{2r}\\cdot r = \\frac{E}{2}$ (exactly half the EMF).

2. **Electrical Efficiency ($\\eta$) of the Source:**
   The efficiency $\\eta$ is the ratio of useful power delivered to the external load ($P_{\\text{load}} = I^2 R$) to the total power generated by the cell ($P_{\\text{total}} = E I = I^2(R + r)$):
   $$\\eta = \\frac{P_{\\text{load}}}{P_{\\text{total}}} = \\frac{I^2 R}{I^2(R + r)} = \\frac{R}{R + r} = \\frac{V}{E}$$
   At maximum power transfer ($R = r$):
   $$\\eta = \\frac{r}{r + r} = \\frac{1}{2} = 50\\%$$
   (The remaining $50\\%$ of the total power $P_{\\text{internal}} = \\frac{E^2}{4r}$ is dissipated inside the cell’s internal resistance $r$).
[/DERIVATION]

[RESULT]
$$R = r \\implies P_{\\max} = \\frac{E^2}{4r}, \\qquad V_{\\text{terminal}} = \\frac{E}{2}, \\qquad \\eta = \\frac{R}{R + r} = 50\\%$$
[/RESULT]

[TIP]
**TwoDistinct Two-Load Values Giving the Same Power ($R_1 R_2 = r^2$):** If two different external resistances $R_1$ and $R_2$ draw the **same** electrical power $P_1 = P_2$ from a cell of internal resistance $r$, then $\\frac{E^2 R_1}{(R_1 + r)^2} = \\frac{E^2 R_2}{(R_2 + r)^2}$, which simplifies directly to:
$$r = \\sqrt{R_1 R_2}$$
(Internal resistance is the geometric mean of $R_1$ and $R_2$!).
[/TIP]`,
  },

  {
    id: 'xii-3-comp-4',
    classLevel: 'XII',
    chapterNum: 3,
    category: 'Reference & Competitive Edge',
    title:
      'Equivalent Resistance of a 12-Resistor Cubical Wire Network (Body Diagonal, Face Diagonal & Edge) via Symmetry & KCL',
    sourceBadge: 'Halliday, Resnick & Walker / NCERT Exemplar',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
Twelve identical resistors, each of resistance $R$, are joined to form the $12$ edges of a skeleton cube $ABCDEFGH$. A steady current $I$ enters at one corner $A$.
(a) Using 3-fold rotational symmetry and Kirchhoff’s Junction & Loop Rules, derive the equivalent resistance $R_{AG} = \\frac{5}{6}R$ between two **diagonally opposite body-diagonal corners** $A$ and $G$.
(b) Also state and compare the equivalent resistance across a **face diagonal** ($R_{AC} = \\frac{3}{4}R$) and across a **single cube edge** ($R_{AB} = \\frac{7}{12}R$).
[/STATEMENT]

[DERIVATION]
**Part (a): Equivalent Resistance Across the Body Diagonal $AG$ ($R_{AG}$):**
Let a battery of EMF $V$ send a total current $I$ into corner $A$ and collect current $I$ out of the body-diagonal opposite corner $G$.

1. **Step 1 — Current Division at Entry Node $A$ ($3$ Symmetric Edges):**
   Three edges ($AB$, $AD$, $AE$) meet at corner $A$. By 3-fold rotational symmetry about the body diagonal $AG$, the potentials of vertices $B, D, E$ are identical ($V_B = V_D = V_E$). Hence, the incoming current $I$ splits equally into $3$ parts:
   $$I_{AB} = I_{AD} = I_{AE} = \\frac{I}{3}$$

2. **Step 2 — Current Division at Intermediate Nodes $B, D, E$ ($6$ Middle Edges):**
   At node $B$ (and identically at $D$ and $E$), the incoming current $\\frac{I}{3}$ sees two symmetrical outgoing paths menuju the next ring of vertices ($C, F, H$, which are also equipotential by symmetry: $V_C = V_F = V_H$). Thus, the current $\\frac{I}{3}$ divides into $2$ equal parts along each of the $6$ middle edges:
   $$I_{\\text{middle}} = \\frac{1}{2}\\left(\\frac{I}{3}\\right) = \\frac{I}{6}$$

3. **Step 3 — Current Convergence at Exit Node $G$ ($3$ Final Edges):**
   At each of the three nodes $C, F, H$ adjacent to exit corner $G$, two middle currents of $\\frac{I}{6}$ merge to form:
   $$I_{CG} = I_{FG} = I_{HG} = \\frac{I}{6} + \\frac{I}{6} = \\frac{I}{3}$$
   These three currents of $\\frac{I}{3}$ combine at $G$ to yield the total outgoing current $3 \\times \\frac{I}{3} = I$.

4. **Step 4 — Applying Kirchhoff’s Loop Rule (KVL) Along Path $A \\to B \\to C \\to G$:**
   Summing the potential drops along the three-edge path from $A$ to $G$:
   $$V = I_{AB} R + I_{BC} R + I_{CG} R = \\left(\\frac{I}{3}\\right)R + \\left(\\frac{I}{6}\\right)R + \\left(\\frac{I}{3}\\right)R = \\frac{5}{6} I R$$
   Therefore, the equivalent resistance across the body diagonal is:
   $$R_{AG} = \\frac{V}{I} = \\frac{5}{6}R$$

---

**Part (b): Summary of All Three Cube Terminal Configurations:**
1. **Across Body Diagonal ($A$ to $G$):**
   Three sets of equipotential resistors in series ($3$ in parallel $\\to$ $6$ in parallel $\\to$ $3$ in parallel):
   $$R_{\\text{body}} = \\frac{R}{3} + \\frac{R}{6} + \\frac{R}{3} = \\frac{5}{6}R$$
2. **Across Face Diagonal ($A$ to $C$):**
   By mirror plane symmetry across planes $ACGE$ and $BDHF$, two perpendicular middle edges carry zero current, giving:
   $$R_{\\text{face}} = \\frac{3}{4}R$$
3. **Across Single Edge ($A$ to $B$):**
   By mirror plane symmetry across the plane through $ABGH$, current splits as $x$ along $AB$ and $\\frac{I-x}{2}$ along the other two edges at $A$, giving:
   $$R_{\\text{edge}} = \\frac{7}{12}R$$
[/DERIVATION]

[RESULT]
$$R_{\\text{body diagonal}} = \\frac{5}{6}R, \\qquad R_{\\text{face diagonal}} = \\frac{3}{4}R, \\qquad R_{\\text{single edge}} = \\frac{7}{12}R$$
[/RESULT]

[TIP]
**Memory Mnemonic for the 12-Resistor Cube:** Write the fractions with a common denominator or memorize the sequence **5–6, 3–4, 7–12**:
- Body diagonal (farthest apart, $3$ steps): $\\frac{5}{6}R \\approx 0.833 R$
- Face diagonal ($2$ steps): $\\frac{3}{4}R = 0.750 R$
- Adjacent edge ($1$ step): $\\frac{7}{12}R \\approx 0.583 R$
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 4: MOVING CHARGES AND MAGNETISM (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-4-comp-3',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'Reference & Competitive Edge',
    title:
      'Crossed Electric and Magnetic Fields ($\\vec{E} \\perp \\vec{B}$): Velocity Selector Condition ($v = E/B$) & Deflection Analysis',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A beam of charged particles (charge $q$, mass $m$) with a spread of speeds enters a region of **mutually perpendicular (crossed) uniform electric and magnetic fields** where $\\vec{E} = E\\,\\hat{j}$ (along $+y$) and $\\vec{B} = B\\,\\hat{k}$ (along $+z$), while the particles enter with velocity $\\vec{v} = v\\,\\hat{i}$ (along $+x$).
(a) Using the Lorentz force law, derive the exact speed $v_0 = \\frac{E}{B}$ for which the particles pass through the region completely **undeflected** along a straight line.
(b) Explain whether this selected velocity $v_0$ depends on the charge $q$, sign of charge, or mass $m$ of the ion, and determine in which direction a positively charged ion deflects if its speed is $v > \\frac{E}{B}$ versus $v < \\frac{E}{B}$.
[/STATEMENT]

[DERIVATION]
**Part (a): Lorentz Force Balance & Velocity Selector Condition:**
1. **Electric and Magnetic Forces on a Particle of Charge $q$:**
   With $\\vec{v} = v\\,\\hat{i}$, $\\vec{E} = E\\,\\hat{j}$, and $\\vec{B} = B\\,\\hat{k}$:
   - **Electric force:**
     $$\\vec{F}_E = q\\vec{E} = q E\\,\\hat{j}$$
   - **Magnetic force:**
     $$\\vec{F}_B = q(\\vec{v} \\times \\vec{B}) = q(v\\,\\hat{i} \\times B\\,\\hat{k}) = -q v B\\,\\hat{j}$$
   Notice that $\\vec{F}_E$ (along $+\\hat{j}$ for $q > 0$) and $\\vec{F}_B$ (along $-\\hat{j}$ for $q > 0$) are **strictly collinear and opposite**!

2. **Condition for Undeflected Rectilinear Motion ($\\vec{F}_{\\text{net}} = \\vec{0}$):**
   $$\\vec{F}_{\\text{net}} = \\vec{F}_E + \\vec{F}_B = q(E - v B)\\,\\hat{j} = \\vec{0}$$
   Equating the magnitudes $F_E = F_B$:
   $$|q| E = |q| v_0 B \\implies v_0 = \\frac{E}{B}$$

---

**Part (b): Independence of $q$ and $m$ & Deflection for $v \\neq E/B$:**
1. **Universal Speed Filter:**
   Because both $q$ and $m$ cancel out completely from $q E = q v_0 B$, the velocity selector transmits **all particles having speed $v_0 = E/B$**, regardless of their mass $m$, magnitude of charge $|q|$, or even the **sign of charge** (if $q < 0$, both $\\vec{F}_E$ and $\\vec{F}_B$ reverse direction simultaneously and still cancel!).
2. **Trajectory When $v > \\frac{E}{B}$ vs. $v < \\frac{E}{B}$ (for $q > 0$):**
   - **Faster particles ($v > E/B$):** The magnetic force dominates ($F_B = q v B > q E = F_E$), so the particle is deflected in the direction of $\\vec{F}_B$ (along $-\\hat{j}$, towards the negative plate).
   - **Slower particles ($v < E/B$):** The electric force dominates ($F_E = q E > q v B = F_B$), so the particle is deflected in the direction of $\\vec{F}_E$ (along $+\\hat{j}$, towards the positive field direction).
[/DERIVATION]

[RESULT]
$$\\vec{F}_{\\text{net}} = q(\\vec{E} + \\vec{v}\\times\\vec{B}) = \\vec{0} \\iff v_0 = \\frac{E}{B} \\quad (\\text{for } \\vec{v} \\perp \\vec{E} \\perp \\vec{B})$$
[/RESULT]

[TIP]
**Mass Spectrometer & J.J. Thomson's $e/m$ Experiment:** In a Bainbridge mass spectrometer, ions first pass through a velocity selector ($v = E/B_1$) to ensure monoenergetic speed, and then enter a pure magnetic field $B_2$ where their circular radius $r = \\frac{m v}{q B_2} = \\frac{m E}{q B_1 B_2}$ is directly proportional to their mass-to-charge ratio $m/q$, separating isotopes cleanly!
[/TIP]`,
  },

  {
    id: 'xii-4-comp-4',
    classLevel: 'XII',
    chapterNum: 4,
    category: 'Reference & Competitive Edge',
    title:
      'Magnetic Field at the Common Center of Concentric Circular Arcs Subtending Angle $\\theta$ & Closed Sector Loop',
    sourceBadge: 'Serway & Jewett — Physics for Scientists and Engineers',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
(a) Using the Biot–Savart Law, derive the magnetic field $\\vec{B}$ at the center of curvature $O$ of a circular wire arc of radius $R$ carrying steady current $I$ and subtending a central angle $\\theta$ (in radians) at $O$.
(b) A closed planar wire loop carries a steady current $I$ and consists of two concentric circular arcs of radii $R_1$ and $R_2$ ($R_1 < R_2$), both subtending the same central angle $\\theta$ at their common center $O$, connected at their ends by two radial straight wire segments along the radii. Find the magnitude and direction of the net magnetic field $\\vec{B}_{\\text{net}}$ at $O$.
[/STATEMENT]

[DERIVATION]
**Part (a): Magnetic Field at the Center of a Circular Arc of Radius $R$ and Angle $\\theta$:**
1. **Applying Biot–Savart Law along the Arc:**
   At every point on the circular arc of radius $R$, the tangent current element $I\\,d\\vec{l}$ is perpendicular to the radial position vector $\\vec{r}$ directed to the center $O$ ($\\alpha = 90^{\\circ} \\implies \\sin 90^{\\circ} = 1$).
   Thus, the magnitude of $d\\vec{B}$ at $O$ due to element $dl = R\\,d\\phi$ is:
   $$dB = \\frac{\\mu_0}{4\\pi}\\frac{I\\,dl\\sin 90^{\\circ}}{R^2} = \\frac{\\mu_0 I}{4\\pi R^2}(R\\,d\\phi) = \\frac{\\mu_0 I}{4\\pi R}\\,d\\phi$$
2. **Integrating Over the Subtended Angle $\\theta$ (in radians):**
   $$B_{\\text{arc}} = \\int_0^{\\theta} \\frac{\\mu_0 I}{4\\pi R}\\,d\\phi = \\frac{\\mu_0 I \\theta}{4\\pi R}$$
   *(If $\\theta^{\\circ}$ is given in degrees, substitute $\\theta = \\frac{\\theta^{\\circ}}{360^{\\circ}}\\cdot 2\\pi$, giving $B_{\\text{arc}} = \\frac{\\mu_0 I}{2R}\\left(\\frac{\\theta^{\\circ}}{360^{\\circ}}\\right)$).*

---

**Part (b): Net Magnetic Field at $O$ for the Two-Arc Concentric Sector Loop:**
Suppose the current $I$ flows **counterclockwise** around the closed sector loop:
- Along the inner arc of radius $R_1$, current flows **clockwise** around $O$ (producing field $\\vec{B}_1$ **into the page $\\otimes$**),
- Along the outer arc of radius $R_2$, current flows **counterclockwise** around $O$ (producing field $\\vec{B}_2$ **out of the page $\\odot$**),
- Along the two radial connecting segments, $d\\vec{l}$ is collinear with $\\vec{r}$ ($d\\vec{l} \\parallel \\vec{r}$ or antiparallel, $\\alpha = 0^{\\circ}$ or $180^{\\circ}$).

1. **Contribution of the Two Radial Straight Segments:**
   $$\\vec{B}_{\\text{radial, 1}} = \\vec{B}_{\\text{radial, 2}} = \\vec{0} \\quad (\\text{since } d\\vec{l} \\times \\vec{r} = \\vec{0})$$

2. **Contributions of Inner Arc ($R_1$) and Outer Arc ($R_2$):**
   $$B_1 = \\frac{\\mu_0 I \\theta}{4\\pi R_1} \\; (\\otimes), \\qquad B_2 = \\frac{\\mu_0 I \\theta}{4\\pi R_2} \\; (\\odot)$$

3. **Resultant Magnetic Field at $O$:**
   Since $R_1 < R_2$, the inner arc produces a stronger field ($B_1 > B_2$). By the principle of superposition:
   $$B_{\\text{net}} = B_1 - B_2 = \\frac{\\mu_0 I \\theta}{4\\pi}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
   The direction of $\\vec{B}_{\\text{net}}$ is governed by the **inner arc $R_1$** (into the page $\\otimes$ if inner arc current is clockwise).
[/DERIVATION]

[RESULT]
$$B_{\\text{arc}} = \\frac{\\mu_0 I \\theta}{4\\pi R}, \\qquad B_{\\text{sector loop}} = \\frac{\\mu_0 I \\theta}{4\\pi}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
[/RESULT]

[TIP]
**Same-Direction vs. Opposite-Direction Concentric Arcs:**
- If the two concentric arcs are part of a **closed loop**, their currents circulate in **opposite** senses around $O$, so $B_{\\text{net}} = \\frac{\\mu_0 I \\theta}{4\\pi}\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.
- If a single wire bends from an inner arc into an outer arc circulating in the **same** sense around $O$, their fields **add**: $B_{\\text{net}} = \\frac{\\mu_0 I \\theta}{4\\pi}\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$.
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 5: MAGNETISM AND MATTER (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-5-comp-3',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'Reference & Competitive Edge',
    title:
      'Neutral (Null) Point of Two Short Bar Magnets & Resultant Field of Orthogonally Crossed Magnetic Dipoles',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
**(A) Collinear Short Bar Magnets (Null Point Location):** Two short bar magnets of magnetic dipole moments $m_1$ and $m_2$ are placed along the same straight line with their like poles facing each other at a separation $d$ ($d \\gg$ length of magnets). Find the distance $x$ from the first magnet along the line joining them where the **neutral point** (null point where $\\vec{B}_{\\text{net}} = \\vec{0}$) lies.

**(B) Orthogonally Crossed Short Bar Magnets ($\\vec{m}_1 \\perp \\vec{m}_2$):** Two identical short bar magnets, each of magnetic moment $m$, are rigidly fastened perpendicular to each other at their centers so that their axes lie along the $x$-axis and $y$-axis respectively. Find the magnitude and direction of the resultant magnetic field $\\vec{B}$ at a distance $r$ along the angle bisector ($\\theta = 45^{\\circ}$).
[/STATEMENT]

[DERIVATION]
**Part (A): Neutral Point Between Two Like-Facing Short Bar Magnets ($m_1, m_2$ separated by $d$):**
1. **Opposing Axial Magnetic Fields:**
   At any interior point $P$ on the common axis at distance $x$ from magnet $1$ (and distance $d - x$ from magnet $2$), both magnets lie in the **end-on (axial) position**, and because their like poles (say, North-North) face each other, their axial magnetic fields $\\vec{B}_1$ and $\\vec{B}_2$ point in **opposite directions**:
   $$B_1 = \\frac{\\mu_0}{4\\pi}\\frac{2 m_1}{x^3}, \\qquad B_2 = \\frac{\\mu_0}{4\\pi}\\frac{2 m_2}{(d - x)^3}$$

2. **Condition for Neutral Point ($B_1 = B_2$):**
   $$\\frac{\\mu_0}{4\\pi}\\frac{2 m_1}{x^3} = \\frac{\\mu_0}{4\\pi}\\frac{2 m_2}{(d - x)^3} \\implies \\left(\\frac{d - x}{x}\\right)^3 = \\frac{m_2}{m_1}$$
   Taking the cube root on both sides:
   $$\\frac{d}{x} - 1 = \\left(\\frac{m_2}{m_1}\\right)^{1/3} \\implies x = \\frac{d}{1 + (m_2 / m_1)^{1/3}}$$

---

**Part (B): Resultant Magnetic Field of Two Crossed Dipoles ($\\vec{m}_1 = m\\,\\hat{i}$, $\\vec{m}_2 = m\\,\\hat{j}$):**
1. **Equivalent Resultant Magnetic Dipole Moment ($\\vec{m}_{\\text{net}}$):**
   Because magnetic dipole moment $\\vec{m}$ is a vector, two short co-centered perpendicular magnets of moments $\\vec{m}_1 = m\\,\\hat{i}$ and $\\vec{m}_2 = m\\,\\hat{j}$ superpose to form a **single equivalent dipole** of magnitude:
   $$\\vec{m}_{\\text{net}} = m\\,\\hat{i} + m\\,\\hat{j}, \\qquad m_{\\text{net}} = \\sqrt{m^2 + m^2} = \\sqrt{2}\\,m$$
   pointing directly along the $45^{\\circ}$ bisector line ($\\hat{u} = \\frac{\\hat{i} + \\hat{j}}{\\sqrt{2}}$)!

2. **Magnetic Field at Distance $r$ Along the $45^{\\circ}$ Bisector:**
   Since the observation point $P$ at $(r, 45^{\\circ})$ lies directly on the **axis** of the resultant dipole $\\vec{m}_{\\text{net}}$, the resultant magnetic field is simply the axial field of $m_{\\text{net}} = \\sqrt{2}\\,m$:
   $$B_{\\text{bisector}} = \\frac{\\mu_0}{4\\pi}\\frac{2 m_{\\text{net}}}{r^3} = \\frac{\\mu_0}{4\\pi}\\frac{2\\sqrt{2}\\,m}{r^3}$$
   directed outward along the $45^{\\circ}$ bisector.
[/DERIVATION]

[RESULT]
$$\\text{(A) } x = \\frac{d}{1 + (m_2/m_1)^{1/3}}; \\qquad \\text{(B) } m_{\\text{net}} = \\sqrt{2}\\,m, \\quad B_{\\text{bisector}} = \\frac{\\mu_0}{4\\pi}\\frac{2\\sqrt{2}\\,m}{r^3}$$
[/RESULT]

[TIP]
**Vector Superposition of Magnetic Dipoles:** Whenever two short bar magnets (or two concentric coils) of moments $\\vec{m}_1$ and $\\vec{m}_2$ are inclined at an arbitrary angle $\\alpha$, always replace them first by a single resultant dipole of magnitude:
$$m_{\\text{net}} = \\sqrt{m_1^2 + m_2^2 + 2 m_1 m_2 \\cos\\alpha}$$
[/TIP]`,
  },

  {
    id: 'xii-5-comp-4',
    classLevel: 'XII',
    chapterNum: 5,
    category: 'Reference & Competitive Edge',
    title:
      'Force and Torque on a Magnetic Dipole in a Non-Uniform Magnetic Field vs. Uniform Magnetic Field',
    sourceBadge: 'Halliday, Resnick & Walker / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
(a) Explain why a small bar magnet (or magnetic needle) of dipole moment $\\vec{m}$ placed in a **uniform** magnetic field $\\vec{B}$ experiences a torque $\\vec{\\tau} = \\vec{m} \\times \\vec{B}$ but **zero net translational force**, whereas in a **non-uniform** magnetic field $\\vec{B}(z)$ it experiences a non-zero net translational force.
(b) Derive the expression $F_z = m_z \\frac{dB_z}{dz}$ for a dipole aligned along a spatially varying axial magnetic field $B_z(z)$, and apply it to determine whether two coaxial bar magnets with North poles facing each other attract or repel, and how the force varies with separation $r$ ($F \\propto \\frac{1}{r^4}$).
[/STATEMENT]

[DERIVATION]
**Part (a): Uniform vs. Non-Uniform Magnetic Field:**
1. **In a Uniform Magnetic Field ($\\vec{B} = \\text{constant}$):**
   Modeling a bar magnet of length $2l$ as having pole strengths $+q_m$ (North pole at $+l$) and $-q_m$ (South pole at $-l$) where $m = q_m(2l)$:
   $$\\vec{F}_{\\text{net}} = +q_m\\vec{B} + (-q_m\\vec{B}) = \\vec{0}$$
   The two forces form a pure couple of torque $\\vec{\\tau} = \\vec{m} \\times \\vec{B}$, producing rotation without translation.

2. **In a Non-Uniform Magnetic Field ($B_z$ varying with position $z$):**
   Suppose the dipole $\\vec{m} = m\\,\\hat{k}$ lies along the $z$-axis with its South pole at $z$ (where the field is $B_z(z)$) and its North pole at $z + 2l$ (where the field is $B_z(z + 2l) \\approx B_z(z) + 2l\\frac{dB_z}{dz}$).
   The net force along the $z$-axis is:
   $$F_z = q_m B_z(z + 2l) - q_m B_z(z) \\approx q_m(2l)\\frac{dB_z}{dz} = m\\frac{dB_z}{dz}$$
   In general 3D vector form (equivalently derived from potential energy $U = -\\vec{m}\\cdot\\vec{B}$):
   $$\\vec{F} = -\\nabla U = \\nabla(\\vec{m}\\cdot\\vec{B})$$
   Thus, a dipole aligned parallel to $\\vec{B}$ is always pulled toward regions of **stronger magnetic field**, while an antiparallel dipole is pushed toward regions of **weaker magnetic field**.

---

**Part (b): Force Between Two Coaxial Short Bar Magnets ($m_1, m_2$) at Separation $r$:**
1. **Axial Magnetic Field and Field Gradient of Magnet 1 at Distance $r$:**
   Magnet $1$ produces an axial magnetic field at the location of magnet $2$:
   $$B_1(r) = \\frac{\\mu_0}{4\\pi}\\frac{2 m_1}{r^3}$$
   Differentiating with respect to $r$ gives the spatial gradient:
   $$\\frac{dB_1}{dr} = -\\frac{\\mu_0}{4\\pi}\\frac{6 m_1}{r^4}$$

2. **Magnitude of Dipole–Dipole Force ($F_{12}$):**
   The magnitude of the force experienced by magnet $2$ (dipole moment $m_2$) in the non-uniform field of magnet $1$ is:
   $$F = \\left| m_2 \\frac{dB_1}{dr} \\right| = \\frac{\\mu_0}{4\\pi}\\frac{6 m_1 m_2}{r^4}$$
   - If **unlike poles** face each other ($\\vec{m}_1 \\uparrow\\uparrow \\vec{m}_2$), the force is **attractive**.
   - If **like poles** face each other ($\\vec{m}_1 \\uparrow\\downarrow \\vec{m}_2$), the force is **repulsive**.
[/DERIVATION]

[RESULT]
$$F_z = m_z\\frac{dB_z}{dz} = -\\frac{dU}{dz}, \\qquad F_{\\text{dipole-dipole}} = \\frac{\\mu_0}{4\\pi}\\frac{6 m_1 m_2}{r^4} \\propto \\frac{1}{r^4}$$
[/RESULT]

[TIP]
**Power-Law Hierarchy to Remember for Board MCQs:**
- Point charge / pole field: $E, B \\propto \\frac{1}{r^2}$
- Dipole electric / magnetic field: $E_{\\text{dip}}, B_{\\text{dip}} \\propto \\frac{1}{r^3}$
- Force between two short dipoles: $F_{\\text{dip-dip}} = m_2\\left|\\frac{dB_1}{dr}\\right| \\propto \\frac{1}{r^4}$
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 6: ELECTROMAGNETIC INDUCTION (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-6-comp-3',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'Reference & Competitive Edge',
    title:
      'Coil Pulled Out of a Magnetic Field at Different Speeds: Why Induced EMF & Work Depend on Speed $v$ While Induced Charge $\\Delta Q$ Does Not',
    sourceBadge: 'NCERT Exemplar / Halliday, Resnick & Walker',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A rectangular conducting loop of width $b$, length $l$, and total resistance $R$ is initially completely inside a uniform perpendicular magnetic field $\\vec{B}$. Two students pull the loop completely out of the magnetic field with constant speeds $v_1$ and $v_2 = 2 v_1$ respectively.
Prove quantitatively and compare the ratios of:
(a) The time taken $\\Delta t_1 : \\Delta t_2$,
(b) The induced EMF $\\varepsilon_1 : \\varepsilon_2$ and induced current $I_1 : I_2$,
(c) The **total induced charge** $\\Delta Q_1 : \\Delta Q_2$ that flows through any cross-section of the loop, and
(d) The mechanical work done $W_1 : W_2$ (and total Joule heat dissipated $H_1 : H_2$).
[/STATEMENT]

[DERIVATION]
Let the loop of width $b$ (perpendicular to velocity $\\vec{v}$) and length $l$ (along $\\vec{v}$) exit the magnetic field region at constant speed $v$.

1. **Part (a) — Time Taken to Exit the Field ($\\Delta t$):**
   The distance travelled from the instant the leading edge leaves the field until the trailing edge leaves is $l$:
   $$\\Delta t = \\frac{l}{v} \\propto \\frac{1}{v}$$
   For $v_2 = 2 v_1$:
   $$\\frac{\\Delta t_1}{\\Delta t_2} = \\frac{v_2}{v_1} = \\frac{2}{1}$$

2. **Part (b) — Induced Motional EMF ($\\varepsilon$) and Current ($I$):**
   By Faraday’s law / motional EMF across the trailing width $b$:
   $$\\varepsilon = B b v \\propto v, \\qquad I = \\frac{\\varepsilon}{R} = \\frac{B b v}{R} \\propto v$$
   For $v_2 = 2 v_1$:
   $$\\frac{\\varepsilon_1}{\\varepsilon_2} = \\frac{I_1}{I_2} = \\frac{v_1}{v_2} = \\frac{1}{2}$$

3. **Part (c) — Total Induced Charge ($\\Delta Q$) is Independent of Speed $v$:**
   Integrating current $I(t) = \\frac{dQ}{dt} = \\frac{1}{R}\\left|\\frac{d\\Phi_B}{dt}\\right|$ over the withdrawal time $\\Delta t$:
   $$\\Delta Q = \\int_0^{\\Delta t} I\\,dt = I\\,\\Delta t = \\left(\\frac{B b v}{R}\\right)\\left(\\frac{l}{v}\\right) = \\frac{B b l}{R} = \\frac{|\\Delta\\Phi_B|}{R}$$
   Notice that the speed $v$ **cancels out completely**! Because both students produce the exact same net change in magnetic flux $|\\Delta\\Phi_B| = B A = B b l$:
   $$\\frac{\\Delta Q_1}{\\Delta Q_2} = 1 : 1$$

4. **Part (d) — Mechanical Work Done ($W$) and Joule Heat Dissipated ($H$):**
   The external pulling force required to balance the magnetic braking force $F_B = I b B$ is $F_{\\text{ext}} = \\frac{B^2 b^2 v}{R}$.
   The total mechanical work done in pulling the loop through distance $l$ (which equals the Joule heat $H = I^2 R\\,\\Delta t$) is:
   $$W = H = F_{\\text{ext}} \\cdot l = \\frac{B^2 b^2 l}{R}\\,v \\propto v$$
   For $v_2 = 2 v_1$:
   $$\\frac{W_1}{W_2} = \\frac{H_1}{H_2} = \\frac{v_1}{v_2} = \\frac{1}{2}, \\qquad \\frac{P_1}{P_2} = \\left(\\frac{v_1}{v_2}\\right)^2 = \\frac{1}{4}$$
[/DERIVATION]

[RESULT]
$$\\varepsilon \\propto v, \\qquad I \\propto v, \\qquad \\Delta Q = \\frac{|\\Delta\\Phi_B|}{R} = \\text{independent of } v \\; (1:1), \\qquad W = H = \\frac{B^2 b^2 l}{R}v \\propto v$$
[/RESULT]

[TIP]
**High-Frequency CBSE 3-Mark Conceptual Trap:**
- **Induced EMF** ($\\varepsilon = -\\frac{d\\Phi_B}{dt}$) and **Joule Heat** ($H \\propto v$) **DO depend** on how fast the magnet/coil is moved.
- **Total Induced Charge** ($\\Delta Q = \\frac{\\Delta\\Phi_B}{R}$) **NEVER depends** on the speed or time taken—it depends only on the net flux change $\\Delta\\Phi_B$ and resistance $R$.
[/TIP]`,
  },

  {
    id: 'xii-6-comp-4',
    classLevel: 'XII',
    chapterNum: 6,
    category: 'Reference & Competitive Edge',
    title:
      'Equivalent Self-Inductance of Inductors in Series and Parallel Combinations (Isolated vs. Mutually Coupled)',
    sourceBadge: 'Young & Freedman — University Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
Two coils of self-inductances $L_1$ and $L_2$ are connected in a circuit.
(a) Assuming the coils are placed far apart so that their mutual inductance is negligible ($M = 0$), derive the equivalent inductance $L_{\\text{eq}}$ when they are connected in (i) **series** and (ii) **parallel**.
(b) If the two series-connected coils are wound close together with mutual inductance $M$, prove that $L_{\\text{eq}} = L_1 + L_2 + 2M$ (series-aiding flux) and $L_{\\text{eq}} = L_1 + L_2 - 2M$ (series-opposing flux).
[/STATEMENT]

[DERIVATION]
**Part (a)(i): Series Combination of Two Isolated Inductors ($M = 0$):**
1. **Same Current $I(t)$ and Same Rate of Change $\\frac{dI}{dt}$:**
   In a series connection, the same instantaneous current $I$ flows through both $L_1$ and $L_2$.
   The induced back-EMFs across the individual inductors are:
   $$\\varepsilon_1 = -L_1\\frac{dI}{dt}, \\qquad \\varepsilon_2 = -L_2\\frac{dI}{dt}$$
2. **Additivity of Potential Differences (KVL):**
   The total induced EMF across the series combination is:
   $$\\varepsilon_{\\text{total}} = \\varepsilon_1 + \\varepsilon_2 = -\\left(L_1 + L_2\\right)\\frac{dI}{dt}$$
   Comparing with $\\varepsilon_{\\text{total}} = -L_{\\text{series}}\\frac{dI}{dt}$:
   $$L_{\\text{series}} = L_1 + L_2$$

---

**Part (a)(ii): Parallel Combination of Two Isolated Inductors ($M = 0$):**
1. **Common Induced EMF $\\varepsilon$ and Current Division ($I = I_1 + I_2$):**
   In a parallel connection, the potential difference (and hence induced EMF $\\varepsilon$) across both branches is identical, while the total current is $I = I_1 + I_2$. Differentiating with respect to time $t$:
   $$\\frac{dI}{dt} = \\frac{dI_1}{dt} + \\frac{dI_2}{dt}$$
2. **Substituting $\\frac{dI_1}{dt} = -\\frac{\\varepsilon}{L_1}$ and $\\frac{dI_2}{dt} = -\\frac{\\varepsilon}{L_2}$:**
   $$-\\frac{\\varepsilon}{L_{\\text{parallel}}} = -\\frac{\\varepsilon}{L_1} - \\frac{\\varepsilon}{L_2} \\implies \\frac{1}{L_{\\text{parallel}}} = \\frac{1}{L_1} + \\frac{1}{L_2} \\implies L_{\\text{parallel}} = \\frac{L_1 L_2}{L_1 + L_2}$$

---

**Part (b): Series Inductors with Mutual Inductance $M$:**
When current $I$ flows through both coils in series, each coil experiences both its own self-induced EMF and a mutually induced EMF from the other coil:
1. **Series-Aiding (Magnetic Fluxes in the Same Direction):**
   $$\\varepsilon_1 = -L_1\\frac{dI}{dt} - M\\frac{dI}{dt}, \\qquad \\varepsilon_2 = -L_2\\frac{dI}{dt} - M\\frac{dI}{dt}$$
   $$\\varepsilon_{\\text{total}} = \\varepsilon_1 + \\varepsilon_2 = -(L_1 + L_2 + 2M)\\frac{dI}{dt} \\implies L_{\\text{eq, aiding}} = L_1 + L_2 + 2M$$
2. **Series-Opposing (Magnetic Fluxes in Opposite Directions):**
   $$\\varepsilon_1 = -L_1\\frac{dI}{dt} + M\\frac{dI}{dt}, \\qquad \\varepsilon_2 = -L_2\\frac{dI}{dt} + M\\frac{dI}{dt}$$
   $$\\varepsilon_{\\text{total}} = -(L_1 + L_2 - 2M)\\frac{dI}{dt} \\implies L_{\\text{eq, opposing}} = L_1 + L_2 - 2M$$
[/DERIVATION]

[RESULT]
$$L_{\\text{series}} = L_1 + L_2 \\; (\\text{or } L_1 + L_2 \\pm 2M), \\qquad \\frac{1}{L_{\\text{parallel}}} = \\frac{1}{L_1} + \\frac{1}{L_2} \\implies L_{\\text{parallel}} = \\frac{L_1 L_2}{L_1 + L_2}$$
[/RESULT]

[TIP]
**Comparison Table for Passive Circuit Elements:**
- **Resistors ($R$) & Inductors ($L$):** Add directly in **series** ($X_{\\text{eq}} = X_1 + X_2$) and add reciprocally in **parallel**.
- **Capacitors ($C$):** Add reciprocally in **series** and add directly in **parallel** ($C_{\\text{eq}} = C_1 + C_2$).
[/TIP]`,
  },

  /* ------------------------------------------------------------------------
     CHAPTER 7: ALTERNATING CURRENT (2 ADDITIONAL PROBLEMS)
     ------------------------------------------------------------------------ */
  {
    id: 'xii-7-comp-3',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'Reference & Competitive Edge',
    title:
      'Bulb Brightness in Series R–L and R–C AC Circuits: Effect of Soft-Iron Core Insertion, Dielectric Slab & Frequency Variation',
    sourceBadge: 'NCERT Exemplar / CBSE Competency',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
An incandescent electric bulb of resistance $R$ is connected in series with an alternating voltage source $V = V_0\\sin(2\\pi f t)$. Analyze and justify quantitatively how the **brightness of the bulb** (governed by average power $P_{\\text{bulb}} = I_{\\text{rms}}^2 R$) changes in the following two cases:
(a) **Series $R$–$L$ Circuit (Choke Coil + Bulb):** A laminated **soft-iron core** is inserted into the air-core inductor $L$, or the AC source frequency $f$ is increased.
(b) **Series $R$–$C$ Circuit (Capacitor + Bulb):** A **dielectric slab** of dielectric constant $K > 1$ is inserted between the plates of the capacitor $C$, or the AC source frequency $f$ is increased.
[/STATEMENT]

[DERIVATION]
The brightness of the bulb of resistance $R$ is directly determined by the Joule heating power dissipated in its filament:
$$P_{\\text{bulb}} = I_{\\text{rms}}^2 R$$

---

**Part (a): Bulb in Series with an Inductor ($R$–$L$ AC Circuit):**
1. **Impedance and RMS Current:**
   In a series $R$–$L$ circuit, the inductive reactance is $X_L = \\omega L = 2\\pi f L$, so the circuit impedance $Z$ and RMS current $I_{\\text{rms}}$ are:
   $$Z = \\sqrt{R^2 + X_L^2} = \\sqrt{R^2 + (2\\pi f L)^2}, \\qquad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{\\sqrt{R^2 + (2\\pi f L)^2}}$$

2. **Effect of Inserting a Soft-Iron Core into the Inductor:**
   - Soft iron is a ferromagnetic material with high relative permeability $\\mu_r \\gg 1$.
   - Inserting the iron core increases the self-inductance from $L_0$ to $L = \\mu_r L_0$, which **increases** inductive reactance $X_L = 2\\pi f L$ ($X_L \\uparrow$).
   - Consequently, total impedance $Z = \\sqrt{R^2 + X_L^2}$ **increases** ($Z \\uparrow$), the RMS current $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z}$ **decreases** ($I_{\\text{rms}} \\downarrow$), and the **bulb dims (brightness decreases)**.
   - *(Similarly, increasing frequency $f \\uparrow$ increases $X_L \\uparrow$, reducing $I_{\\text{rms}} \\downarrow$ and dimming the bulb).*

---

**Part (b): Bulb in Series with a Capacitor ($R$–$C$ AC Circuit):**
1. **Impedance and RMS Current:**
   In a series $R$–$C$ circuit, the capacitive reactance is $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$, so:
   $$Z = \\sqrt{R^2 + X_C^2} = \\sqrt{R^2 + \\left(\\frac{1}{2\\pi f C}\\right)^2}, \\qquad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{\\sqrt{R^2 + X_C^2}}$$

2. **Effect of Inserting a Dielectric Slab ($K > 1$) into the Capacitor:**
   - Inserting the dielectric slab increases the capacitance from $C_0$ to $C = K C_0$ ($C \\uparrow$).
   - Since $X_C = \\frac{1}{2\\pi f C}$ is inversely proportional to $C$, the capacitive reactance **decreases** ($X_C \\downarrow$).
   - Consequently, total impedance $Z = \\sqrt{R^2 + X_C^2}$ **decreases** ($Z \\downarrow$), the RMS current $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z}$ **increases** ($I_{\\text{rms}} \\uparrow$), and the **bulb glows brighter (brightness increases)**!
   - *(Similarly, increasing frequency $f \\uparrow$ decreases $X_C \\downarrow$, increasing $I_{\\text{rms}} \\uparrow$ and making the bulb glow brighter).*
[/DERIVATION]

[RESULT]
$$\\text{R–L Circuit (Iron Core } L\\uparrow\\text{): } X_L\\uparrow \\implies Z\\uparrow \\implies I_{\\text{rms}}\\downarrow \\implies \\text{Bulb Dims}$$
$$\\text{R–C Circuit (Dielectric } C\\uparrow\\text{): } X_C\\downarrow \\implies Z\\downarrow \\implies I_{\\text{rms}}\\uparrow \\implies \\text{Bulb Glows Brighter}$$
[/RESULT]

[TIP]
**What If the AC Source Is Replaced by a Steady DC Battery ($f = 0$)?**
- In the **$R$–$L$ circuit on DC** ($f = 0 \\implies X_L = 0$): Inserting the iron core changes $L$, so there is a momentary dip while $L$ changes, but in steady state $X_L = 0$, so steady brightness remains **unchanged** and maximum.
- In the **$R$–$C$ circuit on DC** ($f = 0 \\implies X_C = \\infty$): The capacitor blocks steady DC completely ($I = 0$), so the bulb **does not glow** in steady state.
[/TIP]`,
  },

  {
    id: 'xii-7-comp-4',
    classLevel: 'XII',
    chapterNum: 7,
    category: 'Reference & Competitive Edge',
    title:
      'Series LCR Circuit Below vs. Above Resonance ($\\omega < \\omega_0$ vs. $\\omega > \\omega_0$) & Q-Factor Voltage Magnification',
    sourceBadge: 'Halliday, Resnick & Walker — Fundamentals of Physics',
    pyqTag: 'CBSE Competency • 3M/5M',
    content: `[STATEMENT]
A series $LCR$ circuit with inductance $L$, capacitance $C$, and resistance $R$ is driven by a variable-frequency AC source $V(t) = V_0\\sin(\\omega t)$ of constant RMS voltage $V_{\\text{rms}}$. Let $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ be the resonant angular frequency.
(a) Compare the reactances ($X_L$ vs. $X_C$), phase angle $\\phi$, and nature of the circuit (capacitive vs. inductive) in the three regimes: (i) $\\omega < \\omega_0$, (ii) $\\omega = \\omega_0$, and (iii) $\\omega > \\omega_0$.
(b) Prove that at resonance ($\\omega = \\omega_0$), the RMS voltage across the inductor ($V_L$) and across the capacitor ($V_C$) are each equal to **$Q$ times the applied source voltage** ($V_L = V_C = Q\\,V_{\\text{rms}}$), where $Q = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 C R}$ is the quality factor, and explain how $V_L$ and $V_C$ can vastly exceed $V_{\\text{rms}}$ without violating Kirchhoff's Voltage Law.
[/STATEMENT]

[DERIVATION]
**Part (a): Behavior of a Series LCR Circuit Across the Three Frequency Regimes:**
The impedance and phase angle (by which voltage leads current) are:
$$Z(\\omega) = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{R^2 + \\left(\\omega L - \\frac{1}{\\omega C}\\right)^2}, \\qquad \\tan\\phi = \\frac{X_L - X_C}{R}$$

1. **Regime I — Below Resonant Frequency ($\\omega < \\omega_0 \\implies \\omega^2 < \\frac{1}{LC}$):**
   - Here $\\omega L < \\frac{1}{\\omega C} \\implies X_L < X_C$.
   - Capacitive reactance dominates: the circuit is **predominantly capacitive**.
   - $\\tan\\phi = \\frac{X_L - X_C}{R} < 0 \\implies \\phi \\in (-90^{\\circ}, 0^{\\circ})$: **current leads source voltage** by $|\\phi|$.

2. **Regime II — At Resonant Frequency ($\\omega = \\omega_0 = \\frac{1}{\\sqrt{LC}}$):**
   - Here $X_L = X_C = \\omega_0 L = \\frac{1}{\\omega_0 C} = \\sqrt{\\frac{L}{C}}$.
   - The circuit is **purely resistive**: $Z_{\\min} = R$, $\\phi = 0^{\\circ}$, power factor $\\cos\\phi = 1$, and current is maximum ($I_{\\text{rms, max}} = \\frac{V_{\\text{rms}}}{R}$) and in phase with $V(t)$.

3. **Regime III — Above Resonant Frequency ($\\omega > \\omega_0 \\implies \\omega^2 > \\frac{1}{LC}$):**
   - Here $\\omega L > \\frac{1}{\\omega C} \\implies X_L > X_C$.
   - Inductive reactance dominates: the circuit is **predominantly inductive**.
   - $\\tan\\phi = \\frac{X_L - X_C}{R} > 0 \\implies \\phi \\in (0^{\\circ}, +90^{\\circ})$: **current lags behind source voltage** by $\\phi$.

---

**Part (b): Voltage Magnification Across $L$ and $C$ at Resonance ($V_L = V_C = Q\\,V_{\\text{rms}}$):**
1. **Individual Voltages at $\\omega = \\omega_0$:**
   At resonance, the RMS current is $I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{R}$.
   Hence, the RMS potential drops across $R$, $L$, and $C$ are:
   $$V_R = I_{\\text{rms}} R = V_{\\text{rms}}$$
   $$V_L = I_{\\text{rms}} X_L = \\left(\\frac{V_{\\text{rms}}}{R}\\right)(\\omega_0 L) = \\left(\\frac{\\omega_0 L}{R}\\right)V_{\\text{rms}} = Q\\,V_{\\text{rms}}$$
   $$V_C = I_{\\text{rms}} X_C = \\left(\\frac{V_{\\text{rms}}}{R}\\right)\\left(\\frac{1}{\\omega_0 C}\\right) = \\left(\\frac{1}{\\omega_0 C R}\\right)V_{\\text{rms}} = Q\\,V_{\\text{rms}}$$
   For a high-$Q$ resonant circuit (e.g., $Q = 50$), $V_L = V_C = 50\\,V_{\\text{rms}} \\gg V_{\\text{rms}}$!

2. **Why This Does Not Violate Kirchhoff’s Loop Law:**
   In an AC circuit, instantaneous voltages add algebraically, which means RMS phasor voltages add **vectorially**:
   - $\\vec{V}_L$ leads $\\vec{I}$ by $+90^{\\circ}$, whereas $\\vec{V}_C$ lags $\\vec{I}$ by $-90^{\\circ}$.
   - Therefore, $\\vec{V}_L$ and $\\vec{V}_C$ are **$180^{\\circ}$ out of phase** at every instant ($v_L(t) + v_C(t) = 0$ at resonance), cancelling each other completely in the phasor sum:
     $$V_{\\text{rms}} = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{V_{\\text{rms}}^2 + (Q V_{\\text{rms}} - Q V_{\\text{rms}})^2} = V_{\\text{rms}}$$
[/DERIVATION]

[RESULT]
$$\\omega < \\omega_0 \\implies X_C > X_L \\text{ (Capacitive, } I \\text{ leads } V\\text{)}; \\qquad \\omega > \\omega_0 \\implies X_L > X_C \\text{ (Inductive, } I \\text{ lags } V\\text{)}$$
$$\\text{At Resonance } (\\omega = \\omega_0): \\quad V_L = V_C = Q\\,V_{\\text{rms}} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}\\,V_{\\text{rms}}, \\qquad V_L - V_C = 0$$
[/RESULT]

[TIP]
**Why Series LCR Circuit Is Called an Acceptor & Voltage Magnifier Circuit:** At $\\omega = \\omega_0$, the series $LCR$ circuit accepts maximum current at that specific frequency AND magnifies the voltage across the reactive components ($L$ or $C$) by a factor equal to the Quality Factor $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$.
[/TIP]`,
  },
];
